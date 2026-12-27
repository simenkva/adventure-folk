/* What an actor can be: cel geometry, animations, dyes, wardrobe and presets. */
// Cel size, the ground point between the feet, and the row of the crown.
export const W=41,H=56,X=20,Y=52,TOP=Y-42;
// Ground covered by one full walk cycle, in game pixels.
export const STRIDE=28;
export const DIRS=['front','front-right','right','back-right','back','back-left','left','front-left'];
export const ANIMS={stand:{frames:1,fps:1},idle:{frames:16,fps:4},walk:{frames:8,fps:9},talk:{frames:8,fps:6},reach:{frames:6,fps:8},pickup:{frames:8,fps:8},think:{frames:6,fps:4}};
// Mouth shapes for one turn of the talk animation.
export const speech=[0,1,2,0,3,1,0,0];
// Each entry lists three inks: shadow, main and light.
export const dyes={Ruby:[4,12,13],Ocean:[1,9,11],Moss:[2,10,14],Plum:[1,5,13],Linen:[8,7,15],Honey:[6,14,15],Ink:[0,8,7],Lagoon:[1,3,11],Russet:[4,6,14],Rose:[5,13,15]};
export const hairs={Chestnut:[4,6,13],Auburn:[4,12,14],Gold:[6,14,15],Midnight:[0,1,8],Silver:[8,7,15],Sable:[0,6,4]};
export const skins={Peach:[6,13,15],Warm:[4,13,14],Umber:[0,6,13],Bronze:[4,6,14]};
export const OPTIONS={cut:['Doublet','Dress','Coat','Robe','Tunic','Apron'],hair:['Waves','Crop','Braid','Bob','Curls','Bun','Bald'],hat:['None','Feather','Hood','Crown','Cap','Witch','Scarf','Tricorn'],beard:['None','Trim','Full','Long'],build:['Fine','Medium','Broad'],skin:Object.keys(skins),hairColor:Object.keys(hairs),cloth:Object.keys(dyes),sleeve:Object.keys(dyes),legs:Object.keys(dyes),trim:Object.keys(dyes),cape:['None','Short','Long']};
// Every recipe passes through here: unknown values fall back to the first option.
export function normalize(recipe={}){
  const o={name:String(recipe.name||'Traveler').slice(0,35)};
  o.temperament=recipe.temperament==='Timid'?'Timid':'Reserved';
  for(const [k,opts] of Object.entries(OPTIONS))o[k]=opts.includes(recipe[k])?recipe[k]:opts[0];
  return o
}
export const presets=[
 ['Rowan','Doublet','Waves','Feather','None','Fine','Peach','Chestnut','Moss','Linen','Ocean','Ruby','Short'],
 ['Elin','Dress','Braid','None','None','Fine','Peach','Gold','Ocean','Linen','Ocean','Honey','None'],
 ['Isolde','Coat','Waves','Tricorn','None','Medium','Warm','Auburn','Ruby','Ruby','Ink','Honey','None'],
 ['Corvane','Robe','Waves','Witch','Long','Medium','Peach','Silver','Plum','Plum','Ocean','Honey','None'],
 ['Bram','Tunic','Crop','None','Trim','Broad','Umber','Midnight','Russet','Linen','Lagoon','Honey','None'],
 ['Marta','Apron','Bun','Scarf','None','Broad','Warm','Chestnut','Moss','Linen','Ruby','Honey','None'],
 ['Aster','Dress','Curls','Crown','None','Medium','Umber','Midnight','Rose','Rose','Plum','Honey','Long'],
 ['Pip','Doublet','Crop','Cap','None','Medium','Peach','Auburn','Honey','Linen','Moss','Ruby','None']
].map(values=>normalize(Object.fromEntries(['name',...Object.keys(OPTIONS)].map((k,i)=>[k,values[i]]))));
export function random(seed=Date.now()){
 let state=0;for(const c of String(seed))state=(state*31+c.charCodeAt(0))>>>0;
 const pick=a=>a[((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296*a.length)|0];
 let c={...pick(presets),name:pick(['Linn','Fabian','Egret','Basil','Hester','Maud','Fen','Mika','Idris','Tomlin'])};
 for(const k of ['skin','hair','hairColor','cloth','legs','trim','hat'])c[k]=pick(OPTIONS[k]);
 c.sleeve=pick([c.cloth,'Linen',c.legs]);return c
}
