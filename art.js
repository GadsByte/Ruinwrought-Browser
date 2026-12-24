// The citadel of Veyr. Keep scenery randomness separate from the match stream.
function landscape(){
 let seed=307
 const rnd=()=> (seed=seed*16807%2147483647)/2147483647
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 function ridge(y,c,depth){
  let h=0
  return `<path fill="${c}" d="M-20 930 ${repeat(170,i=>{h=h*.88+(rnd()-.5)*depth;return 'L'+(i*10-20)+' '+(y+h+Math.sin(i*.13)*55)})}V930Z"/>`
 }
 function tower(x,y,w){
  return `<g transform="translate(${x} ${y}) scale(${w/40})">
  <path d="M-20 0H20V650H-20ZM-24 0L-9 -38L0 -112L8 -40L24 0ZM-22 70L-27 81H27L22 70ZM-23 10H23L19 18H-19ZM-25 -35L-20 4H-29Z M25 -35L20 4H29Z"/>
  <path d="M-16 19V70M-12 91V300M15 120V350M-15 -7L0 -85" stroke="#96765a" opacity=".42" stroke-width="3"/>
  ${repeat(6,i=>`<path fill="${rnd()>.55?'#d49251':'#100f11'}" d="M${(i%3)*10-12} ${30+Math.floor(i/3)*75}l2 -6 2 6v15h-4Z"/>`)}
  </g>`
 }
 const trees=(y,c)=>repeat(130,i=>`<path fill="${c}" transform="translate(${i*13} ${y+Math.sin(i*.11)*90+rnd()*70}) scale(${.3+rnd()*1.6})" d="M0 -130L-13 -72L-6 -79L-23 -36L-10 -43L-32 9L-4 2V250H4V2L32 9L10 -43L23 -36L6 -79L13 -72Z"/>`)
 return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
 <defs>
 <radialGradient id="sky" cx=".31" cy=".36" r=".64"><stop stop-color="#ffdd9c"/><stop offset=".23" stop-color="#be724b"/><stop offset=".5" stop-color="#614643"/><stop offset="1" stop-color="#141c22"/></radialGradient>
 <linearGradient id="haze" x2="0" y2="1"><stop stop-color="#eda064" stop-opacity="0"/><stop offset="1" stop-color="#bd8565" stop-opacity=".75"/></linearGradient>
 <filter id="cloud"><feTurbulence baseFrequency=".004 .018" numOctaves="5" seed="19"/><feColorMatrix type="saturate" values="0"/></filter>
 </defs>
 <rect width="1600" height="900" fill="url(#sky)"/>
 <circle cx="500" cy="302" r="142" fill="#ffe6aa"/><circle cx="500" cy="302" r="158" fill="none" stroke="#f9d892"/>
 <rect width="1600" height="900" opacity=".77" filter="url(#cloud)" style="mix-blend-mode:multiply"/>
 ${ridge(438,'#96614f',62)}${ridge(510,'#664342',48)}
 <g fill="#372e30">${repeat(44,i=>tower(197+i*14,480+rnd()*100-Math.sin(i/44*Math.PI)*135,11+rnd()*22))}</g>
 <g fill="#242328">${tower(396,375,46)}${tower(492,315,52)}${tower(535,356,32)}${tower(450,400,37)}${tower(590,402,44)}${tower(350,449,33)}
 <path d="M490 191v-51l-90 -15 49 25 -25 4 66 13" fill="#542923"/></g>
 ${ridge(545,'#31282a',25)}
 <rect y="420" width="1600" height="250" fill="url(#haze)"/>
 ${ridge(642,'#302b2d',24)}${trees(682,'#1b2024')}${ridge(710,'#14191c',20)}${trees(796,'#0a1014')}
 ${repeat(15,i=>`<path transform="translate(${610+rnd()*220} ${170+rnd()*180}) scale(${.35+rnd()})" fill="#261a1a" d="M-14 -5Q-5 -6 0 0Q4 -7 14 -6Q4 -4 0 4Z"/>`)}
 ${repeat(130,i=>`<circle fill="#ffaf57" cx="${rnd()*1600}" cy="${490+rnd()*410}" r="${rnd()*2}"/>`)}
 </svg>`
}
document.querySelector('#vista').innerHTML=landscape()
const marks=[
'M0 -22L14 -16V-2Q14 10 0 20Q-14 10 -14 -2V-16ZM0 -15V12M-8 -5H8',
'M-19 -12L-9 -22L-4 -17L4 -17L9 -22L19 -12L11 1L5 -3H-5L-11 1ZM-3 -3V18H3V-3',
'M-18 -13L-8 -6L0 -21L8 -6L18 -13L13 8H-13ZM-12 15H12M0 -6V4',
'M-6 -19H6V-7H17V5H6V17H-6V5H-17V-7H-6Z',
'M0 -21L15 -1L0 19L-15 -1ZM0 -10L7 -1L0 8L-7 -1Z',
'M-15 15L14 -14M3 -14H14V-3M-14 -15Q11 -12 14 13L-14 -15ZM-17 9L-15 15L-9 17']
function crest(f){
 return `<svg class="crest" viewBox="-40 -40 80 80" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
 <path d="M0 -37L30 -24V7L0 37L-30 7V-24Z" opacity=".6"/>
 <path d="${f?'M-17 -4Q-17 -21 0 -21T17 -4L13 9L7 10V18H-7V10L-13 9ZM-12 -6L-4 -3L-8 2ZM12 -6L4 -3L8 2ZM0 11V18M-17 -10L-23 -26L-8 -17M17 -10L23 -26L8 -17':'M-20 -5H20L10 13H-10ZM-11 19H11M0 -26Q-17 -8 0 -8Q15 -8 0 -26ZM-15 -10L-21 -21M15 -10L21 -21M0 2V8'}"/></svg>`
}
