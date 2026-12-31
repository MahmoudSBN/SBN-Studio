import { deflateSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';

// Original, software-rendered ceramic ribbon study.
const W=1100,H=940, pixels=new Uint8Array(W*H*3), depth=new Float32Array(W*H).fill(-Infinity);
const add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), mul=(a,k)=>a.map(v=>v*k);
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const norm=a=>mul(a,1/Math.hypot(...a));
function rotate(p){let [x,y,z]=p; let c=Math.cos(.55),s=Math.sin(.55); [y,z]=[c*y-s*z,s*y+c*z]; c=Math.cos(-.3);s=Math.sin(-.3);[x,z]=[c*x+s*z,-s*x+c*z];c=Math.cos(-.23);s=Math.sin(-.23);return [c*x-s*y,s*x+c*y,z]}
function center(t){return [(1.75+.65*Math.cos(3*t))*Math.cos(2*t),(1.75+.65*Math.cos(3*t))*Math.sin(2*t),.75*Math.sin(3*t)]}
function point(t,v){const p=center(t), tangent=norm(sub(center(t+.0001),center(t-.0001))); const radial=norm(cross(tangent,[0,0,1])), other=norm(cross(tangent,radial)); const twist=1.5*t+.5; const u=add(mul(radial,Math.cos(twist)),mul(other,Math.sin(twist)));const n=norm(cross(tangent,u));
  // A flattened, softly rounded cross-section.
  const c=Math.cos(v),s=Math.sin(v);return rotate(add(p,add(mul(u,.48*Math.sign(c)*Math.pow(Math.abs(c),.65)),mul(n,.115*Math.sign(s)*Math.pow(Math.abs(s),.65)))));
}
const N=480,M=40, verts=[];
for(let i=0;i<N;i++){const t=i/N*Math.PI*2;const row=[];for(let j=0;j<M;j++){const v=j/M*Math.PI*2,p=point(t,v),dt=sub(point(t+.0001,v),point(t-.0001,v)),dv=sub(point(t,v+.0001),point(t,v-.0001));let n=norm(cross(dv,dt));row.push({p,n})}verts.push(row)}
let max=0;for(const row of verts)for(const {p} of row)max=Math.max(max,Math.abs(p[0]),Math.abs(p[1]));
const scale= W*.355/max;
function project(p){return [W*.5+p[0]*scale,H*.48-p[1]*scale,p[2]]}
const shadow=new Float32Array(W*H);
function tri(a,b,c,shadowPass){const ps=[a,b,c].map(o=>shadowPass ? [W*.5+(o.p[0]+.30*(o.p[2]+1.3))*scale,H*.52-(o.p[1]-.38*(o.p[2]+1.3))*scale,o.p[2]] : project(o.p));
 const [p,q,r]=ps, den=(q[1]-r[1])*(p[0]-r[0])+(r[0]-q[0])*(p[1]-r[1]);if(Math.abs(den)<.0001)return;
 const x0=Math.max(0,Math.floor(Math.min(p[0],q[0],r[0]))),x1=Math.min(W-1,Math.ceil(Math.max(p[0],q[0],r[0]))),y0=Math.max(0,Math.floor(Math.min(p[1],q[1],r[1]))),y1=Math.min(H-1,Math.ceil(Math.max(p[1],q[1],r[1])));
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const u=((q[1]-r[1])*(x-r[0])+(r[0]-q[0])*(y-r[1]))/den,v=((r[1]-p[1])*(x-r[0])+(p[0]-r[0])*(y-r[1]))/den,w=1-u-v;if(u<0||v<0||w<0)continue;const k=y*W+x;if(shadowPass){shadow[k]=1;continue}const z=u*p[2]+v*q[2]+w*r[2];if(z<depth[k])continue;depth[k]=z;const n=norm(add(add(mul(a.n,u),mul(b.n,v)),mul(c.n,w)));const light=norm([-.6,.85,1.2]), diff=Math.max(0,dot(n,light)), fill=Math.max(0,dot(n,norm([.8,.1,.5])));const spec=Math.pow(Math.max(0,dot(n,norm([-.25,.45,1]))),36)*.24;const l=.34+.62*diff+.12*fill;const col=[211,103,76];for(let h=0;h<3;h++)pixels[k*3+h]=Math.min(255,col[h]*l+255*spec+(h===2?5:0));}
}
function mesh(pass){for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=verts[i][j],b=verts[(i+1)%N][j],c=verts[(i+1)%N][(j+1)%M],d=verts[i][(j+1)%M];tri(a,b,c,pass);tri(a,c,d,pass)}}
mesh(true);
mesh(false);
function blur(src,rad){let tmp=new Float32Array(W*H),out=new Float32Array(W*H);for(let y=0;y<H;y++){let s=0;for(let x=-rad;x<W+rad;x++){if(x+rad<W&&x+rad>=0)s+=src[y*W+x+rad];if(x-rad-1>=0&&x-rad-1<W)s-=src[y*W+x-rad-1];if(x>=0&&x<W)tmp[y*W+x]=s/(2*rad+1)}}for(let x=0;x<W;x++){let s=0;for(let y=-rad;y<H+rad;y++){if(y+rad<H&&y+rad>=0)s+=tmp[(y+rad)*W+x];if(y-rad-1>=0&&y-rad-1<H)s-=tmp[(y-rad-1)*W+x];if(y>=0&&y<H)out[y*W+x]=s/(2*rad+1)}}return out}
const soft=blur(blur(shadow,19),15);let seed=42;function noise(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296-.5}
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=y*W+x;if(depth[k]!==-Infinity)continue;const g=noise()*4, fall=8*(x/W)+10*(y/H), sh=soft[k]*27;const base=[244,202,182];for(let c=0;c<3;c++)pixels[k*3+c]=Math.max(0,Math.min(255,base[c]-fall-sh+g));}
const table=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;table[n]=c>>>0}
function chunk(type,data){const tag=Buffer.from(type), b=Buffer.concat([tag,data]);let crc=0xffffffff;for(const v of b)crc=table[(crc^v)&255]^(crc>>>8);const out=Buffer.alloc(data.length+12);out.writeUInt32BE(data.length);b.copy(out,4);out.writeUInt32BE((crc^0xffffffff)>>>0,data.length+8);return out}
const hdr=Buffer.alloc(13);hdr.writeUInt32BE(W);hdr.writeUInt32BE(H,4);hdr[8]=8;hdr[9]=2;const raw=Buffer.alloc((W*3+1)*H);for(let y=0;y<H;y++)Buffer.from(pixels.buffer,y*W*3,W*3).copy(raw,y*(W*3+1)+1);
writeFileSync('public/ribbon-study.png',Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',hdr),chunk('IDAT',deflateSync(raw,{level:9})),chunk('IEND',Buffer.alloc(0))]));
