(function(){
  // Gestión admite hasta 100 códigos y 4096 bytes por consulta.
  function stockBatches(products){
    const encoder = new TextEncoder();
    const batches = [];
    let skus = [];
    const ids = new Set(products.map(p => p.id));
    for(const id of ids){
      if(typeof id !== "string" || !id || id.length > 160 || id.trim() !== id) continue;
      if(skus.length === 100 || encoder.encode(JSON.stringify({ skus: [...skus, id] })).length > 4096){
        batches.push(skus);
        skus = [];
      }
      skus.push(id);
    }
    if(skus.length) batches.push(skus);
    return batches;
  }

  async function syncStock(products){
    const available = new Map();
    // Gestión está publicada únicamente en el dominio sin www.
    const www = window.location?.origin === "https://www.santelmocomputacion.com.ar";
    const base = www ? "https://santelmocomputacion.com.ar" : "";
    for(const skus of stockBatches(products)){
      try{
        const res = await fetch(base + "/sistemaGestion/api/checkout/stock", {
          method:"POST", mode:www ? "cors" : "same-origin", credentials:"omit", redirect:"error", cache:"no-store",
          headers:{ "Content-Type":"application/json" },
          body:JSON.stringify({ skus }), signal:AbortSignal.timeout(6000)
        });
        if(!res.ok) continue;
        const { stock } = await res.json();
        if(!stock || typeof stock !== "object" || Array.isArray(stock)) continue;
        for(const sku of skus){
          if(Object.hasOwn(stock, sku) && Number.isSafeInteger(stock[sku]) && stock[sku] >= 0){
            available.set(sku, stock[sku]);
          }
        }
      }catch{
        // El catálogo sigue visible. Sólo se puede comprar con disponibilidad confirmada.
      }
    }
    return products.map(p => available.has(p.id)
      ? { ...p, stock:available.get(p.id) }
      : { ...p, stock:0, stockUnconfirmed:true });
  }

  async function loadProducts(){
    const res = await fetch("./assets/data/products.json", { cache:"no-store" });
    if(!res.ok) throw new Error("No se pudo cargar products.json");
    const data = await res.json();
    if(window.STORE_CONFIG?.syncStock === true && Array.isArray(data.products)){
      return { ...data, products:await syncStock(data.products) };
    }
    return data;
  }

  function groupBy(arr, key){
    const out = new Map();
    for(const item of arr){
      const k = item[key];
      if(!out.has(k)) out.set(k, []);
      out.get(k).push(item);
    }
    return out;
  }

  function hasStock(product){
    return !product.stockUnconfirmed && Number.isSafeInteger(product.stock) && product.stock > 0;
  }

  function stockText(product){
    if(window.STORE_CONFIG?.syncStock !== true || product.stockUnconfirmed) return "Consultar stock";
    return hasStock(product) ? "\u2714\uFE0F Disponible ahora" : "Sin stock";
  }

  window.StoreData = { loadProducts, groupBy, hasStock, stockText };
})();
