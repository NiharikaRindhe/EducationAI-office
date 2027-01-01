// NASA GISTEMP v4 annual global land-ocean temperature anomaly (J-D), in hundredths of °C.
// Snapshot: 18 Dec 2026. Baseline 1951–1980. 2026 incomplete, excluded.
const hundredths = [
-17,-9,-11,-17,-29,-34,-32,-36,-18,-11,-36,-23,-28,-31,-31,-23,-11,-11,-28,-18,-9,
-16,-29,-37,-47,-26,-22,-38,-42,-48,-43,-44,-35,-35,-16,-11,-36,-46,-30,-28,-27,
-19,-29,-27,-29,-22,-11,-22,-19,-36,-16,-9,-16,-29,-13,-20,-15,-3,0,-2,12,
18,6,9,20,9,-7,-3,-11,-11,-17,-7,1,8,-13,-14,-19,5,6,3,-2,
6,3,5,-20,-9,-6,-2,-8,5,3,-8,1,16,-7,-1,-10,18,7,16,26,
32,14,31,16,12,18,32,39,27,45,41,22,23,31,45,33,47,61,38,39,
54,63,62,54,68,64,67,55,66,73,61,65,68,75,90,101,92,85,98,101,85,89,117,128,119
];
export const TEMPS = hundredths.map((v,i)=>({year:1880+i,value:v/100}));
export const CLIMATE_SOURCE='https://data.giss.nasa.gov/gistemp/tabledata_v4/GLB.Ts+dSST.txt';
export const STAR_SOURCE='https://science.nasa.gov/universe/stars/';
export function mean(data){return data.reduce((a,b)=>a+b.value,0)/data.length;}
export function sandCount(choice){return ({'Sample 1':100,'Sample 2':96,'Sample 3':104,Fine:150,Medium:100,Coarse:60})[choice]||100;}
export function estimateGrains(count,litres){return count*litres*1000;}
export function formatNumber(n){return n.toLocaleString('en-IN');}
