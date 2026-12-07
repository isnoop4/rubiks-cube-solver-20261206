import {readdirSync,readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {join} from 'node:path';
const B=[[[3,0,1,2,4,5,6,7],[0,0,0,0,0,0,0,0],[3,0,1,2,4,5,6,7,8,9,10,11],[0,0,0,0,0,0,0,0,0,0,0,0]],[[4,1,2,0,7,5,6,3],[2,0,0,1,1,0,0,2],[8,1,2,3,11,5,6,7,4,9,10,0],[0,0,0,0,0,0,0,0,0,0,0,0]],[[1,5,2,3,0,4,6,7],[1,2,0,0,2,1,0,0],[0,9,2,3,4,8,6,7,1,5,10,11],[0,1,0,0,0,1,0,0,1,1,0,0]],[[0,1,2,3,5,6,7,4],[0,0,0,0,0,0,0,0],[0,1,2,3,5,6,7,4,8,9,10,11],[0,0,0,0,0,0,0,0,0,0,0,0]],[[0,2,6,3,4,1,5,7],[0,1,2,0,0,2,1,0],[0,1,10,3,4,5,9,7,8,2,6,11],[0,0,0,0,0,0,0,0,0,0,0,0]],[[0,1,3,7,4,5,2,6],[0,0,1,2,0,0,2,1],[0,1,2,11,4,5,6,10,8,9,3,7],[0,0,0,1,0,0,0,1,0,0,1,1]]].map(a=>({cp:a[0],co:a[1],ep:a[2],eo:a[3]}));
const ID=()=>({cp:[0,1,2,3,4,5,6,7],co:[0,0,0,0,0,0,0,0],ep:[0,1,2,3,4,5,6,7,8,9,10,11],eo:[0,0,0,0,0,0,0,0,0,0,0,0]});
function ml(a,b){const r={cp:[],co:[],ep:[],eo:[]};for(let i=0;i<8;i++){r.cp[i]=a.cp[b.cp[i]];r.co[i]=(a.co[b.cp[i]]+b.co[i])%3}for(let i=0;i<12;i++){r.ep[i]=a.ep[b.ep[i]];r.eo[i]=a.eo[b.ep[i]]^b.eo[i]}return r}
const MV=[];for(let f=0;f<6;f++){let c=ID();for(let p=0;p<3;p++){c=ml(c,B[f]);MV.push(c)}}
const gt=c=>{let t=0;for(let i=0;i<7;i++)t=t*3+c[i];return t};
const st=t=>{const c=[];let s=0;for(let i=6;i>=0;i--){c[i]=t%3;s+=c[i];t=(t/3)|0}c[7]=(3-s%3)%3;return c};
const gf=e=>{let t=0;for(let i=0;i<11;i++)t=t*2+e[i];return t};
const sf=t=>{const e=[];let s=0;for(let i=10;i>=0;i--){e[i]=t&1;s^=e[i];t>>=1}e[11]=s;return e};
const rk=(p,n)=>{let r=0;for(let i=0;i<n;i++){let c=0;for(let j=i+1;j<n;j++)if(p[j]<p[i])c++;r=r*(n-i)+c}return r};
const ur=(r,n)=>{const d=[];for(let i=n-1;i>=0;i--){d[i]=r%(n-i);r=(r/(n-i))|0}const q=[...Array(n).keys()];return d.map(x=>q.splice(x,1)[0])};
const CN=[];for(let n=0;n<12;n++){CN[n]=[];for(let k=0;k<5;k++){let r=1;for(let i=0;i<k;i++)r=r*(n-i)/(i+1);CN[n][k]=r}}
function gfr(ep){let a=0,x=0;const q=[];for(let j=11;j>=0;j--)if(ep[j]>7){a+=CN[11-j][x+1];x++;q.push(ep[j]-8)}return a*24+rk(q,4)}
function sfr(v){const q=ur(v%24,4);let a=(v/24)|0,x=4;const ep=new Array(12).fill(-1),ps=[];for(let j=0;j<12;j++)if(x&&a>=CN[11-j][x]){a-=CN[11-j][x];x--;ps.push(j)}ps.reverse();for(let k=0;k<4;k++)ep[ps[k]]=q[k]+8;return ep}
const twM=new Uint16Array(2187*18),flM=new Uint16Array(2048*18),frM=new Uint16Array(11880*18),slM=new Uint16Array(495*18);
for(let t=0;t<2187;t++){const co=st(t);for(let m=0;m<18;m++)twM[t*18+m]=gt(MV[m].cp.map((f,i)=>(co[f]+MV[m].co[i])%3))}
for(let t=0;t<2048;t++){const eo=sf(t);for(let m=0;m<18;m++)flM[t*18+m]=gf(MV[m].ep.map((f,i)=>eo[f]^MV[m].eo[i]))}
for(let t=0;t<11880;t++){const ep=sfr(t);for(let m=0;m<18;m++)frM[t*18+m]=gfr(MV[m].ep.map(f=>ep[f]))}
for(let s=0;s<495;s++)for(let m=0;m<18;m++)slM[s*18+m]=(frM[s*24*18+m]/24)|0;
const cpM=new Uint16Array(40320*18);
for(let t=0;t<40320;t++){const p=ur(t,8);for(let f=0;f<6;f++)cpM[t*18+f*3]=rk(B[f].cp.map(x=>p[x]),8)}
for(let t=0;t<40320;t++)for(let f=0;f<6;f++){const a=cpM[t*18+f*3],b=cpM[a*18+f*3];cpM[t*18+f*3+1]=b;cpM[t*18+f*3+2]=cpM[b*18+f*3]}
const G1=[0,1,2,4,7,9,10,11,13,16];
const e8M=new Uint16Array(40320*10);
for(let t=0;t<40320;t++){const p=ur(t,8);for(let k=0;k<10;k++)e8M[t*10+k]=rk(MV[G1[k]].ep.slice(0,8).map(x=>p[x]),8)}
const cpG=new Uint16Array(40320*10);
for(let t=0;t<40320;t++)for(let k=0;k<10;k++)cpG[t*10+k]=cpM[t*18+G1[k]];
const SP0=gfr(ID().ep);
function bfs2(mv){const P=new Uint8Array(40320*24).fill(255);P[SP0]=0;let d=0,n=1;while(n){n=0;for(let i=0;i<P.length;i++)if(P[i]===d){const x=(i/24)|0,s=i%24;for(let k=0;k<10;k++){const j=mv[x*10+k]*24+frM[s*18+G1[k]];if(P[j]===255){P[j]=d+1;n++}}}d++}return P}
const p2c=bfs2(cpG),p2e=bfs2(e8M);
const F='URFDLB',fc=s=>9*F.indexOf(s[0])+ +s[1]-1;
const CF='U9R1F3 U7F1L3 U1L1B3 U3B1R3 D3F9R7 D1L9F7 D7B9L7 D9R9B7'.split(' ').map(s=>[fc(s),fc(s.slice(2)),fc(s.slice(4))]);
const EF='U6R2 U8F2 U4L2 U2B2 D6R8 D2F8 D4L8 D8B8 F6R4 F4L6 B6L4 B4R6'.split(' ').map(s=>[fc(s),fc(s.slice(2))]);
const CC=['URF','UFL','ULB','UBR','DFR','DLF','DBL','DRB'],EC=['UR','UF','UL','UB','DR','DF','DL','DB','FR','FL','BL','BR'];
function parse(s){const c=ID();for(let i=0;i<8;i++){let o=0;while(s[CF[i][o]]!=='U'&&s[CF[i][o]]!=='D')o++;c.co[i]=o;c.cp[i]=CC.indexOf(s[CF[i][o]]+s[CF[i][(o+1)%3]]+s[CF[i][(o+2)%3]])}for(let i=0;i<12;i++){const a=s[EF[i][0]],b=s[EF[i][1]];let j=EC.indexOf(a+b);c.eo[i]=0;if(j<0){j=EC.indexOf(b+a);c.eo[i]=1}c.ep[i]=j}return c}
function inv(c){const r=ID();for(let i=0;i<8;i++){r.cp[c.cp[i]]=i;r.co[c.cp[i]]=(3-c.co[i])%3}for(let i=0;i<12;i++){r.ep[c.ep[i]]=i;r.eo[c.ep[i]]=c.eo[i]}return r}
const iw=w=>w.map(m=>m-(m%3)+2-(m%3)).reverse();
function vrf(c,w){let z=c;for(const m of w)z=ml(z,MV[m]);return z.cp.every((x,i)=>x===i&&!z.co[i])&&z.ep.every((x,i)=>x===i&&!z.eo[i])}
const aw=(c,w)=>{for(const m of w)c=ml(c,MV[m]);return c};
const FALL=12,TMAX=5,FTOP=13,TOT=12000000,P2CAP=8,LCAP=30,PC11=1500000,PC12=3000000,PC13=2500000,CAP=8;
const FM=[[0,2,4,3,5,1],[3,4,2,0,1,5],[0,4,2,3,1,5]];
const gm=(g,m)=>FM[g][(m/3)|0]*3+(g===2?2-(m%3):m%3);
function conj(n,step,T){const out=[new T(n),new T(n),new T(n)],seen=new Uint8Array(n),q=new Int32Array(n);let h=0,e=1;seen[0]=1;while(h<e){const x=q[h++];for(let m=0;m<18;m++){const y=step(x,m);if(!seen[y]){seen[y]=1;q[e++]=y;for(let g=0;g<3;g++)out[g][y]=step(out[g][x],gm(g,m))}}}return out}
const fsStep=(i,m)=>(slM[(i>>11)*18+m]<<11)|flM[(i&2047)*18+m];
const fsC=conj(495*2048,fsStep,Int32Array),twC3=conj(2187,(x,m)=>twM[x*18+m],Uint16Array);
const orb=(g,x,v)=>{v[0]=x;for(let a=1;a<4;a++)v[a]=g[0][v[a-1]];for(let a=0;a<4;a++)v[a+4]=g[1][v[a]];for(let a=0;a<8;a++)v[a+8]=g[2][v[a]];return v};
const twC=new Uint16Array(16*2187);{const v=[];for(let t=0;t<2187;t++){orb(twC3,t,v);for(let s=0;s<16;s++)twC[s*2187+t]=v[s]}}
const cmap=new Int32Array(495*2048).fill(-1),rep=[],self=[];
{const v=[],u=[];let iv=null;
for(let x=0;x<cmap.length;x++)if(cmap[x]<0){orb(fsC,x,v);if(!iv&&new Set(v).size===16){iv=[];for(let s=0;s<16;s++){orb(fsC,v[s],u);iv[s]=u.indexOf(x)}}}
for(let x=0;x<cmap.length;x++)if(cmap[x]<0){orb(fsC,x,v);const c=rep.length;rep.push(x);let mk=0;for(let s=0;s<16;s++){if(v[s]===x)mk|=1<<s;if(cmap[v[s]]<0)cmap[v[s]]=c*16+iv[s]}self.push(mk)}}
const NC=rep.length;
const MU=new Uint8Array(16*18),MUI=new Uint8Array(16*18);
for(let s=0;s<16;s++)for(let m=0;m<18;m++){let x=m;for(let a=s&3;a--;)x=gm(0,x);if(s&4)x=gm(1,x);if(s&8)x=gm(2,x);MU[s*18+m]=x;MUI[s*18+x]=m}
const HB=21,HM=(1<<HB)-1,hk=new Int32Array(3<<HB).fill(-1);
let PS=new Uint8Array(1<<25),pn=0;
const hfind=idx=>{let h=Math.imul(idx,0x9e3779b1)>>>(32-HB);while(hk[h*3]!==idx&&hk[h*3]>=0)h=(h+1)&HM;return h*3};
const T1=new Uint8Array(NC*2187).fill(CAP+1);
function addList(idx,d){
const c=(idx/2187)|0,tw=idx-c*2187,x=rep[c],fl=x&2047,sl=x>>11,start=pn,L=CAP-1;
for(let m=0;m<18;m++){
const mp=cmap[(slM[sl*18+m]<<11)|flM[fl*18+m]],i2=(mp>>4)*2187+twC[(mp&15)*2187+twM[tw*18+m]];
if(T1[i2]!==d-1)continue;
if((pn+65536)*L>PS.length){const z=new Uint8Array(PS.length*2);z.set(PS);PS=z}
if(d===1){PS[pn*L]=m;pn++;continue}
const h=hfind(i2),s=(mp&15)*18;
for(let k=hk[h+1],e=k+hk[h+2];k<e;k++){PS[pn*L]=m;for(let i=0;i<d-1;i++)PS[pn*L+1+i]=MUI[s+PS[k*L+i]];pn++}}
const h=hfind(idx);hk[h]=idx;hk[h+1]=start;hk[h+2]=pn-start}
{let q=new Int32Array(1<<21),n=1,nq=new Int32Array(1<<21);q[0]=0;T1[0]=0;
for(let d=0;d<CAP;d++){
if(d&&d<CAP)for(let i=0;i<n;i++)addList(q[i],d);
let k=0;const keep=d+1<CAP;
const push=j=>{if(keep){if(k===nq.length){const z=new Int32Array(k*2);z.set(nq);nq=z}nq[k++]=j}};
for(let i=0;i<n;i++){
const idx=q[i],c=(idx/2187)|0,tw=idx-c*2187,x=rep[c],fl=x&2047,sl=x>>11;
for(let m=0;m<18;m++){
const mp=cmap[(slM[sl*18+m]<<11)|flM[fl*18+m]],c2=mp>>4,t2=twC[(mp&15)*2187+twM[tw*18+m]],j=c2*2187+t2;
if(T1[j]>d+1){T1[j]=d+1;push(j);
if(self[c2]!==1)for(let s=1;s<16;s++)if((self[c2]>>s)&1){const j2=c2*2187+twC[s*2187+t2];if(T1[j2]>d+1){T1[j2]=d+1;push(j2)}}}}}
[q,nq]=[nq,q];n=k}}
const dist1=(tw,fl,sl)=>{const mp=cmap[(sl<<11)|fl];return T1[(mp>>4)*2187+twC[(mp&15)*2187+tw]]};
const NT=TMAX>5?4e6:3e5,tailStart=[0,1],tTw=new Uint16Array(NT),tFl=new Uint16Array(NT),tFr=new Uint16Array(NT),tCp=new Uint16Array(NT),tLf=new Int8Array(NT).fill(-1),tWD=new Uint8Array(NT*TMAX);
let tN=1;tFr[0]=SP0;
for(let t=1;t<=TMAX;t++){
for(let k=tailStart[t-1],e=tailStart[t];k<e;k++)for(let m=0;m<18;m++){
const f=(m/3)|0,lf=tLf[k];if(f===lf||f+3===lf)continue;if(t===1&&G1.includes(m))continue;
tTw[tN]=twM[tTw[k]*18+m];tFl[tN]=flM[tFl[k]*18+m];tFr[tN]=frM[tFr[k]*18+m];tCp[tN]=cpM[tCp[k]*18+m];tLf[tN]=f;
for(let i=0;i<t-1;i++)tWD[tN*TMAX+i]=tWD[k*TMAX+i];tWD[tN*TMAX+t-1]=m;tN++}
tailStart.push(tN)}
const tlen=k=>{let t=0;while(k>=tailStart[t+1])t++;return t};
const tW=k=>Array.from(tWD.subarray(k*TMAX,k*TMAX+tlen(k)));
let nodes=0,LIMIT=Infinity,wl=0,best=99,bestSol=null,curF=0;
let Z0=null,curTail=0,curView=0,origin=null;const pathM=new Int32Array(32);let pathLen=0;
const ROT=[1,2,0,4,5,3],rotM=(m,k)=>{let f=(m/3)|0;while(k--)f=ROT[f];return f*3+(m%3)};
const g2=new Int32Array(32);let g2n=0;
function p2(cp,ep,sp,d,lf){
if(d===0)return cp===0&&ep===0&&sp===SP0;
if(++nodes>LIMIT)return false;
for(let k=0;k<10;k++){
const m=G1[k],f=(m/3)|0;if(f===lf||f+3===lf)continue;
const c2=cpG[cp*10+k],s2=frM[sp*18+m];if(p2c[c2*24+s2]>=d)continue;
const e2=e8M[ep*10+k];if(p2e[e2*24+s2]>=d)continue;
g2[g2n-d]=m;if(p2(c2,e2,s2,d-1,f))return true}
return false}
function leaf(cp,sp){
if(p2c[cp*24+sp]>wl)return;
nodes+=8;
let z=ml(aw(ID(),tW(curTail)),Z0);
for(let i=0;i<pathLen;i++)z=ml(z,MV[pathM[i]]);
const ep=rk(z.ep.slice(0,8),8);
for(let d=Math.max(p2c[cp*24+sp],p2e[ep*24+sp]);d<=wl;d++){
g2n=d;
if(p2(cp,ep,sp,d,-1)){
let w=[...pathM.slice(0,pathLen),...g2.slice(0,d),...tW(curTail)].map(m=>rotM(m,(3-(curView>>1))%3));
if(curView&1)w=iw(w);
for(let i=0;i+1<w.length;){if(((w[i]/3)|0)===((w[i+1]/3)|0)){const p=((w[i]%3)+(w[i+1]%3)+2)%4;w.splice(i,2,...(p===3?[]:[w[i]-(w[i]%3)+p]));i=Math.max(0,i-1)}else i++}
if(w.length<best&&vrf(origin,w)){best=w.length;bestSol=w;wl=Math.min(wl,best-1-curF)}
return}}}
function dfs(tw,fl,sl,cp,fr,r,d,lf){
if(r===0){leaf(cp,fr);return}
if(++nodes>LIMIT)return;
const rr=r-1;
if(d===r&&r<CAP){
const mp=cmap[(sl<<11)|fl],s=(mp&15)*18,h=hfind((mp>>4)*2187+twC[(mp&15)*2187+tw]),L=CAP-1;
for(let k=hk[h+1]*L,e=k+hk[h+2]*L;k<e;k+=L){
let m=MUI[s+PS[k]];const f=(m/3)|0;if(f===lf||f+3===lf)continue;
let c=cpM[cp*18+m],g=frM[fr*18+m];
for(let i=1;i<r;i++){m=MUI[s+PS[k+i]];c=cpM[c*18+m];g=frM[g*18+m]}
if(p2c[c*24+g]>wl)continue;
for(let i=0;i<r;i++)pathM[pathLen-r+i]=MUI[s+PS[k+i]];
leaf(c,g);if(wl<0)return}
return}
if(rr===0)return;
const o=r*20;let n=0;
for(let m=0;m<18;m++){
const f=(m/3)|0;if(f===lf||f+3===lf)continue;
const t=twM[tw*18+m],x=(slM[sl*18+m]<<11)|flM[fl*18+m];
sM[o+n]=m;sT[o+n]=t;sX[o+n]=x;n++}
if(rr<=CAP){
for(let k=0;k<n;k++)sC[o+k]=cmap[sX[o+k]];
for(let k=0;k<n;k++){const mp=sC[o+k];sD[o+k]=T1[(mp>>4)*2187+twC[(mp&15)*2187+sT[o+k]]]}
}else for(let k=0;k<n;k++)sD[o+k]=99;
for(let k=0;k<n;k++){
const d2=sD[o+k];if(d2>rr&&d2<99)continue;
const m=sM[o+k],x=sX[o+k];
pathM[pathLen-r]=m;
dfs(sT[o+k],x&2047,x>>11,cpM[cp*18+m],frM[fr*18+m],rr,d2,(m/3)|0);
if(wl<0)return}}
const sM=new Int32Array(640),sT=new Int32Array(640),sX=new Int32Array(640),sC=new Int32Array(640),sD=new Int32Array(640);
function setup(facelets){const o=parse(facelets);return{o,best:99,sol:null,views:null,f:0}}
function mkViews(cb){
const w=cb.sol,i2=iw(w);cb.views=[];
for(let v=0;v<6;v++){
const z=aw(ID(),(v&1?w:i2).map(m=>rotM(m,v>>1)));
const TW=new Uint16Array(2187),FL=new Uint16Array(2048),FR=new Uint16Array(11880);
for(let t=0;t<2187;t++){const a=st(t);TW[t]=gt(z.cp.map((p,i)=>(a[p]+z.co[i])%3))}
for(let t=0;t<2048;t++){const a=sf(t);FL[t]=gf(z.ep.map((p,i)=>a[p]^z.eo[i]))}
for(let t=0;t<11880;t++){const a=sfr(t);FR[t]=gfr(z.ep.map(p=>a[p]))}
const D=new Uint8Array(tN);for(let k=0;k<tN;k++)D[k]=dist1(TW[tTw[k]],FL[tFl[k]],(FR[tFr[k]]/24)|0);
cb.views.push({z,TW,FL,FR,D})}}
function pass(cb,f){
origin=cb.o;best=cb.best;bestSol=cb.sol;curF=f;wl=Math.min(Math.min(best-1,LCAP)-f,P2CAP);
for(let v=0;v<6&&wl>=0;v++){
const V=cb.views[v];Z0=V.z;curView=v;
for(let t=0;t<=Math.min(f>=13?3:TMAX,f)&&wl>=0;t++){
const a=f-t;pathLen=a;
for(let k=tailStart[t];k<tailStart[t+1];k++){
const d0=V.D[k];if(d0>a)continue;
const tw=V.TW[tTw[k]],fr=V.FR[tFr[k]],sl=(fr/24)|0,fl=V.FL[tFl[k]],d=d0>CAP?99:d0;
const ac=ur(tCp[k],8);curTail=k;
dfs(tw,fl,sl,rk(Z0.cp.map(p=>ac[p]),8),fr,a,d,-1);
if(wl<0||nodes>LIMIT)break}
if(nodes>LIMIT)break}
if(nodes>LIMIT)break}
cb.best=best;cb.sol=bestSol}
function first(cb){
origin=cb.o;Z0=cb.o;curView=0;curTail=0;best=99;bestSol=null;
const tw=gt(Z0.co),fl=gf(Z0.eo),fr=gfr(Z0.ep),cp=rk(Z0.cp,8),d0=dist1(tw,fl,(fr/24)|0);
for(let a=Math.min(d0,CAP+1);best>30;a++){curF=a;wl=11;pathLen=a;dfs(tw,fl,(fr/24)|0,cp,fr,a,a<=CAP?d0:99,-1)}
cb.best=best;cb.sol=bestSol}
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const ids=readdirSync(I).sort().filter(id=>existsSync(join(I,id,'cube.txt')));
const cubes=ids.map(id=>setup(readFileSync(join(I,id,'cube.txt'),'utf8').trim()));
const put=i=>{mkdirSync(join(O,ids[i]),{recursive:true});writeFileSync(join(O,ids[i],'solution.txt'),cubes[i].sol.map(m=>F[(m/3)|0]+['','2',"'"][m%3]).join(' ')+'\n')};
cubes.forEach((cb,i)=>{first(cb);put(i)});
for(const cb of cubes)mkViews(cb);
const run=(i,f)=>{const cb=cubes[i],b=cb.best;if(f>b-2||b<=14||nodes>TOT)return;LIMIT=Math.min(TOT,nodes+(f<12?PC11:f===12?PC12:PC13));pass(cb,f);if(cb.best<b)put(i)};
for(let f=0;f<=FALL;f++)for(let i=0;i<cubes.length;i++)run(i,f);
for(let f=FALL+1;f<=FTOP;f++){
const ord=cubes.map((c,i)=>i).sort((a,b)=>cubes[b].best-cubes[a].best||a-b);
for(const i of ord)run(i,f)}
