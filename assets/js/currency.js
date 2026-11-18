(function(){
  const STATE = {
    rate: null,
    updatedAt: null,
    error: null,
    listeners: new Set(),
    started: false,
    timer: null,
  };

  function fmtARS(n){
    try{
      const num = new Intl.NumberFormat("es-AR", { minimumFractionDigits:2, maximumFractionDigits:2 }).format(Number(n||0));
      return `$ARS ${num}`;
    }catch(e){
      return `$ARS ${Math.round(Number(n||0))}`;
    }
  }

  function fmtUSD(n){
    try{
      const num = new Intl.NumberFormat("es-AR", { minimumFractionDigits:2, maximumFractionDigits:2 }).format(Number(n||0));
      return `USD ${num}`;
    }catch(e){
      const v = Number(n||0);
      const s = (Number.isFinite(v) ? v : 0).toFixed(2).replace(".", ",");
      return `USD ${s}`;
    }
  }

  function fmtTime(ts){
    if(!ts) return "";
    try{
      return new Date(ts).toLocaleString("es-AR", { hour12:false });
    }catch(_){
      return String(ts);
    }
  }

  function notify(){
    STATE.listeners.forEach(fn=>{
      try{ fn({ ...STATE }); }catch(_){}
    });
  }

  async function fetchRate(){
    // MonedAPI: cotizacion de billetes del Banco Nacion, lado vendedor.
    const url = "https://monedapi.ar/api/v2/usd/bna";
    const controller = new AbortController();
    const timeout = setTimeout(()=> controller.abort(), 12_000);
    try{
      const res = await fetch(url, { cache: "no-store", signal: controller.signal });
      if(!res.ok) throw new Error("HTTP " + res.status);
      const json = await res.json();
      const rate = Number(json.sell);
      const updatedAt = Date.parse(json.lastScrapedAt || json.updatedAt);
      if(json.currency !== "USD" || json.origin !== "BNA" || !Number.isFinite(rate) || rate <= 0 || !Number.isFinite(updatedAt)){
        throw new Error("Cotizacion Banco Nacion invalida");
      }
      STATE.rate = rate;
      STATE.updatedAt = updatedAt;
      STATE.error = null;
      notify();
      return rate;
    }catch(err){
      STATE.error = String(err && err.message ? err.message : err);
      // keep previous rate if any; UI will decide what to show
      notify();
      return null;
    }finally{
      clearTimeout(timeout);
    }
  }

  function startAutoRefresh({ intervalMs = 60_000 } = {}){
    if(STATE.started) return;
    STATE.started = true;
    fetchRate();
    STATE.timer = setInterval(fetchRate, intervalMs);
  }

  function subscribe(fn){
    STATE.listeners.add(fn);
    fn({ ...STATE });
    return () => STATE.listeners.delete(fn);
  }

  function usdToArs(usd){
    if(!STATE.rate || !Number.isFinite(usd)) return null;
    return usd * STATE.rate;
  }

  function getState(){
    return { ...STATE };
  }

  function mountBadge({ el, textEl, metaEl }){
    if(!el) return;
    el.style.display = "";
    subscribe((s)=>{
      if(!s.rate){
        if(textEl) textEl.textContent = "Dólar BNA: —";
        if(metaEl) metaEl.textContent = s.error ? `No se pudo actualizar` : "";
        el.title = s.error ? "No se pudo consultar el dólar venta del Banco Nación" : "Consultando dólar venta del Banco Nación";
        el.classList.add("is-error");
        return;
      }
      el.classList.toggle("is-error", Boolean(s.error));
      if(textEl) textEl.textContent = `Dólar BNA: ${fmtARS(s.rate).replace("$ARS", "$")}`;
      if(metaEl) metaEl.textContent = s.error ? "No se pudo actualizar" : "";
      el.title = `Banco Nación · Dólar billete venta · Fuente: MonedAPI · Actualizado: ${fmtTime(s.updatedAt)}${s.error ? " · No se pudo actualizar; se conserva la última cotización" : ""}`;
    });
  }

  window.Currency = { startAutoRefresh, subscribe, usdToArs, fmtARS, fmtUSD, fmtTime, getState, mountBadge };
})();
