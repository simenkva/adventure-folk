/* Adventure Folk • a cel library on a 41 × 56 pixel grid. The five views
   are drawn separately. West-facing views use the reverse side of the cels.
   Coordinates in this file run from crown (0) to sole (42). */
import {Surface} from '../core/surface.js';
import {W,H,X,Y,TOP,ANIMS,dyes,hairs,skins,normalize} from './catalog.js';
import {bodies,sleeves,guarded,reaching,frontReach,sideLegs,step,bob,swing,lift,wind,cautiousStep,rearSleeveLength,rearTalk,thinkLift,backThink,backLeftThink,frontLeftThink,rearPickup} from './cels.js';
import {pose,gait} from './performance.js';
import {drawHead} from './head.js';

const modulo=(v,n)=>((v%n)+n)%n;

// Draw one cel. Options are anim, dir (0–7), frame, mood and intensity.
export function frame(recipe,options={}){
 const c=normalize(recipe), anim=Object.hasOwn(ANIMS,options.anim)?options.anim:'stand', f=modulo(Math.floor(options.frame||0),ANIMS[anim].frames), dir=(options.dir??1)&7, flip=dir>4, v=flip?8-dir:dir;
 const surface=new Surface(W,H);
 const colors={k:0,e:14,F:15,E:6,w:12,r:4};
 function inks(letters,values){[...letters].forEach((key,i)=>colors[key]=values[i])}
 inks('Ttq',dyes[c.cloth]);inks('UuI',dyes[c.sleeve]);inks('PpJ',dyes[c.legs]);inks('Aan',dyes[c.trim]);inks('KhH',hairs[c.hairColor]);inks('SsL',skins[c.skin]);
 const color=i=>colors[i]??parseInt(i,16);
 const inkMap=new Proxy(colors,{get:(o,k)=>color(k)});
 const d={
   dot:(x,y,k)=>surface.dot(x+X,y+TOP,color(k)),
   rect:(x,y,w,h,k)=>surface.rect(x+X,y+TOP,w,h,color(k)),
   stamp:(x,y,rows)=>surface.stamp(x+X,y+TOP,rows,inkMap),
   line:(x,y,u,w,k)=>surface.line(x+X,y+TOP,u+X,w+TOP,color(k))
 };
 const offset=(x,y,pts)=>pts.map((p,i)=>p+(i%2?y+TOP:x+X));
 const fill=(x,y,k,pts)=>surface.poly(color(k),...offset(x,y,pts));
 const path=(x,y,k,pts)=>surface.path(color(k),...offset(x,y,pts));
 function edge(x,y,k,pts){
   fill(x,y,k,pts);path(x,y,'k',[...pts,...pts.slice(0,2)])
 }
 const walk=anim==='walk',idle=anim==='idle',talk=anim==='talk',bent=anim==='pickup'?[0,2,7,12,12,8,3,0][f]:0;
 const reach=anim==='reach'?[0,1,2,3,2,1][f]:0;
 const side=v===2, rear=v>=3, front=v===0||v===4, diag=!side&&!front;
 // The side nearest the viewer switches as the actor turns away.
 const rearDiagonal=rear&&diag;
 const nearSide=rearDiagonal?1:-1;
 const thinking=anim==='think', rearThinking=thinking&&rear;
 const thinkHold=thinking&&(f===2||f===3);
 const handOverChin=dir===1&&thinkHold;
 // The gesture belongs to the actor's left hand. On either side of the
 // turn, choose the shoulder before mirroring the completed cel.
 const leftArmIsNear=v===4||flip;
 const broad=c.build==='Broad'?2:c.build==='Medium'?1:0;
 const acting=pose(c,options,anim,v);
 const lean=acting?acting.lean:front?0:bent>=8?(side?7:4):bent>=3?3:reach===3?2:0;
 const steps=walk&&acting&&gait(c,options).short?cautiousStep:step;
 const clothFrame=acting?(f+7)%8:f;
 const dx=walk&&front?[0,1,1,0,0,-1,-1,0][f]:0;
 const dy=walk?bob[f]:bent|| (idle&&f>=6&&f<=9?-1:0);
 const air=walk?wind[clothFrame]:idle&&f>=10&&f<14?1:0;
 const long=['Dress','Apron','Robe'].includes(c.cut);
 const coat=c.cut==='Coat';
 let handAtChin;
 function leg(near){
   const i=(f+(near?0:4))%8, sg=near?nearSide:-nearSide;
   const base=side?0:sg*(front?3:2), light=near||front, l=light?'p':'P';
   if(bent>=3){
     // Two distinct squat drawings; planted soles stay on the baseline.
     const x=base+(side?(near?-2:1):0), knee=side||diag?bent>7?8:5:sg*4;
     const rise=42-bent-20;
     edge(x,42,l,[-2,-rise,2,-rise,knee+2,-10,knee+2,-8,2,-2,-2,-2,knee-3,-9,-3,-rise+4]);
     edge(x,42,'6',[knee-3,-10,knee+2,-9,2,-3,3,-2,5,-1,5,0,-2,0,-2,-3]);
     return
   }
   if(side&&walk){
     const [trouser,shoe,seam]=sideLegs[i], y=21+dy;
     const [hx,hy,kx,ky,ax,ay]=seam;
     edge(0,y,l,trouser);
     if(near)path(0,y,'p',seam);
     // Leather gaiter follows the painted edge of the shin.
     const boot=light?'6':'4';
     path(0,y,boot,[kx,ky+1,ax,ay]);path(0,y,boot,[kx+1,ky+1,ax+1,ay]);
     d.line(kx-1,y+ky+1,kx+1,y+ky+1,light?'a':'6');
     edge(0,y+(i===3?1:0),boot,shoe);
     if(near)d.dot(ax,y+ay-1,'6');
     return
   }
   const phase=walk?step[i]:0, y=21+Math.min(dy,0);
   const heel=side?(near?-3:3):base+(front?0:Math.round(phase*.74))+(walk?0:near?-1:1);
   const toe=side?4:diag?3:1, z=walk?(rear?-1:1)*phase:near?1:-1;
   const footY=42-(walk?lift[i]+(i>=4&&z<0?1:0):0);
   const knee=base+(front?0:walk?Math.round([3,3,2,0,-2,-1,3,4][i]*.84):near?0:1);
   const kneeY=footY-10-(walk&&i>5?1:0);
   const x0=base+dx;
   const points=[x0-2,y-1,x0+2,y-1,x0+3,y+4,knee+2,kneeY+2,knee-2,kneeY+2,x0-2,y+4];
   edge(0,0,l,points);
   if(light)d.line(x0-1,y+3,knee,kneeY-1,'p');
   const leather=light?'6':'4';
   edge(0,0,leather,[knee-2,kneeY,knee+2,kneeY,heel+1,footY-3,heel+toe,footY-1,heel+toe,footY,heel-2,footY,heel-2,footY-2]);
   d.line(knee-1,kneeY+1,knee+1,kneeY+1,light?'a':'6');
   if(light)d.line(knee-1,kneeY+2,heel-1,footY-2,'6');
   if(front){
     d.stamp(heel-2+(sg<0?-1:0),footY-2,sg<0?'.k66k/k666k/kkkkk':'k66k./k666k/kkkkk');
   }else if(!side){
     d.rect(heel-1,footY-1,4,1,leather);
     d.rect(heel-1,footY,5,1,'k')
   }
   if(light){d.dot(knee-1,kneeY+3,'S');d.dot(knee-1,kneeY+4,'S')}
 }
 function cape(){
   if(c.cape==='None')return;
   const wide=c.cape==='Long', end=Math.min(39,(wide?37:27)+dy);
   const drift=air+(walk&&side?-3:0), x=dx+lean;
   if(rear&&diag){
     // Show the back panel in three-quarter view, not just the trailing edge.
     edge(x,0,'A',[-4,10+dy,3,10+dy,2,17+dy,1+drift,end-1,-4+drift,end-2,-10+drift,end,-7,19+dy]);
     fill(x,0,'a',[-3,11+dy,1,11+dy,-1,18+dy,-1+drift,end-3,-4+drift,end-4,-8+drift,end-2]);
     path(x,0,'n',[-8+drift,end-2,-4+drift,end-4,drift,end-3]);
   }else if(side||diag){
     edge(x,0,'A',[-2,9+dy,1,11+dy,-3,19+dy,-6+drift,end-2,-10+drift,end,-8+drift,end-4,-11+drift,end-2,-8,19+dy,-5,11+dy]);
     path(x,0,'a',[-4,12+dy,-7,21+dy,-9+drift,end-3,-6+drift,end-5]);
   }else{
     const shoulder=rear?4:5;
     edge(dx,0,'A',[-shoulder,10+dy,shoulder,10+dy,8+drift,end-2,10+drift,end,3+drift,end-1,0,end,-7+drift,end-2,-10+drift,end]);
     fill(dx,0,'a',[-4,12+dy,2,12+dy,6+drift,end-3,1+drift,end-5,-2+drift,end-3,-4,21+dy,-7+drift,end-4]);
     path(dx,0,'n',[-6+drift,end-3,1+drift,end-2,6+drift,end-3])
   }
 }
 function skirt(){
   const swingX=walk?(front?air:Math.round(steps[clothFrame]/(long?3:6))):0;
   const b=5+broad, end=coat||c.cut==='Tunic'?Math.min(37,27+dy):40;
   const flare=walk&&long&&!front?[2,0,-1,0][f%4]:0;
   const left=-b-2+Math.min(0,swingX)-flare,right=b+2+Math.max(0,swingX)+flare;
   const y=18+dy,x=dx;
   edge(x,0,'T',[-4,y,4,y,right-2,end-6,right+1,end-1,right-2,end,0,end-1,left,end,left+1,end-4,-5-broad,y+5]);
   fill(x,0,'t',[-3,y+2,3,y+2,right-1,end-3,2,end-4,1,end-2,-1,end-3,-1,y+6,-4,end-2,left+2,end-3]);
   if(!coat&&end-y>9){
     path(x,0,'p',[-2,y+4,-3,end-7,-4,end-4]);
     path(x,0,'T',[-4,y+5,-5,end-5]);
     for(let j=0;j<4;j++)d.dot(x+2+j%2,end-5-j,'t');
     path(x,0,'T',[2,y+5,3,end-5,4,end-3]);
     path(x,0,'a',[left+1,end-2,-2,end-3,1,end-2,5,end-3,right-1,end-2]);
   }
   if(c.cut==='Apron'&&!rear){
     const shift=side?3:diag?2:0;
     edge(x+shift,0,'7',[-4,y+1,3,y+1,5,end-7,3,end-5,-5,end-5,-3,y+5]);
     fill(x+shift,0,'F',[-2,y+2,1,y+2,3,end-8,-3,end-7]);
   }
   if(coat&&!rear){
     const opening=side?5:diag?2:0;
     fill(x+opening,0,'P',[0,y+1,4,end,-3,end]);
     path(x+opening,0,'a',[-3,end-1,0,y+2,3,end-1]);
   }
 }
 function torso(){
   const rows=bodies[v];
   for(let j=0;j<(long||coat||c.cut==='Tunic'?11:rows.length);j++){
     const off=dx+Math.round(lean*Math.max(0,10-j)/10), yy=8+j+dy;
     const row=rows[j];
     const extra=j<2?0:broad;
     // Widen the fabric around the chest trim while keeping the trim on its seam.
     const chestTrim=extra>0&&row[5]==='a';
     const centerInk=chestTrim?row[4]:row[5];
     d.stamp(off-6-extra,yy,row.slice(0,5)+centerInk);
     if(extra)d.rect(off-extra,yy,extra*2,1,j===10?'6':centerInk);
     d.stamp(off+extra,yy,row.slice(6));
     if(chestTrim)d.dot(off-1,yy,'a');
   }
   if(!rear&&c.cut==='Dress'){
     const x=dx+lean+(side?2:diag?1:0);
     d.stamp(x-2,10+dy,'uFFFu/.uFu./..e../.tAt./..a../.tAt.');
   }
   if(!rear&&coat){
     d.line(dx-2+lean,10+dy,dx,17+dy,'a');
     d.line(dx+3+lean,10+dy,dx+1,17+dy,'a');
   }
   if(!rear&&!side&&c.cut==='Doublet'){
     const line=dx+lean+(v?1:0);
     d.stamp(line-1,11+dy,'.e./.A./.e./.A./.e.');
   }
   if(!rear)d.dot(dx+(front?0:side?3:2),18+dy,'e');
 }
 // Each sleeve is a stack of horizontal runs. The offset of each run
 // is authored directly, including the folds at the elbow and the cuff.
 function arm(near){
   const i=near?f:(f+4)%8,sg=near?nearSide:-nearSide;
   const act=thinking ? near===leftArmIsNear : front?!near:near;
   const shoulderOffset=diag&&!near&&!walk&&!rearDiagonal?1:0;
   const ox=dx+lean+shoulderOffset+(side?(near?-1:1):sg*((diag?near?4:3:5)+broad));
   const oy=10+dy+(acting?.shoulder??0),lit=near||front;
   if(v===0&&act&&reach){
     d.stamp(ox-3,oy,frontReach[reach-1]);
     return
   }
   if(thinking&&v===4&&act&&f>0){
     d.stamp(ox-3,oy,backThink[thinkHold?1:0]);
     return
   }
   if(thinking&&act&&f>0&&(dir===5||dir===7)){
     const fromBehind=dir===5;
     const [top,forearm]=(fromBehind?backLeftThink:frontLeftThink)[f-1];
     let upper=c.cut==='Dress'?sleeves.dress:sleeves.fitted;
     if(!fromBehind&&f===5)upper=[...upper,'.kuUk','.kuk.'];
     const elbow=fromBehind?3:-4;
     upper.forEach((ink,j)=>{
       const x=Math.round(ox+(elbow-ox)*j/(upper.length-1));
       d.stamp(x-2,oy+j,fromBehind?ink.split('').reverse().join(''):ink)
     });
     d.stamp(fromBehind?2:-6,oy+top,forearm);
     return
   }
   if(near&&acting?.guard){
     d.stamp(ox-1,oy,guarded[v]);
     return
   }
   // A single late accent interrupts an otherwise held angry stance.
   const accent=talk&&acting?.brace&&act&&f>=3&&f<=5;
   const held=acting&&acting.mood!=='neutral'&&!accent;
   let row=[0,0,0,0,0,0,0,0,0,0,0,0,0];
   let wrist, palm=false;
   if(walk&&v===4){
     row=Array.from({length:rearSleeveLength[i]},(_,j)=>j<3?0:sg);
   }else if(walk){
     const runs=[
       [0,0,-1,-1,-2,-2,-3,-3,-4,-5,-5,-6],
       [0,0,0,-1,-1,-2,-2,-3,-3,-4,-4,-5,-5],
       [0,0,0,0,-1,-1,-1,-1,-1,-1,-1,0,0,0],
       [0,0,0,0,0,0,1,1,1,2,2,3,3],
       [0,0,0,1,1,1,2,3,4,5,6],
       [0,0,0,0,1,1,1,2,3,4,5,5],
       [0,0,0,0,-1,-1,-1,-1,0,0,1,1,2],
       [0,0,-1,-1,-1,-2,-2,-2,-3,-3,-3,-3,-3]
     ];
     row=runs[i].map((x,j)=>{
       if(!front){
         const swingX=acting?.afraid?Math.round(x*.5):x;
         const across=rearDiagonal ? .5 : .76;
         return diag?Math.round(swingX*across)+(rearDiagonal&&j<3?0:sg):swingX
       }
       if(j>7&&swing[i]>0)return j===8?0:-sg;
       return j<3?0:sg
     });
     if(front&&swing[i]>2)row=row.slice(0,-1)
   }else if(held){
     if(acting.afraid){
       row=side?[0,0,-1,-1,-1,-1,-1,-1,0,1,2,3]:[0,0,1,1,1,1,1,1,0,0,-1,-1].map(n=>sg*n);
     }else{
       row=side?[0,0,-1,-1,-2,-2,-3,-3,-3,-2,-2,-1]:[0,0,1,1,2,2,2,2,2,2,1,1].map(n=>sg*n);
       if(!near)row.push(row.at(-1));
     }
   }else if(act&&((thinking&&f>0)||(talk&&f>0&&f<7)||reach)){
     const rearReach=reach>0&&rearDiagonal;
     let h,wx,ex,ey;
     if(thinking){
       const chin=handOverChin?3:[0,2,4,4,0][v];
       const [elbowY,wristY,towardsChin]=thinkLift[f-1];
       ex=side?0:sg*2;
       ey=elbowY;
       h=handOverChin?3:wristY;
       wx=Math.round((chin-ox)*towardsChin);
     }else if(talk&&rearDiagonal){
       const gesture=accent ? [0,2,0][f-3] : f-1;
       [ex,ey,wx,h]=rearTalk[gesture];
     }else if(talk){
       h=accent?[9,3,8][f-3]:[0,7,4,3,5,4,6,0][f];
       wx=accent&&f!==4?(front?4:6):(front?6:9);
     }else if(rearReach){
       // Foreshorten the reach from the near shoulder. At full extension
       // the fingertip still lands at the scripted contact position.
       h=[0,10,6,2][reach];
       wx=Math.max(1,[0,1,3,5][reach]-2*broad);
       ex=Math.floor(wx/2);
       ey=[0,9,6,3][reach];
     }else{
       h=[0,8,4,2][reach];
       wx=front?2+reach:4+reach*3;
     }
     if(!front&&!rearReach&&reach>=2){
       d.stamp(ox-2,oy,reaching[reach-2]);
     }else{
       ex??=Math.round(wx*.5);
       ey??=talk?7:h;
       const sleeveInk=thinking&&!lit?'U':'u';
       const innerElbow=ex-2;
       edge(ox,oy,sleeveInk,[-1,0,1,0,ex+1,ey,ex-1,ey+1,innerElbow,ey,-2,2]);
       path(ox,oy,'U',[-1,2,ex-1,ey]);
       d.dot(ox,oy+1,thinking&&!lit?'u':'I');
       edge(ox,oy,sleeveInk,[ex-1,ey-2,wx-1,h-2,wx+1,h-1,wx+1,h+1,ex+1,ey+2,innerElbow,ey+1]);
       d.line(ox+ex,oy+ey,ox+wx,oy+h,sleeveInk);
       d.line(ox+wx,oy+h-1,ox+wx,oy+h+1,'a');
     }
     wrist=[ox+wx+(thinking?-1:1),oy+h-(thinking?4:2)];palm=!thinking;
   }else if(bent>=3&&rear){
     if(!act)row=rearPickup.far;
     else if(v===4)row=bent>=8?rearPickup.backContact:rearPickup.backLower;
     else row=bent>=8?rearPickup.contact:rearPickup.lower;
   }else if(bent>=3){
     if(act){
       row=bent>=8?[0,0,1,1,1,2,2,3,3,4,4,5,5,6,6,6]:[0,0,0,1,1,1,2,2,2,3,3,3,4,4];
       if(front)row=row.map(n=>-Math.round(n*.5))
     }else row=[0,0,-1,-1,-2,-2,-2,-1,0,1,2]
   }else if(!side){
     row=[0,0,1,1,1,1,1,1,1,1,1,0,0].map(n=>sg*n)
   }else row=[0,0,0,0,0,-1,-1,-1,-1,0,0,1,1];
   if(!wrist){
     const upper=c.cut==='Dress'?sleeves.dress:sleeves.fitted;
     const cuff=c.cut==='Robe'?sleeves.robe:sleeves.cuff;
     for(let j=0;j<row.length;j++){
       const toWrist=row.length-1-j;
       let ink=upper[j]??cuff[toWrist]??'.kuUk';
       if(!lit){
         ink=ink.replaceAll('u','U').replace('I','U');
         if(j<4)ink=ink.replace('U','u')
       }
       if(sg>0)ink=ink.split('').reverse().join('');
       d.stamp(ox+row[j]-2,oy+j,ink)
     }
     wrist=[ox+row.at(-1)-1,oy+row.length];
   }
   const [mx,my]=wrist;
   if(handOverChin&&act){
     handAtChin=[mx,my];
     return
   }
   if(held&&acting.brace)d.stamp(mx,my,'ksk/ssS/kSk/.k.');
   else d.stamp(mx,my,palm?'..sk/ssssk/SSSk/.kk.':sg<0?'ksk/kss/kSs/.kk':'ksk/ssk/sSk/kk.')
 }
 function hairBack(){
   if(!['Waves','Braid'].includes(c.hair)||rear)return;
   const x=dx+lean,y=dy;
   if(c.hair==='Waves'){
     d.stamp(x-6+air,y+3,'..khhKhKhk./.khHhhKhhK./.khhhKhhHhK/kHhhKhhKhhK/khhKhHhhKhhK/KhKhhhKhhhhK/.KhKhKhKKhhK/KhKhKhhK.KhK/.KK..KK..KK')
   }else d.stamp(x-6+air,y+4,'.KhK/KhK/.KhK/KhK/.KhK/KhK/.KhK/KhK/.KhK/aaa/.hK')
 }
 if(!rear)cape();
 if(!long){leg(false);leg(true)}
 else for(const near of [false,true]){
   const sign=near?nearSide:-nearSide;
   const phase=(f+(near?0:4))%8;
   const strideScale=side ? .96 : rearDiagonal ? .62 : .69;
   const x=(side?0:sign*(front?3:2))+(walk&&!front?Math.round(steps[phase]*strideScale):side?sign*3:0);
   const up=walk&&phase>=4?[0,1,2,1][phase-4]:0;
   if(rearDiagonal&&!near)d.stamp(x-2,39-up,'.k64k/.k64k/k664kk/kkkkkk');
   else d.stamp(x-2,39-up,front?'.k66k/.k66k/k666k/kkkkk':'.k66k../.k66kk./k66666k/kkkkkkk')
 }
 hairBack();
 const farArmOverTorso=diag ? !walk&&!rearDiagonal : front&&!rearThinking&&(!walk||swing[(f+4)%8]>1);
 const nearArmUnderTorso=thinking&&v===4&&f>0;
 if(!farArmOverTorso)arm(false);
 if(nearArmUnderTorso)arm(true);
 if(long||coat||c.cut==='Tunic')skirt();
 torso();
 if(farArmOverTorso)arm(false);
 // Seen from behind, the cloth falls over both sleeves for the whole swing.
 const underCape=rear&&c.cape!=='None';
 const armBehindHead=underCape||rearThinking;
 if(armBehindHead&&!nearArmUnderTorso)arm(true);
 if(underCape)cape();
 const thinkHeadShift=dir===5&&thinkHold?1:0;
 const faceX=dx+lean+(bent>=7&&!front?2:0)+(acting?.headX??0)+thinkHeadShift;
 const faceY=dy+(bent>=7?2:0)+(anim==="think"&&[2,3].includes(f)?1:0)+(acting?.headY??0);
 drawHead(d,c,v,faceX,faceY,anim,f,air,acting);
 if(handAtChin)d.stamp(...handAtChin,'ksk/ssk/sSk/kk.');
 if(!armBehindHead)arm(true);
 const out=flip?new Surface(W,H):surface;
 if(flip)out.paste(surface,0,0,true);
 const patch=recipe.edits?.[anim+'-'+dir+'-'+f];
 if(patch)for(const [key,val] of Object.entries(patch)){
   const i=Number(key);if(Number.isInteger(i)&&i>=0&&i<W*H&&((val>=0&&val<16)||val===255))out.data[i]=val
 }
 return out
}
