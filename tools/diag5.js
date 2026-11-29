const B=require('./bots2.js');const {M,S,CFG}=B;
// meta typique de la nuit n : on reprend la campagne rapide
const NIGHT=+(process.argv[2]||10), LV=JSON.parse(process.env.LV||'{"start":6,"dmg":10,"hp":5,"dur":3}');
const save=M.freshSave(); Object.assign(save.lv,LV); for(const b of (process.env.BL||'mortar,lance').split(',')) if(b) save.blasts[b]=1;
const meta=M.toMeta(save);
let tot={leapSp:0,jump:0,broodSp:0,brood:0,cloneSp:0,split:0,units:0,leaks:0,win:0,flaw:0}; const N=20;
for(let s=1;s<=N;s++){
  const sim=S.makeSim({night:NIGHT,seed:s*31+NIGHT,meta}); const pol=B.policy(0.7,true);
  for(const w of sim.plan) for(const sp of w.spawns){ if(sp.type==='leaper')tot.leapSp++; if(sp.type==='brood')tot.broodSp++; if(sp.type==='cloner')tot.cloneSp++; tot.units++; }
  let acc=0; const dt=1/30;
  while(!sim.over&&sim.t<600){acc+=dt; if(acc>=0.25){acc=0;sim.setTarget(pol(sim));} sim.step(dt);
    for(const f of sim.fx){ if(f.k==='jump')tot.jump++; if(f.k==='brood')tot.brood++; if(f.k==='split')tot.split++; } sim.fx.length=0;}
  tot.leaks+=sim.leaks; if(sim.over==='win'){tot.win++; if(!sim.leaks)tot.flaw++;}
  tot.sh=(tot.sh||0)+sim.maxShooters;
}
console.log('nuit',NIGHT,'win',tot.win+'/'+N,'sans dégât',tot.flaw,'fuites moy',(tot.leaks/N).toFixed(1),'| bondisseurs',tot.leapSp,'sauts',tot.jump,'| couveuses',tot.broodSp,'éclosions',tot.brood,'| cloneurs',tot.cloneSp,'divisions',tot.split,'| tireurs max moy',(tot.sh/N).toFixed(0),'| unités/partie',(tot.units/N).toFixed(0));
