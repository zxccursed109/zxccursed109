// images.js — векторні ілюстрації до питань (знаки, світлофори, регулювальник, розмітка, схеми перехресть)
const IMG=(function(){
const RED='#c1121f',BLUE='#155bb5',YEL='#f7c600',INK='#15181d',WHT='#ffffff',GRN='#0a7d3b';
const wrap=(vb,inner,w)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" style="width:${w}px;max-width:100%;height:auto;display:block">${inner}</svg>`;
const txt=(x,y,s,t,f=INK,w=700)=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" font-family="Arial,Helvetica,sans-serif" text-anchor="middle" fill="${f}">${t}</text>`;

/* ---------- базові форми знаків (viewBox 0 0 120 120) ---------- */
const tri=(sym,bg=WHT)=>`<path d="M60 4 L116 108 L4 108 Z" fill="${RED}"/><path d="M60 21 L103 101 L17 101 Z" fill="${bg}"/>${sym}`;
const circ=(sym,slash,bg=WHT)=>`<circle cx="60" cy="60" r="57" fill="${RED}"/><circle cx="60" cy="60" r="45" fill="${bg}"/>${sym}${slash?`<rect x="12" y="54" width="96" height="12" fill="${RED}" transform="rotate(45 60 60)"/>`:''}`;
const bcirc=sym=>`<circle cx="60" cy="60" r="57" fill="${WHT}"/><circle cx="60" cy="60" r="52" fill="${BLUE}"/>${sym}`;
const bsq=(sym,fill=BLUE)=>`<rect x="4" y="4" width="112" height="112" rx="10" fill="${WHT}"/><rect x="9" y="9" width="102" height="102" rx="7" fill="${fill}"/>${sym}`;

/* ---------- піктограми ---------- */
const pedFig=(x,y,s,f=INK)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${f}"><circle cx="1" cy="-17" r="5.5"/><path d="M-4 -10 L6 -10 L9 3 L15 17 L9.5 19 L3.5 7 L-2 19 L-8 17 L-3 3 Z"/></g>`;
const carFront=(x,y,s,f)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-16" y="-14" width="32" height="26" rx="6" fill="${f}"/><rect x="-11" y="-10" width="22" height="8" rx="2" fill="#cfe0f2"/><rect x="-14" y="12" width="8" height="5" fill="${INK}"/><rect x="6" y="12" width="8" height="5" fill="${INK}"/></g>`;
const motoSide=(x,y,s,f=INK)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${f}"><circle cx="-19" cy="12" r="9" fill="none" stroke="${f}" stroke-width="4"/><circle cx="19" cy="12" r="9" fill="none" stroke="${f}" stroke-width="4"/><path d="M-19 12 L-6 0 L8 0 L13 -8 L19 -8 L15 2 L19 12 L8 8 L-8 8 Z"/><path d="M13 -8 L20 -14 L24 -11" stroke="${f}" stroke-width="3.5" fill="none"/></g>`;
const arrowV=(x,y,len,f=WHT,down)=>`<g transform="translate(${x} ${y})${down?' scale(1 -1)':''}" fill="${f}"><rect x="-5" y="0" width="10" height="${len}"/><path d="M0 -16 L13 2 L-13 2 Z"/></g>`;

/* ---------- знаки ---------- */
const SIGNS={
w_turn_r:()=>tri(`<path d="M45 92 L45 70 Q45 56 60 56 L70 56" stroke="${INK}" stroke-width="9" fill="none"/><path d="M64 44 L84 56 L64 68 Z" fill="${INK}"/>`),
w_turn_l:()=>tri(`<path d="M75 92 L75 70 Q75 56 60 56 L50 56" stroke="${INK}" stroke-width="9" fill="none"/><path d="M56 44 L36 56 L56 68 Z" fill="${INK}"/>`),
w_turns:()=>tri(`<path d="M50 94 L50 78 L68 72 L68 56 L50 50 L50 38" stroke="${INK}" stroke-width="8" fill="none"/><path d="M40 42 L50 26 L60 42 Z" fill="${INK}"/>`),
w_slip:()=>tri(`<g transform="translate(60 68)"><rect x="-13" y="-20" width="26" height="34" rx="6" fill="${INK}" transform="rotate(-18)"/><path d="M-22 22 q6 -8 0 -16 q-6 -8 0 -16 M0 26 q6 -8 0 -16 q-6 -8 0 -16" stroke="${INK}" stroke-width="4" fill="none" transform="translate(6 6)"/></g>`),
w_gravel:()=>tri(`${carFront(50,72,0.8,INK)}<g fill="${INK}"><circle cx="82" cy="56" r="3"/><circle cx="90" cy="66" r="3"/><circle cx="84" cy="76" r="3"/><circle cx="93" cy="84" r="3"/><circle cx="76" cy="88" r="3"/></g>`),
w_uneven:()=>tri(`<path d="M26 86 q10 -22 22 0 q10 22 22 0 q10 -22 22 0" stroke="${INK}" stroke-width="8" fill="none"/>`),
w_narrow:()=>tri(`<path d="M40 96 C40 74 48 64 48 42 M80 96 C80 74 72 64 72 42" stroke="${INK}" stroke-width="8" fill="none"/>`),
w_twoway:()=>tri(`${arrowV(48,52,34,INK)}${arrowV(72,88,34,INK,1)}`),
w_children:()=>tri(`${pedFig(46,74,1.2)}${pedFig(70,70,1.5)}`),
w_works:()=>tri(`<g fill="${INK}"><circle cx="52" cy="46" r="6"/><path d="M46 54 L60 54 L70 70 L82 78 L79 84 L64 76 L58 92 L40 92 L46 66 Z"/><path d="M70 52 L88 84" stroke="${INK}" stroke-width="4"/><path d="M64 48 L76 56" stroke="${INK}" stroke-width="4"/></g>`),
w_works_y:()=>tri(`<g fill="${INK}"><circle cx="52" cy="46" r="6"/><path d="M46 54 L60 54 L70 70 L82 78 L79 84 L64 76 L58 92 L40 92 L46 66 Z"/><path d="M70 52 L88 84" stroke="${INK}" stroke-width="4"/></g>`,YEL),
w_rail_nb:()=>tri(`<g fill="${INK}"><rect x="34" y="56" width="48" height="26" rx="4"/><rect x="40" y="44" width="13" height="14"/><rect x="76" y="50" width="10" height="8"/><circle cx="44" cy="90" r="6"/><circle cx="60" cy="90" r="6"/><circle cx="76" cy="90" r="6"/></g>`),
w_rail_bar:()=>tri(`<g fill="${INK}"><rect x="30" y="60" width="60" height="8"/><rect x="34" y="52" width="7" height="24"/><rect x="52" y="52" width="7" height="24"/><rect x="70" y="52" width="7" height="24"/><rect x="84" y="52" width="7" height="24"/></g>`),
w_ped:()=>tri(pedFig(58,72,1.9)),
w_animal:()=>tri(`<g fill="${INK}"><path d="M38 88 L42 66 L52 62 L70 62 L80 68 L84 58 L90 56 L86 68 L80 74 L76 88 L70 88 L70 76 L52 76 L48 88 Z"/><path d="M82 56 L78 44 M84 56 L88 44 M80 50 L72 46 M86 50 L94 46" stroke="${INK}" stroke-width="3"/></g>`),
w_wind:()=>tri(`<g fill="${INK}"><rect x="44" y="46" width="5" height="48"/><path d="M49 46 L92 52 L92 62 L49 60 Z"/><rect x="60" y="48" width="7" height="13" fill="${WHT}"/><rect x="76" y="50" width="7" height="12" fill="${WHT}"/></g>`),
w_cross:()=>tri(`<g fill="${INK}"><rect x="54" y="38" width="12" height="58"/><rect x="34" y="58" width="52" height="7"/></g>`),
w_tl:()=>tri(`<rect x="49" y="38" width="22" height="54" rx="5" fill="${INK}"/><circle cx="60" cy="50" r="7" fill="${RED}"/><circle cx="60" cy="65" r="7" fill="${YEL}"/><circle cx="60" cy="80" r="7" fill="#2ecc71"/>`),
w_tunnel:()=>tri(`<path d="M36 96 L36 66 Q60 40 84 66 L84 96 Z" fill="${INK}"/><path d="M46 96 L46 72 Q60 58 74 72 L74 96 Z" fill="${WHT}"/>`),
w_rocks:()=>tri(`<g fill="${INK}"><path d="M34 96 L34 44 L48 58 L48 96 Z"/><circle cx="60" cy="58" r="5"/><circle cx="70" cy="72" r="6"/><circle cx="58" cy="84" r="5"/><circle cx="80" cy="88" r="6"/></g>`),
give:()=>`<path d="M4 12 L116 12 L60 116 Z" fill="${RED}"/><path d="M17 19 L103 19 L60 98 Z" fill="${WHT}"/>`,
stop:()=>`<path d="M36 6 L84 6 L114 36 L114 84 L84 114 L36 114 L6 84 L6 36 Z" fill="${RED}" stroke="${WHT}" stroke-width="5"/>${txt(60,72,32,'STOP',WHT,800)}`,
main:()=>`<g transform="rotate(45 60 60)"><rect x="21" y="21" width="78" height="78" rx="10" fill="${WHT}" stroke="#999" stroke-width="2"/><rect x="34" y="34" width="52" height="52" rx="6" fill="${YEL}"/></g>`,
main_turn:()=>`<g transform="translate(18 0) scale(0.7)"><g transform="rotate(45 60 60)"><rect x="21" y="21" width="78" height="78" rx="10" fill="${WHT}" stroke="#999" stroke-width="2"/><rect x="34" y="34" width="52" height="52" rx="6" fill="${YEL}"/></g></g><rect x="24" y="86" width="72" height="32" rx="4" fill="${WHT}" stroke="#888" stroke-width="2"/><path d="M40 112 L40 98 L96 98" stroke="${INK}" stroke-width="7" fill="none"/><path d="M60 92 L60 98" stroke="${INK}" stroke-width="3"/>`,
main_end:()=>`<g transform="rotate(45 60 60)"><rect x="21" y="21" width="78" height="78" rx="10" fill="${WHT}" stroke="#999" stroke-width="2"/><rect x="34" y="34" width="52" height="52" rx="6" fill="${YEL}"/></g><g stroke="${INK}" stroke-width="7"><line x1="30" y1="30" x2="90" y2="90"/><line x1="42" y1="24" x2="96" y2="78"/><line x1="24" y1="42" x2="78" y2="96"/><line x1="36" y1="90" x2="90" y2="36" stroke-width="0"/></g>`,
oncoming:()=>circ(`${arrowV(76,44,36,INK)}<g transform="translate(44 78) scale(1 -1)" fill="${RED}"><rect x="-5" y="0" width="10" height="36"/><path d="M0 -16 L13 2 L-13 2 Z"/></g>`),
no_entry:()=>`<circle cx="60" cy="60" r="57" fill="${WHT}"/><circle cx="60" cy="60" r="53" fill="${RED}"/><rect x="20" y="51" width="80" height="18" rx="3" fill="${WHT}"/>`,
no_move:()=>circ(''),
no_moto:()=>circ(motoSide(60,62,1.5)),
no_overtake:()=>circ(`${carFront(40,62,1.05,RED)}${carFront(82,62,1.05,INK)}`),
limit50:()=>circ(txt(60,78,50,'50')),
limit40:()=>circ(txt(60,78,50,'40')),
limit40y:()=>circ(txt(60,78,50,'40'),0,YEL),
no_stop:()=>`<circle cx="60" cy="60" r="57" fill="${RED}"/><circle cx="60" cy="60" r="45" fill="${BLUE}"/><g fill="${RED}"><rect x="12" y="54" width="96" height="12" transform="rotate(45 60 60)"/><rect x="12" y="54" width="96" height="12" transform="rotate(-45 60 60)"/></g>`,
no_park:()=>`<circle cx="60" cy="60" r="57" fill="${RED}"/><circle cx="60" cy="60" r="45" fill="${BLUE}"/><rect x="12" y="54" width="96" height="12" fill="${RED}" transform="rotate(45 60 60)"/>`,
no_left:()=>circ(`<g transform="translate(14 6)"><path d="M62 92 L62 66 Q62 52 47 52 L40 52" stroke="${INK}" stroke-width="9" fill="none"/><path d="M46 40 L26 52 L46 64 Z" fill="${INK}"/></g>`,1),
no_uturn:()=>circ(`<g stroke="${INK}" stroke-width="9" fill="none"><path d="M74 92 L74 56 Q74 40 60 40 Q46 40 46 56 L46 62"/></g><path d="M32 60 L46 82 L60 60 Z" fill="${INK}"/>`,1),
no_horn:()=>circ(`<g fill="${INK}"><path d="M40 52 L58 52 L76 36 L76 84 L58 68 L40 68 Z"/><path d="M84 46 q10 14 0 28" stroke="${INK}" stroke-width="4" fill="none"/></g>`,1),
end_all:()=>`<circle cx="60" cy="60" r="57" fill="${WHT}" stroke="#888" stroke-width="3"/><g stroke="#555" stroke-width="6"><line x1="26" y1="26" x2="94" y2="94"/><line x1="40" y1="20" x2="100" y2="80"/><line x1="20" y1="40" x2="80" y2="100"/></g>`,
end_overtake:()=>`<circle cx="60" cy="60" r="57" fill="${WHT}" stroke="#888" stroke-width="3"/>${carFront(40,62,1.05,'#8a8a8a')}${carFront(82,62,1.05,'#8a8a8a')}<g stroke="#555" stroke-width="6"><line x1="26" y1="26" x2="94" y2="94"/><line x1="20" y1="40" x2="80" y2="100"/></g>`,
m_straight:()=>bcirc(arrowV(60,36,44)),
m_pass_r:()=>bcirc(`<g transform="rotate(45 60 60)">${arrowV(60,38,40)}</g>`),
round:()=>bcirc(`<circle cx="60" cy="60" r="24" stroke="${WHT}" stroke-width="9" fill="none"/><path d="M60 26 L74 36 L60 46 Z" fill="${WHT}" transform="rotate(0 60 60)"/><path d="M60 26 L74 36 L60 46 Z" fill="${WHT}" transform="rotate(120 60 60)"/><path d="M60 26 L74 36 L60 46 Z" fill="${WHT}" transform="rotate(240 60 60)"/>`),
bike:()=>bcirc(`<g stroke="${WHT}" stroke-width="5" fill="none"><circle cx="40" cy="74" r="15"/><circle cx="80" cy="74" r="15"/><path d="M40 74 L52 50 L72 50 L80 74 M52 50 L62 74 L40 74"/><path d="M68 44 L78 44" stroke-width="4"/></g>`),
pedpath:()=>bcirc(pedFig(58,66,2.1,WHT)),
motorway:()=>bsq(`<g fill="${WHT}"><rect x="34" y="30" width="12" height="64" rx="3"/><rect x="74" y="30" width="12" height="64" rx="3"/><path d="M22 52 L52 52 L52 46 L46 38 M98 52 L68 52 L68 46 L74 38" stroke="${WHT}" stroke-width="6" fill="none"/></g>`,GRN),
roadcars:()=>bsq(carFront(60,60,1.6,WHT)),
living:()=>bsq(`<g fill="${WHT}"><path d="M26 58 L48 40 L70 58 L64 58 L64 76 L32 76 L32 58 Z"/>${pedFig(82,66,1.15,WHT)}<rect x="30" y="84" width="26" height="12" rx="4"/></g>`),
living_end:()=>bsq(`<g fill="${WHT}"><path d="M26 58 L48 40 L70 58 L64 58 L64 76 L32 76 L32 58 Z"/>${pedFig(82,66,1.15,WHT)}<rect x="30" y="84" width="26" height="12" rx="4"/></g><rect x="6" y="54" width="108" height="11" fill="${RED}" transform="rotate(45 60 60)"/>`),
oneway:()=>bsq(arrowV(60,34,52)),
pedsq:()=>bsq(`<path d="M60 26 L98 92 L22 92 Z" fill="${WHT}"/>${pedFig(58,74,1.6)}`),
bus:()=>bsq(`<g fill="${WHT}"><rect x="28" y="36" width="64" height="44" rx="7"/><rect x="34" y="42" width="14" height="12" fill="${BLUE}"/><rect x="53" y="42" width="14" height="12" fill="${BLUE}"/><rect x="72" y="42" width="14" height="12" fill="${BLUE}"/><circle cx="42" cy="86" r="6"/><circle cx="78" cy="86" r="6"/></g>`),
deadend:()=>bsq(`<rect x="52" y="40" width="16" height="56" fill="${WHT}"/><rect x="38" y="28" width="44" height="14" fill="${RED}"/>`),
rec60:()=>bsq(txt(60,76,44,'60',WHT)),
uturn_pl:()=>bsq(`<g stroke="${WHT}" stroke-width="9" fill="none"><path d="M76 94 L76 52 Q76 34 60 34 Q44 34 44 52 L44 60"/></g><path d="M30 58 L44 82 L58 58 Z" fill="${WHT}"/>`),
city_w:()=>`<rect x="2" y="34" width="116" height="52" rx="6" fill="${WHT}" stroke="${INK}" stroke-width="3"/>${txt(60,68,22,'КИЇВ')}`,
city_b:()=>`<rect x="2" y="34" width="116" height="52" rx="6" fill="${BLUE}"/>${txt(60,68,22,'КИЇВ',WHT)}`,
lanes:()=>bsq(`${arrowV(42,34,50)}<g transform="translate(78 84)"><path d="M0 0 L0 -28 Q0 -38 10 -38" stroke="${WHT}" stroke-width="8" fill="none"/><path d="M8 -50 L24 -38 L8 -26 Z" fill="${WHT}"/></g>`),
avar:()=>`<path d="M60 8 L114 106 L6 106 Z" fill="${RED}"/><path d="M60 32 L96 98 L24 98 Z" fill="none" stroke="${WHT}" stroke-width="4"/>`,
rail_x1:()=>`<rect x="30" y="10" width="60" height="100" rx="6" fill="${WHT}" stroke="#999" stroke-width="2"/><g fill="${RED}"><rect x="14" y="52" width="92" height="14" transform="rotate(35 60 60)"/><rect x="14" y="52" width="92" height="14" transform="rotate(-35 60 60)"/></g>`,
rail_tabl:()=>`<g><rect x="6" y="14" width="30" height="92" rx="4" fill="${WHT}" stroke="#999"/><g fill="${RED}"><rect x="2" y="30" width="38" height="9" transform="rotate(25 21 60)"/><rect x="2" y="55" width="38" height="9" transform="rotate(25 21 60)"/><rect x="2" y="80" width="38" height="9" transform="rotate(25 21 60)"/></g><rect x="45" y="14" width="30" height="92" rx="4" fill="${WHT}" stroke="#999"/><g fill="${RED}"><rect x="41" y="42" width="38" height="9" transform="rotate(25 60 60)"/><rect x="41" y="68" width="38" height="9" transform="rotate(25 60 60)"/></g><rect x="84" y="14" width="30" height="92" rx="4" fill="${WHT}" stroke="#999"/><rect x="80" y="55" width="38" height="9" fill="${RED}" transform="rotate(25 99 60)"/></g>`
};

/* ---------- світлофори (viewBox 0 0 W 150) ---------- */
function lamp(cx,cy,on,col,flash){
  let s=`<circle cx="${cx}" cy="${cy}" r="14" fill="${on?col:'#2a2f36'}"/>`;
  if(on&&flash){for(let a=0;a<360;a+=45)s+=`<line x1="${cx+Math.cos(a*Math.PI/180)*18}" y1="${cy+Math.sin(a*Math.PI/180)*18}" x2="${cx+Math.cos(a*Math.PI/180)*24}" y2="${cy+Math.sin(a*Math.PI/180)*24}" stroke="${col}" stroke-width="3"/>`}
  return s;
}
function TL(state){
  const box=(x,w,h)=>`<rect x="${x}" y="8" width="${w}" height="${h}" rx="10" fill="${INK}"/>`;
  const R='#e33',Y='#fc3',G='#3c5';
  if(state==='xr')return['0 0 120 90',`<rect x="20" y="10" width="80" height="70" rx="10" fill="${INK}"/><g stroke="${R}" stroke-width="9"><line x1="40" y1="26" x2="80" y2="64"/><line x1="80" y1="26" x2="40" y2="64"/></g>`,110];
  if(state==='ga')return['0 0 120 90',`<rect x="20" y="10" width="80" height="70" rx="10" fill="${INK}"/><g fill="${G}"><rect x="55" y="24" width="10" height="26"/><path d="M60 66 L44 46 L76 46 Z"/></g>`,110];
  if(state==='ped')return['0 0 90 150',`<rect x="10" y="8" width="70" height="134" rx="10" fill="${INK}"/><g transform="translate(45 44)"><rect x="-6" y="-22" width="12" height="8" fill="#552" /><circle cx="0" cy="-14" r="8" fill="#2a2f36"/><rect x="-8" y="-4" width="16" height="24" fill="#2a2f36" rx="4"/></g>${pedFig(45,116,1.5,G)}`,80];
  if(state==='rail_r')return['0 0 160 110',`<rect x="20" y="14" width="120" height="60" rx="14" fill="${INK}"/>${lamp(52,44,1,R,1)}${lamp(108,44,1,R,1)}${txt(80,100,13,'рух заборонено','#555',400)}`,150];
  if(state==='rail_w')return['0 0 160 110',`<rect x="20" y="8" width="120" height="56" rx="14" fill="${INK}"/>${lamp(52,34,0,R)}${lamp(108,34,0,R)}<rect x="62" y="62" width="36" height="34" rx="8" fill="${INK}"/>${lamp(80,79,1,'#eef',1)}`,150];
  // основний: state r|y|g|ry|gf|yf|off + опц. секція '+R'|'-R'|'+L'|'-L'
  let sec=null,on=false,base=state;
  const m=state.match(/^(.*?)([+-])([RL])$/); if(m){base=m[1];on=m[2]==='+';sec=m[3];}
  const r=base.includes('r'),y=base==='y'||base==='ry'||base==='yf',g=base==='g'||base==='gf';
  const fl=base==='yf'||base==='gf';
  let inner=box(30,60,134)+lamp(60,34,r,'#e33')+lamp(60,74,y,'#fc3',base==='yf'&&fl)+lamp(60,114,g,'#3c5',base==='gf'&&fl);
  let W=120;
  if(sec){W=170;const sx=sec==='R'?100:-10; // секція праворуч малюємо справа, ліворуч — теж справа для простоти, стрілка вліво
    inner+=`<rect x="100" y="88" width="52" height="52" rx="9" fill="${INK}"/>`;
    const col=on?'#3c5':'#39404a';
    if(sec==='R')inner+=`<g fill="${col}"><rect x="112" y="109" width="22" height="10"/><path d="M148 114 L130 102 L130 126 Z"/></g>`;
    else inner+=`<g fill="${col}"><rect x="120" y="109" width="22" height="10"/><path d="M106 114 L124 102 L124 126 Z"/></g>`;
  }
  return[`0 0 ${W} 150`,inner,sec?120:86];
}

/* ---------- регулювальник (viewBox 0 0 150 170) ---------- */
function REG(pose){
  const baton=(x,y,ang)=>`<g transform="translate(${x} ${y}) rotate(${ang})"><rect x="-3.5" y="-30" width="7" height="34" rx="3" fill="${WHT}" stroke="${INK}" stroke-width="1.5"/><rect x="-3.5" y="-30" width="7" height="7" fill="${INK}"/><rect x="-3.5" y="-16" width="7" height="7" fill="${INK}"/></g>`;
  const legs=`<path d="M66 118 L62 156 L54 156 M84 118 L88 156 L96 156" stroke="${INK}" stroke-width="10" fill="none"/>`;
  const torso=`<path d="M60 70 L90 70 L94 120 L56 120 Z" fill="#2b4a73"/>`;
  const headF=`<circle cx="75" cy="46" r="15" fill="#e8b98a"/><path d="M58 40 Q75 26 92 40 L92 34 Q75 20 58 34 Z" fill="${INK}"/><rect x="56" y="38" width="38" height="6" rx="3" fill="${INK}"/>`;
  const headS=`<circle cx="75" cy="46" r="15" fill="#e8b98a"/><path d="M60 38 Q73 24 90 36 L90 30 Q73 18 60 30 Z" fill="${INK}"/><rect x="42" y="36" width="36" height="6" rx="3" fill="${INK}"/>`;
  if(pose==='side_arms')return['0 0 150 170',`${headS}${torso}${legs}<path d="M60 76 L10 76 M90 76 L140 76" stroke="#2b4a73" stroke-width="9"/>${baton(10,76,-90)}<circle cx="140" cy="76" r="5" fill="#e8b98a"/>${txt(75,168,11,'вид збоку','#666',400)}`,120];
  if(pose==='side')return['0 0 150 170',`${headS}${torso}${legs}<path d="M64 76 L58 112 M86 76 L92 112" stroke="#2b4a73" stroke-width="9"/>${baton(92,116,0)}${txt(75,168,11,'вид збоку','#666',400)}`,120];
  if(pose==='up')return['0 0 150 170',`${headF}${torso}${legs}<path d="M64 76 L56 112 M88 74 L102 30" stroke="#2b4a73" stroke-width="9"/>${baton(104,26,20)}`,120];
  if(pose==='chest_arm')return['0 0 150 170',`${headF}${torso}${legs}<path d="M88 76 L96 112 M62 78 L26 96" stroke="#2b4a73" stroke-width="9"/>${baton(20,100,115)}${txt(75,168,11,'рука витягнута вперед','#666',400)}`,120];
  return['0 0 150 170',`${headF}${torso}${legs}<path d="M64 76 L56 112 M86 76 L94 112" stroke="#2b4a73" stroke-width="9"/>${baton(96,116,0)}`,120]; // chest
}

/* ---------- сигнали рукою (мотоцикліст ззаду, viewBox 0 0 170 150) ---------- */
function HAND(kind){
  const base=`<ellipse cx="85" cy="132" rx="22" ry="10" fill="${INK}"/><rect x="70" y="96" width="30" height="34" rx="8" fill="#333"/><path d="M60 96 L110 96" stroke="#333" stroke-width="7"/><path d="M66 60 L104 60 L108 96 L62 96 Z" fill="#2f66e0"/><circle cx="85" cy="42" r="16" fill="#c1121f"/><rect x="72" y="38" width="26" height="7" rx="3" fill="#7fd0ff"/>`;
  let arms='';
  if(kind==='left')arms=`<path d="M66 66 L14 62" stroke="#2f66e0" stroke-width="9"/><circle cx="12" cy="62" r="5" fill="#e8b98a"/><path d="M104 66 L112 92" stroke="#2f66e0" stroke-width="9"/>`;
  if(kind==='right')arms=`<path d="M104 66 L156 62" stroke="#2f66e0" stroke-width="9"/><circle cx="158" cy="62" r="5" fill="#e8b98a"/><path d="M66 66 L58 92" stroke="#2f66e0" stroke-width="9"/>`;
  if(kind==='up')arms=`<path d="M104 64 L112 14" stroke="#2f66e0" stroke-width="9"/><circle cx="113" cy="11" r="5" fill="#e8b98a"/><path d="M66 66 L58 92" stroke="#2f66e0" stroke-width="9"/>`;
  return['0 0 170 150',base+arms,130];
}

/* ---------- розмітка (viewBox 0 0 160 130, дорога вертикальна, рух угору) ---------- */
function MARK(id){
  const grass=`<rect width="160" height="130" fill="#7d9b6a"/>`;
  const road=(x=25,w=110)=>`<rect x="${x}" y="0" width="${w}" height="130" fill="#5f6672"/>`;
  const L=(x,d,c='#fff',w=4)=>`<line x1="${x}" y1="0" x2="${x}" y2="130" stroke="${c}" stroke-width="${w}"${d?` stroke-dasharray="${d}"`:''}/>`;
  const M2={
  solid:road()+L(80),
  dash:road()+L(80,'14 10'),
  dsolid:road()+L(76)+L(84),
  approach:road()+`<line x1="80" y1="0" x2="80" y2="55" stroke="#fff" stroke-width="4"/><line x1="80" y1="55" x2="80" y2="130" stroke="#fff" stroke-width="4" stroke-dasharray="24 6"/>`,
  edge:road()+L(80,'14 10')+`<line x1="128" y1="0" x2="128" y2="130" stroke="#fff" stroke-width="5"/>`+`<rect x="133" y="0" width="10" height="130" fill="#8d8467"/>`,
  zebra:road()+Array.from({length:6},(_,i)=>`<rect x="${30+i*18}" y="48" width="10" height="36" fill="#fff"/>`).join('')+L(80,'14 10').replace('y2="130"','y2="46"'),
  stopline:road()+L(80,'14 10')+`<rect x="82" y="62" width="52" height="9" fill="#fff"/>`+txt(46,30,11,'СТОП тут ▸','#fff',400),
  tri:road()+L(80,'14 10')+`<path d="M96 58 L134 58 L115 96 Z" fill="none" stroke="#fff" stroke-width="5"/>`,
  stopword:road()+L(80,'14 10')+txt(112,86,20,'STOP','#fff',800),
  arrows:road()+L(80,'14 10')+`<g fill="#fff"><rect x="49" y="60" width="7" height="34"/><path d="M52.5 44 L42 62 L63 62 Z"/><rect x="105" y="66" width="7" height="28"/><path d="M108 66 Q108 52 122 52" stroke="#fff" stroke-width="7" fill="none"/><path d="M120 42 L136 52 L120 62 Z"/></g>`,
  island:road()+`<path d="M80 10 L58 120 L102 120 Z" fill="none" stroke="#fff" stroke-width="4"/><g stroke="#fff" stroke-width="3"><line x1="74" y1="40" x2="88" y2="46"/><line x1="70" y1="62" x2="92" y2="70"/><line x1="66" y1="84" x2="96" y2="94"/><line x1="62" y1="106" x2="99" y2="116"/></g>`,
  ysolid:road()+L(80,'14 10')+`<line x1="128" y1="0" x2="128" y2="130" stroke="#f7c600" stroke-width="6"/>`,
  ydash:road()+L(80,'14 10')+`<line x1="128" y1="0" x2="128" y2="130" stroke="#f7c600" stroke-width="6" stroke-dasharray="16 12"/>`,
  rev:road()+`<g stroke="#fff" stroke-width="3.5" stroke-dasharray="26 8"><line x1="52" y1="0" x2="52" y2="130"/><line x1="59" y1="0" x2="59" y2="130"/><line x1="101" y1="0" x2="101" y2="130"/><line x1="108" y1="0" x2="108" y2="130"/></g>`+txt(80,70,11,'реверсивна','#fff',400),
  vert:road(35,90)+`<g transform="translate(80 20)"><rect x="-14" y="0" width="28" height="86" fill="#fff"/><g fill="${INK}"><path d="M-14 0 L14 22 L14 36 L-14 14 Z"/><path d="M-14 28 L14 50 L14 64 L-14 42 Z"/><path d="M-14 56 L14 78 L14 86 L0 86 L-14 74 Z"/></g></g>`,
  lane_a:road()+L(80)+txt(118,85,34,'А','#fff',800)+L(80).replace('x1="80"','x1="80"'),
  orange:road()+L(80,'','#fff',3)+`<line x1="70" y1="0" x2="102" y2="130" stroke="#ff8c1a" stroke-width="5" stroke-dasharray="18 10"/>`+txt(50,24,10,'тимчасова','#ffb066',400)
  };
  return['0 0 160 130',grass+(M2[id]||road()),170];
}

/* ---------- схема перехрестя (viewBox 0 0 200 200) ---------- */
function veh(v){
  const col=v.you?'#2f66e0':(v.em?'#f5f5f5':(v.v==='tram'?'#c94f2e':'#e4e7ec'));
  let b='';
  if(v.v==='moto'||v.you){b=`<rect x="-4.5" y="-14" width="9" height="27" rx="4.5" fill="${col}"/><circle cx="0" cy="-4" r="5" fill="#122a4f"/>`;}
  else if(v.v==='tram'){b=`<rect x="-8" y="-27" width="16" height="54" rx="3" fill="${col}"/><rect x="-6" y="-22" width="12" height="8" fill="#f0d9c8"/><line x1="-8" y1="0" x2="8" y2="0" stroke="#7a2e18" stroke-width="2"/>`;}
  else{b=`<rect x="-9" y="-16" width="18" height="32" rx="5" fill="${col}" stroke="#9aa1ad" stroke-width="1"/><rect x="-7" y="-9" width="14" height="8" rx="2" fill="#b9d4ee"/>`;}
  if(v.em)b+=`<circle cx="0" cy="-2" r="3.5" fill="#1e6cff"/><g stroke="#1e6cff" stroke-width="1.5"><line x1="-7" y1="-9" x2="-10" y2="-12"/><line x1="7" y1="-9" x2="10" y2="-12"/></g>`;
  const AR={S:`<rect x="-3" y="-58" width="6" height="38" fill="AC"/><path d="M0 -68 L-8 -56 L8 -56 Z" fill="AC"/>`,
  L:`<path d="M0 -20 Q0 -48 -32 -48" stroke="AC" stroke-width="6" fill="none"/><path d="M-42 -48 L-30 -41 L-30 -55 Z" fill="AC"/>`,
  R:`<path d="M0 -20 Q0 -40 26 -40" stroke="AC" stroke-width="6" fill="none"/><path d="M36 -40 L24 -33 L24 -47 Z" fill="AC"/>`,
  U:`<path d="M0 -20 Q0 -50 -17 -50 Q-32 -50 -32 -26" stroke="AC" stroke-width="6" fill="none"/><path d="M-32 -14 L-39 -26 L-25 -26 Z" fill="AC"/>`};
  let a='';
  if(!v.stop&&v.t)a=AR[v.t].replaceAll('AC',v.you?'#2f66e0':'#d23b2f');
  return b+a;
}
function scene(c){
  const ROAD='#5f6672',GROUND='#9c7f52';
  let g=`<rect width="200" height="200" fill="#7d9b6a"/>`;
  if(c.drive){g+=`<rect x="132" y="80" width="68" height="40" fill="#788089"/>`;}
  else g+=`<rect x="0" y="68" width="200" height="64" fill="${c.ground?GROUND:ROAD}"/>`;
  g+=`<rect x="68" y="${c.t?68:0}" width="64" height="${c.t?132:200}" fill="${ROAD}"/>`;
  if(c.ground)for(let i=0;i<14;i++)g+=`<circle cx="${(i*37)%195+3}" cy="${78+(i*17)%44}" r="1.6" fill="#7b6340"/>`;
  const dash=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fff" stroke-width="2.5" stroke-dasharray="8 7"/>`;
  if(!c.drive&&!c.ground)g+=dash(0,100,60,100)+dash(140,100,200,100);
  if(!c.t)g+=dash(100,0,100,60);
  g+=dash(100,140,100,200);
  (c.cars||[]).filter(v=>v.v==='tram').forEach(v=>{
    if(v.f==='E'||v.f==='W')g+=`<g stroke="#3c424c" stroke-width="2"><line x1="0" y1="93" x2="200" y2="93"/><line x1="0" y1="107" x2="200" y2="107"/></g>`;
    else g+=`<g stroke="#3c424c" stroke-width="2"><line x1="93" y1="0" x2="93" y2="${c.t?68:200}"/><line x1="107" y1="0" x2="107" y2="${c.t?68:200}"/></g>`;
  });
  if(c.zebra==='E')g+=Array.from({length:5},(_,i)=>`<rect x="142" y="${72+i*12}" width="20" height="7" fill="#fff"/>`).join('');
  if(c.ped)g+=pedFig(152,96,0.9,'#1c2436')+pedFig(164,110,0.8,'#1c2436');
  if(c.bike)g+=`<g transform="translate(122 152)"><circle cx="0" cy="6" r="5" stroke="#136c34" stroke-width="2.5" fill="none"/><circle cx="0" cy="-8" r="4" fill="#136c34"/><rect x="-1.5" y="-30" width="3" height="16" fill="#136c34"/><path d="M0 -34 L-5 -27 L5 -27 Z" fill="#136c34"/></g>`;
  if(c.jam)g+=`<g transform="translate(100 44)">${veh({stop:1})}</g><g transform="translate(100 12)">${veh({stop:1})}</g>`;
  const POS={S:[100,162,0],N:[100,38,180],E:[162,100,-90],W:[38,100,90]};
  (c.cars||[]).forEach(v=>{
    let[x,y,r]=POS[v.f]||POS.E;
    if(v.mid){x=(x+100)/2+18;y=(y+100)/2;}
    if(v.drive){x=155;y=100;r=90;}
    g+=`<g transform="translate(${x} ${y}) rotate(${r})">${veh(v)}</g>`;
  });
  const ym=c.youmid?[86,120,-25]:[100,162,0];
  g+=`<g transform="translate(${ym[0]} ${ym[1]}) rotate(${ym[2]})">${veh({you:1,t:c.you||'S'})}</g>`;
  g+=`<rect x="86" y="184" width="28" height="13" rx="4" fill="#12305e"/>`+txt(100,194,10,'Ви','#fff',700);
  if(c.sign){const s=c.sign==='main_turn'?SIGNS.main():SIGNS[c.sign]();
    g+=`<rect x="4" y="4" width="48" height="${c.sign==='main_turn'?68:48}" rx="6" fill="#fff" stroke="#c8ccd4"/><svg x="7" y="7" width="42" height="42" viewBox="0 0 120 120">${s}</svg>`;
    if(c.sign==='main_turn')g+=`<svg x="7" y="48" width="42" height="24" viewBox="0 0 120 68"><rect x="4" y="4" width="112" height="60" rx="6" fill="#fff" stroke="#888"/><path d="M28 56 L28 34 L92 34" stroke="#111" stroke-width="10" fill="none"/><path d="M60 12 L60 34" stroke="#111" stroke-width="4"/></svg>`;}
  if(c.tl){const t=TL(c.tl);
    g+=`<rect x="148" y="4" width="48" height="60" rx="6" fill="#fff" stroke="#c8ccd4"/><svg x="152" y="7" width="40" height="54" viewBox="${t[0]}">${t[1]}</svg>`;}
  return['0 0 200 200',g,200];
}
/* ---------- прямий відрізок з переходом (viewBox 0 0 200 200) ---------- */
function xing(c){
  let g=`<rect width="200" height="200" fill="#7d9b6a"/><rect x="52" y="0" width="96" height="200" fill="#5f6672"/>`;
  g+=`<line x1="100" y1="0" x2="100" y2="70" stroke="#fff" stroke-width="2.5" stroke-dasharray="8 7"/><line x1="100" y1="126" x2="100" y2="200" stroke="#fff" stroke-width="2.5" stroke-dasharray="8 7"/>`;
  g+=Array.from({length:6},(_,i)=>`<rect x="${57+i*15}" y="82" width="9" height="34" fill="#fff"/>`).join('');
  if(c.stopcar)g+=`<g transform="translate(76 148)">${veh({stop:1})}</g>`;
  if(c.ped)g+=pedFig(78,100,1,'#1c2436')+pedFig(112,98,0.95,'#1c2436');
  g+=`<g transform="translate(${c.stopcar?124:100} 168)">${veh({you:1,t:'S'})}</g>`;
  g+=`<rect x="86" y="186" width="28" height="12" rx="4" fill="#12305e"/>`+txt(100,196,10,'Ви','#fff',700);
  return['0 0 200 200',g,200];
}

/* ---------- диспетчер ---------- */
function one(spec){
  if(spec.startsWith('sign:')){const f=SIGNS[spec.slice(5)];return f?wrap('0 0 120 120',f(),110):'';}
  if(spec.startsWith('tl:')){const t=TL(spec.slice(3));return wrap(t[0],t[1],t[2]);}
  if(spec.startsWith('reg:')){const t=REG(spec.slice(4));return wrap(t[0],t[1],t[2]);}
  if(spec.startsWith('hand:')){const t=HAND(spec.slice(5));return wrap(t[0],t[1],t[2]);}
  if(spec.startsWith('mark:')){const t=MARK(spec.slice(5));return wrap(t[0],t[1],t[2]);}
  if(spec.startsWith('scene:')){try{const t=scene(JSON.parse(spec.slice(6)));return wrap(t[0],t[1],t[2]);}catch(e){return'';}}
  if(spec.startsWith('xing:')){try{const t=xing(JSON.parse(spec.slice(5)));return wrap(t[0],t[1],t[2]);}catch(e){return'';}}
  if(spec.startsWith('moto:')){
    const col=spec.slice(5)||INK;
    return wrap('0 0 220 130', `<rect x="6" y="100" width="208" height="6" rx="3" fill="#e4e7ec"/>${motoSide(110,74,3.6,col)}`, 260);
  }
  return'';
}
return function(spec){
  if(!spec)return'';
  if(spec.startsWith('duo:'))return `<div style="display:flex;gap:16px;align-items:center;justify-content:center;flex-wrap:wrap">${spec.slice(4).split('|').map(one).join('')}</div>`;
  return one(spec);
};
})();
