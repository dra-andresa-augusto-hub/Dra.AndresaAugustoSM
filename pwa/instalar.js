/* Instalar na tela de inicio - Dra. Andresa. Passo a passo visual, sem prender versao velha. */
(function(){
  try{
    if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js',{scope:'./'}).then(function(r){if(r&&r.update)r.update();}).catch(function(){});}
    var standalone=(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||window.navigator.standalone===true;
    if(standalone)return;
    var key='pwa-instalar-dispensado-'+location.pathname;
    try{var t=+localStorage.getItem(key)||0;if(Date.now()-t<30*24*3600*1000)return;}catch(e){}
    var deferred=null;
    window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;mostrar();});
    window.addEventListener('appinstalled',function(){try{localStorage.setItem(key,String(Date.now()));}catch(e){}var el=document.getElementById('pwa-instalar');if(el)el.remove();});
    var isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
    var isAndroid=/android/i.test(navigator.userAgent);

    var iconeCompartilhar='<svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 15V3m0 0L8.5 6.5M12 3l3.5 3.5" stroke="#f2d57e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 10H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-1" stroke="#f2d57e" stroke-width="2" stroke-linecap="round"/></svg>';
    var iconeMais='<svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" stroke="#f2d57e" stroke-width="2"/><path d="M12 8v8M8 12h8" stroke="#f2d57e" stroke-width="2" stroke-linecap="round"/></svg>';
    var iconeMenu='<svg width="30" height="30" viewBox="0 0 24 24" fill="#f2d57e" aria-hidden="true"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>';
    var iconeBaixar='<svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3v11m0 0 4-4m-4 4-4-4" stroke="#f2d57e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" stroke="#f2d57e" stroke-width="2" stroke-linecap="round"/></svg>';

    function passo(numero,icone,texto){
      return '<div style="flex:1;min-width:0;text-align:center;background:rgba(255,255,255,.07);border:1px solid rgba(242,213,126,.35);border-radius:12px;padding:10px 6px 8px">'
        +'<div style="width:38px;height:38px;margin:0 auto 6px;border-radius:10px;background:rgba(201,162,39,.16);display:flex;align-items:center;justify-content:center">'+icone+'</div>'
        +'<div style="font-size:11px;font-weight:800;letter-spacing:.08em;color:#f2d57e">PASSO '+numero+'</div>'
        +'<div style="font-size:12px;line-height:1.35;color:#fff;margin-top:3px">'+texto+'</div></div>';
    }

    function mostrar(){
      if(document.getElementById('pwa-instalar'))return;
      if(!isIOS&&!isAndroid&&!deferred)return;
      var nome=(document.querySelector('meta[name="apple-mobile-web-app-title"]')||{}).content||'Dra. Andresa';
      var passos,nota='';
      if(isIOS){
        passos=passo(1,iconeCompartilhar,'Toque na <strong>setinha de compartilhar</strong>, embaixo da tela')
          +passo(2,iconeMais,'Procure <strong>“Adicionar à Tela de Início”</strong>')
          +passo(3,'<img src="../pwa/logo-icone-v2-192.svg" alt="" width="34" height="34" style="border-radius:8px;display:block">','Toque em <strong>Adicionar</strong>. Pronto!');
        nota='Se “Adicionar à Tela de Início” não aparecer, abra este link no Safari e repita os passos.';
      }else if(deferred){
        passos=passo(1,iconeBaixar,'Toque em <strong>Instalar</strong>, aqui embaixo')
          +passo(2,iconeMais,'Confirme em <strong>Instalar</strong> na janelinha')
          +passo(3,'<img src="../pwa/logo-icone-v2-192.svg" alt="" width="34" height="34" style="border-radius:8px;display:block">','Pronto! O ícone fica na tela');
      }else{
        passos=passo(1,iconeMenu,'Toque no <strong>menu ⋮</strong>, no canto do Chrome')
          +passo(2,iconeMais,'Procure <strong>“Instalar app”</strong> ou “Adicionar à tela inicial”')
          +passo(3,'<img src="../pwa/logo-icone-v2-192.svg" alt="" width="34" height="34" style="border-radius:8px;display:block">','Toque em <strong>Adicionar</strong>. Pronto!');
      }
      var box=document.createElement('div');box.id='pwa-instalar';
      box.setAttribute('role','dialog');box.setAttribute('aria-label','Guardar na tela de início');
      box.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:99999;max-width:520px;max-height:calc(100dvh - 24px);overflow:auto;margin:0 auto;background:#0e2a4a;color:#fff;border:1px solid #c9a227;border-radius:18px;padding:16px;box-shadow:0 12px 34px rgba(0,0,0,.4);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif';
      box.innerHTML=''
        +'<div style="display:flex;gap:12px;align-items:flex-start">'
        +'<img src="../pwa/logo-icone-v2-192.svg" alt="" width="46" height="46" style="border-radius:11px;flex:0 0 auto">'
        +'<div style="flex:1;min-width:0"><strong style="display:block;font-size:16px;line-height:1.3">Guarde '+nome+' na tela de início</strong>'
        +'<span style="display:block;font-size:13px;line-height:1.45;color:#dbe6f3;margin-top:3px">Fica igual a um aplicativo, com o ícone da logo. Depois é só abrir sempre por lá, sem procurar o link.</span></div>'
        +'<button type="button" data-fechar aria-label="Fechar" style="background:none;border:0;color:#f2d57e;font-size:22px;line-height:1;padding:2px 4px;cursor:pointer">×</button></div>'
        +'<div style="display:flex;gap:8px;margin-top:14px">'+passos+'</div>'
        +(nota?'<div style="font-size:12px;line-height:1.4;color:#b9c9dc;margin-top:10px;text-align:center">'+nota+'</div>':'')
        +(deferred&&!isIOS?'<button type="button" data-instalar style="margin-top:14px;width:100%;background:#c9a227;color:#0e2a4a;border:0;border-radius:11px;padding:12px;font-weight:800;font-size:15px;cursor:pointer">Instalar agora</button>':'')
        +'<button type="button" data-fechar style="margin-top:10px;width:100%;background:none;color:#dbe6f3;border:1px solid rgba(219,230,243,.35);border-radius:11px;padding:10px;font-size:14px;cursor:pointer">Agora não</button>';
      document.body.appendChild(box);
      var fechar=function(){try{localStorage.setItem(key,String(Date.now()));}catch(e){}box.remove();};
      var botoes=box.querySelectorAll('[data-fechar]');
      for(var i=0;i<botoes.length;i++)botoes[i].addEventListener('click',fechar);
      var btn=box.querySelector('[data-instalar]');
      if(btn)btn.addEventListener('click',function(){if(!deferred)return;deferred.prompt();deferred.userChoice.then(function(){deferred=null;fechar();}).catch(function(){});});
    }
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(mostrar,1200);});
    else setTimeout(mostrar,1200);
  }catch(e){}
})();
