const factions=['Verdigris Crucible','Ossuary Dominion']
const names=[['Crucible Warder','Vitriol Projector','Grand Artificer','Flesh Alchemist','Siege Engineer','Venom Slinger'],['Sepulchral Legionary','Cinderforged Behemoth','Death Praetor','Gravebinder','Tomb Herald','Marrow Archer']]
const traits=[
['Cleanses kills to prevent resurrection.','Arc replaces melee. Hit three adjacent hexes for d6+2 in front and d4 on each side.','Once from round 2, give other allies within two hexes +1 armour this round.','Heal yourself or a neighbour for d4. Once from round 2, rescue a dying neighbour at 1 HP.','Give an adjacent ally half damage this round. Does not stack with shrines.','Shoot up to three hexes along a clear path. A shot beyond melee ends movement.'],
['After taking a hit, evade to an empty neighbour once per round.','Push a survivor one hex. If blocked, pin on 5–6 to skip their next activation.','Once from round 2, give other allies within two hexes +1 damage this round.','Heal for d4 or, once from round 2, raise a Legionary lost this round at 3 HP.','Remove pin and grant +1 MP to a neighbour this round.','Shoot up to three hexes along a clear path. A shot beyond melee ends movement.']]
const roles=['Grunt','Heavy','Captain','Healer','Specialist','Ranger'], hp=[6,10,12,6,5,5], speed=[3,2,3,2,3,3], dice=['d6','2d6','2d6','d4','d4','d4']
const cells=Array.from({length:72},(_,i)=>i)
const row=p=>Math.floor(p/9), col=p=>p%9, q=p=>col(p)-Math.floor(row(p)/2)
function distance(a,b){let x=q(a)-q(b),y=row(a)-row(b);return Math.max(Math.abs(x),Math.abs(y),Math.abs(x+y))}
function step(p,i){
 let [x,y]=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]][i%6]
 y+=row(p); x+=q(p)+Math.floor(y/2)
 return x<0||x>8||y<0||y>7?-1:y*9+x
}
const around=p=>[0,1,2,3,4,5].map(i=>step(p,i))
function fan(a,b){let i=around(a).indexOf(b);return [b,step(a,i+1),step(a,i+5)].filter(p=>p>=0)}
const zones=[[11,13,15,12,14,4,2,6,3,5],[60,58,56,59,57,67,69,65,68,66]]
let s
const at=p=>s.units.find(u=>u.p===p&&(u.h||u.dead)), active=()=>s.units[s.sel], team=i=>s.units.filter(u=>u.h&&u.i===i)
const label=u=>'P'+(u.i+1)+' '+names[u.f][u.k], coord=p=>'ABCDEFGHI'[col(p)]+(row(p)+1)
function die(n){s.seed=(Math.imul(s.seed,1664525)+1013904223)>>>0;return 1+Math.floor(s.seed*n/4294967296)}
function log(t){s.log.push('R'+s.round+' · '+t)}
function fresh(n,fs,seed=Date.now()){
 s={n,fs,seed,phase:'hazards',turn:0,round:1,cap:n===6?8:10,units:[],haz:[],spent:[false,false],hold:[0,0],holder:[-1,-1],queued:[false,false],log:[],sel:-1,events:[],forms:['Line','Line']}
 s.shrines=[37+die(5),28+die(5)]
 for(let i of [0,1]) [0,0,0,1,2,3,0,4,5].slice(0,n).forEach((k,j)=>s.units.push({id:s.units.length,k,i,f:fs[i],p:zones[i][j],once:true,h:hp[k],bonus:0}))
 reset();log('P1 shrine '+coord(s.shrines[0])+' · P2 shrine '+coord(s.shrines[1]))
}
function reset(){for(let u of s.units)Object.assign(u,{done:false,dead:false,mp:speed[u.k],attack:true,act:true,react:true,arm:0,power:0,cover:false})}
function setup(a,p){
 let i=s.turn,z=zones[i]
 if(s.phase==='hazards'){
  if(row(p)<2||row(p)>5||s.haz.includes(p)||s.shrines.includes(p))return
  s.haz.push(p);log('P'+(i+1)+' placed a hazard at '+coord(p));s.turn=1-i
  if(s.haz.length===4)s.phase='deploy'
 }else if(s.phase==='deploy'){
  if(a==='Lock'){
   s.sel=-1;s.turn=1-i
   if(i){let x,y;do{x=die(6);y=die(6);log('Initiative · P1 rolled '+x+' / P2 rolled '+y)}while(x===y)
   s.phase='battle';s.first=s.turn=Number(y>x)}
  }else if(z.includes(p)){
   let u=active(),v=at(p)
   if(u){if(v)v.p=u.p;u.p=p;s.sel=-1;s.forms[i]='Custom'}else if(v)s.sel=v.id
  }else if(['Line','Guard','Flank'].includes(a)){
   let order=[0,1,2,3,4,5,6,7,8]
   if(a==='Guard')[order[0],order[3]]=[3,0]
   if(a==='Flank')[order[2],order[4]]=[4,2]
   team(i).forEach((u,j)=>u.p=z[order[j]]);s.sel=-1;s.forms[i]=a
  }
 }
}
const cost=p=>s.shrines.includes(p)?2:1
function options(u){
 let out={}
 function add(a,p){(out[a]??=[]).push(p)}
 if(!u?.h)return out
 for(let p of cells){
  let t=at(p),d=distance(u.p,p),ally=t?.i===u.i,enemy=t?.h&&!ally
  if(!t&&d===1&&cost(p)<=u.mp)add('Move',p)
  if(u.attack){
   if(enemy&&(d===1||(u.k===5&&d<=3&&!s.units.some(v=>v.h&&v!==u&&v!==t&&distance(v.p,p)+distance(v.p,u.p)===d))))add('Attack',p)
   if(u.k===1&&!u.f&&d===1&&fan(u.p,p).some(b=>at(b)?.h&&at(b).i!==u.i))add('Arc',p)
  }
  if(!u.act||!ally)continue
  if(u.k===3&&t.h&&d<=1&&t.h<hp[t.k])add('Heal',p)
  if(u.k===3&&u.f&&u.once&&s.round>1&&t.dead&&!t.clean&&t.k===0)add('Raise',p)
  if(u.k===4&&t.h&&d===1)add(u.f?'Rally':'Cover',p)
 }
 if(u.k===2&&u.act&&u.once&&s.round>1)add(u.f?'Inspire':'Fortify',u.p)
 if(!s.lock&&s.shrines[u.i]===u.p&&!s.spent[u.i])add('Claim',u.p)
 return out
}
function release(u){if(s.holder[u.i]===u.id){s.holder[u.i]=-1;s.hold[u.i]=0;log(label(u)+' lost control')}}
function end(w,reason){s.phase='over';s.winner=w;s.reason=reason;s.sel=-1;s.events=[];s.ask=null;log(reason)}
function eliminated(){let a=team(0).length,b=team(1).length;if(a&&b)return false;end(a?0:b?1:-1,'Elimination');return true}
function total(i){return team(i).reduce((sum,u)=>sum+u.h,0)}
function advance(){
 let u=active();u.done=true;s.sel=-1;s.lock=false
 if(eliminated())return
 for(let i of [1-s.turn,s.turn])if(team(i).some(v=>!v.done)){s.turn=i;return}
 if(!s.noHold){
  for(let i of [0,1]){
   let v=at(s.shrines[i])
   if(v?.h&&v.i===i){s.hold[i]=s.holder[i]===v.id?s.hold[i]+1:1;s.holder[i]=v.id;log(label(v)+' holds '+s.hold[i]+'/3')}
  }
  if(s.hold.every(x=>x>=3)){s.noHold=true;log('Both shrines secured. Control victory disabled.')}
  else if(s.hold.includes(3))return end(s.hold.indexOf(3),'Shrine held for three rounds')
 }
 if(s.round===s.cap){let d=total(0)-total(1)||team(0).length-team(1).length;return end(d>0?0:d<0?1:-1,'Round limit')}
 s.round++;reset();s.first=s.turn=1-s.first;log('Round begins')
}
function select(u){
 if(s.phase!=='battle'||s.ask||s.lock||!u?.h||u.i!==s.turn||u.done)return
 s.sel=u.id
 if(u.pin){u.pin=false;log(label(u)+' missed activation while pinned');finish();resolve()}
}
function finish(){s.events.push(['advance']);if(active().h&&s.haz.includes(active().p))s.events.unshift(['hit',active().id,die(4),true])}
function shift(u,p){release(u);u.p=p;log(label(u)+' to '+coord(p));if(s.haz.includes(p))s.events.unshift(['hit',u.id,die(4),true])}
function heal(t,n){let amount=Math.min(n,hp[t.k]-t.h);t.h+=amount;log(label(t)+' recovered '+amount+' HP')}
function play(a,p){
 let u=active()
 if(s.phase!=='battle'||s.ask||!u||(a!=='End'&&!options(u)[a]?.includes(p)))return
 if(!s.lock&&s.queued[u.i]){u.bonus=die(4);s.queued[u.i]=false;log(label(u)+' gained +'+u.bonus+' damage')}
 s.lock=true
 let t=at(p)
 if(a==='End')finish()
 else if(a==='Move'){u.mp-=cost(p);shift(u,p)}
 else if(a==='Attack'||a==='Arc'){
  u.attack=false
  if(distance(u.p,p)>1)u.mp=0
  for(let b of a==='Arc'?fan(u.p,p):[p]){
   let v=at(b);if(!v?.h||v.i===u.i)continue
   let roll=a==='Arc'?(b===p?die(6)+2:die(4)):u.k===1||u.k===2?die(6)+die(6):u.k===0?die(6):die(4)
   let mod=u.power+u.bonus;u.bonus=0
   log(label(u)+' '+a+' rolled '+roll+' + '+mod)
   s.events.push(['hit',v.id,roll+mod,false])
  }
 }else if(a==='Claim'){
  s.spent[u.i]=true;let r=die(6);log('Shrine reward rolled '+r)
  if(r<=2||r>=5)s.events.push(['reward',u.id,r>=5?'Full heal':'Mend'])
  if(r>=5)s.events.push(['reward',u.id,'Empower'])
  else if(r>=3)s.queued[u.i]=true
  s.events.push(['finish'])
 }else{
  u.act=false;log(label(u)+' used '+a)
  if(a==='Heal')heal(t,die(4))
  if(a==='Raise'){u.once=false;t.dead=false;t.done=true;heal(t,3)}
  if(a==='Rally'){t.pin=false;t.mp=speed[t.k]+1}
  if(a==='Cover')t.cover=true
  if(a==='Fortify'||a==='Inspire'){u.once=false;for(let v of team(u.i))if(v!==u&&distance(v.p,u.p)<=2)v[u.f?'power':'arm']=1}
 }
 resolve()
}
// Resolution pauses for local choices. Only plain data is saved, including rolled damage.
function resolve(){
 while(s.events.length){
  let [kind,id,n,raw]=s.events.shift(),u=active(),v=s.units[id]
  if(kind==='advance')return advance()
  if(kind==='finish'){finish();continue}
  if(kind==='reward'){
   let targets=team(u.i).filter(x=>n==='Empower'||(x.h<hp[x.k]&&(n==='Full heal'||distance(x.p,u.p)===1))).map(x=>x.p)
   if(targets.length){s.ask={kind:n,i:u.i,targets};return}
   log('No eligible target for '+n);continue
  }
  if(!v.h)continue
  if(kind==='hit'){
   if(!raw){
    if(v.cover||s.shrines.includes(v.p))n=Math.floor(n/2)+(n%2?die(2)-1:0)
    n=Math.max(0,n-v.arm)
   }else log('Hazard rolled '+n)
   let healer=team(v.i).find(x=>x.k===3&&distance(v.p,x.p)===1&&x.once&&!x.pin)
   s.events.unshift(['damage',id,n,raw])
   if(n>=v.h&&!v.f&&healer&&s.round>1){s.ask={kind:'Rescue',i:v.i,targets:[v.p],by:healer.id};return}
  }else if(kind==='damage'){
   log(label(v)+' −'+Math.min(n,v.h)+' HP');v.h=Math.max(0,v.h-n)
   if(!v.h){release(v);v.dead=true;v.bonus=0;v.clean=!raw&&!u.f&&u.k===0;log(label(v)+(v.clean?' cleansed':' fell'));continue}
   if(!n||raw)continue
   s.events.unshift(['evade',id])
   if(u.k===1&&u.f){
    let p=step(v.p,around(u.p).indexOf(v.p))
    if(p>=0&&!at(p))shift(v,p)
    else {let r=die(6);log('Collision rolled '+r);if(r>=5){v.pin=true;log(label(v)+' pinned')}}
   }
  }else if(kind==='evade'&&v.f&&v.k===0&&v.react&&!v.pin){
   let targets=around(v.p).filter(p=>p>=0&&!at(p))
   if(targets.length){s.ask={kind:'Evade',i:v.i,id,targets};return}
  }
 }
 if(!eliminated()&&(!active().h||!Object.keys(options(active())).length)){finish();resolve()}
}
function answer(p){
 let a=s.ask
 if(!a||p!==-1&&!a.targets.includes(p))return
 s.ask=null
 if(p===-1)log(a.kind+' declined')
 else if(a.kind==='Rescue'){s.units[a.by].once=false;s.events[0][2]=at(p).h-1;log(label(at(p))+' rescued')}
 else if(a.kind==='Evade'){let v=s.units[a.id];v.react=false;shift(v,p)}
 else if(a.kind==='Empower'){at(p).bonus=die(4);log(label(at(p))+' gained +'+at(p).bonus+' damage')}
 else heal(at(p),a.kind==='Mend'?die(6):12)
 resolve()
}
