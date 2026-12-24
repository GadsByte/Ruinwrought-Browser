const app=document.querySelector('#app'),modal=document.querySelector('#modal'), key='ruinwrought.v1'
let n=6,fs=[0,1],mode='',aim=-1,storage=true
try{s=JSON.parse(sessionStorage.getItem(key));if(s){n=s.n;fs=s.fs.slice()}}catch{storage=false}
function save(){try{if(s)sessionStorage.setItem(key,JSON.stringify(s));else sessionStorage.removeItem(key)}catch{storage=false}}
function btn(a,t,cl='',desc=''){return `<button data-a="${a}" class="${cl}" ${desc?'aria-label="'+desc+'"':''}>${t}</button>`}
const colour=i=>i?'#f5b27b':'#80e2d0'
const seat=i=>`<b style="color:${colour(i)}">P${i+1}</b>`
const rule='<div class="rule">◆</div>'
const format=()=>n===6?'Classic':'Expanded'
function home(){
 return `<div class="home"><section class="hero"><div class="eyebrow">◆ &nbsp; The Shattering &nbsp; ◆</div><h1>Ruinwrought</h1>
 ${rule}<p>Two warbands. Two shrines. One battlefield.</p></section>
 <section class="panel setup"><small>LOCAL MULTIPLAYER &nbsp; / &nbsp; 2 PLAYERS</small><h2>Prepare for battle</h2>
 <div class="pair">${[6,9].map(m=>btn('size'+m,`<strong>${m===6?'Classic':'Expanded'}</strong><span>${m} units · ${m===6?8:10} rounds</span>`,n===m?'chosen':'')).join('')}</div>
 <p class="note">${n===6?'The original six-unit warband. Ideal for a first duel.':'Adds a fourth Grunt, a Ranger and a Specialist.'}</p>
 ${fs.map((f,i)=>`<div class="army" style="--side:${colour(i)}">${crest(f)}<div><small>PLAYER ${i+1}</small><strong>${factions[f]}</strong>${btn('army'+i,'View units','link')}</div>${btn('switch'+i,'⇄','swap','Switch player '+(i+1)+' faction')}</div>`).join('')}
 ${btn('start','Start battle &nbsp; →','primary wide')}
 <footer>${btn('help','How to play','link')}${btn('full','Full game','link')}</footer></section></div>`
}
function hex(x,y,r){return Array.from({length:6},(_,i)=>{let a=(60*i-30)*Math.PI/180;return (x+r*Math.cos(a))+','+(y+r*Math.sin(a))}).join(' ')}
function allowed(){
 if(s.ask)return s.ask.targets
 if(s.phase==='hazards')return cells.filter(p=>row(p)>=2&&row(p)<=5&&!s.haz.includes(p)&&!s.shrines.includes(p))
 if(s.phase==='deploy')return zones[s.turn]
 if(mode==='Inspect')return s.units.filter(u=>u.h).map(u=>u.p)
 let opts=options(active())
 return mode?opts[mode]||[]:[...(opts.Move||[]),...(opts.Attack||[])]
}
function board(){
 let legal=allowed(),u=active(),arc=aim>=0?fan(u.p,aim):[]
 return `<svg class="board" viewBox="0 0 958 730" aria-label="Ashes of Veyr battlefield">
 <defs><radialGradient id="stone"><stop stop-color="#4b4b42"/><stop offset="1" stop-color="#282d2b"/></radialGradient></defs>
 ${cells.map(p=>{
 let x=54+100*col(p)+50*(row(p)%2),y=62+86.6*row(p),v=at(p),owner=s.shrines.indexOf(p),haz=s.haz.includes(p),ok=legal.includes(p),selected=v&&u===v,side=colour(v?.i)
 let hot=arc.includes(p)||ok&&(!s.ask&&(mode==='Arc'||mode==='Attack'||(!mode&&s.phase==='battle'&&v)))
 let stroke=selected?'#fff2a2':hot?'#ff8467':ok?'#9cd5ad':owner>=0?colour(owner):haz?'#d66b42':'#756858'
 let desc=coord(p)+(v?' '+label(v)+' '+v.h+' HP':'')+(owner>=0?' P'+(owner+1)+' shrine':'')+(haz?' hazard':'')+(ok?' available':'')
 return `<g transform="translate(${x} ${y})" data-p="${p}" role="button" tabindex="0" aria-label="${desc}"><title>${desc}</title>
 <polygon points="${hex(0,0,55)}" stroke="${stroke}" stroke-width="${selected||ok||owner>=0||hot?4:1.6}" fill="${hot?'#73352a':haz?'#562f24':owner>=0?owner?'#67462d':'#224e49':ok?'#344e42':'url(#stone)'}"/>
 ${owner>=0?`<path d="M0 -32L22 2L0 30L-22 2Z" stroke="${colour(owner)}" fill="none" stroke-width="3"/><text y="${v?-35:7}" fill="${colour(owner)}">P${owner+1}${s.spent[owner]?' •':''}</text>`:''}
 ${haz?`<path transform="translate(0 ${v?-39:0}) scale(${v?.45:1})" d="M-23 20L0 -23L23 20Z M0 -8V6M0 10V14" fill="none" stroke="#ff9c5f" stroke-width="5"/>`:''}
 ${v?.h?`<g opacity="${v.done?.59:1}">
 ${v.i?`<polygon points="${hex(0,0,34)}" fill="#301e1c" stroke="${side}" stroke-width="4"/>`:`<circle r="32" fill="#0e2528" stroke="${side}" stroke-width="4"/>`}
 <path d="${marks[v.k]}" fill="none" stroke="${side}" stroke-width="4" stroke-linejoin="round"/>
 <rect y="19" x="-18" width="36" height="23" rx="7" fill="#0c1214"/><text y="38" fill="white">${v.h}</text></g>
 ${v.done?'<text x="32" y="-18" fill="white">✓</text>':''}
 ${v.pin||v.arm||v.power||v.cover||v.bonus||v.mp>speed[v.k]?`<text x="-34" y="5" fill="#ffdf94">${v.pin?'!':'+'}</text>`:''}`:v?'<text fill="#ccbea0" y="7">†</text>':ok&&owner<0&&!haz?'<circle r="7" fill="#c6e5bc"/>':''}
 </g>`
 }).join('')}</svg>`
}
function info(u){
 return `<small>${seat(u.i)} · ${roles[u.k]} · ${dice[u.k]}</small><h3>${names[u.f][u.k]}</h3>
 <b>${u.h}/${hp[u.k]} HP &nbsp; ${u.mp} MP &nbsp; ${u.attack?'Attack ready':'Attacked'}</b>
 <p>${traits[u.f][u.k]}</p><small>${[u.pin&&'Pinned',u.arm&&'Armour +1',u.cover&&'Cover',u.power&&'Power +1',u.bonus&&'Bonus +'+u.bonus,!u.once&&'Power used',u.done&&'Spent'].filter(Boolean).join(' · ')}</small>`
}
function controls(){
 let u=active(),a=s.ask
 if(a)return `<h2>${a.kind}</h2><p>${a.kind==='Evade'?label(s.units[a.id])+' can move to a highlighted hex.':a.kind==='Rescue'?'Save '+label(at(a.targets[0]))+' at 1 HP?':'Choose a highlighted ally for the shrine reward.'}</p>${a.kind==='Rescue'?btn('save','Rescue','primary'):''}${['Evade','Rescue'].includes(a.kind)?btn('decline','Decline'):''}`
 if(s.phase==='hazards')return `<h2>Place a hazard</h2><small>PLACEMENT ${s.haz.length+1} / 4</small><p>Choose a highlighted hex. Hazards deal d4 damage on entry and again if you finish there.</p><p>Your shrine is the one further away. Hold it for three round ends to win.</p>`
 if(s.phase==='deploy')return `<h2>Deploy your army</h2><div class="buttons">${['Line','Guard','Flank'].map(f=>btn('form'+f,f,s.forms[s.turn]===f?'chosen':'')).join('')}</div><p>${u?names[u.f][u.k]+' selected. Choose a slot.':'Choose a formation or tap a unit and a starting slot to move or swap.'}</p>${btn('lock','Lock formation','primary wide')}`
 if(s.phase==='over')return `<h2>${s.winner<0?'Draw':'Player '+(s.winner+1)+' wins'}</h2><p>${s.reason}</p>${btn('start','Rematch','primary wide')}${btn('swap','Swap sides')}${btn('reset','Change setup')}${btn('full','Explore Ruinwrought','link')}`
 let ops=options(u)
 return (u?info(u):'<h2>Select a unit</h2><p>Choose a ready piece. Tap a green hex to move or a red target to attack. Ticks mark spent units.</p>')+
 `<div class="buttons">${[...Object.keys(ops),'Inspect'].map(a=>btn('op'+a,a,mode===a?'chosen':'')).join('')}</div>
 ${mode?`<p>${mode==='Inspect'?'Tap a unit to read its card.':mode==='Arc'?'Tap a facing to preview the arc.':['Claim','Fortify','Inspire'].includes(mode)?'Tap your selected unit to confirm '+mode+'.':'Choose a highlighted target.'}</p>`:''}
 ${aim>=0?btn('fire','Fire arc','primary'):''}${u?btn('end','End activation','wide'):''}`
}
function match(){
 let i=s.ask?.i??s.turn
 return `<header><strong>Ruinwrought</strong><small>Ashes of Veyr · ${format()}</small><nav>${btn('help','Rules')}${btn('log','Log')}${btn('menu','Menu')}</nav></header>
 <section class="play"><div class="field"><div class="scores">${[0,1].map(j=>`<div style="--side:${colour(j)}" class="${i===j?'current':''}">${seat(j)} · ${total(j)} HP · ${s.noHold?'No control':'◆ '+s.hold[j]+'/3'}${s.hold[j]===2&&!s.noHold?' !':''}</div>`).join('')}</div>${board()}</div>
 <aside class="panel" style="--side:${colour(i)}"><div class="turn" aria-live="polite"><small>ROUND ${s.round} / ${s.cap}</small><strong>${s.phase==='over'?'Battle ended':'Player '+(i+1)+(s.ask?' · Decision':'')}</strong></div>
 ${s.phase==="battle"&&!s.noHold&&s.hold.includes(2)?`<p class="warning">${s.hold.every(h=>h===2)?"Both shrines at 2/3.":("P"+(s.hold.indexOf(2)+1)+" can win at round end.")} Dislodge the holder!</p>`:""}${controls()}<div class="recent">${s.log.slice(-3).reverse().join('<br>')}</div></aside></section>`
}
function render(){
 save()
 let focus=document.activeElement?.dataset.p
 document.body.className=s?'playing':''
 app.innerHTML=(s?match():home())+(storage?'':'<p>Storage unavailable. Refreshing will lose this battle.</p>')
 if(focus)app.querySelector('[data-p="'+focus+'"]')?.focus({preventScroll:true})
}
function popup(title,body){
 modal.innerHTML=btn('close','×','close','Close')+'<h2>'+title+'</h2>'+body
 modal.showModal();modal.scrollTop=0
}
function clearMode(){mode='';aim=-1}
function tap(p){
 if(s.phase==='over')return
 if(s.ask){answer(p);return}
 if(s.phase!=='battle'){setup('cell',p);return}
 let u=active(),v=at(p)
 if(mode==='Inspect'&&v?.h){popup('Unit details',info(v));clearMode();return}
 if(allowed().includes(p)){
  if(mode==='Arc'){aim=p;return}
  play(mode||(v?'Attack':'Move'),p)
 }else if(!mode&&v?.h&&v.i===s.turn&&!v.done&&!s.lock){
  if(v.pin)return popup('Pinned',btn('skip'+v.id,'Spend activation to unpin'))
  select(v)
 }else if(!s.lock&&!mode)s.sel=-1
 clearMode()
}
function action(a){
 if(a==='close'){modal.close();return}
 if(a==='help')return popup('How to play',`<p>Share one device. P1 starts at the top with round pieces, P2 at the bottom with hexagonal pieces. Pass control whenever the player banner changes.</p>
 <h3>Win the battle</h3><p>Eliminate the enemy or keep the same unit on your own far shrine for three consecutive round ends. Leaving resets progress immediately. If both sides secure together, play on without control victory. At the limit, highest total HP wins, then most survivors.</p>
 <h3>Activate one unit</h3><p>Pick a ready piece. Switch freely until acting. Move one step per MP, spending 2 MP to enter a shrine. Attack an adjacent foe before or after movement. Use Inspect to see abilities. For a captain power or Claim, tap the selected piece to confirm. End activation passes play immediately. Starting player alternates each round.</p>
 <h3>Terrain</h3><p>Either shrine halves normal damage, with odd halves rounded randomly. Start on your own unused shrine to Claim a random healing or attack reward instead of acting. A dot means spent. Triangles deal d4 on entry and at activation end.</p>
 <h3>Symbols</h3><p>✓ spent · ! pinned · + enhanced · † fallen. A pin costs the next activation unless removed. Limited powers unlock in round 2. During a reaction, hand control to the indicated player.</p>
 ${[0,1].map(i=>btn('army'+i,'P'+(i+1)+' units')).join('')}`)
 if(a==='full')return popup('The full game','<p>Ruinwrought expands the battlefield with nine factions, online multiplayer and solo Boss Hunts. This browser edition offers unlimited local duels with two complete warbands.</p>')
 if(a.startsWith('army')){
  let f=fs[+a.at(-1)]
  return popup(factions[f],roles.slice(0,n===6?4:6).map((r,k)=>`<article><svg width="40" height="40" viewBox="-25 -25 50 50"><path d="${marks[k]}" fill="none" stroke="currentColor" stroke-width="3"/></svg><h3>${names[f][k]}</h3><small>${r} · ${hp[k]} HP · ${speed[k]} MP · ${dice[k]}</small><p>${traits[f][k]}</p></article>`).join(''))
 }
 if(a==='log')return popup('Battle log',btn('copy','Copy log')+'<pre>'+s.log.slice().reverse().join('\n')+'</pre>')
 if(a==='copy')return navigator.clipboard?.writeText(s.log.join('\n')).then(()=>modal.querySelector('[data-a=copy]').textContent='Copied').catch(()=>modal.querySelector('pre').focus())
 if(a==='menu')return popup('Battle menu',btn('close','Resume','primary')+btn('new','New game')+(s.phase==='battle'?btn('concede','Concede'):''))
 if(a==='new')return popup('Abandon this match?',btn('reset','Return to setup')+btn('close','Cancel'))
 if(a==='concede')return popup('Player '+((s.ask?.i??s.turn)+1)+' concedes?',btn('loss','Confirm concession')+btn('close','Cancel'))
 if(a.startsWith('op')){mode=mode===a.slice(2)?'':a.slice(2);aim=-1;return}
 modal.close()
 if(a==='loss')end(1-(s.ask?.i??s.turn),'Concession')
 if(a==='reset')s=null
 if(a.startsWith('size'))n=+a.at(-1)
 if(a.startsWith('switch'))fs[+a.at(-1)]^=1
 if(a==='swap')fs.reverse()
 if(a==='start'||a==='swap')fresh(n,fs.slice())
 if(a==='lock')setup('Lock')
 if(a.startsWith('form'))setup(a.slice(4))
 if(a==='decline')answer(-1)
 if(a==='save')answer(s.ask.targets[0])
 if(a.startsWith('skip'))select(s.units[+a.slice(4)])
 if(a==='end')play('End')
 if(a==='fire')play('Arc',aim)
 clearMode()
}
document.addEventListener('click',e=>{
 let el=e.target.closest('[data-a],[data-p]')
 if(!el)return
 if(el.dataset.a)action(el.dataset.a);else tap(+el.dataset.p)
 render()
})
document.addEventListener('keydown',e=>{
 if(modal.open)return
 if(e.key==='Escape'&&s){clearMode();if(!s.lock&&!s.ask)s.sel=-1;render()}
 if(e.target.dataset.p&&['Enter',' '].includes(e.key)){e.preventDefault();tap(+e.target.dataset.p);render()}
})
render()
