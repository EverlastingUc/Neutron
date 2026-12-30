const ids=['first','second','sum','difference','equal','maximum'];
const cases=[0,1,2].flatMap(a=>[0,1,2].map(b=>[a,b]));
const alpha='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!?';
function target(id,[a,b]){return ({first:a,second:b,sum:(a+b)&255,difference:(a-b)&255,equal:+(a===b),maximum:Math.max(a,b)})[id]}
for(const id of ids){
 let beam=[{states:cases.map(()=>[0,0,0,0]),src:'',score:0}],found=null;
 for(let pc=0;pc<24&&!found;pc++){
  let next=new Map();
  for(const n of beam)for(let s=0;s<64;s++){
   let states=[],score=0,valid=true,halt=true;
   for(let j=0;j<cases.length;j++){
    let [k,d,i,e]=n.states[j],o=s^k;
    if(![0,1,2,5,6,15].includes(o)){valid=false;break}
    if(o===15){if(e!==1){valid=false;break}}else halt=false;
    if(o===1)d=(d+1)&255;
    if(o===2)d=(d-1)&255;
    if(o===6){d=cases[j][i]??0;i++}
    if(o===5){if(e||d!==target(id,cases[j])){valid=false;break}e=1}
    k=(k*17+o+d+((pc+1)&63))&63;
    states.push([k,d,Math.min(i,3),e]);
    let t=target(id,cases[j]);score+= e*1000 - Math.min((d-t+256)&255,(t-d+256)&255) + (i===2?4:0);
   }
   if(!valid)continue;
   let src=n.src+alpha[s];
   if(halt){found=src;break}
   let key=states.map(x=>x.join(',')).join(';');
   if(!next.has(key))next.set(key,{states,src,score});
  }
  beam=[...next.values()].sort((a,b)=>b.score-a.score).slice(0,600);
 }
 console.log(id,found?'FOUND '+found:'no solution in bounded search');
}
