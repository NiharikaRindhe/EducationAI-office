export const rad=a=>a*Math.PI/180;
export const distance=c=>({'Close':.5,'At focus':1,'Between F and 2F':1.5,'At 2F':2,Far:3}[c]||2);
export function solve(type,u,lens=false){
 const f=type==='Plane'?0:(type==='Convex')===lens?1:-1;
 if(f===u)return null;
 const v=f?u*f/(u-f):-u,m=-v/u;
 return {v,m,desc:(m>0?'Upright':'Inverted')+' · '+(Math.abs(m)===1?'same size':Math.abs(m)>1?'larger':'smaller'),real:v>0};
}
export function reflection(i,tilt=0){return {incoming:tilt-i,outgoing:tilt+i,surface:90-i};}
export function reflectedSlope(y,r){return Math.tan(2*Math.asin(y/r));}
export function field(convex){const edge=30,R=310,dx=convex?R-Math.sqrt(R*R-edge*edge):0;return edge+(240+dx)*Math.tan(Math.atan(edge/(130+dx))+(convex?2*Math.asin(edge/R):0));}
