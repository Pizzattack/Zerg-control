const B=require('./bots2.js');const {CFG}=B;
for (const k of ['ENEMY_K','WALL_K','CRATE_K','EXO_K','N_COUNT','N_HP']) if (process.env[k]) CFG[k]=+process.env[k];
const N=+(process.env.N||40);
for(const n of (process.argv[2]||'1,2,3,5,10,20,40').split(',').map(Number)){
 let fl=0,w=0,lk=0,sh=0;
 for(let s=1;s<=N;s++){const b=B.bestRun(n,s*101+n,B.M.toMeta(B.M.freshSave()),false);if(b.win)w++;if(b.win&&b.leaks===0)fl++;lk+=b.leaks;sh+=b.sim.shielded;}
 console.log('nuit',n,'win',Math.round(w/N*100)+'%','flawless',Math.round(fl/N*100)+'%','fuites',(lk/N).toFixed(1),'tirs bloqués',(sh/N).toFixed(0));
}
