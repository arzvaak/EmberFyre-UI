const $=s=>document.querySelector(s)
const site='https://emberfyre.com'
function book(i,info=''){
 const tile=[0,8,9,10,11,12,13,14,15,11,9,10,12,0,1,2,3,4,5,6,7,1,2,3,4,0,14][i]
 const [title,path]=books[i]
 return `<a class="book" href="#novel/${books.findIndex(b=>b[0]===title)}"><img src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=" style="background-position:${tile%4*100/3}% ${Math.floor(tile/4)*100/3}%" alt=""><div>${title}<sub>${info}</sub></div></a>`
}
function shelf(title,sort,start,counts){
 const rows= start===13
 $('#shelves').innerHTML+=`<div class="trees"><h2>${title}</h2></div><section><h2><a href="#browse/${sort}">View all →</a></h2><div class="${rows?'rows':'grid'}">${counts.map((n,i)=>book(start+i,n+' chapters')).join('')}</div></section>`
}
shelf('Recent Updates','latest_updated',13,[30,39,92,197,129,65,178,20])
shelf('Popular Novels','popularity',1,[25,30,31,9,75,10])
shelf('Newly Added','newest',21,[39,92,197,129,30,7])
document.querySelectorAll('a[href^="/"]').forEach(a=>a.href=site+a.getAttribute('href'))
$('#menu').onclick=()=>$('#links').classList.toggle('open')
$('#links').onclick=()=>$('#links').classList.remove('open')
const input=$('input')
input.oninput=()=>$('#results').innerHTML=books.slice(0,27).map(([name],i)=>(i<7||i>=13)&&name.toLowerCase().includes(input.value.trim().toLowerCase())&&books.findIndex(b=>b[0]===name)===i?book(i):'').join('')||'No matching novels on this page.'
$('#search').onclick=()=>{input.value='';input.oninput();$('dialog').showModal();input.focus()}
for(let i=0;i<95;i++){
 let f=document.createElement('i')
 f.style.cssText=`left:${Math.random()*97}%;animation-duration:${9+Math.random()*20}s;animation-delay:-${Math.random()*30}s;opacity:${.25+Math.random()*.6};width:${1+Math.random()*4}px`
 $('#weather').append(f)
}
function motion(on){
 document.body.classList.toggle('still',!on)
 $('#snow').setAttribute('aria-pressed',on)
}
motion(!matchMedia('(prefers-reduced-motion: reduce)').matches)
$('#snow').onclick=()=>motion(document.body.classList.contains('still'))
