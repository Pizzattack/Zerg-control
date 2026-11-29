const B=require('./bots2.js');const {S,M}=B;
const LV=JSON.parse(process.env.LV||'{"start":6,"dmg":10,"hp":5,"dur":3}');
for (const night of (process.argv[2]||'10,30').split(',').map(Number)) for (const acid of [true,false]) {
  const save=M.freshSave(); Object.assign(save.lv,LV); save.blasts.mortar=1; save.blasts.lance=1; const meta=M.toMeta(save);
  let tt=0, leak=0, inter=0, N=0, win=0;
  for(let s=1;s<=40;s++){
    const sim=S.makeSim({night,seed:s*53+night,meta}); if(!sim.plan.some(w=>w.kind==='titan')) continue; N++;
    if(!acid){ for(const w of sim.plan) for(const l of w.loot) if(l.reward.id==='acid') l.reward={t:'add',n:2}; }
    const pol=B.policy(0.7,true); let acc=0;
    while(!sim.over&&sim.t<600){acc+=1/30;if(acc>=0.25){acc=0;sim.setTarget(pol(sim));}sim.step(1/30);for(const f of sim.fx) if(f.k==='leak'&&f.dmg>=14) leak++; sim.fx.length=0;}
    if(sim.over==='win')win++;
  }
  console.log('nuit',night,acid?'avec acide':'sans acide','parties avec titan',N,'victoires',win,'titans qui passent',leak);
}
