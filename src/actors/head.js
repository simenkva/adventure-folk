/* Head, hair, headwear and face, drawn onto the figure's ink-mapped surface. */
import {speech} from './catalog.js';
import {faces,fringe,rearBraidHair,hats,pickHatX} from './cels.js';

export function drawHead(d,c,v,x,y,anim,f,wind,acting){
 const rear=v>=3,side=v===2, blink=(anim==='idle'&&f===12)||(anim==='think'&&f===2);
 const hair=c.hair;
 const rearBraid=hair==='Braid'&&v===3;
 d.stamp(x-4,y,faces[v]);
 if(hair!=='Bald'){
   if(rearBraid)d.stamp(x-5,y-1,rearBraidHair);
   else d.stamp(x-4,y-1,fringe[v]);
   if(hair==='Bun')d.stamp(x+(side?-7:-3),y-3,'.kkk./khHhk/khhhK/.KKK.');
   if(hair==='Curls'){
     d.stamp(x-5,y-1,'.kHh.kHhhk/khhHkhhhHhK/KHhhKhhKhhK/KhhK/KHhK/KhK');
     if(v!==2)d.stamp(x+3,y+1,'hHK/.hhK/.KhK/.hK/.KK');
   }
   if(hair==='Bob'||hair==='Waves'||(hair==='Braid'&&!rearBraid)){
     d.stamp(x-5,y+2,'.khh/KHhK/KhhK/KhK./KhhK/'+(hair==='Bob'?'KKK':'.KhK'));
     if(v===0||rear)d.stamp(x+3,y+2,'hhK/KhK/KhK/KhhK/KhhK/KKK');
     if(rear)d.stamp(x-3,y+3,'hhKhHhh/hHhhKhh/KhhhHhK/hKhhKhK/KKhhKKK');
   }
   if(hair==='Braid'&&rear){
     const nape=v===3?-3:-1;
     d.stamp(x+nape+wind,y+6,'KhK/hHK/KhK/hHK/KhK/hHK/KhK/aaa/.hK')
   }
 }
 if(c.hat==='Hood'){
   d.stamp(x-5,y-2,'...kkkkk.../..kttTttk../.ktTTttttk./ktTTtKKKttk/ktTtk...Ktk/ktTtk...Ktk/ktTtk...Ktk/ktTTk...Ktk/ktTttk.kttk/ktTTTTTTTtk');
   if(side)d.stamp(x-5,y,'ktTtttt../ktTttK.../ktTttK.../ktTttK.../kttTtk.../ktttTtk../.kTTTttk./..kkTTTtk');
   if(rear)d.stamp(x-4,y,'ttTTTtttt/ttTtttttt/ttttttTtt/ttttTtttt/TtttttttT/TTttttTTT/TTTTTTTTT/ttTTTTTTT');
 }else if(hats[c.hat]){
   const rows=hats[c.hat][Math.min(v,4-v)].split('/');
   d.stamp(x+pickHatX[c.hat],y+3-rows.length,rows)
 }
 // Redraw the visible cheek and jaw after the hair and headwear.
 // The eye positions are shared by the open and closed lids.
 if(rear)return;
 const dark=c.skin==='Umber'||c.skin==='Bronze',beard=c.beard!=='None';
 const full=c.build==='Broad';
 const mouth=anim==='talk'?speech[f]:0;
 const lip=dark?'k':'r',shade=dark?'r':c.skin==='Warm'?'6':'S';
 const at=(a,b,i)=>d.dot(x+a,y+b,i);
 const cut=(a,b,i)=>d.stamp(x+a,y+b,i.replaceAll('~',shade));
 if(v===0){
   cut(-3,3,'~ssssss/sssssss/sssssss/.sssss./..sss..');
   if(full)cut(-3,6,'~sssss~/.~sss~.');
 }else if(v===1){
   cut(-3,3,'.~sssssk/.ssssssk/~ssssssk/.~ssssk./..~sssk.');
   if(full)cut(-2,6,'~sssssk/.~sss~.');
 }else{
   cut(-2,3,'...sssk./.~ssssk./.s~ssss./..~sssk./...~ssk.');
 }
 const [eye,far,nose,lipX]=[[-2,2,0,0],[-1,2,1,1],[2,2,4,3]][v];
 if(side){at(4,5,'s');at(5,5,'k')}
 if(!side||beard||dark)at(nose,5,'L');
 if(dark)cut(-1,8,'rrs');
 if(beard){
   const a=v===0?-3:v===1?-2:0;
   cut(a,6,side?'KhhsK/.Khsk/..KhK':v?'KhhshK/.KhssK/..KhhK':'KhhshhK/.KhshK./..KhK..');
   if(c.beard==='Trim'&&!side)cut(a,8,'.KhhK.');
   if(c.beard!=='Trim'){
     cut(a,7,side?'KhHhhK/.Khhhk/.KhHhK/..KhK.':'KhhhhhK/KhHhhhK/.KhhhK./..KhK..');
     if(c.beard==='Long')cut(a+1,9,'KhhHhK/KhhHhK/.KhhhK/.KhHK/..KhK/..KK')
   }
 }
 for(const px of side?[eye]:[eye,far]){
   if(acting?.afraid&&!blink)at(px-1,4,'F');
   if(acting?.mood==='angry')at(px+(px===eye?1:-1),3,acting.strong?'k':shade);
   at(px,4,blink?shade:'k');
   if(blink)at(px-1,4,shade)
 }
 const line=beard?7:6;
 if(mouth===0){
   at(lipX,line,lip);
   // Keep the resting mouth centred between the eyes. In three-quarter
   // view the far corner disappears around the cheek.
   if(v===0&&!beard){
     at(-1,line,shade);
     at(1,line,shade)
   }else if(!side)at(lipX-1,line,beard&&dark?'s':lip);
   if(acting?.brace)cut(lipX-1,line,side?'kk':'kkk');
 }else if(mouth===1){
   at(lipX,line,'k');at(lipX-1,line,lip)
 }else if(mouth===2){
   cut(lipX-1,line,'kk');
   at(lipX,line+1,dark?'r':'S')
 }else{
   at(lipX,line,'k')
 }
}
