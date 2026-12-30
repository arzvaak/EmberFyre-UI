const fs=require('fs')
fs.mkdirSync('svg',{recursive:true})
function svg(name,content,view='0 0 300 300'){
fs.writeFileSync('svg/'+name+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}"><style>
@keyframes pulse{50%{opacity:.38}}@keyframes curl{50%{transform:scale(.87,1.12) skewX(-5deg)}}@keyframes spin{to{transform:rotate(360deg)}}@keyframes blink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.06)}}@keyframes rise{from{opacity:0}35%{opacity:1}to{transform:translate(6px,-27px);opacity:0}}
.flare,.blink{transform-box:fill-box;transform-origin:center bottom;animation:curl 1.4s ease-in-out infinite alternate}.blink{transform-origin:center;animation:blink 5s infinite}.tw{animation:pulse 2s infinite}.orbit{transform-origin:150px 150px;animation:spin 60s linear infinite}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>${content}</svg>`)
}
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const gold='#ffe7a2'
const grad=(id,...colors)=>`<linearGradient id="${id}" x2=".4" y2="1">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`
const star='<path d="M0-13Q1-1 9 0Q1 1 0 13Q-1 1-9 0Q-1-1 0-13" fill="#fffde2"/>'
const snow=`<g stroke="#e5ffff" fill="none" stroke-width="2" stroke-linecap="round">${repeat(6,i=>`<path transform="rotate(${60*i})" d="M0 0V-22M-5-17L0-12L5-17M-3-21L0-18L3-21"/>`)}</g>`
const flame=`<g class="flare"><path fill="url(#fire)" stroke="#ffe49d" d="M0 0C-17-2-20-17-12-30Q-11-21-7-20C-12-37 5-38 0-55C16-43 5-30 12-25L16-33Q24-5 0 0"/><path fill="#fff9bc" d="M0-2Q-11-9-3-22L-2-15Q5-20 3-32Q16-10 0-2"/></g>`
const shard=`<path fill="url(#gem)" stroke="white" d="M0 2L-10-26L0-49L10-25Z"/><path fill="white" opacity=".7" d="M0-49V0L-5-24Z"/><path fill="#3c5db3" opacity=".7" d="M0 0L10-25L0-19Z"/>`
const defs=grad('fire','#ff472d','#ff8624','#ffe87f')+grad('gem','#f4ffff','#87eaff','#398bde','#9379ff')
const place=(deg,r,s,inside)=>`<g transform="rotate(${deg} 150 150) translate(150 ${150-r}) scale(${s})">${inside}</g>`
;['frost','bonfire','moon','eclipse'].forEach((key,k)=>{
const [a,b,c]=[['#defaff','#56ceff','#295ccc'],['#ffed99','#ff912b','#a72a1a'],['#ffefc3','#ddafff','#7043ad'],['#b4fbff','#f5ae5d','#bd432b']][k]
let body=`<defs>${defs}${grad('rim',a,c,b,a,c,b,a)}<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter></defs>
<circle cx="150" cy="150" r="99" fill="none" stroke="${b}" stroke-width="12" filter="url(#glow)"/>
<circle cx="150" cy="150" r="99" fill="none" stroke="url(#rim)" stroke-width="10"/>
<circle cx="150" cy="150" r="94" fill="none" stroke="${a}" stroke-width="2"/>
<circle cx="150" cy="150" r="111" fill="none" stroke="${a}"/>
<g class="orbit">${repeat(36,i=>place(i*10,106,i%3?.2:.64,star))}</g>`
for(let side of [1,-1]){
body+=`<g transform="translate(${side===1?0:300} 0) scale(${side} 1)">`
const ice=k===0||k===3&&side===1
const fire=k===1||k===3&&side===-1
if(ice)body+=repeat(13,i=>place(21+i*11.7,98,[.44,.75,.38,.92,.55][i%5],shard))+place(63,111,.84,snow)+place(137,112,.73,snow)
if(fire)body+=repeat(8,i=>place(42+i*16,101,.47+i*.052,`<g transform="rotate(40)">${flame}</g>`))
if(k===2)body+=repeat(11,i=>place(37+i*12,101,.8,`<path d="M0 0Q-1-22 31-30Q19-1 0 0" stroke="${gold}" fill="url(#rim)"/><path d="M1-1L26-25" stroke="white"/>`))+place(104,119,.92,shard)
body+=repeat(13,i=>place(15+i*13,120+(i*7)%21,.3+i%3*.15,`<g style="animation:rise ${2+i%3}s -${i*.31}s infinite"><circle r="4" fill="${a}"/>${i%2?star:''}</g>`))+'</g>'
}
body+=place(0,108,1,k===2?`<path fill="${gold}" d="M18-20A26 26 0 1 0 18 20A22 22 0 0 1 18-20"/>${star}`:k===1?`<g transform="translate(0 12) scale(.91)">${flame}</g>`:snow)
body+=place(180,107,.8,`<path fill="url(#rim)" stroke="${gold}" stroke-width="2" d="M0-28L19 0L0 21L-19 0Z"/>${star}`)
svg(key,body)
})
svg('snowflake',`<g transform="translate(150 150) scale(6)">${snow}</g>`)
svg('spark',`<g transform="translate(150 150) scale(11)">${star}</g>`)
svg('ash',`<defs>${defs}${grad('fur','#ffffff','#dcf5ff','#99bfe9')}${grad('scarf','#ffbd62','#f46935','#b53729')}</defs>
<ellipse cx="150" cy="267" rx="129" ry="15" fill="#24395a" opacity=".2"/>
<g stroke="#243958" stroke-width="4" stroke-linejoin="round" fill="url(#fur)">
<path d="M191 255Q278 288 286 198Q278 216 266 218Q298 181 270 126Q267 172 216 178Q179 184 191 255"/>
<path fill="#809fcd" d="M214 245Q251 241 266 218L245 224L251 206Q216 220 214 245"/>
<ellipse cx="141" cy="208" rx="73" ry="62"/>
<path fill="url(#scarf)" d="M189 170Q220 234 264 224L251 253Q197 250 179 198Z"/>
<rect x="61" y="155" width="164" height="42" rx="21" fill="url(#scarf)"/>
<path d="M53 110Q26 67 40 17Q84 29 105 64Q147 53 174 64Q206 26 244 17Q255 76 230 110L249 141L233 139Q224 180 142 180Q55 181 48 139L32 142Z"/>
<path fill="#f3b7ac" stroke="none" d="M59 92Q45 70 49 34L87 73ZM197 72L234 34Q237 65 222 93Z"/>
<path fill="white" stroke="none" d="M55 132Q87 114 116 143Q141 124 164 143Q189 115 228 132Q212 176 141 176Q70 174 55 132"/>
<g class="blink" fill="#15335d">${[95,187].map(x=>`<ellipse cx="${x}" cy="119" rx="12" ry="17"/><circle cx="${x-3}" cy="112" r="5" fill="white" stroke="none"/>`).join('')}</g>
<path fill="#273960" d="M134 140Q141 136 148 140L141 146Z"/><path d="M127 149Q134 157 141 146Q148 157 155 149" fill="none"/>
<path fill="#ffada4" stroke="none" d="M66 141a12 6 0 1 0 24 0a12 6 0 1 0-24 0M193 141a12 6 0 1 0 24 0a12 6 0 1 0-24 0"/>
<g transform="translate(207 79) scale(.85)"><circle r="23" fill="#599bd6"/>${snow}</g>
<path fill="#254675" d="M141 222Q113 202 54 204L65 260Q107 257 141 275Q175 257 217 260L228 204Q169 202 141 222Z"/>
<path stroke="#ffe2a5" fill="none" d="M141 224V268M71 213L79 249L112 254M211 213L203 249L170 254"/>
<ellipse cx="62" cy="223" rx="16" ry="19"/><ellipse cx="220" cy="223" rx="16" ry="19"/>
</g><g transform="translate(141 257) scale(.57)">${flame}</g>`)
svg('shelf',`${grad('wood','#f0bf86','#8d543e','#44273a','#70443a')}<path d="M0 0H1200L1184 19H16Z" fill="url(#wood)"/><path d="M5 4H1195" stroke="#ffdf9e"/>`,'0 0 1200 20')
svg('garland',`<defs>${grad('light','#fffaec','#ffcd76','#fa7a27')}</defs>${repeat(4,i=>`<g transform="translate(${i*300})"><path d="M0 0Q150 94 300 0" fill="none" stroke="#aa865b" stroke-width="2"/>${repeat(7,j=>{let x=(j+.5)/7;return `<g transform="translate(${x*300} ${188*x*(1-x)})"><path d="M0 0V9" stroke="#80623d"/><circle cy="13" r="15" fill="#ffc66a" opacity=".12"/><ellipse cy="13" rx="4" ry="7" fill="url(#light)" class="tw" style="animation-delay:-${x*2}s"/></g>`})}</g>`)}`,'0 0 1200 80')
const icon=(name,shape)=>svg(name,`<g fill="none" stroke="#d9eeff" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${shape}</g>`,'0 0 24 24')
icon('settings','<circle cx="12" cy="12" r="3"/><path d="M9 2L8 5L5 5L2 10L4 12L2 15L5 20L9 19L10 22H15L16 19L19 19L22 14L20 12L22 9L19 4L15 5L14 2Z"/>')
icon('search','<circle cx="10" cy="10" r="7.5"/><path d="M16 16l6 6"/>')
icon('menu','<path d="M3 5H21M3 12H21M3 19H21"/>')
svg('button',`${grad('btn','#ffdfae','#fbb276')}<rect x="1" y="1" width="238" height="50" rx="25" fill="url(#btn)" stroke="#ffedca" stroke-width="2"/>${place(0,0,1,'')}<g transform="translate(22 26) scale(.6)">${star}</g><g transform="translate(218 26) scale(.6)">${star}</g>`,'0 0 240 52')
const embed=(f,i,x,y,w)=>fs.readFileSync('svg/'+f+'.svg','utf8').replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${w}" `).replace(/id="(\w+)"/g,'id="x'+i+'$1"').replace(/url\(#/g,'url(#x'+i)
svg('collection',`<rect width="1280" height="390" rx="28" fill="#0c1f3c"/>${['frost','bonfire','moon','eclipse'].map((f,i)=>`<g transform="translate(${i*320} 0)"><circle cx="160" cy="160" r="96" fill="#31547c"/>${embed('ash',i+4,68,68,184)}${embed(f,i,10,10,300)}<text x="160" y="342" font-family="Georgia" font-size="25" fill="#ffedcc" text-anchor="middle">${['Glacier Crown','Phoenix Fire','Moonlit Wings','Frostfire'][i]}</text></g>`).join('')}`,'0 0 1280 390')
