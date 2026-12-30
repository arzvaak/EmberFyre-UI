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
const moods=['reading','cocoa','sleep','cheer']
function ash(m){
const asleep=m==='sleep',happy=m==='cheer',sip=m==='cocoa'
const pair=fn=>[0,1].map(i=>`<g transform="${i?'translate(300) scale(-1 1)':''}">${fn(i)}</g>`).join('')
return `<defs>${grad('h','#fafaff','#c0edff','#81b7ed','#7887d5')}${grad('iris','#292052','#4d54a4','#4cf0ff')}${grad('pink','#ffd4da','#f46181','#bb3258')}${grad('b','#627aca','#223768')}</defs>
<style>
@keyframes breathe{to{transform:translateY(4px) rotate(2deg)}}
@keyframes leap{0%,70%,100%{transform:translateY(0)}15%,45%{transform:translateY(-18px)}30%,60%{transform:translateY(3px)}}
@keyframes sip{0%,18%,95%,100%{transform:translateY(0)}40%,70%{transform:translateY(-31px) rotate(7deg)}}
@keyframes turn{0%,34%{transform:scaleX(1) skewY(0)}52%{transform:scaleX(.06) skewY(-36deg)}72%,100%{transform:scaleX(-1) skewY(0)}}
@keyframes nod{to{transform:translateY(8px) rotate(-6deg)}}
@keyframes wave{to{transform:rotate(18deg)}}
@keyframes steam{to{transform:translate(6px,-19px);opacity:0}}
.head{transform-origin:150px 165px;animation:${asleep?'nod 2.6s':'breathe 1.9s'} ease-in-out alternate infinite}
.cup{transform-origin:150px 207px;animation:sip 5s infinite}
.paper{transform-origin:150px 221px;animation:turn 3.4s infinite}
.joy{animation:leap 2s infinite}.arm{transform-origin:101px 206px;animation:wave .46s ease-in-out infinite alternate}
</style>
<ellipse cx="150" cy="276" rx="91" ry="10" fill="#172c54" opacity=".18"/>
<g stroke="#43365f" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round" class="${happy?'joy':''}">
${pair(()=>`<path fill="url(#h)" d="M81 67Q18 102 46 171Q51 194 17 197Q29 213 51 206Q39 227 20 218Q69 255 90 206Q119 174 81 67Z"/>
<path fill="#3f4678" d="M101 240Q82 280 124 278Q141 277 137 244Z"/><path fill="white" d="M97 250Q109 258 133 256L132 267L97 263Z"/>`)}
<path fill="url(#b)" d="M99 163Q74 204 67 239Q150 273 233 239L201 163Z"/>
<path fill="white" d="M68 231Q150 264 232 231L237 243Q150 278 63 243Z"/>
<g class="head">
${pair(()=>`<circle cx="62" cy="73" r="43" fill="url(#h)"/><path stroke="#fff" stroke-width="7" fill="none" d="M34 67Q37 49 53 46"/>`)}
<path fill="url(#h)" d="M46 124Q34 26 144 25Q257 17 255 125L244 165Q222 199 152 189Q55 199 46 124"/>
<ellipse cx="150" cy="126" rx="92" ry="66" fill="#ffeadf"/>
${pair(()=>`<ellipse cx="89" cy="159" rx="17" ry="9" fill="#ff99a5" opacity=".78" stroke="none"/>
<path stroke="#fff4f4" d="M82 155L80 159M89 155L87 159"/>
${asleep||happy?`<path stroke-width="5" d="M88 140Q105 ${happy?113:159} 122 140" fill="none"/>`:`<g class="blink"><ellipse fill="url(#iris)" cx="106" cy="137" rx="18" ry="22"/><path stroke-width="6" fill="none" d="M82 114Q86 120 94 119Q115 109 123 129"/>
<circle cx="99" cy="128" r="8" stroke="none" fill="white"/><circle cx="115" cy="142" r="4" fill="white" stroke="none"/><path d="M99 151Q106 156 111 153" stroke="#baffff"/></g>`}`)}
${happy?'<path fill="#f88497" d="M135 155Q150 159 165 155Q150 190 135 155Z"/>':asleep||sip?'<ellipse cx="150" cy="160" rx="5" ry="4" fill="#ec8c96"/>':'<path fill="none" d="M139 158Q144 166 150 159Q156 166 161 158"/>'}
<path fill="url(#h)" d="M46 141Q25 29 144 25Q265 18 254 145L230 184Q242 123 210 91L213 107Q177 101 163 72Q165 104 119 112L130 89Q119 106 84 107L88 91Q63 119 69 178Z"/>
<path fill="none" stroke="#fff" stroke-width="9" opacity=".82" d="M79 76Q93 60 110 57M128 52L135 51M179 51L193 57"/>
<path fill="url(#h)" d="M138 29Q147 4 174 20Q153 17 153 28"/>
${pair(()=>`<path fill="url(#pink)" d="M62 95Q23 104 23 76Q22 57 58 76Q57 39 78 54L85 82Z"/><circle cx="58" cy="88" r="16" fill="#ffb65c"/><g transform="translate(58 88) scale(.67)">${snow}</g>`)}
</g>
<path fill="url(#pink)" d="M89 181Q150 205 211 181L216 201Q152 229 84 201Z"/>
${happy?pair(()=>`<g class="arm"><path fill="url(#b)" d="M100 191L62 155L43 176L84 223"/><circle cx="49" cy="159" r="18" fill="#fffafa"/></g>`):sip?`<g class="cup">
<path d="M183 205Q224 190 213 215Q211 227 182 227" stroke="#fff" stroke-width="10" fill="none"/>
<path fill="url(#pink)" d="M104 193H196Q198 252 150 250Q103 252 104 193"/>
<ellipse cx="150" cy="193" rx="46" ry="8" fill="#743734" stroke="white"/><g transform="translate(150 221) scale(.86)">${snow}</g>
${pair(()=>'<circle cx="106" cy="223" r="14" fill="#fff6eb"/><path d="M138 185Q125 175 139 164" stroke="white" opacity=".75" fill="none" style="animation:steam 2s infinite"/>')}</g>`:`<path fill="#2f4f90" d="M150 218Q107 197 70 201L76 254Q122 250 150 266Q178 250 224 254L230 201Q189 197 150 218Z"/>
${pair(()=>'<path fill="#ffefcc" d="M149 218Q115 194 79 196L84 238Q121 238 149 257Z"/><path d="M95 208L129 216M95 217L130 225" stroke="#deb784"/>')}
<path class="${asleep?'stillpage':'paper'}" fill="#fff8e3" stroke="#e5b781" d="M150 217Q177 188 215 191L209 235Q174 232 150 257Z"/>
${pair(()=>'<circle cx="79" cy="228" r="14" fill="#fff8eb"/>')}`}
</g>
${asleep?repeat(3,i=>`<text x="${236+i*14}" y="${83-i*16}" fill="#fff" stroke="#647abb" stroke-width=".9" font-size="${17+i*6}" font-weight="bold" style="animation:rise 3s -${i}s infinite">Z</text>`):happy?repeat(12,i=>place(i*30,136,.66,`<g class="tw">${star}</g>`)):''}`}
moods.forEach(m=>svg('ash-'+m,ash(m)))
const girl=ash('reading')
svg('ash',girl)
const keys=['frost','bonfire','moon','eclipse','starlight','hearth','aurora']
const labels=['Glacier Crown','Phoenix Fire','Moonlit Wings','Frostfire','Ash • Stargazer','Ash • Hearthkeeper','Ash • Aurora']
keys.forEach((key,k)=>{
const color=['#9ef5ff','#ff9e45','#d7a8ff','#ffbf78','#f8b3de','#ff974f','#62ffe1'][k]
let outer='',inner=''
for(let side of [1,-1]){
const ice=k===0||k===3&&side===1||k===6
const hot=k===1||k===3&&side===-1||k===5
outer+=`<g transform="translate(${side===1?0:300} 0) scale(${side} 1)">`
if(ice)outer+=repeat(11,i=>place(13+i*14,97,[1.1,1.65,.89,1.9,1.25,1.7,.98,1.4,.8,.62,.7][i],shard))
if(hot)outer+=repeat(12,i=>place(16+i*12,97,[1.3,.91,1.55,.86,1.36,1.1][i%6],`<g transform="rotate(${i*6})">${flame}</g>`))
if(!hot&&!ice||k===6)outer+=`<g class="wing">${repeat(7,i=>`<g transform="rotate(${i*14-9} 247 145)"><path d="M237 159Q240 116 275 110Q318 99 338 60Q332 147 237 159" fill="url(#feather)" stroke="#fff3ce" stroke-width="2"/><path d="M249 150Q295 122 318 102" stroke="#fff" fill="none"/></g>`)}</g>`
outer+=repeat(20,i=>place(8+i*8,128+(i*43)%56,.27+i%4*.18,`<g style="animation:rise ${2+i%4}s -${i*.28}s infinite">${star}</g>`))+'</g>'
inner+=repeat(7,i=>place(side*(12+i*23),104,.72,`<path d="M-18 0Q0-22 18 0Q0 19-18 0" fill="url(#feather)" stroke="#ffeda1"/><circle r="5" fill="white"/>`))
}
const crown=k===2||k===4?`<path fill="${gold}" d="M19-28A31 31 0 1 0 19 28A27 27 0 0 1 19-28"/>${star}`:k===1||k===5?flame:snow
svg(key,`<style>.wing{transform-origin:244px 148px;animation:beat 3s ease-in-out infinite alternate}@keyframes beat{to{transform:rotate(-6deg)}}.bob{animation:bob 3s ease-in-out infinite alternate}@keyframes bob{to{transform:translateY(-6px)}}</style><defs>${defs}${grad('feather','#fffbea',color,'#624eab',color,'#fff')}</defs>${outer}
<circle cx="150" cy="150" r="99" stroke="url(#feather)" stroke-width="13" fill="none"/>
<circle cx="150" cy="150" r="93" stroke="#ffedba" stroke-width="2" fill="none"/>
<circle cx="150" cy="150" r="115" stroke="${color}" stroke-width="2" fill="none"/>
${inner}<g class="orbit">${repeat(16,i=>place(i*22.5,116,.7,star))}</g>
${place(0,112,1.38,crown)}${place(180,102,1.3,shard)}
${k>3?`<g class="bob"><g transform="translate(${k===4?-19:k===5?183:82} ${k===6?191:154}) scale(.45)">${girl}</g></g>`:''}`,'-70 -70 440 440')
})
const embed=(f,i,x,y,w)=>fs.readFileSync('svg/'+f+'.svg','utf8').replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${w}" `).replace(/id="(\w+)"/g,'id="x'+i+'$1"').replace(/url\(#/g,'url(#x'+i)
svg('collection',`<rect width="1440" height="850" rx="24" fill="#0b1a36"/>${keys.map((f,i)=>`<g transform="translate(${i%4*360+(i>3?180:0)} ${i>3?420:0})"><circle cx="180" cy="180" r="79" fill="#375e8b"/>${embed('ash',i+10,106,106,148)}${embed(f,i,0,0,360)}<text x="180" y="384" text-anchor="middle" font-family="Georgia" font-size="25" fill="#ffe6b6">${labels[i]}</text></g>`).join('')}`,'0 0 1440 850')
const pine=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><path fill="${c}" d="M0 0L-24 43L-12 40L-36 77L-20 74L-46 112H46L21 74L36 77L11 40L24 43Z"/><path fill="#d8ecff" opacity=".78" d="M0 0L-24 43L-6 34L4 37L11 26L24 43ZM-14 44L-36 77L-12 70L-4 65L-20 67ZM-20 74L-46 112L-24 101L-2 93L-22 95Z"/></g>`
const light=`<g><ellipse rx="34" ry="36" fill="#ffb855" opacity=".09"/><path d="M-8-14L-5 5H5L8-14Z" fill="#ffce67" stroke="#ab6133"/><path d="M-10-14L0-22L10-14ZM-7 4H7V7H-7" fill="#633124"/><ellipse rx="3" ry="6" cy="-5" fill="#fffdda" class="tw"/></g>`
svg('lodge',`<defs>${grad('sky','#091635','#4167a5','#f4ae90')}${grad('hill','#93b8df','#314975')}</defs><rect width="1200" height="300" fill="url(#sky)"/>
<circle cx="900" cy="83" r="65" fill="#ffdea8" opacity=".12"/><circle cx="900" cy="83" r="46" fill="#fff2c7"/>
<path d="M0 162L260 51L548 169L698 80L741 119L806 70L891 162L1036 59L1200 164V300H0" fill="#749aca"/>
<path d="M640 160L698 80L741 119L806 70L891 162L808 96L781 121L770 114L731 143L703 100ZM912 151L1036 59L997 122L994 103Z" fill="#b0d3f4"/>
${repeat(34,i=>pine(i*37,104+Math.sin(i)*27,.88+(i%5)*.09,'#34547e'))}
<path fill="url(#hill)" d="M0 219Q400 281 752 206T1200 199V300H0Z"/>
<g transform="translate(648 153)"><path fill="#77483b" d="M0 0H86L131 41V90H0Z"/><path fill="#482d31" d="M53-3V-40H72V10M-27 42L21-15H98L148 41Z"/>
<path fill="#ecfaff" d="M-35 43L15-19H104L151 39H135L97-6H24L-22 43Z"/><path fill="#ffe2a0" d="M7 52H29V73H7ZM92 52H115V73H92Z"/><path d="M18 52V73M104 52V73M7 62H29M92 62H115" stroke="#824324" stroke-width="3"/>${repeat(3,i=>`<circle cx="${63+i*10}" cy="-48" r="8" fill="white" style="animation:rise 4s -${i}s infinite"/>`)}</g>
${[30,151,320,590,828,1136,1194].map((x,i)=>pine(x,15+i%3*32,2.4-i%3*.2,'#173155')).join('')}
${repeat(114,i=>`<circle cx="${i*157%1200}" cy="${i*i*37%277}" r="${i%3+1}" fill="#fff" class="tw" style="animation-delay:-${i%8*.33}s"/>`)}
<path d="M0 267Q370 301 672 242Q803 228 1200 262V300H0" fill="#b9d6f6"/>
${repeat(5,i=>`<g transform="translate(${610+i*50} ${268-i%3*9})"><path d="M0 0V-28" stroke="#4d3840" stroke-width="5"/><g transform="translate(0 -33)">${light}</g></g>`)}
<path d="M0 0H1200V15H0ZM0 283H1200V300H0Z" fill="#342439"/>`,'0 0 1200 300')
const newKeys=['butterflies','cloud','saturn','spirit','dragon','sakura']
const flower=`${repeat(5,i=>`<ellipse transform="rotate(${i*72})" cy="-9" rx="6" ry="10" fill="url(#petal)" stroke="#fff7e9" stroke-width=".8"/>`)}<circle r="4" fill="#ffca6a"/>`
const butterfly=`<g style="animation:floaty 3s ease-in-out infinite alternate">${[1,-1].map(side=>`<g transform="scale(${side} 1)"><g class="winglet" stroke="#223562" stroke-width="1.5"><path fill="url(#petal)" d="M0 6Q6-23 45-32Q42-8 24 1Q42 10 23 26Q8 32 0 6Z"/><path fill="none" d="M0 6L24 1M0 6L36-22M0 6L22 22M0 6Q-1-15 8-21"/><circle cx="24" cy="13" r="3" fill="white"/></g></g>`).join('')}<ellipse cy="5" rx="2" ry="13" fill="#14214b"/></g>`
const both=fn=>[1,-1].map(i=>`<g transform="scale(${i} 1)">${fn()}</g>`).join('')
newKeys.forEach((key,k)=>{
const blossom=k===5
let body=`<defs>${grad('petal',...(blossom?['#fff4fa','#f69cb6','#ae1749']:['#e1fcff','#74caff','#2c459b']))}${grad('sky','#ecffff','#50deff','#4955d5','#21114e')}${grad('ink','#15192f','#40457c','#0a1025')}</defs>
<style>@keyframes floaty{to{transform:translateY(-6px)}}@keyframes flap{to{transform:scaleX(.35)}}.winglet{animation:flap 1s ease-in-out alternate infinite}</style>`
if(k===0||blossom){
body+=repeat(3,i=>`<ellipse cx="150" cy="150" rx="${99+i*4}" ry="101" transform="rotate(${60*i} 150 150)" stroke="${blossom?'#352037':'#be9251'}" stroke-width="${blossom?3:1.2}" fill="none"/>`)
body+=repeat(24,i=>place(i*15,102,.7+i%5*.1,`<g transform="rotate(${i%2?22:-22})"><path d="M-7 0Q7 2 25-19L32-32M24-19L37-17" stroke="${blossom?'#352037':'#aa8056'}" fill="none" stroke-width="1.7"/>
${blossom?'':'<path fill="url(#petal)" d="M7 0Q-4-21 14-22Q20-5 7 0M26-19Q31-39 44-31Q40-22 26-19Z"/>'}
${i%3||blossom?`<g transform="translate(17 -12) scale(${.3+i%4*.21})">${flower}</g>`:''}</g>`))
body+=blossom?repeat(12,i=>place(i*30,134,.55,`<ellipse rx="4" ry="9" fill="#ffb1c0" style="animation:rise 4s -${i*.4}s infinite"/>`)):place(40,107,.92,butterfly)+place(218,108,.84,butterfly)
}
if(k===1){
const clouds=repeat(50,i=>place(i*7.2,105+(i%4),1,`<circle r="${10+(i*7)%11}"/>`))
body+=`<g fill="#eef7ff" stroke="#97b9e5" stroke-width="4">${clouds}</g><g fill="#f6fbff">${clouds}</g>`
body+=repeat(5,i=>place(i*72,113,1,`<g class="tw" stroke="#ad8ee2" stroke-width="3"><path fill="#ffaccb" d="M0 15C-42-8-10-28 0-10C10-28 42-8 0 15Z"/></g>`)+place(i*72+32,107,1.4,`<g stroke="#8cafff">${star}</g>`))
}
if(k===2){
body+=`<circle cx="150" cy="150" r="103" stroke="url(#sky)" stroke-width="22" fill="none"/><g class="orbit">${repeat(70,i=>place(i*19,97+i%15,.12+i%4*.09,star))}</g>`
body+=place(225,108,1,`<circle r="37" fill="url(#sky)" stroke="white"/><ellipse rx="57" ry="13" transform="rotate(-50)" fill="none" stroke="#bcf6ff" stroke-width="5"/>`)+repeat(6,i=>place(i*57,110,1.3,`<g class="tw" stroke="#84eaff" stroke-width="1">${star}</g>`))
}
if(k===3){
body+=`<circle cx="150" cy="150" r="102" stroke="url(#ink)" stroke-width="20" fill="none"/><circle cx="150" cy="150" r="103" stroke="#d34c79" stroke-dasharray="58 6 2 14" fill="none"/>
<g transform="translate(150 249)">${both(()=>`<g class="tw"><path fill="url(#ink)" stroke="#8074fd" d="M5 14Q84 58 122-18L98-13Q154-63 106-122Q127-64 80-52Q39-45 5 14"/><path fill="#534fcb" d="M30 15Q121 4 105-80Q102-28 62-27Z"/></g>`)}
<path fill="#fff4fb" stroke="#b9a7fe" d="M0 43L-29 15L-41-42L-13-19H13L41-42L29 15Z"/>
${both(()=>'<path fill="#261348" d="M4 14L30-3Q26 18 4 14"/><path fill="#b9477e" d="M13 20L27 14L13 25Z"/>')}<path fill="#7857d8" d="M0-20L6-8L0 3L-6-8Z"/></g>`
}
if(k===4){
body+=repeat(15,i=>`<path transform="rotate(${i*24} 150 150)" fill="url(#ink)" stroke="#817993" stroke-width=".6" d="M113 53Q150 10 210 66Q174 42 162 54Q135 53 112 78L126 52Z"/>`)
body+=repeat(54,i=>place(i*47,112+(i*17)%25,1,`<circle r="${1+i%3}" fill="#212235" class="tw"/>`))
body+=`<g transform="translate(174 220) rotate(-15)" stroke="#afabbf" stroke-width="1.3"><path fill="#111325" d="M-25 38Q75 20 36-9L0-4L-11-12L15-14L-18-22L-2-30L13-31L31-51L23-33L69-77L43-38L86-58L53-25Q108 43-25 38Z"/><path d="M-18-21Q-64-47-51-12T-89-4M-14-15Q-56-25-53 5" fill="none" stroke="#17182f" stroke-width="3"/><path d="M14-30L32-32L17-24Z" fill="#ffcb75" class="tw"/></g>`
}
svg(key,body,'-70 -70 440 440')
})
function board(name,files,names,cols,w,avatar){
let height=350*Math.ceil(files.length/cols)
svg(name,`<rect width="${cols*w}" height="${height}" rx="22" fill="#122442"/>${files.map((f,i)=>`<g transform="translate(${i%cols*w} ${350*Math.floor(i/cols)})">${avatar?`<circle cx="160" cy="159" r="77" fill="#364f76"/>${embed('ash',i+32,83,82,154)}`:''}${embed(f,i,avatar?-5:27,avatar?-5:12,avatar?330:266)}<text x="160" y="313" font-size="21" font-family="Georgia" fill="#ffe3b8" text-anchor="middle">${names[i]}</text></g>`).join('')}`,'0 0 '+cols*w+' '+height)
}
board('expressions',moods.map(m=>'ash-'+m),['One more page','Cocoa break','Sweet dreams','Chapter complete!'],4,320,false)
board('garden',newKeys,['Bluebell Waltz','Cloud Nine','Starfall','Foxfire','Ink Dragon','First Blossom'],3,320,true)

