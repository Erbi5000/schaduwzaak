// Originele personages en portretten (SVG, eigen ontwerp)
const CHARS={
 Raven:{skin:'#f1d2c0',hair:['#23263a','#0b0c16','#6d82c4'],back:'long',front:'spiky',eye:'#a9bde6',mouth:'neutral',acc:['star'],col:'#7aa2ff',
  role:'De Schaduw',trait:'Stil, scherp en ziet alles wat anderen missen.',quote:'Ik zeg weinig. Ik onthoud alles.'},
 Lillith:{skin:'#f6d9c8',hair:['#9a2f2f','#4f1212','#e0705e'],back:'wavy',front:'curtain',eye:'#3fae7a',mouth:'smirk',acc:['earring'],col:'#ff6b81',
  role:'De Strateeg',trait:'Charmant, sluw en altijd drie zetten vooruit.',quote:'Elk plan heeft een zwakke plek. Ik vind hem.'},
 Kaida:{skin:'#c98e64',hair:['#47291b','#1e120b','#8a5636'],back:'braid',front:'curtain',eye:'#d08a2e',mouth:'neutral',acc:['paint'],col:'#ff9f43',
  role:'De Strijder',trait:'Vastberaden, snel en geeft nooit op.',quote:'Bang zijn mag. Stoppen niet.'},
 Nyra:{skin:'#e9c3a6',hair:['#33244a','#140c22','#8d6ad0'],back:'bob',front:'blunt',eye:'#a77bff',mouth:'smile',acc:['glasses'],col:'#b388ff',
  role:'De Denker',trait:'Analytisch, nieuwsgierig en vol ideeën.',quote:'Er is altijd een patroon.'},
 Luna:{skin:'#f8e0d2',hair:['#eadcbc','#b49e78','#fffaf0'],back:'long',front:'curtain',eye:'#7fc8ff',mouth:'smile',acc:['star','freckles'],col:'#9be7ff',
  role:'De Dromer',trait:'Rustig, dromerig en verrassend slim.',quote:'De sterren vertellen het als je goed kijkt.'},
 Elian:{boy:1,skin:'#efcfb4',hair:['#70502f','#3c2716','#b5875a'],back:'short',front:'messy',eye:'#5aa0d8',mouth:'smile',acc:[],col:'#6fe0c0',
  role:'De Ziener',trait:'Vriendelijk, opmerkzaam en een tikje mysterieus.',quote:'Ik had er een voorgevoel over.'},
 Kaden:{boy:1,skin:'#d9a982',hair:['#1e1e24','#050506','#555865'],back:'short',front:'spiky',eye:'#9a6230',mouth:'smirk',acc:['scar','paint'],col:'#ff5a36',
  role:'De Rebel',trait:'Brutaal, loyaal en trekt zich niets van regels aan.',quote:'Regels? Die zijn voor anderen.'},
 Devi:{skin:'#8d5a3b',hair:['#22150f','#0a0605','#6b4532'],back:'buns',front:'curtain',eye:'#e6ae3c',mouth:'grin',acc:['earring','paint'],col:'#ffd166',
  role:'De Avonturier',trait:'Energiek, dapper en altijd in voor avontuur.',quote:'Waar is de volgende uitgang?'},
 Milou:{skin:'#f6dccb',hair:['#d9b36a','#8a6a32','#f3dc9a'],back:'braid',front:'curtain',eye:'#4fa3ff',mouth:'smile',acc:['freckles'],col:'#e0a35e',
  role:'De Bolleboos',trait:'Leergierig, scherpzinnig en heeft altijd een boek bij zich.',quote:'Het staat vast ergens in een boek.'},
 Olaf:{boy:1,skin:'#efc9a8',hair:['#e0c068','#9a7a32','#f6e39a'],back:'short',front:'messy',eye:'#4fa3ff',mouth:'smirk',acc:[],col:'#9be15d',
  role:'De Stoerste',trait:'Onverschrokken, sterk en laat zich door niemand bang maken.',quote:'Bang? Ik? Nooit van gehoord.'}
};
const VICTIMS={academie:{name:'Professor Morrow',hair:'#c9ccd6',skin:'#d9c2b0',coat:'#1a2142',tint:'#9cc0ff'},
 arena:{name:'Mentor Kael',hair:'#8a8378',skin:'#c99a78',coat:'#2a1c16',tint:'#ff9a5a'}};

function shade(hex,f){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;
 const m=f<0?0:255,t=Math.abs(f);r=Math.round(r+(m-r)*t);g=Math.round(g+(m-g)*t);b=Math.round(b+(m-b)*t);
 return '#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1)}

function portraitSVG(name,world){
 const c=CHARS[name],id=('p'+name+world).replace(/\W/g,''),W=world==='arena';
 const [h0,h1,h2]=c.hair,sk=c.skin,skD=shade(sk,-.18),boy=!!c.boy;
 let d=`<defs>
 <linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${h2}"/><stop offset=".35" stop-color="${h0}"/><stop offset="1" stop-color="${h1}"/></linearGradient>
 <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(sk,.06)}"/><stop offset="1" stop-color="${shade(sk,-.06)}"/></linearGradient>
 <radialGradient id="${id}i" cx=".5" cy=".38" r=".62"><stop offset="0" stop-color="${shade(c.eye,.55)}"/><stop offset=".55" stop-color="${c.eye}"/><stop offset="1" stop-color="${shade(c.eye,-.55)}"/></radialGradient>
 <radialGradient id="${id}g" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="${c.col}" stop-opacity=".55"/><stop offset="1" stop-color="${c.col}" stop-opacity="0"/></radialGradient>
 <linearGradient id="${id}o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${W?'#3a2820':'#1c2448'}"/><stop offset="1" stop-color="${W?'#120b08':'#090c1e'}"/></linearGradient>
 <pattern id="${id}sc" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="14" height="14" fill="#1f3a7a"/><rect width="5" height="14" fill="#c9d2e3"/></pattern>
 <clipPath id="${id}fc"><path d="${boy?'M66 98C66 136 78 156 100 168C122 156 134 136 134 98C134 70 120 56 100 56C80 56 66 70 66 98Z':'M67 98C67 136 79 154 100 168C121 154 133 136 133 98C133 70 120 56 100 56C80 56 67 70 67 98Z'}"/></clipPath><linearGradient id="${id}hl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="${id}cl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${c.col}"/><stop offset="1" stop-color="${shade(c.col,-.5)}"/></radialGradient><clipPath id="${id}eL"><path d="${eyeShape(79,boy,1)}"/></clipPath><clipPath id="${id}eR"><path d="${eyeShape(121,boy)}"/></clipPath>
 </defs>`;
 d+=`<rect width="200" height="240" fill="url(#${id}g)"/>`;
 // back hair
 d+=`<path d="${BACK[c.back]}" fill="url(#${id}h)"/>`;
 if(c.back==='pony')d+=`<path d="M128 52C160 52 170 100 160 150C154 180 140 200 146 226C126 200 130 170 136 140C142 110 140 80 128 60Z" fill="url(#${id}h)"/>`;
 if(c.back==='buns')d+=`<circle cx="66" cy="46" r="19" fill="url(#${id}h)"/><circle cx="134" cy="46" r="19" fill="url(#${id}h)"/><path d="M54 40q12-8 24 0M122 40q12-8 24 0" stroke="${h2}" stroke-width="2" fill="none" opacity=".5"/>`;
 // neck + shoulders + outfit
 d+=`<path d="M87 150L87 188L113 188L113 150Z" fill="${skD}"/><path d="M87 168q13 10 26 0v6q-13 8-26 0z" fill="${shade(sk,-.3)}" opacity=".5"/>`;
 d+=`<path d="M16 240C20 204 50 188 84 182L100 194L116 182C150 188 180 204 184 240Z" fill="url(#${id}o)"/>`;
 if(!W){
  d+=`<path d="M86 184L100 214L114 184L119 186L100 226L81 186Z" fill="#eef1f8"/><path d="M97 198h6l3 34-6 6-6-6z" fill="#1f3a7a"/><path d="M96 206l8-3M95 216l10-3M95 226l10-3" stroke="#c9d2e3" stroke-width="2"/>`;
  d+=`<path d="M76 172C88 192 112 192 124 172L132 184C116 206 84 206 68 184Z" fill="url(#${id}sc)"/><path d="M70 184L88 192L82 240L62 240Z" fill="url(#${id}sc)"/>`;
  d+=`<path d="M138 196l12 4 4 12-4 12-12 4-12-4-4-12 4-12z" fill="#c98a4b" stroke="#f3d3a4" stroke-width="1"/><circle cx="138" cy="212" r="6" fill="url(#${id}cl)"/><circle cx="136" cy="210" r="1.8" fill="#fff" opacity=".8"/>`;
  d+=`<path d="M40 240C46 214 60 200 78 192M160 240C154 214 140 200 122 192" stroke="#2c3a78" stroke-width="2" fill="none" opacity=".8"/><path d="M50 240C56 222 66 212 80 204" stroke="#6d82c4" stroke-width="1" fill="none" opacity=".5"/>`;
  d+=`<path d="M16 240C20 204 50 188 84 182" stroke="#6d82c4" stroke-width="1.5" fill="none" opacity=".5"/>`;
 }else{
  d+=`<path d="M78 172L84 198L100 208L116 198L122 172L130 184L122 206L100 218L78 206L70 184Z" fill="#1a110c" stroke="#5a3a24" stroke-width="1"/>`;
  d+=`<path d="M100 208V240" stroke="#9a8a70" stroke-width="2"/><path d="M152 194L58 240H74L160 202Z" fill="#7a4a22" stroke="#2a160a"/><circle cx="118" cy="214" r="4" fill="#c9a24a"/><path d="M40 240C44 220 54 206 72 196M160 240C156 220 146 206 128 196" stroke="#3a2418" stroke-width="3" fill="none"/><path d="M58 232l8-14M142 232l-8-14" stroke="#5a3a24" stroke-width="1.5"/><circle cx="64" cy="222" r="3.5" fill="url(#${id}cl)"/>`;
  d+=`<path d="M30 214C40 200 56 192 70 188" stroke="${c.col}" stroke-width="4" fill="none" opacity=".75"/>`;
 }
 if(c.back==='braid'){let b='';for(let k=0;k<6;k++){const x=126+k*2.4,y=150+k*15;b+=`<ellipse cx="${x}" cy="${y}" rx="${11-k*.5}" ry="9" fill="url(#${id}h)" stroke="${h1}" stroke-width="1"/>`}d+=b+`<path d="M138 238l-4 -8h10z" fill="${c.col}"/>`}
 // ears
 d+=`<ellipse cx="66" cy="120" rx="5" ry="9" fill="${skD}"/><ellipse cx="134" cy="120" rx="5" ry="9" fill="${skD}"/>`;
 if(c.acc.includes('earring'))d+=`<circle cx="66" cy="131" r="2.6" fill="${W?'#e8b04a':'#c9d2e3'}"/><circle cx="134" cy="131" r="2.6" fill="${W?'#e8b04a':'#c9d2e3'}"/>`;
 // face
 d+=`<path d="${boy?'M66 98C66 136 78 156 100 168C122 156 134 136 134 98C134 70 120 56 100 56C80 56 66 70 66 98Z':'M67 98C67 136 79 154 100 168C121 154 133 136 133 98C133 70 120 56 100 56C80 56 67 70 67 98Z'}" fill="url(#${id}s)"/>`;
 d+=`<g clip-path="url(#${id}fc)"><path d="M122 100C132 130 124 154 100 170L140 170L140 90Z" fill="${skD}" opacity=".35"/><path d="${FRONT[c.front]}" transform="translate(${boy?1:2} ${boy?5:6})" fill="${shade(sk,-.32)}" opacity=".45"/><ellipse cx="88" cy="88" rx="16" ry="6" fill="#fff" opacity=".18"/></g>`;
 d+=`<ellipse cx="80" cy="138" rx="8" ry="3.5" fill="#ff7a8a" opacity="${boy?.12:.28}"/><ellipse cx="120" cy="138" rx="8" ry="3.5" fill="#ff7a8a" opacity="${boy?.12:.28}"/>`;
 if(c.acc.includes('freckles'))d+=[[78,134],[83,137],[88,133],[112,133],[117,137],[122,134]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".9" fill="${shade(sk,-.35)}"/>`).join('');
 // eyes
 d+=eye(79,id,'eL',c,boy,1)+eye(121,id,'eR',c,boy);
 // brows
 const bw=boy?2.8:2;d+=`<path d="M${boy?67:68} 101Q79 ${boy?95:95} 91 100" stroke="${h1}" stroke-width="${bw}" fill="none" stroke-linecap="round"/><path d="M${boy?133:132} 101Q121 ${boy?95:95} 109 100" stroke="${h1}" stroke-width="${bw}" fill="none" stroke-linecap="round"/>`;
 if(c.acc.includes('scar'))d+=`<path d="M122 92l-6 14" stroke="${shade(sk,-.35)}" stroke-width="1.6"/>`;
 // nose + mouth
 d+=`<path d="M102 124q1 6-1 10" stroke="${shade(sk,-.18)}" stroke-width="1.2" fill="none" opacity=".6"/><path d="M101 133q-1.5 3.5-4.5 4" stroke="${shade(sk,-.35)}" stroke-width="1.5" fill="none" stroke-linecap="round"/><circle cx="99" cy="131.5" r="1" fill="#fff" opacity=".5"/>`;
 d+={neutral:`<path d="M93 148Q100 150 107 148" stroke="#9a4a4a" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
  smile:`<path d="M92 146Q100 153 108 146" stroke="#9a4a4a" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
  smirk:`<path d="M93 149Q102 151 108 145" stroke="#9a4a4a" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
  grin:`<path d="M91 145Q100 155 109 145Q100 149 91 145Z" fill="#7a2a2a" stroke="#9a4a4a" stroke-width="1.4"/><path d="M93 146Q100 148 107 146" stroke="#fff" stroke-width="1.6"/>`}[c.mouth];
 if(!boy&&c.mouth!=='grin')d+=`<path d="M95 151Q100 153.5 105 151" stroke="#d9707a" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".5"/>`;
 if(W&&c.acc.includes('paint'))d+=`<path d="M74 132l12-3M75 137l11-2.6" stroke="#c0263a" stroke-width="2.6" stroke-linecap="round" opacity=".85"/>`;
 // side locks
 if(!boy&&c.back!=='bob')d+=`<path d="M63 92C56 128 58 160 67 192C70 160 67 128 66 100Z" fill="url(#${id}h)"/><path d="M137 92C144 128 142 160 133 192C130 160 133 128 134 100Z" fill="url(#${id}h)"/>`;
 // fringe
 d+=`<path d="${FRONT[c.front]}" fill="url(#${id}h)"/>`;
 d+=`<path d="M68 76Q100 58 132 76" stroke="url(#${id}hl)" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M76 64Q100 52 124 64" stroke="${h2}" stroke-width="2" fill="none" opacity=".6" stroke-linecap="round"/><path d="M92 44Q86 64 88 82M104 42Q108 60 104 78M70 60Q64 80 66 96M130 60Q136 80 134 96" stroke="${h1}" stroke-width="1" fill="none" opacity=".45"/><path d="M60 96C54 52 78 34 100 34C122 34 146 52 140 96" stroke="${c.col}" stroke-width="1.2" fill="none" opacity=".25"/>`;
 d+=`<path d="M72 70Q100 56 128 70" stroke="${h2}" stroke-width="3.5" fill="none" opacity=".35" stroke-linecap="round"/><path d="M84 52Q78 70 80 88M112 50Q120 66 118 84" stroke="${h1}" stroke-width="1.4" fill="none" opacity=".5"/>`;
 if(c.acc.includes('glasses'))d+=`<g fill="none" stroke="${W?'#c9a24a':'#d6dbe8'}" stroke-width="2"><rect x="62" y="106" width="33" height="27" rx="10"/><rect x="105" y="106" width="33" height="27" rx="10"/><path d="M97 116q3-3 6 0M65 114l-4-2M135 114l4-2"/></g><path d="M72 110l8 12" stroke="#fff" stroke-width="1.5" opacity=".35"/>`;
 if(c.acc.includes('star'))d+=`<path d="M128 64l2.6 6.4 6.8.6-5.2 4.4 1.6 6.6-5.8-3.6-5.8 3.6 1.6-6.6-5.2-4.4 6.8-.6z" fill="${W?'#e8b04a':'#e8eefc'}" stroke="${W?'#7a4a22':'#6d82c4'}" stroke-width=".8"/>`;
 return d}

function eyeShape(x,boy,r){const s=r?-1:1,v=boy?.72:1,cy=121,X=d=>x+d*s,Y=d=>cy+d*v;
 return `M${X(-13)} ${Y(1)}C${X(-11)} ${Y(-10)} ${X(9)} ${Y(-12)} ${X(14)} ${Y(-4)}C${X(12)} ${Y(7)} ${X(2)} ${Y(11)} ${X(-5)} ${Y(9)}C${X(-9)} ${Y(8)} ${X(-12)} ${Y(5)} ${X(-13)} ${Y(1)}Z`}
function eye(x,id,cp,c,boy,r){const s=r?-1:1,v=boy?.72:1,cy=121,X=d=>x+d*s,Y=d=>cy+d*v;
 const rx=boy?7.5:8.6,ry=boy?8.5:10.8,ic=c.eye;
 let e=`<path d="${eyeShape(x,boy,r)}" fill="#f4f2fb"/>`;
 e+=`<g clip-path="url(#${id}${cp})">`;
 e+=`<ellipse cx="${X(1.5)}" cy="${Y(0)}" rx="${rx}" ry="${ry}" fill="url(#${id}i)" stroke="${shade(ic,-.6)}" stroke-width="1"/>`;
 e+=`<ellipse cx="${X(1.5)}" cy="${Y(4.5)}" rx="${rx*.72}" ry="${ry*.42}" fill="${shade(ic,.45)}" opacity=".55"/>`;
 let st='';for(let k=0;k<10;k++){const a=k/10*Math.PI*2;st+=`M${X(1.5)+Math.cos(a)*rx*.45} ${Y(.5)+Math.sin(a)*ry*.45}L${X(1.5)+Math.cos(a)*rx*.85} ${Y(.5)+Math.sin(a)*ry*.85}`}
 e+=`<path d="${st}" stroke="${shade(ic,.6)}" stroke-width=".5" opacity=".55"/>`;
 e+=`<ellipse cx="${X(1.5)}" cy="${Y(.5)}" rx="${boy?3:3.6}" ry="${boy?4.6:5.6}" fill="#0d0b14"/>`;
 e+=`<path d="M${x-17} ${cy-16}h34v${boy?8:9.5}h-34z" fill="${shade(ic,-.7)}" opacity=".45"/></g>`;
 e+=`<ellipse cx="${X(-2.5)}" cy="${Y(-4.5)}" rx="${boy?2.2:3}" ry="${boy?2.4:3.4}" fill="#fff"/><circle cx="${X(5)}" cy="${Y(5)}" r="${boy?1.1:1.6}" fill="#fff" opacity=".95"/><circle cx="${X(-4.5)}" cy="${Y(3.5)}" r=".8" fill="#fff" opacity=".7"/>`;
 e+=`<path d="M${X(-11)} ${Y(-11)}C${X(-4)} ${Y(-17)} ${X(8)} ${Y(-17)} ${X(14)} ${Y(-11)}" stroke="${shade(c.skin,-.35)}" stroke-width="1" fill="none" opacity=".6"/>`;
 e+=`<path d="M${X(-15)} ${Y(2.5)}C${X(-12)} ${Y(-10.5)} ${X(8)} ${Y(-14.5)} ${X(16)} ${Y(-5)}" stroke="#16101c" stroke-width="${boy?2.8:4}" fill="none" stroke-linecap="round"/>`;
 if(!boy)e+=`<path d="M${X(15)} ${Y(-5)}l${6*s} -4M${X(12.5)} ${Y(-8.5)}l${5*s} -5M${X(9)} ${Y(-11)}l${3*s} -5" stroke="#16101c" stroke-width="1.7" stroke-linecap="round"/>`;
 e+=`<path d="M${X(-5)} ${Y(10)}Q${X(5)} ${Y(11)} ${X(12)} ${Y(4)}" stroke="#16101c" stroke-width="1.1" fill="none" opacity=".6"/>`;
 if(!boy)e+=`<path d="M${X(4)} ${Y(10.6)}l${.6*s} 2M${X(8)} ${Y(8.8)}l${1*s} 1.8" stroke="#16101c" stroke-width=".8" opacity=".5"/>`;
 return e}

const BACK={
 long:'M60 96C54 52 78 34 100 34C122 34 146 52 140 96C146 140 150 190 160 236L40 236C50 190 54 140 60 96Z',
 wavy:'M60 96C52 52 78 34 100 34C122 34 148 52 140 96C150 120 136 140 150 165C162 190 146 210 162 236L38 236C54 210 38 190 50 165C64 140 50 120 60 96Z',
 bob:'M58 96C52 50 78 34 100 34C122 34 148 50 142 96C144 120 148 148 142 160C130 166 118 158 112 150L88 150C82 158 70 166 58 160C52 148 56 120 58 96Z',
 short:'M62 102C56 56 78 36 100 36C122 36 144 56 138 102C136 92 134 84 130 80L70 80C66 84 64 92 62 102Z',
 pony:'M60 100C56 52 78 36 100 36C122 36 144 52 140 100Z',
 braid:'M60 102C54 52 78 34 100 34C122 34 146 52 140 102C142 124 138 140 132 150L68 150C62 140 58 124 60 102Z',
 buns:'M60 104C54 54 78 36 100 36C122 36 146 54 140 104C142 126 138 140 132 148L68 148C62 140 58 126 60 104Z'
};
const FRONT={
 spiky:'M63 106C58 56 80 40 100 40C120 40 142 56 137 106L131 84L124 102L116 76L108 98L100 72L92 98L84 76L77 102L69 84Z',
 side:'M63 110C58 56 82 40 102 40C126 40 142 58 137 104C130 84 118 70 98 66C110 78 110 90 104 100C96 84 80 80 70 94C67 98 65 104 63 110Z',
 curtain:'M62 118C58 58 80 40 100 40C120 40 142 58 138 118C134 92 124 70 102 62L100 72L98 62C76 70 66 92 62 118Z',
 messy:'M62 102C56 54 80 36 102 36C126 36 146 56 138 102L134 86L128 96L124 76L114 92L108 70L98 90L90 68L84 90L74 76L72 94L66 86Z',
 blunt:'M62 104C58 56 80 40 100 40C120 40 142 56 138 104L130 101L120 103L110 100L100 103L90 100L80 103L70 101Z'
};

function victimSVG(world){const v=VICTIMS[world],id='v'+world;
 return `<defs><radialGradient id="${id}g" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="${v.tint}" stop-opacity=".5"/><stop offset="1" stop-color="${v.tint}" stop-opacity="0"/></radialGradient></defs>
 <rect width="200" height="240" fill="url(#${id}g)"/>
 <g opacity=".92">
 <path d="M62 100C58 56 78 40 100 40C122 40 142 56 138 100C136 88 132 80 126 76L74 76C68 80 64 88 62 100Z" fill="${v.hair}"/>
 <path d="M86 150V190H114V150Z" fill="${shade(v.skin,-.2)}"/><path d="M14 240C18 204 50 186 84 180L100 196L116 180C150 186 182 204 186 240Z" fill="${v.coat}"/>
 <path d="M84 180L100 220L116 180" fill="none" stroke="${v.tint}" stroke-width="2" opacity=".6"/>
 <ellipse cx="66" cy="120" rx="5" ry="9" fill="${shade(v.skin,-.2)}"/><ellipse cx="134" cy="120" rx="5" ry="9" fill="${shade(v.skin,-.2)}"/>
 <path d="M66 98C66 138 78 158 100 170C122 158 134 138 134 98C134 70 120 58 100 58C80 58 66 70 66 98Z" fill="${v.skin}"/>
 <path d="M70 128C72 160 86 180 100 182C114 180 128 160 130 128C122 148 110 152 100 150C90 152 78 148 70 128Z" fill="${v.hair}"/>
 <path d="M90 146Q100 142 110 146" stroke="${shade(v.hair,-.3)}" stroke-width="4" fill="none" stroke-linecap="round"/>
 <path d="M74 116q8-4 16 0M110 116q8-4 16 0" stroke="#222" stroke-width="2.4" fill="none" stroke-linecap="round"/>
 <path d="M72 101q10-6 20-1M108 100q10-5 20 1" stroke="${shade(v.hair,-.25)}" stroke-width="3.2" fill="none" stroke-linecap="round"/>
 ${world==='academie'?'<g fill="none" stroke="#d6dbe8" stroke-width="1.8"><circle cx="82" cy="117" r="10"/><circle cx="118" cy="117" r="10"/><path d="M92 116h16"/></g>':'<path d="M118 96l10 30" stroke="#a05a40" stroke-width="2"/>'}
 <path d="M101 128q-1 6-5 7" stroke="${shade(v.skin,-.3)}" stroke-width="1.5" fill="none"/>
 </g>
 <path d="M0 0L200 240M200 0L0 240" stroke="${v.tint}" stroke-width="0" />
 <path d="M150 24l-14 26 10 6-16 30" stroke="#fff" stroke-width="2.2" fill="none" opacity=".55"/>`}
if(typeof module!=='undefined')module.exports={CHARS,portraitSVG,victimSVG};
