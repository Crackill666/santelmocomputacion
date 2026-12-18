(() => {
  "use strict";
  if (location.origin !== "https://santelmocomputacion.com.ar" ||
      !["/","/index.html","/catalogo","/novedades"].includes(location.pathname)) return;
  const detail = document.querySelector("#detail");
  const footer = document.querySelector("#retiro");
  if (!detail || !footer || navigator.globalPrivacyControl || navigator.doNotTrack === "1") return;
  const key = "stc-medicion-v1";
  let choice = "";
  try { choice = localStorage.getItem(key) || ""; } catch { return; }
  const ids = new Set(["skullcandy-method-active","skullcandy-jib-bluetooth","skullcandy-jib-active-ipx4","skullcandy-riff-blanco","skullcandy-riff-gray-miami","auricular-inalambrico-traductor-idiomas-m113","auricular-inalambrico-traductor-idiomas-yyk-q65","pendrive-lexar-s80-128gb","pendrive-lexar-s60-64gb","pendrive-sandisk-cruzer-blade-64gb","pendrive-lexar-v40-64gb","mochila-targus-intellect-15-6-16l","mochila-targus-intellect-essential-15-6","mochila-targus-intellect-essential-carga-superior","mouse-logitech-m317c-chirpy-bird","mouse-logitech-m240-bluetooth","mouse-logitech-m317c-floral","mouse-logitech-m317c-golden-garden","mouse-targus-mini","mouse-targus-w839","alpinestar-remera-linea-combo-tee-talle-m","gopro-bolsa-de-soportes-diversos","gopro-carcasa-para-muneca","gopro-soportes-removibles","soporte-tv","soporte-celular-moto-bici-wa1","aspiradora-solpadora-aire-portatil-hogar-auto","cable-belkin-usd-to-microusb","cable-de-datos-carga-usb-a-to-type-c-oculus","cable-hdmi-1-8-metros-ob80","cable-hdmi-3-0-metros-ob80","cable-hdmi-3-0-metros-ob90","cable-hdmi-1-8-metros-ob360","cable-hdmi-3-0-metros-ob360","Cable carga-datos USB to Type C","cable-datos-carga-soporte","cable-carga-con-luz","estuche-multicable","mini-teclado-plegable","smartwatch-inteligente-h59","smartwatch-tank-m1","mochila-targus-intellect-advanced-15-6","mochila-targus-intellect-advanced-nuevomodelo","mochila-targus-sport-15-6","mochila-targus-ascend-16","mochila-targus-geolite-essential-15-16","mochila-targus-geolite-advanced-ecosmart-16","teclado-plegable-ergo","mochila-targus-city-16-negro","mochila-targus-classic-negra-16","mouse-logitech-m170-negro","teclado-logitech-k250-inalambrico-negro","teclado-logitech-k270-espanol-negro","mochila-targus-terra-ecosmart-15-16","mochila-targus-avila-15-16","funda-targus-intellect-pocket-negra-16","funda-targus-puffer-negra","funda-targus-puffer-azul","cargador-de-auto-targus-dual","cargador-de-auto-blanco","funda-targus-chromatic-15-16-celeste","funda-targus-chromatic-15-16-gris","memoria-sandisk-ultra-32gb-clase-10","memoria-sandisk-ultra-64gb-clase-10","pendrive-sandisk-cruzer-glide-3-0-32gb"]);
  let active = false, last = "", viewed = false;
  const origin = () => {
    if (!document.referrer) return "direct";
    try {
      const h = new URL(document.referrer).hostname;
      for (const [domain,source] of [["instagram.com","instagram"],["facebook.com","facebook"],
        ["tiktok.com","tiktok"],["google.com","google"],["google.com.ar","google"]])
        if (h === domain || h.endsWith("."+domain)) return source;
    } catch {}
    return "other";
  };
  function send(event,value) {
    if (!active) return;
    fetch("/sistemaGestion/estadisticas",{
      method:"POST",credentials:"omit",referrerPolicy:"no-referrer",redirect:"error",
      headers:{"Content-Type":"application/json"},body:JSON.stringify([event,value]),keepalive:true
    }).catch(()=>{});
  }
  function readProduct() {
    if (!active || !detail.open || !location.hash.startsWith("#producto/")) { last=""; return; }
    let id;
    try { id=decodeURIComponent(location.hash.slice(10)); } catch { return; }
    if (!ids.has(id)) return;
    const action=detail.querySelector("form.pedido")?"begin_checkout":"view_item";
    if (last===action+":"+id) return;
    last=action+":"+id;
    send(action,id);
  }
  const observer=new MutationObserver(readProduct);
  function enable(on) {
    active=on;
    observer.disconnect();
    if (!on) return;
    if (!viewed) {send("page_view",origin());viewed=true;}
    observer.observe(detail,{childList:true,attributes:true,attributeFilter:["open"]});
    readProduct();
  }
  const panel=document.createElement("aside");
  panel.setAttribute("aria-label","Estadísticas opcionales");
  panel.style.cssText="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 14px;box-sizing:border-box;padding:6px 12px;background:#eef5ff;color:#142e50;font:13px/1.4 system-ui;text-align:center";
  const info=document.createElement("details");
  const title=document.createElement("summary");
  title.style.cssText="cursor:pointer;font:inherit;color:inherit;padding:0";
  title.textContent="¿Aceptás estadísticas con Google Analytics?";
  const copy=document.createElement("div");
  copy.style.cssText="max-width:420px;margin:6px auto;text-align:left";
  copy.textContent="Si aceptás, contamos visitas por canal, productos vistos e inicios de compra. Solo enviamos recuentos a Google Analytics, sin tu IP, datos de contacto ni identificadores personales. Guardamos tu elección en este navegador. Podés cambiarla al pie de la página.";
  info.append(title,copy);
  panel.append(info);
  const actions=document.createElement("div");
  actions.style.cssText="display:flex;gap:8px";
  panel.append(actions);
  for (const [label,val] of [["Rechazar","no"],["Aceptar","yes"]]) {
    const button=document.createElement("button");
    button.type="button";
    button.textContent=label;
    button.style.cssText="flex:1;background:white;color:#143c70;border:1px solid #adc5e3;padding:7px 14px;border-radius:18px;cursor:pointer;font:600 13px system-ui";
    button.onclick=()=>{
      try { localStorage.setItem(key,val); } catch {}
      panel.remove();
      enable(val==="yes");
    };
    actions.append(button);
  }
  const edit=document.createElement("button");
  edit.type="button";
  edit.textContent="Preferencias de estadísticas";
  edit.style.cssText="font:inherit;text-decoration:underline;cursor:pointer;background:none;color:inherit;border:0";
  edit.onclick=()=>{info.open=true;footer.before(panel);panel.scrollIntoView({block:"nearest"});title.focus({preventScroll:true});};
  footer.append(edit);
  window.addEventListener("storage",e=>{if(e.key===key || e.key===null) {
    panel.remove();
    enable(e.newValue==="yes");
  }});
  if (choice==="yes") enable(true);
  else if (choice!=="no") document.querySelector("main")?.before(panel);
})();
