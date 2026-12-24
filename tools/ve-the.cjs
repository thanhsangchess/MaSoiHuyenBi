// Sinh hình thẻ SVG vào public/assets/the. Chạy: node tools/ve-the.cjs
const fs=require('fs'),path=require('path');
const out=path.join(__dirname,'../public/assets/the');
const C={boneL:'#f7efd8',ink:'#0a1a1c',pine:'#10292b',teal:'#1c4142',mist:'#3c6a66',bone:'#eadfbf',boneD:'#c9b98f',amber:'#e8a33d',berry:'#a3283a',berryD:'#6d1628',berryL:'#c8434b'};
// số ngẫu nhiên cố định để hình không đổi giữa các lần chạy
function rng(s){return()=>(s=(s*16807)%2147483647)/2147483647}
function pine(x,y,h,fill,r){const w=h*.36,n=6;let L=`M${x},${y-h}`,R='';for(let i=1;i<=n;i++){const t=i/n,yy=y-h+h*.9*t,ww=w*(.18+.82*t)/2*(.9+r()*.25);L+=` L${(x+ww).toFixed(1)},${(yy+h*.03).toFixed(1)} L${(x+ww*.5).toFixed(1)},${(yy-h*.015).toFixed(1)}`;R=` L${(x-ww).toFixed(1)},${(yy+h*.03).toFixed(1)}`+R;R=` L${(x-ww*.5).toFixed(1)},${(yy-h*.015).toFixed(1)}`+R}
return `<path fill="${fill}" d="${L} L${(x+h*.025).toFixed(1)},${y} L${(x-h*.025).toFixed(1)},${y}${R} Z"/>`}
function forest(x0,x1,y,hmin,hmax,step,fill,seed,gap){const r=rng(seed);let s='';for(let x=x0;x<x1;x+=step*(.7+r()*.6)){if(gap&&x>gap[0]&&x<gap[1])continue;s+=pine(x,y+r()*8,hmin+r()*(hmax-hmin),fill,r)}return s}
const mirror=(w,s)=>`<g>${s}</g><g transform="translate(${w},0) scale(-1,1)">${s}</g>`;
const moon=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r*1.5}" fill="url(#halo)"/><circle cx="${x}" cy="${y}" r="${r}" fill="${C.bone}"/><g fill="${C.boneD}" opacity=".5"><circle cx="${x-r*.45}" cy="${y-r*.35}" r="${r*.17}"/><circle cx="${x+r*.5}" cy="${y-r*.5}" r="${r*.1}"/><circle cx="${x+r*.62}" cy="${y+r*.1}" r="${r*.2}"/><circle cx="${x-r*.68}" cy="${y+r*.22}" r="${r*.11}"/></g>`;
const defs=`<defs><radialGradient id="halo"><stop offset=".6" stop-color="${C.bone}" stop-opacity=".34"/><stop offset="1" stop-color="${C.bone}" stop-opacity="0"/></radialGradient><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${C.ink}"/><stop offset=".7" stop-color="${C.teal}"/><stop offset="1" stop-color="${C.mist}"/></linearGradient><linearGradient id="fog" x2="0" y2="1"><stop stop-color="${C.mist}" stop-opacity="0"/><stop offset="1" stop-color="${C.mist}" stop-opacity=".55"/></linearGradient></defs>`;
const svg=(w,h,b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${defs}${b}</svg>`;

// ---- Ma Sói: sói trùm áo choàng đỏ ----
const furD='#26383a',fur='#3f5654',furL='#6f8a82',furW='#cfd0b8';
function wolf(){
 const cloak=`<path fill="${C.berryD}" d="M150,112 C196,118 226,160 232,226 C236,268 262,300 292,330 L300,420 L150,420 Z"/>
 <path fill="${C.berry}" d="M150,112 C188,120 214,162 219,228 C222,272 240,302 262,326 L250,420 L150,420 Z"/>
 <path fill="${C.berryL}" d="M150,112 C184,120 206,160 212,214 C200,170 182,140 150,130 Z"/>
 <path fill="${C.berryD}" d="M214,286 C222,330 226,370 222,420 L208,420 C214,370 212,330 206,300 Z M240,312 C254,350 258,384 256,420 L246,420 C248,384 244,350 234,318 Z"/>`;
 const inside=`<path fill="#1d0a10" d="M150,138 C182,146 201,182 204,230 C206,268 194,300 150,330 Z"/>`;
 const ear=`<path fill="${furD}" d="M168,142 L206,62 L216,176 Z"/><path fill="${fur}" d="M172,142 L205,72 L204,164 Z"/><path fill="${C.berryD}" d="M184,142 L203,92 L201,158 Z"/>`;
 const head=side=>{const a=side?fur:furL,b=side?furD:fur;return `<path fill="${b}" d="M149,150 L176,146 L198,170 L212,214 L200,212 L208,238 L193,235 L198,258 L182,254 L182,272 L149,290 Z"/>
 <path fill="${a}" d="M149,154 L170,152 L186,176 L178,206 L166,236 L149,240 Z"/>
 <path fill="${furW}" opacity="${side?.78:1}" d="M149,232 L164,226 L190,214 L199,216 L194,236 L180,240 L180,256 L170,264 L166,286 L149,300 Z"/>
 <path fill="${furD}" d="M149,170 L158,178 L156,206 L163,228 L149,236 Z" opacity=".55"/>
 <path fill="${furD}" d="M157,206 L186,184 L194,192 L184,212 L164,217 Z"/>
 <path fill="${C.amber}" d="M163,209 L185,193 L181,207 L169,212 Z"/><path fill="${C.ink}" d="M173,201 L177.500,198 L176,210 L172,211 Z"/>
 <path fill="${C.ink}" d="M149,250 L165,248 L167,256 L156,268 L149,270 Z"/><path fill="${furL}" d="M152,252 L161,251 L158,254 L152,255 Z" opacity=".7"/>
 <path fill="${C.ink}" d="M149,268 L151,268 L152,277 L170,270 L168,277 L152,284 L149,284 Z"/><path fill="${C.bone}" d="M158,277.500 L165,274.500 L161,287 Z"/>`};
 const paw=`<g transform="translate(0,-34)"><path fill="${furD}" d="M160,352 L186,342 L198,356 L196,384 L188,376 L184,388 L177,377 L171,388 L166,376 L158,382 Z"/><g fill="${C.bone}"><path d="M188,376 L193,378 L190,394 Z"/><path d="M177,378 L183,380 L178,397 Z"/><path d="M166,377 L171,380 L165,395 Z"/></g></g>`;
 return svg(300,420,`<rect width="300" height="420" fill="url(#sky)"/>${moon(150,142,104)}
 ${forest(-10,310,300,110,190,26,C.teal,7,[70,230])}<rect y="180" width="300" height="130" fill="url(#fog)"/>
 ${forest(-10,320,380,170,270,34,C.pine,23,[50,250])}
 ${mirror(300,ear)}${mirror(300,cloak)}${mirror(300,inside)}<g transform="translate(300,0) scale(-1,1)">${head(0)}</g>${head(1)}
 ${mirror(300,paw)}
 <path fill="${C.ink}" d="M0,420 L0,392 L22,382 L30,396 L48,378 L60,400 L92,392 L118,408 L150,398 L184,409 L212,394 L236,402 L252,380 L268,397 L284,384 L300,394 L300,420 Z"/>`)}

// ---- Mặt sau ----
function back(){
 const br=`<g fill="none" stroke="${C.mist}" stroke-width="3" stroke-linecap="round"><path d="M150,404 C190,392 252,380 262,310 C270,250 232,236 246,180 C256,136 280,120 262,60 C254,34 226,24 196,28"/><path d="M262,310 C240,318 224,308 222,290"/><path d="M246,180 C226,176 220,160 228,146"/><path d="M262,60 C246,66 232,60 228,48"/><path d="M216,378 C214,362 202,354 190,358"/><path d="M252,238 C268,236 276,226 274,212"/></g>
 <g fill="${C.mist}">${[[222,290,200],[228,146,-60],[228,48,200],[190,358,190],[274,212,-70],[196,28,180]].map(([x,y,a])=>`<path transform="translate(${x},${y}) rotate(${a})" d="M0,0 C6,-9 18,-9 24,0 C18,9 6,9 0,0 Z"/>`).join('')}</g><g fill="${C.berryL}"><circle cx="262" cy="310" r="6"/><circle cx="246" cy="180" r="6"/><circle cx="262" cy="60" r="6"/><circle cx="216" cy="378" r="6"/><circle cx="252" cy="238" r="6"/></g>`;
 const eye=`<path fill="${C.amber}" d="M162,214 L198,190 L191,212 L172,221 Z"/><path fill="${C.ink}" d="M178,204 L185,199 L183,216 L177,218 Z"/>`;
 return svg(300,420,`<rect width="300" height="420" fill="${C.pine}"/>${mirror(300,br)}
 <circle cx="150" cy="210" r="82" fill="${C.bone}"/><g fill="${C.ink}">${mirror(300,`<path d="M149,176 L172,168 L200,118 L212,196 L222,232 L206,230 L210,250 L192,246 L190,262 L168,290 L149,300 Z"/>`)}</g>${mirror(300,eye)}`)}

// ---- Cảnh trang chủ ----
function village(){
 const W=780,H=900,r=rng(99);
 const house=(x,y,w,h,rh,f,roof,win)=>`<path fill="${f}" d="M${x},${y} v${-h} h${w} v${h} Z"/><path fill="${roof}" d="M${x-w*.12},${y-h+4} L${x+w*.42},${y-h-rh} L${x+w*.58},${y-h-rh} L${x+w*1.12},${y-h+4} Z"/><path fill="${roof}" d="M${x+w*.72},${y-h-rh*.95} h${w*.13} v${rh*.8} h${-w*.13} Z"/>${win.map(([a,b,s=1])=>`<path fill="${C.amber}" d="M${x+w*a},${y-h*b} v${-22*s} a${8*s},${9*s} 0 0 1 ${16*s},0 v${22*s} Z"/><path stroke="${f}" stroke-width="2.500" d="M${x+w*a+8*s},${y-h*b} v${-31*s} M${x+w*a},${y-h*b-14*s} h${16*s}"/>`).join('')}`;
 let stars='';for(let i=0;i<60;i++)stars+=`<circle cx="${(r()*W).toFixed(0)}" cy="${(r()*380).toFixed(0)}" r="${(.8+r()*1.7).toFixed(1)}" fill="${C.bone}" opacity="${(.3+r()*.6).toFixed(2)}"/>`;
 const eyes=(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})" fill="${C.amber}"><path d="M4,0 L22,-11 L19,1 L9,5 Z"/><path d="M-4,0 L-22,-11 L-19,1 L-9,5 Z"/></g>`;
 return svg(W,H,`<rect width="${W}" height="${H}" fill="url(#sky)"/>${stars}${moon(390,300,190)}
 ${forest(-20,800,640,150,270,40,C.teal,5)}<rect y="400" width="${W}" height="260" fill="url(#fog)"/>
 ${house(190,720,120,90,80,'#17383a','#0f2a2c',[[.2,.4],[.62,.4]])}${house(450,724,130,100,86,'#17383a','#0f2a2c',[[.18,.4],[.6,.4]])}
 ${house(318,748,140,120,110,C.pine,C.ink,[[.18,.42,1.3],[.6,.42,1.3]])}${house(585,770,110,84,70,C.pine,C.ink,[[.4,.35,1.1]])}${house(88,772,110,80,72,C.pine,C.ink,[[.42,.35,1.1]])}
 ${forest(-30,150,860,330,520,58,C.ink,31)}${forest(640,830,860,330,520,58,C.ink,47)}
 ${eyes(62,640,1)}${eyes(716,690,.8)}
 <path fill="${C.ink}" d="M0,900 L0,752 C120,728 220,734 330,730 C440,726 560,738 780,744 L780,900 Z"/>`)}

// ---- Người: khuôn mặt chính diện, nửa trái sáng, nửa phải tối ----
const X={plum:'#6b4a6e',plumD:'#432c49',plumL:'#94708f',moss:'#5f7a3a',mossD:'#3a4f27',mossL:'#8aa353',steel:'#6f8b94',steelD:'#3d5660',steelL:'#b3c4c4',wood:'#7a4a2b',woodD:'#4c2c1a',woodL:'#a56e40',rose:'#c97b80',roseD:'#8f4a56',roseL:'#e8b0a8',amberD:'#a86a1e',amberL:'#f4cb7a',boneL:'#f7efd8',blue:'#33566b',blueD:'#1e3848',blueL:'#5b8296'};
const SKIN={sang:['#f0c9a0','#d9a679','#b57f58'],vua:['#dba877','#bf8857','#946238'],nau:['#a86f45','#875333','#603823'],gia:['#e6c3a6','#c79c7e','#a07458']};
const p=(f,d,x='')=>`<path fill="${f}" d="${d}" ${x}/>`;
const both=(l,r)=>`<g transform="translate(300,0) scale(-1,1)">${l}</g>${r}`;
function face(o={}){const [L,M,D]=SKIN[o.skin||'sang'],iris=o.iris||C.ink,brow=o.brow||'#3a2416',old=o.old;
 const half=d=>{const a=d?M:L,b=d?D:M;return p(b,'M149,116 L180,121 L199,148 L201,192 L193,224 L171,250 L149,262 Z')+p(a,'M149,116 L176,121 L190,150 L184,196 L170,226 L160,250 L149,258 Z')
 +p(d?D:M,'M157,176 L193,174 L190,196 L166,200 Z')
 +p(C.boneL,'M160,190 Q174,177 190,187 Q178,199 164,196 Z')+`<circle cx="175" cy="189" r="6.500" fill="${iris}"/><circle cx="${d?173:177}" cy="187" r="1.900" fill="${C.boneL}"/>`
 +p(brow,o.angry?'M156,180 L178,164 L195,168 L177,172 L158,187 Z':'M157,172 L176,163 L194,170 L177,171 L158,178 Z')
 +p(d?D:M,'M149,178 L153,180 L161,214 L149,221 Z')
 +(o.blush?`<circle cx="182" cy="212" r="9" fill="${C.berryL}" opacity=".35"/>`:'')
 +(old?p(D,'M166,208 L176,226 L172,227 L163,211 Z',`opacity="${d?.9:.45}"`)+p(D,'M164,203 L188,201 L176,206 Z',`opacity="${d?.9:.45}"`):'')
 +(o.mouth==='grin'?p('#2a0d12','M149,229 L176,222 L170,238 L149,246 Z')+p(C.boneL,'M149,230 L173,224 L170,231 L149,237 Z'):o.mouth==='smile'?p(o.lips||C.berryD,'M149,232 L172,226 L163,238 L149,241 Z'):p(o.lips||C.berryD,'M149,233 L166,231 L159,239 L149,241 Z'))};
 return both(half(0),half(1))}
const neck=(o={})=>{const [L,M,D]=SKIN[o.skin||'sang'];return both(p(M,'M149,240 L176,236 L178,296 L149,312 Z'),p(D,'M149,240 L176,236 L178,296 L149,312 Z'))};
// thân áo: 3 sắc độ, cổ chữ V sâu tới y=v
const body=(l,m,d,v=312,w=0)=>both(p(m,`M149,${v} L176,276 C214,286 ${250+w},300 ${266+w},330 L${286+w},424 L149,424 Z`)+p(l,`M149,${v} L176,276 L196,281 L172,350 L166,424 L149,424 Z`),p(d,`M149,${v} L176,276 C214,286 ${250+w},300 ${266+w},330 L${286+w},424 L149,424 Z`)+p(m,`M149,${v} L176,276 L196,281 L172,350 L166,424 L149,424 Z`));
const sym=(l,r,d)=>both(p(l,d),p(r,d));
const hairShort=(l,d)=>sym(l,d,'M149,96 L182,102 L206,128 L206,186 L198,188 L194,154 L178,138 L149,142 Z');
const hairLongBack=(l,d)=>sym(l,d,'M149,92 L190,100 L216,136 L222,220 L230,306 L196,300 L149,250 Z');
const hairLongFront=(l,d)=>sym(l,d,'M149,92 L186,99 L212,132 L216,216 L204,252 L198,200 L194,158 L170,130 L149,118 Z');
const beard=(l,d)=>sym(l,d,'M202,176 L200,226 L186,262 L164,290 L149,300 L149,246 L164,244 L172,232 L160,224 L149,226 L149,221 L166,218 L184,226 L194,202 Z');
const heart=(x,y,s,f)=>`<path transform="translate(${x},${y}) scale(${s})" fill="${f}" d="M0,10 L-11,-1 C-15,-8 -5,-14 0,-6 C5,-14 15,-8 11,-1 Z"/>`;
const scene=(o,mid,front='')=>svg(300,420,`<rect width="300" height="420" fill="url(#sky)"/>${o.tint?`<rect width="300" height="420" fill="${o.tint}" opacity=".45"/>`:''}${moon(150,o.my||142,o.mr||104)}${o.moonArt||''}
 ${o.forest===false?'':forest(-10,310,300,110,190,26,C.teal,o.seed||7,[60,240])}<rect y="180" width="300" height="240" fill="url(#fog)"/>${o.behind||''}
 ${o.forest===false?'':forest(-10,320,380,150,250,36,C.pine,(o.seed||7)+16,[40,260])}${mid}${front}`);
const hut=(x,y,w,h,rh)=>p(C.pine,`M${x},${y} v${-h} h${w} v${h} Z`)+p(C.ink,`M${x-w*.14},${y-h+3} L${x+w*.5},${y-h-rh} L${x+w*1.14},${y-h+3} Z`)+p(C.amber,`M${x+w*.36},${y-h*.25} v${-h*.35} a${w*.14},${w*.14} 0 0 1 ${w*.28},0 v${h*.35} Z`);
const star=(x,y,r,f)=>p(f,`M${x},${y-r} L${x+r*.24},${y-r*.24} L${x+r},${y} L${x+r*.24},${y+r*.24} L${x},${y+r} L${x-r*.24},${y+r*.24} L${x-r},${y} L${x-r*.24},${y-r*.24} Z`);
const hand=(x,y,k,sk='sang',s=1)=>{const [L,M]=SKIN[sk];return `<g transform="translate(${x},${y}) scale(${k*s},${s})">${p(M,'M-16,-14 L10,-18 L18,-6 L16,16 L-8,20 L-18,8 Z')}${p(L,'M-16,-14 L10,-18 L14,-11 L-14,-6 Z M-17,-3 L15,-8 L16,-1 L-17,4 Z M-17,7 L16,2 L15,9 L-13,13 Z')}</g>`};

const cards={
villager:()=>scene({behind:hut(6,330,70,62,54)+hut(236,268,58,50,50)},
 neck({skin:'vua'})+body(X.mossL,X.moss,X.mossD,318)+sym(C.bone,C.boneD,'M149,322 L176,274 L188,286 L166,338 L149,344 Z')
 +face({skin:'vua',mouth:'smile',lips:'#6b3a2a'})+hairShort(X.wood,X.woodD)
 +sym(X.woodL,X.wood,'M149,84 L184,88 L204,112 L208,132 L149,126 Z')+sym(X.wood,X.woodD,'M149,122 L226,132 L212,144 L149,138 Z'),
 // chĩa rơm và đèn lồng
 p(X.woodD,'M52,120 h9 v304 h-9 Z')+p(X.steelL,'M34,58 l5,-8 l4,8 v46 h11 v-52 l3,-8 l4,8 v52 h10 v-46 l4,-8 l5,8 v54 l-10,10 h-26 l-10,-10 Z')+hand(58,330,1,'vua')
 +`<circle cx="236" cy="352" r="52" fill="${C.amber}" opacity=".22"/>`+p(C.ink,'M214,322 L236,304 L258,322 Z M216,384 h40 v8 h-40 Z M233,292 h6 v14 h-6 Z')+p(C.amber,'M218,324 h36 v58 h-36 Z')+p(X.amberL,'M236,334 C246,348 246,362 236,372 C226,362 226,348 236,334 Z')+p(C.ink,'M216,322 h4 v62 h-4 Z M252,322 h4 v62 h-4 Z')+hand(236,290,-1,'vua',.85)),
seer:()=>scene({tint:X.plumD,seed:11,forest:false,moonArt:[[36,60,9],[262,48,11],[270,150,7],[28,176,8],[60,20,6],[232,18,5]].map(a=>star(...a,C.bone)).join('')},
 sym(X.plum,X.plumD,'M149,58 C206,64 238,120 240,206 C242,268 270,302 288,336 L300,424 L149,424 Z')+p('#1d1220','M150,96 C200,98 216,150 212,230 C208,280 180,310 150,318 C120,310 92,280 88,230 C84,150 100,98 150,96 Z')
 +neck()+body(X.plumL,X.plum,X.plumD,316)+face({iris:X.plum,brow:X.woodD,lips:C.berry})+hairLongFront('#4a2f3c','#2b1a26')
 +sym(X.plumL,X.plum,'M149,58 C200,64 226,116 228,196 C216,140 190,104 149,98 Z')+p(C.amber,'M150,104 L160,118 L150,134 L140,118 Z')+p(X.amberL,'M150,104 L150,134 L140,118 Z'),
 `<circle cx="150" cy="352" r="78" fill="${C.bone}" opacity=".18"/><circle cx="150" cy="352" r="52" fill="${X.steelL}"/><path fill="${X.blueL}" d="M150,300 a52,52 0 0 1 0,104 C176,384 176,320 150,300 Z"/>`+p(C.boneL,'M112,352 Q150,318 188,352 Q150,386 112,352 Z')+`<circle cx="150" cy="352" r="16" fill="${X.plum}"/><circle cx="150" cy="352" r="8" fill="${C.ink}"/><circle cx="144" cy="346" r="4" fill="${C.boneL}"/>`+p(X.amberD,'M112,396 h76 l12,28 h-100 Z')+p(C.amber,'M112,396 h38 v28 h-50 Z')+hand(92,372,1)+hand(208,372,-1)),
witch:()=>scene({tint:X.mossD,seed:19,my:170},
 hairLongBack('#b5532a','#7d3318')+neck()+body('#3b5a50','#24413c','#152b2a',320)+face({iris:X.moss,brow:'#7d3318',lips:C.berry,mouth:'smile'})+hairLongFront('#c9622f','#8f3d1c')
 +sym('#2c4a45','#17302f','M149,14 L170,58 L196,116 L149,122 Z')+p('#2c4a45','M150,14 L128,-4 L104,14 L122,20 L112,60 L150,60 Z')+sym(C.berryL,C.berry,'M149,98 L189,98 L198,118 L149,124 Z')+sym('#24413c','#122726','M149,112 L200,110 L262,134 L206,142 L149,138 Z')+p(C.amber,'M138,100 h24 v22 h-24 Z')+p(C.berryD,'M144,106 h12 v10 h-12 Z'),
 [[76,C.berryL,C.berryD],[224,X.mossL,X.mossD]].map(([x,a,b])=>`<circle cx="${x}" cy="360" r="50" fill="${a}" opacity=".25"/>`+p(X.steelL,`M${x-10},306 h20 v24 l26,40 a16,16 0 0 1 -14,24 h-44 a16,16 0 0 1 -14,-24 l26,-40 Z`,'opacity=".9"')+p(b,`M${x-19},350 h38 l13,20 a13,13 0 0 1 -11,20 h-42 a13,13 0 0 1 -11,-20 Z`)+p(a,`M${x-19},350 h19 v40 h-21 a13,13 0 0 1 -11,-20 Z`)+p(X.wood,`M${x-12},296 h24 v14 h-24 Z`)+`<circle cx="${x+6}" cy="366" r="4" fill="${C.boneL}"/><circle cx="${x-8}" cy="376" r="3" fill="${C.boneL}"/>`).join('')+hand(76,404,1)+hand(224,404,-1)),
guard:()=>scene({tint:X.blueD,seed:29,forest:false,behind:both(p(C.pine,'M300,330 v-190 h-12 v14 h-14 v-14 h-14 v14 h-14 v-14 h-14 v190 Z'),p(C.pine,'M300,330 v-190 h-12 v14 h-14 v-14 h-14 v14 h-14 v-14 h-14 v190 Z'))},
 neck({skin:'vua'})+body(X.steelL,X.steel,X.steelD,300,6)+face({skin:'vua',angry:1,lips:'#6b3a2a'})
 +sym(X.steelL,X.steel,'M149,70 C192,72 214,104 214,150 L214,246 L186,270 L190,206 L194,168 L149,158 Z')+sym(X.steel,X.steelD,'M149,146 L212,150 L212,168 L149,164 Z')+sym(X.steelL,X.steelD,'M149,150 L158,152 L156,212 L149,218 Z')+sym(X.steel,X.steelD,'M149,58 L156,60 L158,150 L149,152 Z')
 +p(C.berry,'M150,62 C128,20 170,-2 214,22 C200,24 206,36 226,44 C202,42 190,52 178,68 Z')+p(C.berryL,'M150,62 C136,28 168,8 196,18 C172,24 166,44 162,64 Z'),
 sym(X.steelL,X.steelD,'M149,270 L236,284 C240,350 210,396 149,430 Z')+sym(X.blueL,X.blue,'M149,282 L226,294 C228,346 202,386 149,416 Z')+p(C.bone,'M144,284 h12 v128 l-6,4 l-6,-4 Z M80,326 h140 v12 h-138 Z')+`<circle cx="150" cy="332" r="19" fill="${C.amber}"/><circle cx="150" cy="332" r="10" fill="${X.amberD}"/>`),
hunter:()=>scene({seed:41,tint:X.woodD},
 neck({skin:'gia'})+body(X.woodL,X.wood,X.woodD,322)+sym(X.moss,X.mossD,'M149,330 L180,272 L226,290 L206,322 L149,356 Z')+face({skin:'gia',old:1,brow:X.woodD,angry:1,lips:'#6b3a2a'})+hairShort('#8a4f2a','#5b301a')+beard('#a0602f','#6b3a1d')
 +sym(X.moss,X.mossD,'M149,72 L190,80 L202,118 L149,126 Z')+sym(X.mossL,X.moss,'M149,108 L204,106 L254,124 L206,140 L149,136 Z')+sym(X.woodL,X.woodD,'M149,102 L198,102 L202,114 L149,118 Z')+p(C.berryL,'M196,108 C214,70 226,40 258,18 C262,56 240,92 206,112 Z')+p(C.berryD,'M196,110 C218,80 238,50 258,18 C254,60 236,92 206,112 Z'),
 // nỏ
 `<g transform="rotate(-24 150 360)">${p(X.woodD,'M52,350 h210 v18 h-60 l-14,18 h-30 l6,-18 h-112 Z')}${p(X.woodL,'M52,350 h210 v6 h-210 Z')}${p(X.steelD,'M62,290 C36,316 36,402 62,428 L70,422 C52,398 52,320 70,296 Z')}<path d="M66,292 L168,354 L66,426" fill="none" stroke="${C.bone}" stroke-width="2.500"/>${p(C.bone,'M30,346 h140 v5 h-140 Z M14,348.500 l22,-10 v20 Z')}</g>`+hand(196,352,-1,'gia')+hand(104,388,1,'gia')),
cupid:()=>scene({tint:X.roseD,seed:53,forest:false,moonArt:heart(40,70,1.2,X.roseL)+heart(266,46,.9,X.roseL)+heart(272,196,1,X.rose)+heart(24,190,.8,X.rose)},
 both(...[[C.boneL,C.bone,C.boneD],[C.bone,C.boneD,'#a8976e']].map(([a,b,c])=>p(c,'M196,292 C230,300 280,292 300,250 L300,150 C276,176 240,220 190,262 Z')+p(b,'M196,280 C230,280 272,250 290,186 L300,130 C270,130 220,190 188,254 Z')+p(a,'M192,266 C220,256 256,214 270,150 C240,160 206,206 186,246 Z')))
 +neck()+body(C.boneL,C.bone,C.boneD,326)+sym(C.berryL,C.berry,'M149,350 L236,296 L252,308 L149,384 Z')+face({blush:1,brow:X.amberD,mouth:'smile',iris:X.blue})
 +both(...[[X.amberL,C.amber],[C.amber,X.amberD]].map(([a,b])=>`<g fill="${b}"><circle cx="196" cy="150" r="17"/><circle cx="203" cy="176" r="14"/><circle cx="186" cy="122" r="20"/></g><g fill="${a}"><circle cx="160" cy="110" r="20"/><circle cx="180" cy="114" r="15"/><circle cx="194" cy="142" r="11"/><circle cx="166" cy="130" r="9"/></g>`))+both(...[X.moss,X.mossD].map(f=>[[160,92,-10],[182,98,15],[200,114,40]].map(([x,y,a])=>p(f,`M0,0 C5,-9 15,-9 20,0 C15,8 5,8 0,0 Z`,`transform="translate(${x},${y}) rotate(${a})"`)).join(''))),
 `<path d="M44,378 C70,286 106,338 150,338 C194,338 230,286 256,378" fill="none" stroke="${X.woodD}" stroke-width="11" stroke-linecap="round"/><path d="M44,378 C70,290 106,336 150,336" fill="none" stroke="${X.woodL}" stroke-width="5" stroke-linecap="round"/><path d="M44,378 L150,412 L256,378" fill="none" stroke="${C.bone}" stroke-width="2.500"/>`+p(C.bone,'M147,300 h6 v112 h-6 Z')+heart(150,298,1.9,C.berryL)+hand(150,352,1)),
fool:()=>scene({seed:67,tint:X.amberD,forest:false},
 neck()+both(p(C.berry,'M149,312 L176,276 C214,286 250,300 266,330 L286,424 L149,424 Z'),p(C.amber,'M149,312 L176,276 C214,286 250,300 266,330 L286,424 L149,424 Z'))
 +both(p(C.amber,'M149,290 L186,268 L236,300 L214,346 L196,316 L176,362 L149,324 Z'),p(C.berry,'M149,290 L186,268 L236,300 L214,346 L196,316 L176,362 L149,324 Z'))
 +face({mouth:'grin',blush:1})+both(p(C.berryD,'M168,204 L176,204 L172,222 Z'),p(C.berryD,'M168,204 L176,204 L172,222 Z'))
 +both(p(C.berry,'M149,84 C176,60 222,54 250,96 C262,116 262,138 256,156 C244,128 226,118 208,126 L204,160 L190,146 L176,154 L164,140 L149,148 Z')+p(C.berryL,'M149,84 C176,60 214,58 236,86 C206,78 176,92 160,142 L149,148 Z'),p(X.amberD,'M149,84 C176,60 222,54 250,96 C262,116 262,138 256,156 C244,128 226,118 208,126 L204,160 L190,146 L176,154 L164,140 L149,148 Z')+p(C.amber,'M149,84 C176,60 214,58 236,86 C206,78 176,92 160,142 L149,148 Z'))
 +p(C.berry,'M150,90 C130,60 132,30 150,8 C168,30 170,60 150,90 Z')+p(C.amber,'M150,90 C170,60 168,30 150,8 Z')
 +[[44,162],[256,162],[150,8],[214,350],[86,350],[176,366],[124,366]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="${X.amberL}"/><path d="M${x-6},${y+2} h12" stroke="${X.amberD}" stroke-width="2.500"/>`).join(''),
 [[70,404,-14,C.berry,'♥'],[230,404,14,C.ink,'♠']].map(([x,y,a,f],i)=>`<g transform="translate(${x},${y}) rotate(${a})">${p(C.boneL,'M-22,-34 h44 v68 h-44 Z')}${i?p(f,'M0,-16 L13,2 C13,12 4,10 2,6 L5,16 h-10 l3,-10 C-4,10 -13,12 -13,2 Z'):heart(0,0,1.200,f)}</g>`).join('')),
hypnotist:()=>{let sp='';for(let k=0;k<6;k++){const a0=k*Math.PI/3;const pt=(r,a)=>`${(150+r*Math.cos(a)).toFixed(1)},${(150+r*Math.sin(a)).toFixed(1)}`;let A=[],B=[];for(let i=0;i<=16;i++){const r=i*8.2;A.push(pt(r,a0+i*.13));B.unshift(pt(r,a0+i*.13+.52))}sp+=p(X.plum,'M'+A.concat(B).join(' L')+' Z')}
 return scene({tint:X.plumD,seed:71,forest:false,my:150,mr:131,moonArt:sp},
 sym(X.plumD,'#2a1a2f','M176,262 L226,220 L240,300 L290,340 L300,424 L149,424 L149,330 Z')+neck({skin:'gia'})+body('#3a4a4c','#223436','#142426',330)+sym(C.boneL,C.boneD,'M149,330 L174,276 L186,290 L166,350 L149,356 Z')+p(C.berry,'M150,318 L176,306 L176,334 L150,324 L124,334 L124,306 Z')
 +face({skin:'gia',angry:1,brow:C.ink,mouth:'smile',lips:'#6b3a2a'})+both(...[0,1].map(()=>`<circle cx="175" cy="189" r="12" fill="${C.amber}"/><path d="M175,189 m0,-2 a3,3 0 1 1 -3,3 a6,6 0 1 1 6,5 a8,8 0 0 1 -9,-7" fill="none" stroke="${C.ink}" stroke-width="2.200"/>`))
 +p(C.ink,'M150,224 C166,216 184,218 194,206 C192,226 170,232 150,229 C130,232 108,226 106,206 C116,218 134,216 150,224 Z')+hairShort('#26383a',C.ink)
 +sym('#2c4245','#14272a','M149,20 L200,16 L194,116 L149,120 Z')+sym(X.plumL,X.plum,'M149,92 L196,90 L194,114 L149,118 Z')+sym('#2c4245','#0f2022','M149,110 L198,106 L236,118 L198,134 L149,134 Z'),
 `<path d="M214,300 L150,362" stroke="${C.amber}" stroke-width="3"/><circle cx="146" cy="372" r="46" fill="${C.amber}" opacity=".2"/><circle cx="146" cy="374" r="30" fill="${C.amber}"/><circle cx="146" cy="374" r="23" fill="${C.boneL}"/><path d="M146,374 V358 M146,374 L157,380" stroke="${C.ink}" stroke-width="3.500" stroke-linecap="round"/><circle cx="146" cy="342" r="5" fill="${X.amberD}"/>`+hand(218,296,-1,'gia'))}
};

// ---- 12 nhân vật người chơi: nền trong suốt, đặt trong ô cửa sáng đèn ----
const ML='#6b3a2a';
const bun=(l,d)=>`<circle cx="150" cy="84" r="24" fill="${d}"/><path fill="${l}" d="M150,60 a24,24 0 0 0 0,48 Z"/>`;
const people={
explorer:()=>neck({skin:'nau'})+body(X.boneL,C.bone,C.boneD,322)+sym(C.berryL,C.berry,'M149,318 L178,272 L200,284 L172,322 L149,332 Z')+face({skin:'nau',mouth:'smile',lips:'#4a2018',brow:C.ink})+hairShort('#2f2320','#1a1312')+sym(C.bone,C.boneD,'M149,64 C186,66 206,92 210,126 L149,128 Z')+sym(X.boneL,C.bone,'M149,116 L208,116 L238,134 L200,142 L149,140 Z')+sym(X.woodL,X.wood,'M149,106 L209,108 L210,118 L149,118 Z'),
scholar:()=>neck()+body(X.blueL,X.blue,X.blueD,316)+sym(C.boneL,C.bone,'M149,320 L176,272 L190,286 L164,330 L149,336 Z')+face({brow:X.wood,lips:ML})+hairShort('#8a5a34','#5b381d')+both(...[X.amberL,C.amber].map(f=>`<circle cx="175" cy="190" r="18" fill="none" stroke="${f}" stroke-width="4.500"/><path d="M149,186 h9" stroke="${f}" stroke-width="4.500"/>`))+sym('#2c4245',C.ink,'M149,104 L200,112 L200,134 L149,134 Z')+sym('#3a565a','#14272a','M149,62 L240,92 L149,124 Z')+p(C.amber,'M228,92 h6 v44 l6,20 h-18 l6,-20 Z'),
knight:()=>neck()+body(C.berryL,C.berry,C.berryD,306)+sym(C.boneL,C.bone,'M149,306 L160,304 L160,424 L149,424 Z')+sym(X.steelL,X.steel,'M149,78 C196,80 216,120 214,180 C214,232 206,262 226,290 L149,322 Z')+face({brow:X.woodD,lips:ML,angry:1})+sym(X.steel,X.steelD,'M149,112 L178,116 L198,142 L204,190 L212,190 C214,120 192,90 149,88 Z')+sym(X.amberL,C.amber,'M149,102 L188,110 L206,132 L200,142 L184,122 L149,114 Z'),
queen:()=>hairLongBack('#3a2620','#1f1412')+neck({skin:'vua'})+body(X.plumL,X.plum,X.plumD,330)+both(...[X.amberL,C.amber].map(f=>p(f,'M149,300 L180,284 L184,294 L149,314 Z')))+face({skin:'vua',brow:'#1f1412',lips:C.berry})+hairLongFront('#4a322a','#291a17')+both(p(X.amberL,'M149,60 L158,84 L176,62 L180,88 L204,76 L196,118 L149,110 Z'),p(X.amberD,'M149,60 L158,84 L176,62 L180,88 L204,76 L196,118 L149,110 Z'))+p(C.berryL,'M150,84 l8,10 l-8,10 l-8,-10 Z'),
king:()=>neck({skin:'gia'})+body(C.berryL,C.berry,C.berryD,330)+sym(C.boneL,C.bone,'M149,336 L176,276 L226,290 L196,316 L149,366 Z')+[[118,306],[182,306],[204,298],[96,298],[136,330],[164,330]].map(([x,y])=>p(C.ink,`M${x},${y} l4,10 h-8 Z`)).join('')+face({skin:'gia',old:1,brow:'#8d9a96',lips:ML})+hairShort('#c4cbc2','#8d9a96')+beard('#d9ddd0','#a3aea7')+both(p(X.amberL,'M149,58 L164,88 L190,66 L212,72 L204,122 L149,114 Z'),p(X.amberD,'M149,58 L164,88 L190,66 L212,72 L204,122 L149,114 Z'))+p(C.berryL,'M150,86 l7,9 l-7,9 l-7,-9 Z'),
baker:()=>neck()+body(C.boneL,C.bone,C.boneD,318)+sym(X.blueL,X.blue,'M149,322 L176,274 L196,284 L170,318 L149,330 Z')+face({blush:1,mouth:'smile',lips:ML,brow:X.wood})+hairShort(X.woodL,X.wood)+p(X.wood,'M150,226 C168,214 188,220 196,210 C192,232 168,234 150,230 C132,234 108,232 104,210 C112,220 132,214 150,226 Z')+sym(C.boneL,C.boneD,'M149,58 C170,46 192,56 194,68 C220,66 226,96 204,106 L200,132 L149,130 Z')+sym(C.bone,'#b3a37b','M149,112 L202,112 L201,132 L149,130 Z'),
smith:()=>neck({skin:'nau'})+body(X.woodL,X.wood,X.woodD,320)+face({skin:'nau',angry:1,brow:'#1a1312',lips:'#4a2018'})+beard('#2f2320','#150f0e')+hairShort('#2f2320','#150f0e')+sym(C.berryL,C.berryD,'M149,100 L186,106 L204,130 L204,148 L182,132 L149,128 Z')+p(C.berry,'M202,134 l26,8 l-8,10 l10,16 l-28,-16 Z'),
florist:()=>hairLongBack('#d99a3e','#a86a1e')+neck()+body(X.mossL,X.moss,X.mossD,326)+face({blush:1,mouth:'smile',iris:X.moss,brow:X.amberD,lips:C.berry})+hairLongFront(X.amberL,C.amber)+[[104,122,C.berryL],[124,104,C.boneL],[150,96,C.berryL],[176,104,C.boneL],[196,122,C.berryL]].map(([x,y,f])=>[0,1,2,3,4].map(i=>`<circle cx="${(x+8*Math.cos(i*1.257)).toFixed(1)}" cy="${(y+8*Math.sin(i*1.257)).toFixed(1)}" r="7" fill="${f}"/>`).join('')+`<circle cx="${x}" cy="${y}" r="5" fill="${C.amber}"/>`).join(''),
monk:()=>sym(X.woodL,X.wood,'M149,66 C200,70 224,124 226,200 C228,256 256,280 284,310 L300,424 L149,424 Z')+p('#2a170e','M150,96 C196,98 212,150 208,226 C204,276 180,306 150,316 C120,306 96,276 92,226 C88,150 104,98 150,96 Z')+neck({skin:'vua'})+face({skin:'vua',old:1,brow:X.woodD,lips:ML})+sym(X.woodL,X.woodD,'M149,300 L190,284 L240,320 L149,352 Z')+p(C.amber,'M146,312 h8 v12 h12 v8 h-12 v24 h-8 v-24 h-12 v-8 h12 Z'),
sailor:()=>neck({skin:'vua'})+body(C.boneL,C.bone,C.boneD,316)+[300,318].map(y=>sym(X.blueL,X.blue,`M149,${y+12} L240,${y} L250,${y+9} L149,${y+22} Z`)).join('')+sym(X.blueL,X.blueD,'M149,336 L176,274 L218,288 L190,312 L149,350 Z')+face({skin:'vua',mouth:'smile',brow:C.ink,lips:ML})+hairShort('#26383a',C.ink)+sym('#3f5a5e','#1c3034','M178,246 L200,214 L196,240 L168,268 L149,274 L149,252 Z')+sym(X.blueL,X.blue,'M149,74 C190,74 212,98 212,122 L149,126 Z')+sym(X.blue,X.blueD,'M149,112 L212,110 L210,132 L149,132 Z')+`<circle cx="150" cy="74" r="11" fill="${C.berryL}"/>`,
granny:()=>neck({skin:'gia'})+body(X.roseL,X.rose,X.roseD,326)+face({skin:'gia',old:1,brow:'#a3aea7',mouth:'smile',lips:ML})+bun('#d9ddd0','#a3aea7')+sym('#d9ddd0','#a3aea7','M149,94 L184,102 L208,136 L208,180 L198,184 L192,150 L149,124 Z')+both(...[C.boneL,C.bone].map(f=>`<circle cx="175" cy="192" r="15" fill="none" stroke="${f}" stroke-width="3.500"/><path d="M149,188 h11" stroke="${f}" stroke-width="3.500"/>`))+sym(C.boneL,C.boneD,'M149,300 L180,276 L230,296 L190,336 L149,350 Z'),
minstrel:()=>neck()+body(X.plumL,X.plum,X.plumD,316)+sym(C.boneL,C.bone,'M149,310 L180,280 L206,290 L196,306 L182,300 L172,320 L160,312 L149,326 Z')+face({mouth:'smile',brow:'#5b2a18',lips:ML,iris:X.blue})+hairShort('#b5532a','#7d3318')+both(p('#b5532a','M206,150 L218,206 L202,232 L198,180 Z'),p('#7d3318','M206,150 L218,206 L202,232 L198,180 Z'))+p(X.plum,'M98,130 C76,96 118,62 170,70 C222,76 246,100 222,124 C186,112 134,112 98,130 Z')+p(X.plumL,'M98,130 C76,96 118,62 164,70 C134,80 116,100 98,130 Z')+p(C.boneL,'M104,112 C76,96 56,72 54,50 C86,56 110,78 120,100 Z')
};
fs.mkdirSync(out,{recursive:true});
const outP=path.join(__dirname,'../public/assets/nhan-vat');fs.mkdirSync(outP,{recursive:true});
for(const k in people)fs.writeFileSync(`${outP}/${k}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="25 44 250 270">${people[k]()}</svg>`);
fs.writeFileSync(out+'/wolf.svg',wolf());fs.writeFileSync(out+'/mat-sau.svg',back());fs.writeFileSync(out+'/lang-dem.svg',village());
for(const k in cards)fs.writeFileSync(`${out}/${k}.svg`,cards[k]());
