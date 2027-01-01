export const relativeFlux=r=>1/(r*r);
export const equalDensity=r=>({mass:r**3,gravity:r,escape:r});
export const balance=(stock,input,output)=>stock+input-output;
