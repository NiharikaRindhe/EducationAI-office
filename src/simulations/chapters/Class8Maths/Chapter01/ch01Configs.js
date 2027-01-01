// Each mode maps to an individual idea in the supplied lesson plan.
const mode=(id,label,values={})=>({id,label,values});
const lesson=(num,title,equation,idea,presets)=>({id:`CH01-L${String(num).padStart(2,'0')}`,num,title,equation,idea,presets,defaultPreset:presets[0].id,sliders:[]});
export const CH01_SIMS=[
 lesson(1,'Lockers & factor pairs','A locker stays open if it is toggled an odd number of times','Explore why perfect squares stay open.',[mode('lockers','100 lockers',{n:100,turn:0,inspect:9}),mode('factors','Factor pairs',{n:9})]),
 lesson(2,'Square area & roots','A = n²','Build squares and reverse their area.',[mode('area','Build a square',{side:'5'}),mode('root','Square root',{n:64,sign:1}),mode('estimate','Estimate a root',{n:125,guess:10})]),
 lesson(3,'Square & cube digit patterns','n² and n³','Look for patterns, then verify.',[mode('squareDigits','Square endings',{n:26,base:'6'}),mode('cubeDigits','Cube endings',{base:'6'})]),
 lesson(4,'Visual square patterns','1 + 3 + 5 + … = n²','See how squares grow and fit together.',[mode('grow','Odd layers',{n:4}),mode('subtract','Odd subtraction',{n:25,step:0}),mode('gaps','Square gaps',{n:16}),mode('triangles','Join triangles',{n:5,joined:false})]),
 lesson(5,'Prime factors & square repair','Pairs of equal primes','Group primes in pairs to test a square.',[mode('pair','Prime pairs',{n:324,shown:true}),mode('repairSquare','Make a square',{n:9408,shown:true}),mode('lcm','Divisible square',{n:180,shown:true})]),
 lesson(6,'Square equation & mosaic','n² + (n+1)² + m² = (m+1)²','Find patterns and count repeated patches.',[mode('identity','Hidden equation',{n:4}),mode('mosaic','Mosaic',{patches:9,cells:5,highlight:false})]),
 lesson(7,'3D cube builder','V = n³','Stack equal square layers.',[mode('cube','Build a cube',{n:4,layers:1,flat:false})]),
 lesson(8,'Cube odd groups & differences','Group sum = n³','Explore cube sequences and differences.',[mode('oddGroup','Odd number groups',{n:3}),mode('differences','Successive differences',{power:3,n:1,level:1})]),
 lesson(9,'Cube roots & prime triplets','∛(n³) = n','Group prime triplets and verify guesses.',[mode('triplet','Prime triplets',{n:3375,shown:true}),mode('repairCube','Make a cube',{n:1323,shown:true}),mode('guess','Guess the root',{n:1331,guess:10})]),
 lesson(10,'Taxicab number hunt','a³ + b³','Find two different cube pairs with the same sum.',[mode('taxi','Find cube pairs',{target:1729,a:1,b:12,shown:true})]),
 lesson(11,'Square pairs puzzle','a + b = perfect square','Swap cards so every neighbour sum is a square.',[mode('row','17-card row',{n:17,cards:Array.from({length:17},(_,i)=>i+1),selected:-1,hint:false,history:[]}),mode('circle','32-card circle',{n:32,cards:Array.from({length:32},(_,i)=>i+1),selected:-1,hint:false,history:[]})]),
];
export function getInitialState(sim,preset=sim.defaultPreset){const p=sim.presets.find(x=>x.id===preset)||sim.presets[0];return {preset:p.id,values:{...p.values}};}
