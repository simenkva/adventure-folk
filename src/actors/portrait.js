/* A conversation miniature for any wardrobe. It is painted in the same
   layers as the figure, so each costume choice shows up in the close-up. */
import {dyes,hairs,skins,normalize} from './catalog.js';
import {expression,miniature} from './miniature.js';
import {reading} from './performance.js';

export function portrait(recipe,frame=0,options){
 const c=normalize(recipe),p=miniature([[5,30],[46,7],[45,38],[6,9]]);
 const [T,t,q]=dyes[c.cloth],[U,u,I]=dyes[c.sleeve],[A,a,n]=dyes[c.trim],[K,h,H]=hairs[c.hairColor];
 const dark=c.skin==='Umber'||c.skin==='Bronze',s=skins[c.skin][1],L=skins[c.skin][2],S=dark?4:6;
 const ink={k:0,K,h,H,S,s,L,T,t,q,U,u,I,A,a,n,e:14,E:6,F:15,g:8,w:12,r:4};
 const soft=c.cut==='Dress'||c.cut==='Apron',wide=c.build==='Broad'?3:c.build==='Medium'?1:0;
 const beard=c.beard!=='None',hood=c.hat==='Hood',covered=c.hat!=='None'&&c.hat!=='Crown';
 const shape=(i,...pts)=>{p.poly(i,...pts);p.path(0,...pts,...pts.slice(0,2))};
 const fill=(...v)=>p.poly(...v),line=(...v)=>p.path(...v),stamp=(x,y,rows)=>p.stamp(x,y,rows,ink);
 const {blink,raise,mouth}=expression(frame);
 const x0=6-wide,x1=43+wide;
 // Everything that hangs behind the neck
 if(c.cape!=='None'){
   shape(A,x0-6,55,x0-4,46,x0+3,40,15,37,34,37,x1-2,41,x1+4,47,x1+6,55);
   line(a,x0-4,52,x0-2,46,x0+4,42,13,39);line(a,x1+3,52,x1+1,47,x1-3,43)
 }
 if(!hood){
   if(c.hair==='Waves'){
     shape(K,11,14,7,21,8,28,4,34,6,40,3,46,8,50,13,48,17,51,22,44,20,30);
     shape(K,37,20,41,27,40,34,43,40,41,46,36,45,33,38);
     fill(h,10,20,10,29,7,35,9,40,7,45,12,45,15,47,17,40,15,28);
     line(H,11,22,12,29,9,35,11,41);line(H,14,32,13,38,15,44);line(K,17,33,15,38,18,45);line(h,39,30,38,36,40,42)
   }
   if(c.hair==='Bob'){
     shape(K,10,14,6,22,6,33,9,39,16,40,20,34,19,22);
     shape(K,37,18,42,25,42,34,38,38,34,35);
     fill(h,9,20,8,32,11,37,15,37,16,26);line(H,10,24,10,32,12,35);line(h,40,27,40,33)
   }
   if(c.hair==='Curls'){
     for(const [x,y,r] of [[10,17,5],[7,24,5],[8,32,5],[12,38,4],[39,20,4],[41,27,4],[40,34,3]]){
       p.oval(x,y,r+1,r+1,0);p.oval(x,y,r,r,K);p.oval(x,y-1,r-2,r-2,h);line(H,x-2,y-1,x-1,y-2,x,y-2)
     }
   }
   if(c.hair==='Bun'&&c.hat!=='Scarf'){
     p.oval(9,13,7,6,0);p.oval(9,13,6,5,K);p.oval(8,12,4,3,h);line(H,5,12,7,9,10,9);line(K,6,14,9,12,12,13)
   }
 }
 if(hood){shape(T,9,46,3,36,4,20,10,8,22,2,34,4,42,12,44,24,42,36,36,45);fill(t,8,40,6,34,7,20,13,9,23,5,16,16,13,30,15,43)}
 // Neck, shoulders and the cut of the bodice
 shape(U,x0-4,55,x0-2,48,x0+3,44,16,41,34,41,x1-4,45,x1,49,x1+2,55);
 fill(u,x0-2,55,x0,49,x0+4,46,14,43,12,55);fill(u,x1-6,46,x1-2,50,x1,55,x1-6,55);
 line(I,x0,51,x0+2,48,x0+6,46);
 shape(T,x0+6,55,x0+7,48,14,42,22,40,34,42,x1-6,46,x1-7,55);
 fill(t,x0+8,55,x0+9,49,15,44,23,43,30,55);line(q,x0+10,50,14,46,18,45);
 shape(S,18,32,32,33,33,43,31,46,27,49,22,46,17,42);
 fill(s,22,39,31,41,31,44,27,47,23,44);
 if(c.cut==='Doublet'){
   shape(u,16,40,22,42,26,47,22,51,13,45);shape(u,35,41,30,43,27,47,31,51,38,45);
   line(I,17,42,21,44,23,47);line(0,27,49,27,55);stamp(26,50,'ae./.../ae./.../ae.')
 }else if(c.cut==='Dress'){
   shape(u,12,43,17,40,22,47,27,50,31,47,34,41,38,44,34,50,27,54,19,50);
   line(I,14,43,19,48,27,52,32,49);stamp(25,51,'.k./kek/kak/.k.')
 }else if(c.cut==='Apron'){
   shape(I===15||I===14?I:15,13,43,17,40,22,46,27,49,31,46,34,41,38,44,35,49,27,52,18,50);
   line(7,15,45,20,49,27,51,34,48);
   shape(7,18,55,18,52,36,52,36,55);fill(15,20,55,20,53,33,53,33,55)
 }else if(c.cut==='Coat'){
   fill(u,24,46,30,46,30,55,23,55);line(0,27,48,27,55);
   shape(T,12,41,18,38,23,47,24,55,19,53,16,48);shape(T,36,40,32,45,30,55,35,53,39,46);
   line(a,18,40,22,48,23,54);line(a,34,43,32,48,31,54);p.dot(27,50,14);p.dot(27,54,14)
 }else if(c.cut==='Robe'){
   shape(T,11,43,17,38,23,45,27,53,32,45,35,40,40,45,35,51,28,55,20,52);
   line(a,13,43,17,41,22,48,27,55,33,47,36,42);line(n,14,43,17,42)
 }else{
   shape(a,15,43,18,40,23,46,27,48,32,45,34,42,37,44,32,49,27,51,20,49);
   line(n,17,43,22,48,27,49);line(0,27,51,27,55);stamp(25,52,'a...a/.aaa./a...a')
 }
 if(c.cape!=='None'){
   shape(a,x0-3,47,x0+3,41,15,39,17,42,x0+10,48,x0+2,52);
   shape(A,x1+2,48,x1-3,42,35,40,34,43,x1-8,48,x1-2,52);line(n,x0,46,x0+5,43,14,41);
   stamp(x0+9,45,'.kk./keFk/kEek/.kk.')
 }
 // The far cheek is narrow. The chin drops on the widest vowel.
 const drop=mouth===2?1:0,j=soft||!wide?0:wide>1?2:1;
 shape(S,13,18,25,12,34,14,39,20,39,26,40,29,38+(j>1),34,34+j,40+drop,31+j,41+drop,27-j,41+drop,21-j,38,17,33,14,33,11,29,12,25,16,25);
 fill(s,18,20,26,15,35,16,38,22,38,26,39,29,37+(j>1),34,33+j,39+drop,30,40+drop,27,40+drop,22-j,36,19,32);
 stamp(20,29,soft?'.LLL/LLL.':'.LL/LL.');line(L,27,17,32,17);line(L,29,39+drop,32,39+drop);
 if(wide>1)line(S,24,37,27,39+drop);
 stamp(11,25,'.kk./kssk/ksSk/kSsk/kssk/.kk.');
 if(c.hair==='Bald'&&!covered){
   shape(S,12,22,13,14,19,8,27,7,35,10,39,17,38,24,33,19,20,21,16,26,13,27);
   fill(s,14,20,16,14,21,10,28,9,34,12,37,18,33,21,20,22);stamp(23,11,'.LLL/LL..')
 }
 // Beard first, so that lips and nose stay on top of it.
 if(beard){
   const end=c.beard==='Long'?54:c.beard==='Full'?47:42;
   if(c.beard==='Trim'){
     shape(K,16,27,18,33,22,36,25,33,30,32,36,33,38,31,37,37,34+j,42,31,43+drop,26,43+drop,19-j,38,16,33);
     fill(h,18,32,21,37,27,41+drop,33,40+drop,36,35,30,34,24,35);line(H,21,37,24,39);line(H,29,41+drop,32,40+drop)
   }else{
     shape(K,15,26,18,32,22,35,25,32,30,31,36,32,39,30,39,37,36,44,33,end-2,29,end+1,25,end-3,20,end-7,16,38,15,33);
     fill(h,17,32,21,37,20,41,25,end-5,29,end-1,33,end-5,36,38,37,34,30,33,24,34);
     line(H,19,35,22,41,25,end-6);line(H,28,41,29,end-4);line(K,24,38,26,end-6);line(K,33,38,32,end-6);line(H,35,36,34,41)
   }
   stamp(24,32,'..hHHhhHh./.hHhhhhhHh/hh.......h')
 }
 const brow=c.hairColor==='Silver'?7:K;
 const brows=rows=>rows.replace(/b/g,'B');ink.B=brow;ink.f=15;
 const {mood,intensity}=reading(options);
 const lift=intensity>=.5?1:0;
 if(mood==='afraid'){
   stamp(20,21-lift,brows('.....bbb/..bbbbb./bb......'));
   stamp(32,21-lift,brows('bbb.../.bbbb./....bb'));
 }else if(mood==='angry'){
   stamp(20,21+lift,brows('bbb...../.bbbbb../....bbbb'));
   stamp(32,21+lift,brows('....bb/..bbb./bbb...'));
 }else{
   stamp(20,21-raise,brows(soft?'..bbb.../.bb..bb./b.......':'..bbbbb./.bbbbbbb/bb......'));
   stamp(32,21-raise,brows(soft?'..bbb./.b...b':'.bbbb./bbbbbb'));
 }
 if(blink){stamp(21,25,'k....k/.kkkk.');stamp(33,25,'k...k/.kkk.')}
 else{
   stamp(21,24,soft?'k.kkk../.kkkkkk/.ffkkf./..fkk../...SS.':'..kkk../.kkkkkk/.ffkkf./..fkk../..SSS.');
   stamp(32,24,soft?'..kkk.k/.kkkkk./.fkkf../..kk...':'..kkk../.kkkkk./.fkkf../..kk...')
 }
 stamp(29,25,soft?'...S/...s/..Ls/..Ls/.sLLS/.SkSk':'..S./..sS/..LS/.sLsS/.sLLsS/SsLLsS/.kSSk.');
 const lips=soft?4:S===4?0:4;ink.l=lips;
 stamp(25,34,(beard?['.kkkkkkk./..SSSS..','.kkkkkkk./.krrrrk./..SSSS..','.kkkkkkk./.kffffk./.krrrrk./..kkkk..','..kkkk.../..krrk.../..kkkk...']
   :soft?['r.......r/.rrkkkrr./..wrrr...','r.......r/.rkkkkkr./..rrrrr..','r.......r/.rkfffkr./..rkkkr../...rrr...','...rrr.../..rkkkr../...rrr...']
   :['l.......l/.lllllll./...SSS...','l.......l/.kkkkkkk./..SrrrS..','l.......l/.kkfffkk./..krrrk../...SSS...','...kkk.../..krrrk../...kkk...'])[mouth]);
 // Hairline
 if(c.hair!=='Bald'&&!hood){
   if(c.hair==='Crop'){
     shape(K,12,27,9,19,10,12,13,12,14,7,18,8,21,4,25,6,30,4,33,7,37,8,38,12,41,14,39,23,37,19,34,17,32,20,30,16,27,20,25,16,22,20,19,18,17,22,16,29,14,25);
     fill(h,11,20,12,13,16,10,22,7,30,7,36,11,37,16,33,15,32,17,30,14,27,17,25,14,22,17,18,16,15,21);
     line(H,14,15,16,11,19,10);line(H,21,14,24,9,27,8);line(H,29,12,32,9);line(K,18,16,21,11);line(K,26,16,28,11);line(K,33,15,34,11)
   }else if(c.hair==='Curls'){
     for(const [x,y,r] of [[14,13,5],[20,9,5],[28,8,5],[35,11,4],[38,16,3],[13,21,4],[19,16,4],[26,14,4],[33,15,3]]){
       p.oval(x,y,r+.6,r+.6,0);p.oval(x,y,r,r,K);p.oval(x,y-1,r-2,r-2,h);line(H,x-2,y-1,x-1,y-2,x+1,y-2)
     }
   }else if(c.hair==='Bob'){
     shape(K,8,35,7,20,11,10,20,5,31,6,39,12,42,21,41,31,39,26,38,20,30,19,20,20,16,24,16,35,12,38);
     fill(h,10,33,9,20,13,12,21,7,30,8,37,13,39,18,30,17,19,18,14,23,14,34);
     line(H,12,28,12,20,16,14,22,10);line(H,24,14,30,11,35,14);line(K,23,18,24,12);line(K,31,18,31,13)
   }else{
     // Waves, a braid and a bun share a side parting.
     shape(K,10,29,8,19,11,10,20,5,31,6,39,12,41,21,40,27,37,21,33,15,28,15,22,20,17,23,16,30,13,33);
     fill(h,11,27,10,19,13,12,21,7,28,8,24,15,19,20,15,23,14,30);fill(h,30,8,36,12,39,19,34,14);
     line(H,12,21,15,14,21,10);line(H,15,21,20,17,24,11);line(H,32,10,36,14);line(K,14,25,18,20,23,15)
   }
   if(c.hair==='Braid'){
     for(let i=0;i<5;i++){const x=11-(i%2),y=31+i*4;p.oval(x,y+1,4,3,0);p.oval(x,y+1,3,2,h);line(H,x-2,y+1,x,y);line(K,x,y+3,x+3,y)}
     stamp(7,51,'kaaaaak/knaaaak');p.oval(10,55,3,2,0);p.oval(10,55,2,1,h)
   }
 }
 // Headwear
 if(c.hat==='Feather'){
   shape(H,9,14,3,9,1,1,6,-3,14,1,17,9,15,15);fill(h,9,12,5,7,3,1,9,4,13,12);line(K,4,1,9,7,13,14);
   shape(t,11,16,12,8,19,3,30,3,37,8,39,15);fill(T,28,5,35,9,37,14,27,13);line(q,14,10,20,6,26,5);
   shape(T,5,20,10,13,24,11,38,12,46,16,41,20,26,17,13,22);line(t,8,18,14,15,25,13,38,14,43,16);line(q,13,15,22,13)
 }else if(c.hat==='Crown'){
   shape(6,11,17,9,5,16,10,20,2,25,9,31,2,34,9,41,6,39,17,26,14);
   fill(14,13,15,12,9,17,12,20,6,25,11,30,6,33,11,39,9,37,14,26,12);
   line(15,13,12,17,14,20,9);line(6,12,16,26,13,38,15);stamp(18,10,'.k./kwk/krk/.k.');stamp(30,9,'.k./kwk/krk/.k.');stamp(24,9,'.k/kIk'.replace('I','F'))
 }else if(c.hat==='Cap'){
   shape(t,8,19,9,9,17,3,29,2,38,7,40,16,25,14);fill(T,29,4,36,8,38,14,27,13);line(q,12,11,18,6,25,5);line(T,24,4,22,9,23,13);
   shape(T,8,20,9,16,24,13,38,14,47,18,46,21,36,19,24,17,14,21);line(t,11,18,24,15,37,16,44,19)
 }else if(c.hat==='Scarf'){
   shape(A,10,24,3,30,1,37,7,36,12,32,13,37,17,30,15,24);line(a,10,27,5,33);line(a,14,28,13,33);
   shape(a,8,25,8,14,14,6,24,3,34,6,40,13,40,20,35,16,26,16,18,20,14,27);
   fill(A,9,24,18,17,28,13,38,16,34,14,26,14,17,18,13,25);line(n,11,15,16,9,24,6);line(A,15,17,21,10,29,8);line(n,28,9,34,11)
 }else if(c.hat==='Witch'){
   shape(T,11,14,18,6,17,-2,30,-2,34,5,39,14);fill(t,14,13,20,6,19,-2,25,-2,24,6,26,12);line(q,17,10,21,5);
   shape(T,11,14,20,10,35,9,38,12,39,15,16,17);line(14,13,15,24,12,37,11);line(6,14,16,25,14,38,13);
   shape(T,0,18,7,15,22,13,39,13,50,17,43,20,20,20,3,21);fill(t,3,19,23,16,46,17,38,18,18,19);line(q,4,18,14,16,24,15);
   stamp(24,10,'.kkk./keFek/keEek/.kkk.')
 }else if(c.hat==='Tricorn'){
   shape(8,12,14,15,5,24,2,33,4,38,13);line(7,17,8,24,4,29,5);
   shape(0,1,11,8,13,18,11,29,14,41,10,50,8,46,16,37,20,27,17,14,21,6,19);
   fill(8,4,13,9,15,19,13,28,16,40,13,46,11,43,15,36,18,27,15,14,19,8,17);
   line(14,2,12,8,14,18,12,28,15,40,11,48,9);stamp(33,9,'.kk./keFk/kEek/.kk.')
 }else if(hood){
   shape(T,17,45,10,38,7,27,10,13,20,5,32,6,40,14,42,25,39,39,34,45,37,35,39,25,36,17,28,13,19,17,15,26,16,35,21,42);
   fill(t,15,42,11,36,9,26,12,14,20,8,29,8,24,11,16,16,13,26,14,36);line(q,11,29,12,19,17,12,24,8);line(t,34,10,38,15,40,24,39,32)
 }
 return p
}
