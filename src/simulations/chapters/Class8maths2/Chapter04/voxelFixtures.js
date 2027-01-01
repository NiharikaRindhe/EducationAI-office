import { masks, tetracubes, key } from './geoMath.js';
export const full=Array.from({length:8},(_,i)=>[i%2,Math.floor(i/2)%2,Math.floor(i/4)]);
export const L=[[0,0,0],[1,0,0],[0,0,1]];export const stairs=[[0,0,0],[1,0,0],[2,0,0],[1,0,1],[2,0,1],[2,0,2]];export const Tshape=[[0,0,0],[0,0,1],[1,0,1],[2,0,1]];
const basic={L,stairs,tower:[[0,0,0],[0,0,1],[0,0,2]],row:[[0,0,0],[1,0,0],[2,0,0]],corner:[[0,0,0],[1,0,0],[0,1,0],[0,0,1]],plate:[[0,0,0],[1,0,0],[0,1,0],[1,1,0]]};
export const Cmask=['0,0','1,0','2,0','0,1','0,2','0,3','1,3','2,3'];
// Synthetic masks, not transcribed textbook glyphs. y is depth, z height.
const Amask=['0,0','2,0','0,1','1,1','2,1','0,2','2,2','1,3'];
const Pmask=['0,0','0,1','0,2','1,2','2,2','0,3','1,3','2,3'];
export const targetCAP=[Cmask,Amask,Pmask];export const targetFull=masks(full);export const TETRAS=tetracubes();
export function initialVoxels(num,mode,v){if(num===20)return basic[mode]||L;if(num===21)return Cmask.map(s=>{const [x,z]=s.split(',').map(Number);return [x,0,z];});if(num===22)return mode==='empty'?[]:mode==='missing'?full.filter(c=>key(c)!=='1,1,1'):full;if(num===25)return TETRAS[v.index-1]||L;return [];}
export function activeVoxels(num,mode,v,extra){return extra.voxels??initialVoxels(num,mode,v);}
export function voxelTarget(num,mode){return num===22?targetFull:num===21&&mode==='CAP'?targetCAP:null;}
