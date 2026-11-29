// profil de difficulté par vague : fuites par vague pour un bot 'tol 0.7'
const B=require('./bots2.js');const {S,M}=B;
const night=+(process.argv[2]||5), N=+(process.env.N||20);
const lk=new Array(12).fill(0), reach=new Array(12).fill(0), titanKill=[0,0];
for(let s=1;s<=N;s++){
  const sim=S.makeSim({night,seed:s*101+night,meta:M.toMeta(M.freshSave())});
  const pol=B.policy(0.7,false); let acc=0,last=0;
  while(!sim.over&&sim.t<600){acc+=1/30;if(acc>=0.2){acc=0;sim.setTarget(pol(sim));}
    const l0=sim.leaks, w=sim.waveIdx; sim.step(1/30); if(w>=0) lk[w]+=sim.leaks-l0; sim.fx.length=0;}
  for(let i=0;i<=sim.waveIdx;i++) reach[i]++;
}
console.log('nuit',night,'fuites/vague',lk.map((x,i)=>(x/Math.max(1,reach[i])).toFixed(1)).join(' '));
console.log('atteint vague',reach.join(' '));
