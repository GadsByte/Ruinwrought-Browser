const assert=require('node:assert/strict')
const src=require('fs').readFileSync(__dirname+'/game.js','utf8')
require('vm').runInNewContext(src+'\n('+run.toString()+')()',{assert,console})
function run(){
 function start(n,seed=1){
  fresh(n,[0,1],seed)
  for(let p of [18,19,20,21])setup('cell',p)
  setup('Lock');setup('Lock')
 }
 start(6);assert.equal(total(0),46)
 start(9);assert.equal(total(1),62)
 let t=s.units[9],u=s.units[3]
 u.p=31;t.p=32;s.turn=0;select(u);s.round=2
 s.holder[1]=t.id;s.hold[1]=2;s.shrines[1]=32
 t.h=25;play('Arc',32)
 assert.equal(s.ask.kind,'Evade')
 let saved=JSON.stringify(s);s=JSON.parse(saved)
 answer(33);assert.equal(s.hold[1],0);assert.equal(s.units[t.id].p,33)
 start(6)
 u=s.units[9];t=s.units[0];s.turn=1;u.p=30;t.p=31;t.h=20;s.holder[0]=0;s.hold[0]=2;s.shrines[0]=31
 select(u);play('Attack',31);assert.equal(t.p,32);assert.equal(s.hold[0],0)
 start(6);s.round=2
 u=s.units[8];t=s.units[0];s.turn=1;u.p=30;t.p=31;t.h=1;s.units[5].p=32;s.shrines=[41,42]
 select(u);play('Attack',31);assert.equal(s.ask.kind,'Rescue');answer(31);assert.equal(t.h,1);assert(!s.units[5].once)
 start(6);s.units[0].p=s.shrines[0];s.units[6].p=s.shrines[1]
 while(s.round<4){select(team(s.turn).find(x=>!x.done));play('End')}
 assert(s.noHold)
 for(let n of [6,9])for(let j=1;j<=50;j++){
  start(n,j);s.fs=[j%2,Math.floor(j/2)%2];s.units.forEach(v=>v.f=s.fs[v.i])
  for(let b=0;b<2000&&s.phase!=='over';b++){
   if(s.ask){answer(s.ask.targets[0]);continue}
   if(!active()){select(team(s.turn).find(x=>!x.done));continue}
   let opts=options(active())
   let a=['Claim','Arc','Attack','Heal','Raise','Inspire','Fortify','Cover','Rally','Move'].find(x=>opts[x])
   if(!a)play('End')
   else play(a,opts[a].sort((x,y)=>distance(x,s.shrines[s.turn])-distance(y,s.shrines[s.turn]))[0])
  }
  assert.equal(s.phase,'over')
 }
 console.log('Passed focused cases and 100 seeded duels')
}
