const {S}=require('./load.js');
// duel : un titan seul (ou 40 petits) contre N tireurs, par arme
function duel(night,n,wid,kind){
  const sim=S.makeSim({night,seed:7,meta:{start:n-1}}); sim.plan.forEach(w=>{w.spawns=[];w.walls=[];w.loot=[];});
  sim.dmgMul=1+0.03*night; sim.weapon={id:wid,t:999}; sim.nextWaveAt=0;
  sim.plan[0].spawns= kind==='titan'?[{t:0,type:'titan'}]:Array.from({length:40},(_,i)=>({t:i*0.15,type:'swarm'}));
  sim.plan[0].lane=1; sim.squad.x=sim.squad.target=270;
  let leak=0; while(!sim.over&&sim.t<120&&sim.wavesCleared<1){sim.step(1/30);for(const f of sim.fx)if(f.k==='leak')leak++;sim.fx.length=0;}
  return (sim.wavesCleared?sim.t.toFixed(0)+'s':'ÉCHEC')+' fuites '+leak;
}
for(const [night,n] of [[5,12],[15,25],[30,45]]){
  for(const k of ['titan','swarm']) console.log('nuit',night,n,'tireurs',k,['base','mortar','mg','lance','acid'].map(w=>w+':'+duel(night,n,w,k)).join(' | '));
}
