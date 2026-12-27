/* Briar Glen • 320 × 200 inked background + a separate foreground plane.
   One seeded stream feeds rand(), so reordering any call repaints the scene. */
import {Surface} from '../../core/surface.js';

export function scenery(){
 let a=new Surface(320,200,9),seed=419;
 function rand(n){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return Math.floor((seed/4294967296)*n)}
 const R=(...q)=>a.rect(...q),L=(...q)=>a.line(...q),P=(...q)=>a.poly(...q),D=(...q)=>a.dot(...q),O=(...q)=>a.oval(...q),S=(...q)=>a.stamp(...q),T=(...q)=>a.path(...q);
 function shade(x,y,w,h,c,k,mask){
   const pattern=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
   for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if((mask==null||a.get(i,j)===mask)&&pattern[4*(j&3)+(i&3)]<k)D(i,j,c)
 }
 function birds(x,y){S(x,y,'88...88/..8.8../...8...')}
 // Sky bands and piled clouds.
 for(let y=0;y<84;y++){
   const inks=[9,11,15,14,13],b=Math.max(0,(y-4)/18),i=Math.min(3,Math.floor(b));
   R(0,y,320,1,inks[i]);shade(0,y,320,1,inks[i+1],Math.round((b-i)*8)*2)
 }
 O(169,49,19,19,15);
 function cloud(x,y,w){
   for(let i=0;i<16;i++){
     const xx=x+rand(w),h=1+rand(3+Math.floor(9*Math.sin((xx-x)/w*3.14)));
     O(xx,y-1,h+rand(7),h,15)
   }
   R(x-8,y,w+16,7,15);R(x-9,y+3,w+20,3,13);
   for(let i=0;i<w;i+=5)R(x+i,y-1+rand(6),rand(17)+3,1,rand(2)?15:13)
   R(x+5,y+6,w+4,2,14)
 }
 cloud(176,27,48);cloud(45,27,42);cloud(97,52,29);birds(154,21);birds(165,17);birds(173,25);
 // Three ridgelines with lifted, broken light on the western faces.
 const peaks=[[40,54],[71,47],[88,66],[106,59],[136,71],[167,58],[188,40],[211,55],[237,41]];
 for(const [x,y] of peaks){
   P(9,x-45,93,x,y,x+47,94);
   P(7,x-45,93,x,y,x-7,y+14,x-4,y+13,x-22,y+33);
   T(15,x-14,y+14,x,y,x-1,y+6,x+5,y+6,x+12,y+14);
   for(let i=0;i<54;i++){let j=rand(26);D(x-j+rand(7),y+j,rand(2)?7:15)}
 }
 shade(40,68,200,23,1,5,9);
 // Starling Keep
 function turret(x,y,w,h,r,flag){
   R(x-w,y,w*2+1,h,1);R(x-w+1,y,w+1,h,7);R(x-w+1,y,2,h,15);
   R(x+1,y,w-1,h,8);shade(x+1,y,w-1,h,9,8);
   R(x-w-1,y,w*2+3,3,1);R(x-w-1,y,w*2+2,1,15);
   for(let k=y+5;k<y+h-3;k+=8){R(x-2,k,1,3,1);R(x+2,k,1,3,1)}
   P(1,x-w-2,y,x,y-r,x+w+2,y);P(9,x-w-1,y-1,x,y-r+2,x,y-2);
   L(x-w,y-2,x,y-r+1,11);D(x,y-r,14);
   if(flag){L(x,y-r,x,y-r-8,1);T(4,x+1,y-r-7,x+5,y-r-6,x+9,y-r-7);L(x+1,y-r-6,x+6,y-r-5,12)}
 }
 P(8,78,90,104,69,125,56,148,62,169,83,182,94);
 turret(108,56,4,21,13,0);turret(128,39,6,31,19,1);turret(141,52,4,21,13,0);
 R(109,58,34,16,7);R(131,58,15,17,8);
 for(let x=109;x<144;x+=4){R(x,56,2,4,15);R(x+1,63,1,3,1)}
 turret(118,51,5,22,17,0);turret(150,62,3,15,10,1);
 R(100,69,51,9,7);shade(101,71,49,7,8,6);O(126,74,3,3,1);R(123,74,7,6,1);
 for(let x=99;x<150;x+=4)R(x,67,2,3,15);
 for(let i=0;i<3;i++){
   let bottom=99+i*9;
   for(let x=0;x<248;x++){
     const top=Math.round(78+i*7+6*Math.sin(x*.052+i)+5*Math.cos(x*.088)-rand(3));
     R(x,top,1,bottom-top,[3,2,1][i]);
     if(rand(3)===1)L(x,top,x,top-rand(7),[3,2,1][i]);
     if(rand(2))D(x,top,[11,10,3][i])
   }
 }
 // Pine forest along the far bank
 function pine(x,y,h,ink,light){
  L(x,y,x,y-h,ink);
  for(let j=2;j<h-2;j++){
    const w=Math.round(j*.21*(.67+.33*Math.sin(j*1.7)))+rand(2);
    L(x-w,y-h+j+1,x+w,y-h+j,ink);if(rand(3))R(x-w,y-h+j,1+rand(3),1,light)
  }
 }
 for(let i=0;i<90;i++){let x=rand(220);pine(x,105+rand(5),9+rand(16)+Math.max(0,Math.round((Math.abs(x-131)-27)*.33)),rand(2)?1:2,3)}
 // A gentle S bend in the river.
 for(let y=105;y<152;y++){
  const right=147-(y-105)*1.52+6*Math.cos(.26*y);
  R(0,y,right,1,y<110?1:9);shade(0,y,Math.round(right),1,3,6);
  for(let j=0;j<14;j++)R(rand(right-8),y,rand(10)+1,1,[1,9,11,11,3][rand(5)]);
  R(105-(y-105)*1.6-rand(11),y,rand(12)+4,1,rand(2)?15:11)
 }
 // Stone footbridge
 function bridge(){
   for(let x=52;x<158;x++){
     const t=(x-103)/51, y=91+Math.round(13*t*t);
     const h=117-Math.round(17*Math.sqrt(Math.max(0,1-((x-103)/32)**2)));
     R(x,y,1,h-y,0);R(x,y,1,h-y-2,8);
     if(x%7===1)R(x,y+3,1,3,1);
     if(x%7===4)R(x,y+7,1,4,1);
     R(x,y,1,2,7);D(x,y,15);
     if(x%8===0)R(x,y,1,3,8);
     R(x,h-4,1,2,7);if(x%6===2)R(x,h-4,1,2,8);
     if((x<74||x>132)&&rand(2))R(x,117,1,rand(5),1)
   }
   for(let x=62;x<150;x+=20){const y=Math.round(91+13*((x-103)/51)**2);R(x,y-4,4,5,8);R(x,y-4,2,5,7);R(x-1,y-5,6,1,15)}
 }
 bridge();
 // Meadow and winding road. Lay down the dither fields before the stones.
 for(let y=95;y<200;y++){
   const tip=y<124?144+.21*(y-95):Math.max(0,155-6*(y-124));
   R(tip,y,320-tip,1,2);shade(Math.round(tip),y,320,1,10,y>182?5:10);
   if(y<124)continue;
   const x=175+(y-124)*.6+9*Math.sin(y*.13), r=12+(y-124)*3.26;
   const lo=Math.max(tip,Math.round(x-r)),hi=Math.round(x+r);
   R(lo,y,hi-lo,1,6);shade(lo,y,hi-lo,1,13,8);
   if(y<179)shade(lo+8,y,hi-lo-12,1,14,2);
 }
 for(let j=0;j<780;j++){
  const x=rand(320),y=125+rand(75),k=a.get(x,y);
  if([6,13,14].includes(k)){
    R(x,y,rand(y>155?10:6)+2,1,rand(2)?6:13);
    if(rand(7)===0){R(x,y,3,1,4);R(x,y-1,2,1,14)}
  }
 }
 function tuft(x,y,n=1){
   const c=rand(3)?2:3;
   for(let i=-3;i<=3;i++){const h=rand(n+4);L(x,y,x+i,y-h,c);if(rand(2))D(x+i,y-h,10)}
 }
 for(let i=0;i<480;i++){
  let x=rand(320),y=104+rand(96);if([2,10].includes(a.get(x,y)))tuft(x,y)
 }
 function clump(x,y,w,h,kind=0){
   const sets=[[0,1,2,3,10],[1,2,3,10,14],[0,1,3,2,10],[1,2,10,10,14]],c=sets[kind];
   O(x,y,w,h,c[0]);
   for(let i=0;i<55;i++){
     const xx=rand(2*w+1)-w, yy=rand(2*h+1)-h;
     if((xx/w)**2+(yy/h)**2>1)continue;
     const u=x+xx,v=y+yy, k=Math.min(3,Math.max(0,Math.round(1-yy/h+xx/w*.7+rand(2)*.62)));
     O(u,v,2+rand(4),2+rand(2),c[k]);
     for(let j=0;j<6;j++)R(u+rand(8)-4,v+rand(4)-3,1+rand(3),1,c[Math.min(4,k+rand(2))])
   }
 }
 for(let i=0;i<19;i++)clump(186+rand(142),58+rand(53),12+rand(20),16+rand(15),0);
 for(let i=0;i<8;i++)clump(168+rand(43),104+rand(17),13,10,i%3);
 // Timbered inn, fieldstone foundation, thatch and crooked chimney.
 P(0,205,68,244,39,288,42,326,83,325,131,210,131);
 R(211,73,109,54,6);R(214,78,100,44,7);
 P(13,210,78,246,37,282,79);
 P(15,216,78,246,41,272,78);
 R(283,81,38,51,8);shade(283,81,38,51,4,8);
 for(let i=0;i<170;i++)D(214+rand(67),78+rand(43),rand(2)?13:15);
 for(let x of [211,219,244,272,281,310]){R(x,78,4,48,0);R(x,78,2,48,4);L(x,79,x,123,6)}
 for(let y of [78,83,116,121]){R(210,y,110,3,0);R(211,y,108,1,4)}
 for(let i=0;i<3;i++){L(244+i,40,244+i,78,4);L(215+i,79,244+i,56,4);L(245+i,56,272+i,78,4)}
 for(let x=210;x<320;x+=8){R(x,124,7,5,8);R(x,124,6,1,7);R(x+4,129,7,4,8);R(x+4,129,6,1,7)}
 // interlocking shingles
 P(0,245,33,302,29,329,80,279,84);P(4,246,34,300,31,328,77,278,82);
 for(let row=0;row<11;row++)for(let j=0;j<10;j++){
   const x=247+row*3+j*6-(row%2)*3,y=34+row*4-Math.floor(j*.5);
   R(x,y,6,4,4);R(x,y,5,1,0);R(x,y+1,4,2,rand(4)?12:6);D(x,y+1,13);R(x+4,y+1,1,2,5)
 }
 R(280,14,13,35,0);R(281,15,11,33,4);R(281,15,6,33,6);
 for(let i=0;i<9;i++){const y=16+i*4;R(281,y,11,1,0);R(284+i%2*4,y+1,1,3,0);R(281,y+1,4,1,13)}
 R(278,12,17,5,0);R(279,13,15,2,8);R(280,13,9,1,7);
 for(let i=-3;i<=3;i++){const k=i===-3||i===3?0:i<0?6:4;L(201,81+i,245,33+i,k);L(245,33+i,285,81+i,k)}
 T(14,203,78,245,32,282,77);T(0,201,84,245,37,284,84);R(281,80,39,5,0);R(285,81,35,1,6);
 function windowAt(x,y){
   R(x-2,y-2,16,20,0);R(x-1,y-1,14,18,6);R(x,y,12,16,4);
   for(let i=0;i<2;i++)for(let j=0;j<3;j++){
     R(x+i*6,y+j*5,5,4,14);R(x+i*6,y+j*5,4,2,15);D(x+4+i*6,y+j*5+3,13)
   }
   R(x-3,y+16,18,3,0);R(x-3,y+16,17,1,6)
 }
 windowAt(226,92);windowAt(239,57);windowAt(292,92);
 O(260,100,11,12,0);R(249,100,23,33,0);O(260,100,9,10,4);R(251,100,19,32,4);
 for(let i=0;i<5;i++){const x=251+i*4,y=91+Math.abs(i-2)*3;R(x,y,3,131-y,6);R(x,y+1,1,129-y,4)}
 for(const y of [101,123]){R(251,y,9,2,0);D(257,y,8)}
 O(266,114,2,2,0);R(265,113,2,2,14);
 R(245,131,29,6,0);R(246,131,27,3,8);R(246,131,23,1,7);
 R(242,135,34,4,0);R(243,135,32,2,8);R(243,135,23,1,7);
 for(let j=0;j<4;j++){clump(308+rand(10),124,18,14,1);clump(210+rand(13),125,10,8,3)}
 for(let j=0;j<22;j++){
   const x=279+rand(9),y=84+rand(26);R(x,y,2,3,2);D(x+1,y,10)
 }
 // Brass swinging sign and tankard.
 R(185,80,31,3,0);R(186,80,26,1,6);L(204,83,213,91,0);
 R(189,83,1,6,0);R(201,83,1,6,0);
 S(185,88,'..00000000000000000../.0666666666666666660./067777777777777777760/067222222222222222760/0672222fffff222222760/067222fffffff22222760/0672226eeee6666222760/0672226eeee6226222760/0672226eeee6666222760/0672226eeee6222222760/067222666666222222760/067222222222222222760/067777777777777777760/.0666666666666666660./..00000000000000000..');
 // Elder oak, rooted in the near bank.
 for(let i=0;i<10;i++)clump(13+rand(51),50+rand(54),21,24,0);
 for(let i=0;i<10;i++)clump(5+rand(103),rand(28),20,15,i%3);
 const tree=[-1,148,3,115,12,86,10,58,2,45,-8,41,-8,23,25,43,42,23,55,5,61,7,53,28,45,42,72,37,94,22,111,22,91,35,75,44,51,49,38,63,32,92,36,121,54,140,66,145,48,146,61,155,33,151,19,157];
 P(0,...tree);
 P(4,0,141,11,107,16,77,14,56,0,42,0,32,25,49,46,20,37,47,72,40,49,48,32,64,29,97,34,124,49,142,29,137,43,147,19,139);
 P(6,22,130,21,111,27,94,25,68,34,53,55,45,35,57,29,69,27,96,32,125,47,141,28,134);
 T(6,2,37,21,56,18,96,8,127,17,116,18,138);
 T(0,2,45,16,57,19,79,14,100,16,105,10,129);
 T(0,24,116,20,93,24,83,24,60,32,50,41,46);T(0,27,117,34,134,43,141,29,136);
 for(let i=0;i<145;i++){
   const x=rand(50),y=36+rand(105),k=a.get(x,y);
   if(k===4||k===6)L(x,y,x+rand(3)-1,y+rand(7),rand(3)?0:k===4?6:13)
 }
 for(let i=0;i<13;i++)clump(rand(83),rand(32)-6,15+rand(10),11+rand(9),i%3===0?1:0);
 for(let i=0;i<8;i++)clump(298+rand(41),rand(20)-10,16,9,0);
 for(let i=0;i<13;i++)clump(rand(61),135+rand(13),16,11,i%3);
 // Lantern on the tree.
 L(63,44,63,68,0);S(58,66,'....000..../...06060.../..0000000../.066666660./00000000000/.0eeefee0../.06eeefe0../.06feeee0../.06eee6e0../.04466660../00000000000/..066660.../...0000....');
 // Foreground is a separate layer so the actor can pass behind leaves.
 const back=a;a=new Surface(320,200);
 for(let x=-2;x<325;x+=4){
   const y=196-Math.round(23*Math.pow(Math.abs(x-164)/164,3))+rand(10);
   R(x,y,5,44,0);tuft(x,y+2,4+rand(5))
 }
 for(let i=0;i<21;i++){
   const x=rand(2)?rand(72):257+rand(68);
   clump(x,199-rand(15),17,11,i%2?0:2)
 }
 function flower(x,y,col){
  L(x,y,x+1,y-6,2);R(x-2,y-4,3,1,10);R(x+1,y-2,3,1,10);
  D(x+1,y-8,col);R(x,y-7,3,1,col);D(x+1,y-6,col);D(x+1,y-7,14)
 }
 for(let i=0;i<58;i++){
   let x=rand(321),y=199-Math.floor(15*Math.pow((x-160)/160,2))+rand(8)-4;
   flower(x,y,[12,15,13,9][rand(4)]);
   if(i<27)flower(rand(54),149+rand(12),rand(2)?12:15)
 }
 S(19,164,'....000000...../...0cccfcc0..../..0cfcccccc0.../.0cccccffccc0../0cffccccccfcc0/04444444444440/.000077700000./.....7ff7....../.....7ff7....../....077f70.....');
 S(37,172,'...0000../..0cfcC0./.0cccccc0/0cfccffcc0/0444444440/...0770../...07f0../...07f0..');
 return {back,front:a}
}
