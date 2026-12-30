/* Instalar na tela de inicio - Dra. Andresa. Sem prender versao velha. */
(function(){
  try{
    if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js',{scope:'./'}).then(function(r){if(r&&r.update)r.update();}).catch(function(){});}
    var standalone=(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||window.navigator.standalone===true;
    if(standalone)return;
    var key='pwa-instalar-dispensado-'+location.pathname;
    try{var t=+localStorage.getItem(key)||0;if(Date.now()-t<30*24*3600*1000)return;}catch(e){}
    var deferred=null;
    window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;mostrar();});
    window.addEventListener('appinstalled',function(){var el=document.getElementById('pwa-instalar');if(el)el.remove();});
    var isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
    var isAndroid=/android/i.test(navigator.userAgent);
    if(!isIOS&&!isAndroid&&!deferred){/* desktop: nao incomoda */}
    function mostrar(){
      if(document.getElementById('pwa-instalar'))return;
      if(!isIOS&&!isAndroid&&!deferred)return;
      var nome=(document.querySelector('meta[name="apple-mobile-web-app-title"]')||{}).content||'Dra. Andresa';
      var box=document.createElement('div');box.id='pwa-instalar';
      box.setAttribute('role','dialog');box.setAttribute('aria-label','Adicionar à tela de início');
      box.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:99999;max-width:520px;margin:0 auto;background:#0e2a4a;color:#fff;border:1px solid #c9a227;border-radius:16px;padding:14px 16px;box-shadow:0 10px 30px rgba(0,0,0,.35);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif';
      var instrucao=isIOS?'Toque em Compartilhar e depois em “Adicionar à Tela de Início”.':(deferred?'Toque em Instalar e ele fica na sua tela de início, como aplicativo.':'Toque no menu ⋮ do Chrome e depois em “Instalar app” ou “Adicionar à tela inicial”.');
      box.innerHTML='<div style="display:flex;gap:12px;align-items:flex-start"><img src="../pwa/logo-icone-v2-192.svg" alt="" width="44" height="44" style="border-radius:10px;flex:0 0 auto"><div style="flex:1;min-width:0"><strong style="display:block;font-size:15px;line-height:1.3">Deixar '+nome+' na tela de início?</strong><span style="display:block;font-size:13px;line-height:1.45;color:#dbe6f3;margin-top:3px">'+instrucao+'</span></div><button type="button" aria-label="Fechar" style="background:none;border:0;color:#f2d57e;font-size:20px;line-height:1;padding:2px 4px;cursor:pointer">×</button></div>'+(deferred?'<button type="button" data-instalar style="margin-top:12px;width:100%;background:#c9a227;color:#0e2a4a;border:0;border-radius:10px;padding:11px;font-weight:700;font-size:15px;cursor:pointer">Instalar</button>':'');
      document.body.appendChild(box);
      box.querySelector('[aria-label="Fechar"]').addEventListener('click',function(){try{localStorage.setItem(key,String(Date.now()));}catch(e){}box.remove();});
      var btn=box.querySelector('[data-instalar]');
      if(btn)btn.addEventListener('click',function(){if(!deferred)return;deferred.prompt();deferred.userChoice.then(function(){deferred=null;box.remove();}).catch(function(){});});
    }
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(mostrar,2500);});
    else setTimeout(mostrar,2500);
  }catch(e){}
})();
