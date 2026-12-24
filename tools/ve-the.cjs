// Sinh hình thẻ SVG vào public/assets/the. Chạy: node tools/ve-the.cjs
const fs=require('fs'),path=require('path');
const out=path.join(__dirname,'../public/assets/the');
const C={ink:'#0a1a1c',pine:'#10292b',teal:'#1c4142',mist:'#3c6a66',bone:'#eadfbf',boneD:'#c9b98f',amber:'#e8a33d',berry:'#a3283a',berryD:'#6d1628',berryL:'#c8434b'};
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
fs.writeFileSync(out+'/wolf.svg',wolf());fs.writeFileSync(out+'/mat-sau.svg',back());fs.writeFileSync(out+'/lang-dem.svg',village());
