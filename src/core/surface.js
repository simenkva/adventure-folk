/* Pixel surfaces. One byte per texel. 0–15 are inks and 255 is transparent. */
export const palettes={
  Storybook:'170f28 292879 125141 19787c 972f3a 693369 ae5a2b c4b5a4 595072 526cd0 6fb336 6acaca f05838 f89b78 ffd359 fff0c8',
  EGA:'000000 0000aa 00aa00 00aaaa aa0000 aa00aa aa5500 aaaaaa 555555 5555ff 55ff55 55ffff ff5555 ff55ff ffff55 ffffff'
};
for(const name in palettes)palettes[name]=palettes[name].split(' ').map(h=>'#'+h);
const rgba=Object.fromEntries(Object.entries(palettes).map(([name,p])=>[name,p.map(h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16),255])]));
const round=Math.round;
export class Surface {
 constructor(w,h,base=255){this.w=w;this.h=h;this.data=new Uint8Array(w*h).fill(base)}
 get(x,y){return x<0||x>=this.w||y<0||y>=this.h?255:this.data[y*this.w+x]}
 dot(x,y,c){x=round(x);y=round(y);if(x>=0&&x<this.w&&y>=0&&y<this.h)this.data[y*this.w+x]=c}
 rect(x,y,w,h,c){
   x=round(x);y=round(y);w=round(w);h=round(h);
   if(w<=0||h<=0||x>=this.w||x+w<=0)return;
   const a=Math.max(0,x),b=Math.min(this.w,x+w);
   for(let j=Math.max(y,0);j<Math.min(this.h,y+h);j++)this.data.fill(c,j*this.w+a,j*this.w+b)
 }
 line(x,y,a,b,c){
   const n=Math.max(Math.abs(a-x),Math.abs(b-y),1);
   for(let i=0;i<=n;i++)this.dot(x+(a-x)*i/n,y+(b-y)*i/n,c)
 }
 path(c,...p){for(let i=2;i<p.length;i+=2)this.line(p[i-2],p[i-1],p[i],p[i+1],c)}
 poly(c,...p){
   const ys=p.filter((v,i)=>i%2);
   for(let y=Math.min(...ys);y<=Math.max(...ys);y++){
     const xs=[];
     for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
       const x1=p[j],y1=p[j+1],x2=p[i],y2=p[i+1];
       if((y1>y)!=(y2>y))xs.push(x1+(x2-x1)*(y-y1)/(y2-y1))
     }
     xs.sort((a,b)=>a-b);
     for(let i=0;i<xs.length;i+=2)this.rect(round(xs[i]),y,round(xs[i+1])-round(xs[i])+1,1,c)
   }
   this.path(c,...p,p[0],p[1])
 }
 oval(x,y,w,h,c){for(let i=-h;i<=h;i++){const r=round(w*Math.sqrt(1-(i/(h+.28))**2));this.rect(x-r,y+i,2*r+1,1,c)}}
 stamp(x,y,rows,ink){
   let j=0;for(const row of (typeof rows==='string'?rows.split('/'):rows)){
    for(let i=0;i<row.length;i++)if(row[i]!=='.')this.dot(x+i,y+j,ink?ink[row[i]]:parseInt(row[i],16));
    j++;
   }
 }
 paste(other,x,y,mirror=false){
   for(let j=0;j<other.h;j++)for(let i=0;i<other.w;i++){
     const c=other.data[j*other.w+i];if(c!==255)this.dot(x+(mirror?other.w-1-i:i),y+j,c)
   }
 }
 copy(){const o=new Surface(this.w,this.h);o.data.set(this.data);return o}
 pixels(palette='Storybook'){
   const out=new Uint8ClampedArray(this.data.length*4),p=rgba[palette]||rgba.Storybook;
   for(let i=0;i<this.data.length;i++){const c=this.data[i];if(c<16)out.set(p[c],4*i)}
   return out
 }
}
