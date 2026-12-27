/* Painted cel data for the figure. No drawing logic lives here. */
// A period is transparent. Letters are ink roles, shared between cels.
export const faces=[
 '..kkkkk./.kSssssSk/kSsssssSk/kSsssssSk/kSsssssSk/.SsssssS./.kSsssSk./..ksssK../...SSS...',
 '..kkkkk../.kSsssssk/kSSsssssk/kSSsssssk/kSSsssssk/.SSsssssk/.kSssssk./..kSssk../...SSS...',
 '.kkkkkk../kSSsssssk/kSssssssk/kSSsssssk/kSSsssssk/.SSsssssS/.kSssssk./..kSSssk./...SSS...',
 '..kkkkk../.kSssssk./kSSsssssk/kSSsssssk/kSSsssssk/.SSssssSk/.kSSssSk./..kSSSk../...SSS...',
 '..kkkkk../.kSSSSSk./kSSSSSSSk/kSSSSSSSk/kSSSSSSSk/.SSSSSSS./.kSSSSSk./..kSSSk../...SSS...'
];
export const fringe=[
 '..kkkkk../.khHHhhk./khHhhhhhK/khhh..hhK/Khh....hK/KH.....hK',
 '..kkkkk../.khHHhhk./khHhhhhhK/Khhh...hK/Khh.....K/Kh..s....',
 '..kkkkk../.khHHhhK./khHhhhhhk/Khhhhhh../Khhh...../Khh.s....',
 '..kkkkk../.khHHhhk./khHhhhhhk/KhhhhKhhK/KhhKhhhhK/KhhhhhKh./.KhhKhK../..KKK.K..',
 '..kkkkk../.khHHhhk./khHhhhhhK/KhhhhhhHK/KhhKhhKhK/KhhhhKhhK/.KhKhhhK./..KKKKK..'
];
// The rear diagonal of the braided hairstyle shows the near ear and nape.
export const rearBraidHair='...kkkk../..khHHhk./.khHhhhhk/khHhhhhhk/khhhhKhhk/KhHhhKhSk/.KhHhKhK./..KhKKk../...KKk...';
export const hats={
 Feather:['......kkhHHk/....kkHHHhk/..kktttttk/.kttTTTtk/ktttttttk/ktTTTTTTTTk/.kkkkkkkkkk','..kHHk/...kHHhk/....kHttttk/...ktttTTtk/..kttttttttk/.kTTTTTTTTTTk/..kkkkkkkkkkk','kHHHk/.khHHhk/..khttTTk/.ktttTTttk/ktttttttttk/.kTTTTTTTTTTTk/..kkkkkkkkkkk'],
 Crown:['.e...e...e./.ee.eFe.ee./.eEeEwEeEe./.EeeeeeEeE./.kkkkkkkkk.','.e..e...e../.ee.ee.ee.e/.eEeeweeeEe/.EeeeeeEeE./.kkkkkkkkk.','..e...e..e./..ee.ee.ee./..eEeEeewe./..EeeeeeeE./..kkkkkkkk.'],
 Cap:['...kkkkk.../..ktTTttk../.ktTtttttk./ktTTTTTTTTk/.kkkkkkkkk.','....kkkk.../..kttTTtk../.ktTtttttk./ktTTTTTTTTTk/.kkkkkkkkkk.','..kkkkkk.../.ktTTttTk../kttttttttk./.kTTTTTTTTTTk/..kkkkkkkkkk.'],
 Scarf:['...kkkk.../..kaAAak../.kaaAAaak./kaaaaaaaak/kAAAAAAAAk','...kkkk.../..kaAAak../.kaaAAaak./kaaaaaaaak/kAAAAAAAAk','..kkkk..../.kaAAak.../kaaAAaakk./kaaaaaaaaK/kAAAAAAAAA'],
 Witch:['.........kk/.......ktTk/......kttk/.....ktTtk/.....ktTttk/....ktTtttk/...ktttttttk/...kEeeeeeek/.ktttttttttttk/kTTTTTTTTTTTTTk/.kkkkkkkkkkkkk','......kkk/.....kttTk/.....kttk/....kttTk/....kttTtk/...ktttTttk/...ktttttttk/...keEeeeEek/.ktttttttttttk/kTTTTTTTTTTTTTk/.kkkkkkkkkkkkk','..kkk/.kttTk/....ktk/....kttk/....ktTtk/...kttTttk/...kttttttk/...keeEeeek/.ktttttttttttk/kTTTTTTTTTTTTTk/.kkkkkkkkkkkkk'],
 Tricorn:['.kk...kkk...kk./.kEkkk888kkkEk./.k8EeE888EeE8k./..k888888888k../...kkkkkkkkk...','.kk..kkkk...kk./.kEkk8888kkkEk./.k8EeE888EeE8k./..k888888888k../...kkkkkkkkk...','......kkkkkk.../kk..kk88888kk../kEkk88EeEEeeekk/.kEeeE88888888k/..kkkkkkkkkkkk.']
};
export const pickHatX={Feather:-6,Crown:-5,Cap:-5,Scarf:-5,Witch:-7,Tricorn:-7};
// Five painted upper bodies. First row is the base of the neck.
// t/T are the main fabric and shadow. u/U sleeves, a/A accents.
export const bodies=[
 ['...kkSSkk...','..kuusSuuk..','.kttuFFuttk.','kttttuuttttk','ktttatTattTk','.ktttatttTk.','.ktttaTttTk.','..kttattTk..','..ktTatTTk..','..kTTaTTTk..','..k66ee66k..','..ktTttTTk..','.kttTtttTTk.','.kttTTttTTk.','.kTTTkkTTTk.'],
 ['...kkSSkk...','..kuuSSuuk..','.ktttuFuttk.','ktttttuttTk.','kTttttatttTk','.kttttatttTk','.kttttattTk.','..kTttattTk.','..kTttatTTk.','..kTTtaTTTk.','..k6666ee6k.','..kTttttTTk.','.kTtttttTTk.','.kTTttTTTTk.','.kTTTkkTTTk.'],
 ['....kSSk....','...kuSSuk...','..kttTtuuk..','..kttTtttk..','..kTtttttak.','..kTttttttk.','..kTTttttTk.','..kTTttttk..','...kTtttTk..','...kTTttTk..','...k66666ek.','..kTttttTkk.','..kTTttttTk.','..kTTtttTTk.','...kTTTTTk..'],
 ['...kkSSkk...','..kuuuuuuk..','.kTtttttttk.','kTttttttttk.','kTTttttttTTk','.kTtttttTTTk','.kTtttttTTk.','..kTttttTTk.','..kTTtttTTk.','..kTTTttTTk.','..k6666666k.','..ktttttTTk.','.kTtttttTTk.','.kTTTttTTTk.','.kTTTTTTTTk.'],
 ['...kkSSkk...','..kuuuuuuk..','.kttttttttk.','ktttttttttTk','kttttttttTTk','.kttttttTTk.','.kTtttttTTk.','..kTttttTk..','..kTTttTTk..','..kTTTTTTk..','..k666666k..','..kTttttTk..','.kTtttttTTk.','.kTTttttTTk.','.kTTTTTTTTk.']
];
// Hanging sleeves. The centre column follows the arm, outer seam on the left.
// The cuffs are indexed from the wrist back towards the elbow.
export const sleeves={
 fitted:['..kk.', '.kIuk', '.kuuk', '.kuUk', '.kuUk', '.kuUk', '.kUk.'],
 dress: ['..kk.', '.kIuk', 'kIuUk', 'kuuUk', 'kUuUk', '.kuUk', '.kUk.'],
 cuff:  ['.kak.', '.kuk.'],
 robe:  ['.kak.', '.kUak']
};
// Corvane gathers his robe with one hand. The elbow stays low, while the
// forearm folds back up to his chest. The rear view hides the hand.
export const guarded=[
 '.kk/kIuk/kuuUk/kuUk/kuUk/kuUk...kk/kUuk..kssk/kUuk.kasSk/.kuUkaakk/.kuuuuk/..kUUk/...kk',
 '.kk/kIuk/kuuUk/kuUk/kuUk....kk/kuUk...kssk/kUuk..kaSk/kUuk.kaak/.kuUkuuk/.kuuuuk/..kUUk/...kk',
 '.kk/kIuk/kuuUk/kuUk..kk/kuUk.kssk/kuUk.kaSk/kUukkaak/kUukuuk/.kuUuk/.kuuk/..kk',
 '.kk/kIuk/kuuUk/kuUk/kuUk/kuUk/kUuk/kUuk/.kuUk/.kuuk/..kk',
 '.kk/kIuk/kuuUk/kuUk/kuUk/kuUk/kUuk/kUuk/kuUk/.kUuk/..kk'
];
// Five positions of the planted boot compensate for 2.5 px travel per cel.
export const cautiousStep=[5,2,0,-3,-5,-6,-2,3];
// Three-quarter and profile reaches. Both start two pixels left of the
// shoulder. The last column of trim meets the open palm.
export const reaching=[
 '..kk/.kIukk/.kuuUkkkkkkkk/..kuuuuuuuuua/...kUUUuuuuua/.....kkkUUUUa/........kkkkk',
 '..kkkkkk/.kIuuuukkkkkkkka/.kuuuuuUuuuuuuua/..kUUUUuuUUUUUua/...kkkkUUkkkkkk/.......kk'
];
// Head-on reach. The hand covers more of the shortened sleeve as it rises
// towards the viewer. Each drawing starts three pixels left of the shoulder.
export const frontReach=[
 '...kk../..kIuk./..kuUUk/..kuUUk/..kuUk./..kuUk./..kUuk./..kUuk./..kaak./..kssk./..ksSk./...kk..',
 '...kk../..kIuk./..kuUUk/..kuUUk/..kuUk./..kUuk./..kaak./.kSssk./.ksssSk/..kSSk./...kk..',
 '...kk../..kIuk./..kuUUk/..kaak./.kSssSk/.kssssk/..kSSk./...kk..'
];
// Rear-diagonal talk poses, measured from the near shoulder to elbow and wrist.
export const rearTalk=[
 [1,9,3,10],
 [2,8,5,7],
 [2,7,6,5],
 [2,7,6,6],
 [2,8,5,7],
 [1,9,3,9]
];
// Elbow height, wrist height and how far the hand moves towards the chin.
export const thinkLift=[
 [9,8,.45],
 [8,1,1],
 [8,1,1],
 [8,4,.85],
 [10,10,.25]
];
// From straight behind, only the outer sleeve and elbow show during Think.
export const backThink=[
 '...kk./..kIuk/..kuUk/.kuUkk/.kuUk./.kUuk./.kUuk./..kUk./..kk..',
 '...kk./..kIuk/..kuUk/.kuUkk/.kuUk./.kUuk./..kUk./..kk..'
];
// Back-left Think is drawn before mirroring. The elbow tucks beside the
// ribs as the forearm rises diagonally towards the chin.
const backLeftChin='...kk../..ksSk./..kssk./..kaak./..kuUk./.kUuUk./.kuUk../kuUUk../kuUk.../.kUk.../..kk...';
export const backLeftThink=[
 [3,'....kk./...kssk/...ksSk/...kaak/..kuUk./.kuUUk./.kuUk../.kUuk../..kk...'],
 [-3,backLeftChin],
 [-3,backLeftChin],
 [0,'....kk./...ksSk/...kssk/..kaak./..kuUk./.kUuUk./.kuUk../kuUUk../.kUk.../..kk...'],
 [5,'....kk./...kssk/...ksSk/..kaak./.kuUUk./.kuUk../..kk...']
];
// Front-left Think. The forearm tapers to two cloth pixels inside the
// outline while the fingers lift to the chin.
const frontLeftChin='.......kk./......kssk/......kSsk/.....kaak./.....kuUk./....kuUk../...kuUk.../..kuUk..../.kuUk...../.kUk....../..kk......';
export const frontLeftThink=[
 [3,'.....kk.../....kssk../....kSsk../...kaak.../..kuUkk.../.kuUk...../..kk......'],
 [-2,frontLeftChin],
 [-2,frontLeftChin],
 [1,'......kk../.....kssk./.....kSsk./....kaak../....kuUk../...kuUk.../..kuUk..../.kuUk...../..kk......'],
 [6,'....kk..../...kssk.../...kSsk.../..kaak..../.kuUk...../..kk......']
];
// Rear pickup sleeves. The back view reaches a little outside the hip.
export const rearPickup={
 lower:[0,0,0,0,0,1,1,1,1,1,0,0,0,0],
 contact:[0,0,0,0,0,1,1,1,1,1,1,0,0,-1,-1,-1],
 backLower:[0,0,0,1,1,1,1,1,1,1,1,1,1,1],
 backContact:[0,0,0,1,1,1,2,2,2,2,2,2,2,2,2,2],
 far:[0,0,0,-1,-1,-1,-1,-1,-1,0,0]
};
// Eight outlines in the walk folio. Each row describes a complete leg's
// silhouette from hip to heel, followed by a boot shape and a highlight.
export const sideLegs=[
 [[-2,0,2,0,6,9,8,18,5,19,2,11,-2,5],[5,17,8,16,9,18,12,18,12,19,6,20],[0,2,4,9,6,16]],
 [[-2,0,2,0,5,8,4,18,1,18,1,10,-2,5],[1,17,4,17,5,19,8,19,8,20,1,20],[0,2,3,8,2,16]],
 [[-2,0,2,0,3,9,1,19,-2,19,-1,10,-2,6],[-2,18,1,18,2,20,5,20,5,21,-2,21],[0,2,1,9,-1,17]],
 [[-2,0,2,0,0,10,-3,19,-6,19,-4,10],[-6,18,-3,18,-2,20,1,20,1,21,-6,21],[-1,2,-2,9,-5,17]],
 [[-2,0,2,0,-2,10,-6,18,-9,17,-6,9],[-9,16,-6,17,-5,19,-3,20,-3,21,-7,20,-10,18],[-2,3,-4,9,-8,16]],
 [[-2,0,2,0,1,10,-7,16,-10,14,-4,9],[-10,14,-7,14,-7,16,-5,19,-6,20,-11,16],[-1,3,-2,9,-8,14]],
 [[-2,0,2,0,5,9,3,12,-2,16,-5,15,0,10,-2,6],[-5,14,-2,15,-1,17,1,18,0,19,-5,17],[0,2,3,9,-3,15]],
 [[-2,0,2,0,7,8,5,17,2,17,2,11,-1,6],[2,15,5,15,6,17,9,18,9,19,2,18],[0,2,5,8,3,15]]
];
export const step=[7,3,0,-3,-7,-8,-3,4], bob=[0,1,0,-1,0,1,0,-1], swing=[-6,-5,-2,3,6,5,2,-3];
// From directly behind, the swing reads through wrist height beside the hip.
export const rearSleeveLength=[12,12,13,13,11,12,13,13];
export const lift=[0,0,0,0,1,3,3,1], wind=[0,-1,-1,0,1,1,0,0];
