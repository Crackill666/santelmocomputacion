document.querySelector('#form').addEventListener('submit',event=>{
 event.preventDefault()
 const q=document.querySelector('#query').value.trim()
 location.assign(q?'/#buscar?q='+encodeURIComponent(q):'/#catalogo')
})
for(const a of document.querySelectorAll('a[href^="https://wa.me/"]')){
 a.addEventListener('click',()=>{if(typeof window.fbq==='function')window.fbq('track','Lead')})
}
