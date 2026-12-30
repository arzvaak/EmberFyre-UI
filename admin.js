const $=s=>document.querySelector(s)
const paths={Embers:'M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9Z',
 Dashboard:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 Titles:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 Chapters:'M5 2h10l4 4v16H5zM9 10h6m-6 4h6m-6 4h4',
 Calendar:'M3 5h18v16H3zM7 2v6m10-6v6M3 11h18M8 15h1m5 0h1',
 Genres:'M7 3l5 8H2zM3 15h7v7H3zM15 17a4 4 0 1 0 8 0a4 4 0 1 0-8 0',
 Tags:'M3 3h9l10 10-9 9L3 12zM7 7h1v1H7z',
 Users:'M4 21v-2q0-5 6-5t6 5v2M6 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0M18 5q5 3 0 6m0 4q4 0 4 6',
 Reports:'M5 22V3q4-2 8 0t8 0v11q-4 2-8 0t-8 0',
 Published:'M20 12a9 9 0 1 1-5-8M8 11l4 4 9-11',
 Featured:'M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z',
 moon:'M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z',
 sun:'M7 12a5 5 0 1 0 10 0a5 5 0 1 0-10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 bell:'M4 18h16l-2-4V9a6 6 0 0 0-12 0v5zM10 21q2 2 4 0'}
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[k]}"/></svg>`
const today=new Date(),day=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
const after=n=>day(new Date(today.getFullYear(),today.getMonth(),today.getDate()+n))
const names=[0,14,1,16,3,19,2,4,5,6,15,17,18,20,26]
const tiles=[0,8,9,10,11,12,13,0,0,0,0,0,0,0,1,2,3,4,5,6,7,1,2,3,4,0,14]
const demo=JSON.parse(localStorage.adminDemo||'null')||{
 titles:names.map((id,i)=>({id,name:books[id][0],live:i<12,star:i<3})),
 Chapters:[0,14,1,16,3,19].map((id,i)=>({id,name:['A sudden snowfall','The invitation','Overtime','Winter roses','A familiar face','An unexpected guest'][i],number:[31,40,26,198,32,179][i],status:['Scheduled','Draft','Scheduled','Published','Scheduled','Draft'][i],date:after([0,1,2,-1,5,7][i]),time:['18:00','10:00','14:00','09:30','20:00','17:00'][i],body:''})),
 Genres:'Fantasy Drama Romance Josei Action Adult Adventure Mature Smut'.split(' '),
 Tags:['Slow burn','Found family','Magic','Academy','Reincarnation','Royalty','Friends to lovers'],
 Users:[{name:'Snowreader',role:'Admin'},{name:'Willow',role:'Editor'},{name:'Mira',role:'Author'}],
 Reports:['Spoiler in a comment · Kiss and Puck','Duplicate chapter · Salon Delorean','Spam comment · Queen of Revenge']}
let view='Dashboard',filter='All',month=new Date(today.getFullYear(),today.getMonth(),1),focus='',timer
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const selected=(v,s)=>v===s?'selected':''
const dialog=$('dialog')
function modal(title,body,submit,action='Save changes'){
 $('#content').innerHTML=`<h2>${title}</h2><form>${body}<p>Demo workspace · changes stay on this device</p><button class="primary">${action}</button></form>`
 $('#content form').onsubmit=e=>{e.preventDefault();submit(Object.fromEntries(new FormData(e.target)));localStorage.adminDemo=JSON.stringify(demo);dialog.close();render();$('#toast').textContent='Saved on this device';clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',2600)}
 dialog.showModal()
}
function cover(t){if(t.image)return '<img class="cover" src="'+esc(t.image)+'" alt="">';if(t.id>=100)return '<span class="cover placeholder">'+icon("Titles")+"</span>";return `<span class="cover" style="background-position:${tiles[t.id]%4*100/3}% ${Math.floor(tiles[t.id]/4)*100/3}%"></span>`}
function manage(i){
 const v=view,item=demo[v][i]
 if(v==='Users')return modal('Team permissions',`<label>${item.name}<select name="role">${['Admin','Editor','Uploader','Author','Viewer','Reader'].map(r=>`<option ${selected(r,item.role)}>${r}</option>`).join('')}</select></label>`,d=>item.role=d.role)
 if(v==='Reports')return modal('Review report',`<h4>${item}</h4>`,()=>demo.Reports.splice(i,1),'Mark resolved')
 modal(v,`<label>Name<input name="name" required value="${esc(item||'')}"></label>`,d=>demo[v][i??demo[v].length]=d.name)
}
function queue(){
 const list=demo.Chapters.filter(c=>(filter==='All'||filter===c.status)&&(!focus||focus===c.date))
 return `<section class="queue"><div class="row"><h2>${focus?'Releases · '+focus:'Chapter queue'}</h2>${view==='Dashboard'?'<a href="#Chapters">View all →</a>':focus?'<button onclick="focus=\'\';render()">Clear date ×</button>':''}</div>
 <div class="tabs">${['All','Scheduled','Draft','Published'].map(s=>`<button aria-pressed="${s===filter}" onclick="filter='${s}';render()">${s}</button>`).join('')}</div>
 ${list.map(c=>{const t=demo.titles.find(t=>t.id===c.id);return `<button class="line" onclick="editChapter(${demo.Chapters.indexOf(c)})">${cover(t)}<span class="title">${esc(t.name)}<sub>Ch. ${c.number} · ${esc(c.name)}</sub><sub class="mobileDate">${c.date} · ${c.time}</sub></span><span class="pill ${c.status}">${c.status}</span><span class="when">${new Date(c.date+'T12:00').toLocaleDateString('en-US',{month:'short',day:'numeric'})}<sub>${c.time}</sub></span><span class="arrow">›</span></button>`}).join('')||'<p>No chapters here yet.</p>'}</section>`
}
function calendar(){
 const y=month.getFullYear(),m=month.getMonth()
 return `<section class="calendar"><div class="row"><h2>Release calendar</h2>${icon('Calendar')}</div><div class="row"><button aria-label="Previous month" onclick="month.setMonth(month.getMonth()-1);render()">‹</button><b>${month.toLocaleDateString('en-US',{month:'long',year:'numeric'})}</b><button aria-label="Next month" onclick="month.setMonth(month.getMonth()+1);render()">›</button></div>
 <div class="days">${[...'SMTWTFS'].map(d=>'<small>'+d+'</small>').join('')}${'<span></span>'.repeat(month.getDay())}${Array.from({length:new Date(y,m+1,0).getDate()},(_,i)=>{const date=day(new Date(y,m,i+1)),has=demo.Chapters.some(c=>c.date===date&&c.status==='Scheduled');return `<button aria-label="${date}${has?', scheduled release':''}" class="${date===day(today)?'today':''} ${has?'dot':''} ${date===focus?'picked':''}" onclick="pick('${date}')">${i+1}</button>`}).join('')}</div><small>●　Scheduled release</small></section>`
}
function pick(date){focus=date;filter='All';render();$('.queue').scrollIntoView({block:'nearest'})}
function render(){
 const T=demo.titles,R=demo.Reports.length
 $('nav').innerHTML=['Dashboard','Titles','Chapters','Calendar','Genres','Tags','Users','Reports','Embers'].map((v,i)=>`${['WORKSPACE','PUBLISHING','','','','','COMMUNITY',''][i]?'<small>'+['WORKSPACE','PUBLISHING','','','','','COMMUNITY',''][i]+'</small>':''}<a aria-current="${view===v}" href="#${v}">${icon(v)}${v==="Dashboard"?"Overview":v==="Users"?"Users & roles":v}${v==='Reports'&&R?'<b>'+R+'</b>':''}</a>`).join('')
 $('#crumb').textContent=view
 $('#bell').innerHTML=icon('bell')+(R?'<i></i>':'')
 const home=view==='Dashboard'
 const route=location.hash.split('/')[1]
 const current=view==='Titles'&&route&&T.find(t=>t.id===Number(route))
 if(current){$('#crumb').textContent='Titles / Chapters';$('#workspace').innerHTML=chapterPage(current)+'<p class="hint">Design demo · Local changes only</p>';return}
 const hero=`<div class="welcome"><div><small>${today.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'}).toUpperCase()}</small><h1>Publishing overview</h1><p>${demo.Chapters.filter(c=>c.status==='Scheduled').length} scheduled chapters　 ·　 ${R} open reports</p><button class="primary" onclick="editChapter()">＋　New chapter</button> <a href="#Titles" class="shortcut">Manage titles →</a></div><img src="svg/ash-cocoa.svg" alt="Ash sipping cocoa"></div>`
 const stats=`<div class="stats">${[T.length,T.filter(t=>t.live).length,T.filter(t=>t.star).length,demo.Chapters.length,demo.Genres.length,demo.Tags.length].map((n,i)=>{const k=['Titles','Published','Featured','Chapters','Genres','Tags'][i];return `<a href="#${i<3?'Titles':k}${i===1||i===2?'/'+k:''}"><span>${icon(k)}</span><div>${i?'':'Total '}${k}<b>${n}</b></div></a>`}).join('')}</div>`
 const heading=`<div class="row"><h1>${view==='Users'?'Team & permissions':view==='Reports'?'Moderation queue':view}</h1>${['Users','Reports','Embers'].includes(view)?'':`<button class="primary" onclick="${view==='Titles'?'editTitle':view==='Genres'||view==='Tags'?'term':'editChapter'}()">＋ New ${({Titles:'title',Genres:'genre',Tags:'tag'})[view]||'chapter'}</button>`}</div>`
 let body=''
 if(home||view==='Calendar')body=`<div class="layout"><div>${calendar()}<a class="review" href="#Reports"><img src="cocoa.png" alt=""><b>Moderation queue</b><sub>${R} reports to review →</sub></a></div>${queue()}</div>`
 else if(view==='Chapters')body=picker()+queue()
 else if(view==='Titles')body=titlesTable()
 else body=view==='Users'?team():view==='Reports'?reports():view==='Embers'?packs():taxonomy(view)
 $('#workspace').innerHTML=(home?hero+stats:heading)+body+'<p class="hint">Design demo · Local changes only</p>'
}
function go(){
 dialog.close();const [v,f]=location.hash.slice(1).split('/')
 view=['Dashboard','Titles','Chapters','Calendar','Genres','Tags','Users','Reports','Embers'].includes(v)?v:'Dashboard'
 filter=['Published','Featured'].includes(f)?f:'All';focus='';document.body.classList.remove('open');render();scrollTo(0,0)
}
function look(){
 document.body.classList.toggle('night',localStorage.adminMode==='night')
 document.body.classList.toggle('still',localStorage.adminSnow==='off')
 $('#theme').innerHTML=icon(localStorage.adminMode==='night'?'sun':'moon')
 $('#flakes').ariaPressed=localStorage.adminSnow!=='off'
}
$('#theme').onclick=()=>{localStorage.adminMode=localStorage.adminMode==='night'?'day':'night';look()}
$('#flakes').onclick=()=>{localStorage.adminSnow=localStorage.adminSnow==='off'?'on':'off';look()}
$('#menu').onclick=()=>document.body.classList.toggle('open')
$('nav').onclick=()=>document.body.classList.remove('open')
$('#bell').onclick=()=>location.hash='Reports'
window.onhashchange=go
look();go()
