import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR??'/input',O=E.MAKEFUN_OUTPUT_DIR??'/output';
const isE=v=>v&&v.e,V={e:'#VALUE!'},D={e:'#DIV/0!'},R={e:'#REF!'},N={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'},fin=x=>Number.isFinite(x)?x:U;
const TK=/\s*(?:(\d+(?:\.\d+)?)|"((?:[^"]|"")*)"|([A-Za-z_$][\w.$:]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const cv=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s,R){const t=[];let m;TK.lastIndex=0;
while(m=TK.exec(s))t.push(m);
let i=0,cm;
const bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][4]))a=['b',t[i++][4],a,n()];return a};
const pr=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2]!==undefined)return['l',x[2].replaceAll('""','"')];
if(x[3]){const w=x[3].toUpperCase();
if(t[i]&&t[i][4]==='('){i++;const a=[];while(t[i]&&t[i][4]!==')'){a.push(cm());if(t[i][4]===',')i++}i++;return['f',w,a]}
if(w==='TRUE')return['l',true];if(w==='FALSE')return['l',false];
const q=w.split(':');if(q.length<3&&q.every(s=>/^\$?[A-Z]\$?[1-9]\d{0,2}$/.test(s))){const a=cv(q[0].replaceAll('$','')),b=cv((q[1]||q[0]).replaceAll('$','')),c1=Math.min(a[0],b[0]),r1=Math.min(a[1],b[1]),c2=Math.max(a[0],b[0]),r2=Math.max(a[1],b[1]);R.push([c1,r1,c2,r2]);return q.length>1?['g',c1,r1,c2,r2]:['r',a[0],a[1]]}
return['w',w]}
const e=cm();i++;return e};
const un=()=>{let a=t[i]&&'+-'.includes(t[i][4])?['n',t[i++][4],un()]:pr();for(;t[i]&&t[i][4]==='%';i++)a=['p',a];return a};
cm=un;for(const o of[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']])cm=bin(cm,o);
return cm()}
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const EP=Date.UTC(1899,11,30);
const tN=v=>{if(typeof v!=='string')return typeof v==='number'?v:v===null?0:isE(v)?v:v?1:0;const m=NT.exec(v);return m?m[2]?+m[1]/100:+m[1]:V};
const tT=v=>typeof v==='string'?v:v===null?'':isE(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):v===0?'0':''+ +v.toPrecision(15);
const tB=v=>typeof v==='boolean'||isE(v)?v:v===null?false:typeof v==='number'?v!==0:/^TRUE$/i.test(v)?true:/^FALSE$/i.test(v)?false:V;
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const bl=v=>typeof v==='number'?0:typeof v==='string'?'':false;
const cp=(a,b)=>{if(a===null)a=bl(b);if(b===null)b=bl(a);
const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const l=a.toLowerCase(),m=b.toLowerCase();return l<m?-1:l>m?1:0}return a<b?-1:a>b?1:0};
function run(text){const M={},ord=[];
for(const l of text.split('\n')){if(!l)continue;const[f,s]=l.split('\t'),c=f.charCodeAt(0)-64,r=+f.slice(1),x={c,r,f};
if(s[0]==='='){x.a=P(s.slice(1),x.q=[]);ord.push(x)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M[r*32+c]=x}
const Fs=Object.values(M).filter(x=>x.a);
const circ=new Set();
for(const f of Fs){const seen=new Set();let bad=0;const ex=q=>{for(const g of Fs)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])go(g)};const go=g=>{if(g===f)bad=1;else if(!seen.has(g)){seen.add(g);for(const q of g.q)ex(q)}};for(const q of f.q)ex(q);if(bad)circ.add(f)}
const gv=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.a)return x.v;if(circ.has(x))return C;if(x.v===undefined)x.v=ev(x.a)??0;return x.v};
const rc=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const co=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(gv(c,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of co(q)){if(isE(v))return v;if(typeof v==='number')o.push(v)}}else{const v=tN(ev(n));if(isE(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=cp(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const gi=a=>{const v=tN(ev(a));return isE(v)?v:Math.trunc(v)},cnt=(a,l,h)=>a.length>=l&&a.length<=h;
const bn=(op,a,b)=>{if(op==='&'){const s=tT(a);if(isE(s))return s;const t=tT(b);return isE(t)?t:s+t}
if('=<>'.includes(op[0])){if(isE(a))return a;if(isE(b))return b;const o=cp(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
const x=tN(a);if(isE(x))return x;const y=tN(b);if(isE(y))return y;
if(op==='/')return y===0?D:fin(x/y);
if(op==='^'){if(x===0&&y===0)return U;if(x===0&&y<0)return D;const p=Math.pow(x,y);return Number.isNaN(p)?U:fin(p)}
return fin({'+':x+y,'-':x-y,'*':x*y}[op])};
const ev=n=>{switch(n[0]){case'l':return n[1];case'r':return gv(n[1],n[2]);case'g':return V;case'w':return N;
case'n':{const v=ev(n[2]);if(n[1]==='+')return v;const x=tN(v);return isE(x)?x:x===0?0:-x}
case'p':{const x=tN(ev(n[1]));return isE(x)?x:x/100}
case'f':{const f=FN[n[1]]||0;return f?f(n[2]):N}
default:return bn(n[1],ev(n[2]),ev(n[3]))}};
const side=(a,l)=>{if(!cnt(a,1,2))return V;const t=tT(ev(a[0]));if(isE(t))return t;const n=a.length===2?gi(a[1]):1;if(isE(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const part=(a,k)=>{if(!cnt(a,1,1))return V;let n=tN(ev(a[0]));if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const sm=(a,d)=>{const x=nums(a);if(isE(x))return x;if(d&&!x.length)return D;const s=x.reduce((p,q)=>p+q,0);return fin(d?s/x.length:s)};
const ex=(a,h)=>{const x=nums(a);if(isE(x))return x;return x.length?Math[h?'max':'min'](...x):0};
const FN={SUM:a=>sm(a,0),AVERAGE:a=>sm(a,1),MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of co(q))if(typeof v==='number')n++;continue}const v=ev(x);n+=v!==null&&!isE(v)&&(typeof v!=='string'||!isE(tN(v)))?1:0}return n},
IF:a=>{if(!cnt(a,2,3))return V;const c=tB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(!cnt(a,3,4))return V;const v=ev(a[0]);if(isE(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;const col=gi(a[2]);if(isE(col))return col;const ap=a.length<4||tB(ev(a[3]));if(isE(ap))return ap;if(col<1||col>q[3]-q[1]+1)return col<1?V:R;q[3]=q[1];const k=lk(v,co(q),ap?1:0);if(k<0)return A;return gv(q[1]+col-1,q[2]+k)},
INDEX:a=>{if(!cnt(a,2,3))return V;const q=rc(a[0]);if(!q)return V;let r=gi(a[1]);if(isE(r))return r;let c=a.length===3?gi(a[2]):1;if(isE(c))return c;if(a.length===2&&q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1||r>q[4]-q[2]+1||c>q[3]-q[1]+1)return r<1||c<1?V:R;return gv(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(!cnt(a,2,3))return V;const v=ev(a[0]);if(isE(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;let t=a.length===3?gi(a[2]):1;if(isE(t))return t;t=Math.sign(t);if(q[2]!==q[4]&&q[1]!==q[3])return A;const k=lk(v,co(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?co(q):[ev(x)]){const t=tT(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(!cnt(a,1,1))return V;const t=tT(ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{if(!cnt(a,3,3))return V;const[y,m,d]=a.map(gi);for(const v of[y,m,d])if(isE(v))return v;if(y<1900||y>9999)return U;const s=Math.round((Date.UTC(y,m-1,d)-EP)/864e5);if(!(s>=61&&s<=2958465))return U;return s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
const fmt=v=>isE(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):v===null?'0':''+(v||0);
return ord.map(x=>x.f+'\t'+fmt(gv(x.c,x.r))+'\n').join('')}
for(const id of readdirSync(I)){mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',run(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
