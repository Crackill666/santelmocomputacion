if(location.origin==='https://www.santelmocomputacion.com.ar'){
 const url=new URL(location.href)
 url.hostname='santelmocomputacion.com.ar'
 location.replace(url.href)
}else if(/^\/(catalogo|novedades)(?:\.html)?\/?$/.test(location.pathname)&&!location.hash){
 history.replaceState(null,'','/#'+(location.pathname.startsWith('/catalogo')?'catalogo':'novedades'))
}
