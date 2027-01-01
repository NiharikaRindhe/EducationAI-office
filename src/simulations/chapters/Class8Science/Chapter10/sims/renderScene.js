import {rad,distance,solve,reflection,reflectedSlope,field} from './optics.js';
const ink='#17364b',mint='#08796c',amber='#bb581c',blue='#3267b0',grey='#658090';
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const text=(x,y,t,s=13,col=ink)=>`<text x="${x}" y="${y}" fill="${col}" font-size="${s}" font-weight="600" text-anchor="middle">${t}</text>`;
const line=(x,y,X,Y,c=grey,w=1,d='')=>`<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d||'none'}"/>`;
const dash=(x,y,X,Y)=>line(x,y,X,Y,grey,1.4,'5 4');
const box=(x,y,w,h,c='#edf5f6',r=9)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const oval=(x,y,a,b,c,stroke='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${stroke}"/>`;
const pathD=(d,c,stroke=ink,w=1.5)=>`<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
const group=(x,y,b,s=1,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${b}</g>`;
function ray(x,y,X,Y,c=amber,t=.58){return line(x,y,X,Y,c,1.8)+group(x+(X-x)*t,y+(Y-y)*t,pathD('M5 0L-4 -3L-4 3Z',c,c,1),1,Math.atan2(Y-y,X-x)*180/Math.PI);}
const axis=y=>dash(26,y,614,y);
const caption=(a,b='')=>box(10,305,620,50,'#e7f5f1')+text(320,b?325:335,a,13,mint)+(b?text(320,343,b,11,ink):'');
function optic(x,y,k,l=false,h=90){
 const b=k==='Plane'||k==='Flat glass'?0:k==='Convex'?1:-1;
 if(l){const e=b===1?3:b===-1?23:10,m=b===1?42:b===-1?-10:10;return group(x,y,pathD(`M${-e} ${-h}Q${-m} 0 ${-e} ${h}H${e}Q${m} 0 ${e} ${-h}Z`,'#bfe6f1','#4786a1',2));}
 const off=b*h*h/720;return group(x,y,pathD(`M${off} ${-h}Q${-off} 0 ${off} ${h}`,'none','#97afba',9)+pathD(`M${off-3} ${-h}Q${-off-3} 0 ${off-3} ${h}`,'none',ink,2));
}
function toy(x,y,m=1,k='Arrow',c=mint){
 let a=pathD('M-4 0V-29H-11L0 -43L11 -29H4V0Z',c,c)+box(3,-21,9,5,'#edb845',1);
 if(k==='Grid')a=box(-19,-40,40,40,'#fff',0)+many(6,i=>line(-19+i*8,-40,-19+i*8,0,c)+line(-19,-40+i*8,21,-40+i*8,c));
 if(k==='Pen cap')a=box(-10,-41,20,41,c,5)+box(5,-36,9,26,'#efae52',3)+box(-10,-7,20,4,'white',0);
 return group(x,y,a,m);
}
function compare(c,l,k){
 const types=l?['Convex','Concave']:['Plane','Concave','Convex'];
 return types.map((type,i)=>{const x=320+(i-(types.length-1)/2)*204,o=solve(type,distance(c),l);return box(x-96,58,192,223)+text(x,77,type)+line(x-80,173,x+80,173)+toy(x-48,173,1,k)+toy(x+43,173,o.m,k,blue)+text(x-48,246,'Object',11,mint)+text(x+43,246,'Image',11,blue)+text(x,270,o.desc,12);}).join('')+caption('The object distance is the same in each view.','The blue image shows relative size and orientation.');
}
function bench(k,c,l,screen){
 const u=distance(c),o=solve(k,u,l),f=79,x=l?285:357,y=174,d=l?1:-1,X=x-u*f,Y=y-32,I=o?x+d*o.v*f:x,J=o?y-32*o.m:y;
 let a=axis(y)+optic(x,y,k,l,108)+text(x,50,k+(l?' lens':' mirror'))+toy(X,y,32/43)+text(X,72,'Object',12,mint);
 const conv=l?k==='Convex':k==='Concave',sign=conv?1:-1;
 if(k!=='Plane')a+=text(x+d*sign*f,y+19,'F',11)+oval(x+d*sign*f,y,3,3,ink);
 for(const h of [-32,0]){
 const slope=h===0?32/(u*f):k==='Plane'?0:32*sign/f;
 const len=Math.min(o?.real?o.v*f:175,105/Math.max(.01,Math.abs(slope)));
 a+=ray(X,Y,x,y+h)+ray(x,y+h,x+d*len,y+h+slope*len,blue);
 if(o&&!o.real)a+=dash(x,y+h,I,J);
 }
 if(o){if(screen&&o.real)a+=box(I-5,85,10,176,'#b8c5cb',2);a+=toy(I,y,32/43*o.m,'Arrow',blue)+text(I,282,o.real?'Real image':'Virtual image',12,blue);}
 return a+caption(o?o.desc+(screen?(o.real?' · focused on screen':' · cannot project onto a screen'):''):'At focus, outgoing rays are parallel. No finite image forms.', 'Ideal ray model • dashed sloping lines extend rays backwards • F marks the focus');
}
function spoon(k,c){
 if(k==='Sphere model'){const side=c==='Concave'?1:-1;return oval(320,173,116,116,'#f2f8fa','#89a4b1')+pathD('M'+(320+side*82)+' 91 A116 116 0 0 '+(side===1?1:0)+' '+(320+side*82)+' 255','none',mint,7)+many(3,i=>ray(45,138+i*35,side===1?386:175,138+i*35))+caption(c+' mirror • the highlighted arc is part of a sphere.','Light arrives from the left.');}
 if(k==='Mirror shapes')return (k==='Sphere model'?oval(287,175,142,142,'#f5f9fb','#aac0ca'):'')+optic(c==='Concave'?429:c==='Convex'?145:320,175,c,false,92)+many(3,i=>ray(38,122+i*52,119,122+i*52))+text(320,44,c+' mirror')+caption(c==='Plane'?'Flat reflecting surface':c==='Concave'?'The reflecting side curves inward.':'The reflecting side bulges outward.','Light approaches from the left. The grey strip is the backing.');
 const type=k==='Inner spoon'?'Concave':'Convex',m=solve(type,distance(c)).m;
 return box(173,188,24,105,'#adc3cd',12)+oval(185,139,76,90,'#93abba')+oval(185,139,70,83,'url(#silver)')+toy(185,139+21*m,m)+optic(318,152,type,false,76)+box(386,67,169,166,'url(#silver)')+toy(470,163)+text(185,47,k)+text(470,47,'Plane mirror')+text(318,261,type)+caption(solve(type,distance(c)).desc,'The spoon is approximated by a spherical mirror.');
}
function apps(k,c){
 if(k==='Traffic'){const b=c==='Convex',w=field(b);return box(24,53,346,242,'#e4ecef')+dash(24,174,352,174)+optic(322,174,c,false,30)+oval(192,174,10,6,'white',ink)+oval(196,174,4,4,ink)+text(192,198,'Eye',11)+[-1,1].map(s=>line(192,174,322,174+s*30,blue,2)+line(322,174+s*30,82,174+s*w,blue,2)).join('')+box(392,80,223,181,'url(#silver)')+text(503,65,c+' mirror')+[-105,0,105].map((a,i)=>{const car=box(-21,-11,42,22,[mint,amber,blue][i],6)+box(-9,-9,19,18,'#ccedf4',3);return group(82,174+a,car)+(Math.abs(a)<w?group(503,170+a*.62,car,b?.65:1):'');}).join('')+caption(b?'More vehicles fit in the curved mirror. Their images look smaller.':'The flat mirror shows a narrower part of this road.','Top view with a fixed eye and equal mirror openings. The inset is schematic.');}
 if(k==='Dental mirror')return group(145,165,pathD('M0 -30Q-53 -61 -32 1Q-19 59 -10 35Q0 3 10 35Q26 54 34 -5Q45 -56 0 -30Z','#fbf1dd'))+line(432,184,558,284,grey,14)+oval(417,165,99,105,'url(#silver)',grey)+group(417,165,pathD('M0 -30Q-53 -61 -32 1Q-19 59 -10 35Q0 3 10 35Q26 54 34 -5Q45 -56 0 -30Z','#fbf1dd'),solve('Concave',distance(c)).m)+caption('Concave dental mirror · '+solve('Concave',distance(c)).desc);
 const u=c==='Closer'?75:c==='Farther'?135:100;
 return optic(476,172,'Concave',false,104)+many(5,i=>{const h=(i-2)*28;return ray(476-u,172,476,172+h)+ray(476,172+h,75,172+h*(1+401*(1/u-1/100)),blue);})+oval(476-u,172,10,10,'#efc054',amber)+caption(c==='At focus'?'A source at the focus produces a parallel beam.':c==='Closer'?'The beam spreads out.':'The rays approach one another.','Ideal torch reflector • light travels back towards the left');
}
function angles(k,c){
 const i=parseInt(c),t=k==='Tilted mirror'?12:0,r=reflection(i,t);
 return group(310,239,box(-264,0,528,10,grey,2)+dash(0,0,0,-190)+many(37,n=>{const a=rad(n*5-90),p=Math.sin(a),q=-Math.cos(a);return line(147*p,147*q,(n%2?153:158)*p,(n%2?153:158)*q)+(!(n%6)?text(171*p,171*q+4,Math.abs(n*5-90)+'°',10):'');})+ray(-145*Math.sin(rad(i)),-145*Math.cos(rad(i)),0,0)+ray(0,0,145*Math.sin(rad(i)),-145*Math.cos(rad(i)),blue,.7),1,t)+text(103,51,'Incident '+i+'°',14,amber)+text(516,51,'Reflected '+i+'°',14,blue)+caption('Both angles from the normal equal '+i+'°. The surface angle is '+r.surface+'°.',i?'The dashed normal stays perpendicular to the mirror.':'At 0° the reflected ray retraces the incoming path.');
}
function fold(k,c){
 const down=c==='Fold down',side=k==='Side view',y=side?180:155;
 return (side?line(55,y,320,y,grey,7)+line(320,y,567,y+(down?105:0),grey,7):pathD('M45 264L127 83H320V264Z','#edf4f6',grey)+pathD(down?'M320 83L565 173L565 292L320 264Z':'M320 83H565L608 264H320Z','#d2e8e9',grey)+line(145,83,415,83,ink,7)+dash(260,83,260,262)+ray(90,238,260,83)+ray(260,83,320,138,blue))+ray(320,side?180:138,side?567:456,side?180:262,blue)+text(320,64,side?'Side view · ray plane seen edge-on':'Mirror and hinged paper')+text(475,down?143:119,down?'Ray above sheet':'Ray on sheet',12,blue)+caption(down?'The paper moves away from the ray. The ray continues through the air.':'The trace lies on the flat sheet.','The incident ray, normal and reflected ray share one plane.');
}
function beams(n,k,c,p){
 const solar=n===7,l=n===10||solar&&k!=='Concave mirror',type=solar?(l?'Convex':'Concave'):k,flat=['Plane','Flat glass'].includes(type),conv=(type==='Convex')===l,x=l?245:416,d=l?1:-1,y=172,f=180,a=c==='Before focus'?115:c==='Beyond focus'?245:180;
 let b=axis(y)+optic(x,y,type,l,97);
 if(k==='Flat glass'&&c==='Oblique'){
 return box(273,61,90,229,'#c9e6ef',2)+many(4,i=>{const h=110+32*i;return ray(43,h-53,273,h)+ray(273,h,363,h+14,mint)+ray(363,h+14,593,h+67,blue)+dash(273,h,593,h+74)+oval(363+230*p,h+14+53*p,3.5,3.5,blue);})+caption('The emerging rays are parallel to the incoming rays.','A flat glass slab shifts an oblique beam sideways.');
 }
 b+=many(5,i=>{
 const h=(i-2)*23,X=x+(flat||l?0:(conv?-1:1)*(360-Math.sqrt(360**2-h*h))),len=solar?a:flat?217:conv?264:225;
 const slope=flat?0:(conv?-1:1)*(l?h/f:reflectedSlope(h,360)),end=y+h+slope*len;
 return ray(40,y+h,X,y+h,amber,.24)+ray(X,y+h,X+d*len,end,blue,.54)+
 (c==='Normals'?dash(X-58,y+h+(conv?-1:1)*h*58/Math.sqrt(360**2-h*h),X+58,y+h+(conv?1:-1)*h*58/Math.sqrt(360**2-h*h)):'')+
 (!flat&&!conv?dash(X,y+h,x-d*f,y):'')+(!flat&&conv&&c==='Extensions'?dash(x+d*f,y,X,y+h):'')+
 oval(X+d*len*p,y+h+slope*len*p,3.5,3.5,blue);
 });
 if(solar){const r=4+Math.abs(a-f)*.25;b+=line(x+d*a,86,x+d*a,258,ink,4)+oval(x+d*a,y,6,r,'#eab74c',amber)+text(x+d*a,280,'Receiver',12)+oval(77,74,16,16,'#edbf60')+text(320,52,c+' · '+(a===f?'smallest spot':'wider spot'),13,mint);return b+caption('Virtual sunlight only. Never look at the Sun through a lens or mirror.','The same light spreads over a smaller area near focus.');}
 return b+text(320,54,flat?'Parallel rays':conv?'Converging rays':'Diverging rays',16)+caption(l?'Light passes through the optical element.':'Light reflects towards the left.',c==='Normals'?'Dashed lines show local normals.':!flat&&!conv?'Dashed lines trace the apparent origin.':'Orange shows incoming light. Blue shows outgoing light.');
}
function dropLab(k,c){
 if(k==='Thickness')return optic(316,173,c,true,104)+line(270,173,362,173,amber,2)+line(270,76,362,76,blue,2)+text(429,80,'Near edge',12,blue)+text(429,177,'Centre',12,amber)+caption(c==='Flat glass'?'Uniform thickness':c==='Convex'?'Thicker at the centre':'Thinner at the centre');
 const m=c==='No drop'?1:c==='Spread drop'?1.22:1.85;
 return box(32,65,325,204,'#fbf6e9')+many(5,i=>text(194,99+34*i,i===2?'':'Read the small print',14,grey))+(m>1?oval(194,163,110,44,'#dbf1f4','#7bbad1'):'')+text(194,171,'LIGHT',15*m)+line(388,206,603,206,ink,5)+(m>1?pathD('M398 203Q495 '+(m>1.5?45:151)+' 593 203Z','#c9eaf4',blue):'')+text(496,238,'Side view')+caption('A curved drop can magnify nearby print.','Illustrative views • the effect depends on shape and viewing distance.');
}
function instrument(k,c){
 if(k==='Magnifier')return bench('Convex',c,true,false);
 const eye=k==='Eye',camera=k==='Camera',scope=!eye&&!camera,both=c==='Both lenses',X=eye?309:camera?290:210,F=scope?349:c==='Out of focus'?447:509;
 let b=axis(174)+(eye?oval(391,174,124,108,'#fff1e3','#b68663'):camera?box(259,66,282,214,'#dfe9ec')+box(347,52,74,19,grey):box(155,73,397,201,'#edf4f6'))+optic(X,174,'Convex',true,74);
 if(scope&&both)b+=optic(448,174,'Convex',true,67);
 if(!scope)b+=line(509,103,509,245,ink,5)+text(509,266,eye?'Retina':'Sensor');
 b+=many(3,i=>{const h=(i-1)*44,H=-h*(448-F)/(F-X),near=eye&&c==='Near'||k==='Microscope';return ray(47,174+(near?0:h),X,174+h)+ray(X,174+h,F,174,blue)+(scope?ray(F,174,448,174+H,blue)+(both?ray(448,174+H,598,174+H,mint):''):F<509?ray(F,174,509,174-h*62/(F-X),blue):'');});
 return b+text(X,88,scope?'Objective':'Lens',12)+(scope&&both?text(448,88,'Eyepiece',12):'')+caption(eye?'The eye adjusts its focus to bring light to the retina.':camera?F===509?'The rays meet at the sensor.':'The rays meet before the sensor, producing blur.':both?'The eyepiece redirects light from the intermediate image.':'The objective brings light to an intermediate image.','Simplified optical path for one object point');
}
function pencil(k,c){
 if(k==='Flat surface'){const q=c==='Straight'?0:1;return box(39,167,562,128,'#d8eff8')+dash(320,55,320,286)+ray(320-68*q,65,320,167)+ray(320,167,320+49*q,273,blue)+text(117,114,'Air')+text(117,230,'Water')+caption(q?'Light entering water at an angle bends towards the normal.':'Light entering along the normal continues straight.','This flat boundary differs from the curved tumbler.');}
 const y=c==='Quarter full'?225:c==='Nearly full'?109:172,shift=c==='Left'?-20:c==='Right'?22:13;
 return [155,475].map((x,i)=>group(x,0,text(0,53,i?'Water added':'Empty glass')+pathD('M-91 93L-76 273Q0 298 76 273L91 93','#f1f9fb',grey)+oval(0,93,91,12,'#eef7fa',grey)+line(-48,68,39,274,'#df9f31',13)+pathD('M-55 68L-56 49L-42 63Z','#b98256')+(i?pathD('M-82 '+y+'H82L75 273Q0 297 -75 273Z','#bee4f1','none')+oval(0,y,82,8,'#cbeef6','#8bc2d2')+line(-48+(y-68)*87/206+shift,y,39+shift,274,'#d59a37',16)+dash(-48+(y-68)*87/206,y,39,274):''))).join('')+caption('The pencil stays straight. Refraction changes its apparent position.','Illustrative curved-glass view • the dashed line marks the actual pencil.');
}
export function renderScene(id,s){
 const n=Number(id.slice(-2)),k=s.preset,c=s.choice;
 const b=n===1?spoon(k,c):n===2||n===9?['Compare','Grid','Pen cap'].includes(k)?compare(c,n===9,k):bench(k==='Screen'?'Convex':k,c,n===9,k==='Screen'):n===3?apps(k,c):n===4?angles(k,c):n===5?fold(k,c):[6,7,10].includes(n)?beams(n,k,c,s.progress):n===8?dropLab(k,c):n===11?instrument(k,c):pencil(k,c);
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="${k}, ${c}. ${b.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()}"><defs><linearGradient id="silver"><stop stop-color="#bdd1dc"/><stop offset=".48" stop-color="#f6fbff"/><stop offset="1" stop-color="#9eb9cc"/></linearGradient></defs>${text(320,23,k+' · '+c,17)}${b}</svg>`;
}
