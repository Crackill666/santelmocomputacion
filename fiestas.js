// Temporada 2026 en Buenos Aires. El recorrido 3D admite además ?navidad=si o no.
;(()=>{
 const ahora=Date.now()
 const activa=ahora>=Date.parse('2026-12-01T00:00:00-03:00')&&ahora<Date.parse('2027-01-07T00:00:00-03:00')
 if(document.body.dataset.navidad==='auto'){
  document.body.dataset.navidad=activa?'si':'no'
  return
 }
 if(!activa)return
 const saludo=document.createElement('div')
 saludo.className='stc-fiestas'
 saludo.innerHTML='<span>¡Felices Fiestas!</span>'
 document.body.prepend(saludo)
})()
