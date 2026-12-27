/* Sprite sheet and frame atlas for a recipe. */
import {Surface} from '../core/surface.js';
import {W,H,X,Y,DIRS,ANIMS} from './catalog.js';
import {gait,reading} from './performance.js';
import {frame} from './figure.js';

export function sheet(c,opt={}){
 const performance=reading(opt.performance), {stride,fps}=gait(c,performance);
 const dirs=opt.dirs||[0,1,2,3,4,5,6,7],anims=opt.anims||Object.keys(ANIMS),cols=opt.cols||16;
 const count=anims.reduce((sum,a)=>sum+ANIMS[a].frames*dirs.length,0);
 const pixels=new Surface(W*cols,H*Math.ceil(count/cols)),animations={},frames={};let i=0;
 for(const anim of anims)for(const dir of dirs){
   const stem=anim+'-'+DIRS[dir],keys=animations[stem]=[];
   for(let f=0;f<ANIMS[anim].frames;f++,i++){
     const key=stem+'-'+f,x=i%cols*W,y=Math.floor(i/cols)*H;
     pixels.paste(frame(c,{...performance,anim,dir,frame:f}),x,y);
     frames[key]={frame:{x,y,w:W,h:H},pivot:{x:X/W,y:Y/H},rotated:false,trimmed:false,sourceSize:{w:W,h:H},spriteSourceSize:{x:0,y:0,w:W,h:H}};keys.push(key)
   }
 }
 const rates=Object.fromEntries(anims.map(a=>[a,a==='walk'?fps:ANIMS[a].fps]));
 const atlas={frames,animations,meta:{image:'folk.png',size:{w:pixels.w,h:pixels.h},origin:[X,Y],fps:rates,stride,palette:opt.palette||'Storybook',recipe:c}};
 if(performance.intensity)atlas.meta.performance=performance;
 return {w:pixels.w,h:pixels.h,data:pixels.pixels(opt.palette),atlas}
}
