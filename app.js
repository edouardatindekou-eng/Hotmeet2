/* =====================================================
   HOTMEET · app.js
   Pure Vanilla JS SPA · Zero dependencies
   ===================================================== */
'use strict';

/* ─ MOCK DATA ────────────────────────────────────── */
const USERS = [
  {id:1, name:'Sophia M.',    age:26,city:'Miami',        state:'FL',bio:'Beach lover 🌊 Coffee addict. Looking for something real and lasting.',           photos:['https://randomuser.me/api/portraits/women/1.jpg','https://randomuser.me/api/portraits/women/11.jpg','https://randomuser.me/api/portraits/women/21.jpg','https://randomuser.me/api/portraits/women/31.jpg'],premium:true, online:true},
  {id:2, name:'Ava R.',       age:29,city:'Los Angeles',  state:'CA',bio:"Yoga instructor & food blogger. Let's explore the city together 🌴",               photos:['https://randomuser.me/api/portraits/women/2.jpg','https://randomuser.me/api/portraits/women/12.jpg','https://randomuser.me/api/portraits/women/22.jpg'],                                                       premium:false,online:true},
  {id:3, name:'Isabella T.',  age:24,city:'New York',     state:'NY',bio:'Art gallery curator. Museum dates and deep conversations 🎨',                      photos:['https://randomuser.me/api/portraits/women/3.jpg','https://randomuser.me/api/portraits/women/13.jpg','https://randomuser.me/api/portraits/women/23.jpg','https://randomuser.me/api/portraits/women/33.jpg'],premium:true, online:false},
  {id:4, name:'Mia J.',       age:31,city:'Austin',       state:'TX',bio:'Software engineer by day, live music fan by night 🎸',                             photos:['https://randomuser.me/api/portraits/women/4.jpg','https://randomuser.me/api/portraits/women/14.jpg'],                                                                                                           premium:false,online:true},
  {id:5, name:'Charlotte B.', age:27,city:'Chicago',      state:'IL',bio:'Foodie & travel junkie. 32 countries and counting ✈️',                             photos:['https://randomuser.me/api/portraits/women/5.jpg','https://randomuser.me/api/portraits/women/15.jpg','https://randomuser.me/api/portraits/women/25.jpg'],                                                       premium:true, online:false},
  {id:6, name:'Amelia K.',    age:23,city:'Seattle',      state:'WA',bio:'Barista & aspiring novelist. Rainy days are my aesthetic ☕',                       photos:['https://randomuser.me/api/portraits/women/6.jpg','https://randomuser.me/api/portraits/women/16.jpg','https://randomuser.me/api/portraits/women/26.jpg','https://randomuser.me/api/portraits/women/36.jpg'],premium:false,online:true},
  {id:7, name:'Harper L.',    age:28,city:'Denver',       state:'CO',bio:'Hiking obsessed 🏔️ Craft beer & golden retrievers are my love language.',          photos:['https://randomuser.me/api/portraits/women/7.jpg','https://randomuser.me/api/portraits/women/17.jpg'],                                                                                                           premium:true, online:true},
  {id:8, name:'Evelyn N.',    age:25,city:'Nashville',    state:'TN',bio:'Country music & brunch dates. Southern charm guaranteed 🌸',                        photos:['https://randomuser.me/api/portraits/women/8.jpg','https://randomuser.me/api/portraits/women/18.jpg','https://randomuser.me/api/portraits/women/28.jpg'],                                                       premium:false,online:false},
  {id:9, name:'Luna S.',      age:30,city:'San Francisco',state:'CA',bio:'Startup founder ☁️ weekend surfer. Looking for depth over small talk.',            photos:['https://randomuser.me/api/portraits/women/9.jpg','https://randomuser.me/api/portraits/women/19.jpg'],                                                                                                           premium:true, online:true},
  {id:10,name:'Aria P.',      age:26,city:'Phoenix',      state:'AZ',bio:'Pilates instructor. Sun seeker 🌵 I make really good margaritas.',                  photos:['https://randomuser.me/api/portraits/women/10.jpg','https://randomuser.me/api/portraits/women/20.jpg','https://randomuser.me/api/portraits/women/30.jpg'],                                                       premium:false,online:true},
];
const LIKED_ME = [
  {id:11,name:'Lily P.',  age:27,city:'Boston',   state:'MA',photos:['https://randomuser.me/api/portraits/women/40.jpg'],online:true},
  {id:12,name:'Grace F.', age:24,city:'Portland', state:'OR',photos:['https://randomuser.me/api/portraits/women/41.jpg'],online:false},
  {id:13,name:'Chloe D.', age:30,city:'Dallas',   state:'TX',photos:['https://randomuser.me/api/portraits/women/42.jpg'],online:true},
  {id:14,name:'Zoey H.',  age:26,city:'San Diego',state:'CA',photos:['https://randomuser.me/api/portraits/women/43.jpg'],online:true},
  {id:15,name:'Nora M.',  age:28,city:'Atlanta',  state:'GA',photos:['https://randomuser.me/api/portraits/women/44.jpg'],online:false},
  {id:16,name:'Ella W.',  age:25,city:'Las Vegas',state:'NV',photos:['https://randomuser.me/api/portraits/women/45.jpg'],online:true},
];
const SEED_MSGS = {
  1:[
    {from:'them',text:"Hey! 👋 Saw we matched — how's your day going?",time:'2:30 PM'},
    {from:'me',  text:'Hey Sophia! Really happy we matched 😊',         time:'2:35 PM'},
    {from:'them',text:'What do you like to do on weekends in Miami?',   time:'2:37 PM'},
  ],
  3:[{from:'them',text:'Love your profile! Are you into art too?',time:'Yesterday'}],
  5:[
    {from:'me',  text:'Chicago is incredible! Restaurant recs?',    time:'Mon'},
    {from:'them',text:'You have to try Girl & the Goat 🍽️',        time:'Mon'},
  ],
};
const US_STATES=['AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA','HI','ID','IL','IN','IA',
  'KS','KY','LA','ME','MD','MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY',
  'NC','ND','OH','OK','OR','PA','RI','SC','SD','TN','TX','UT','VT','VA','WA','WV','WI','WY'];

/* ─ STATE ────────────────────────────────────────── */
const S = {
  user:null,         // {name,email,premium,city,state}
  page:'home',
  matches:[USERS[0],USERS[2],USERS[4]],
  messages:JSON.parse(JSON.stringify(SEED_MSGS)),
  dIdx:0, dPhoto:0,
  likesLeft:10, msgsLeft:2,
  chatId:null, fState:'', fCity:'',
};

/* ─ HELPERS ──────────────────────────────────────── */
const $ =(s,c=document)=>c.querySelector(s);
const $$=(s,c=document)=>[...c.querySelectorAll(s)];
const x =s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const ts=()=>new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
const addMatch=u=>{if(!S.matches.find(m=>m.id===u.id))S.matches.push(u)};
const stateOpts=sel=>['','...'].concat(US_STATES).map((s,i)=>
  `<option value="${i<2?'':s}" ${(i<2?'':s)===sel?'selected':''}>${i===0?'All States':s}</option>`
).join('');
const onlineCnt=()=>USERS.filter(u=>u.online).length;

/* ─ TOAST ────────────────────────────────────────── */
function toast(msg,ico='✅'){
  const r=$('#toast-root'); r.innerHTML='';
  const el=document.createElement('div');
  el.className='toast'; el.innerHTML=`<span>${ico}</span> ${x(msg)}`;
  r.appendChild(el);
  setTimeout(()=>{el.classList.add('bye');setTimeout(()=>r.innerHTML='',320)},2800);
}

/* ─ NAVIGATE ─────────────────────────────────────── */
const PROT=new Set(['discovery','matches','messages','users','profile']);
function go(p){
  if(!S.user&&PROT.has(p)){openAuth('login');return}
  S.page=p;
  $('#footer-root').style.display=p==='messages'?'none':'';
  $('#page-root').innerHTML=render(p);
  bind(p);
  navHL();
  window.scrollTo({top:0,behavior:'instant'});
}
function navHL(){
  $$('.nav-btn').forEach(b=>b.classList.toggle('active',b.dataset.p===S.page));
}

/* ─ NAVBAR ───────────────────────────────────────── */
function buildNav(){
  const auth=S.user
    ?`<button class="btn btn-ghost btn-sm" id="n-out">Log Out</button>`
    :`<button class="btn btn-ghost btn-sm" id="n-in">Log In</button>
      <button class="btn btn-flame btn-sm" id="n-up">Sign Up</button>`;
  $('#navbar-root').innerHTML=`
  <nav class="navbar" id="nb">
    <div class="nav-logo" id="n-logo">
      <div class="nav-logo-icon">🔥</div>
      <span class="nav-logo-text">HotMeet</span>
    </div>
    <div class="nav-links" ${S.user?'':'style="display:none"'}>
      <button class="nav-btn" data-p="discovery"><span class="nav-icon">🔍</span><span class="nb-lbl">Discover</span></button>
      <button class="nav-btn" data-p="matches"><span class="nav-icon">💞</span><span class="nb-lbl">Matches</span></button>
      <button class="nav-btn" data-p="messages" style="position:relative">
        <span class="nav-badge">3</span><span class="nav-icon">💬</span><span class="nb-lbl">Messages</span>
      </button>
      <button class="nav-btn" data-p="users"><span class="nav-icon">👥</span><span class="nb-lbl">Users</span></button>
      <button class="nav-btn" data-p="profile"><span class="nav-icon">👤</span><span class="nb-lbl">Profile</span></button>
    </div>
    <div class="nav-right">
      <button class="online-pill" id="n-online-pill">
        <span class="pulse"></span>
        <span id="n-cnt">${onlineCnt()}</span>&nbsp;online
      </button>
      <button class="btn-prem-nav" id="n-prem">⭐ <span class="pnl">Go Premium</span></button>
      <div id="n-auth">${auth}</div>
    </div>
  </nav>`;
  window.onscroll=()=>$('#nb')?.classList.toggle('scrolled',scrollY>10);
  $('#n-logo').onclick=()=>go('home');
  $('#n-prem').onclick=openPrem;
  $('#n-online-pill').onclick=()=>go(S.user?'users':'home');
  $$('.nav-btn').forEach(b=>b.onclick=()=>go(b.dataset.p));
  if(S.user){$('#n-out').onclick=doLogout}
  else{$('#n-in').onclick=()=>openAuth('login');$('#n-up').onclick=()=>openAuth('signup')}
  navHL();
}
function doLogout(){S.user=null;buildNav();go('home');toast('Logged out','👋')}

/* ─ FOOTER ───────────────────────────────────────── */
function buildFoot(){
  $('#footer-root').innerHTML=`
  <footer class="footer">
    <div class="container">
      <div class="ft-grid">
        <div>
          <div class="ft-brand">HotMeet</div>
          <p class="ft-desc">America's #1 premium dating platform. Real people, real connections across all 50 states.</p>
        </div>
        <div>
          <div class="ft-col-ttl">Platform</div>
          <button class="ft-lnk" data-p="discovery">Find Matches</button>
          <button class="ft-lnk" data-p="matches">My Matches</button>
          <button class="ft-lnk" data-p="messages">Messages</button>
          <button class="ft-lnk" data-p="users">Browse Users</button>
        </div>
        <div>
          <div class="ft-col-ttl">Company</div>
          <a class="ft-lnk" href="#">About Us</a>
          <a class="ft-lnk" href="#">Press Room</a>
          <a class="ft-lnk" href="#">Careers</a>
          <a class="ft-lnk" href="#">Blog</a>
        </div>
        <div>
          <div class="ft-col-ttl">Support</div>
          <a class="ft-lnk" href="#">Help Center</a>
          <a class="ft-lnk" href="#">Safety Tips</a>
          <a class="ft-lnk" href="#">Contact Us</a>
          <a class="ft-lnk" href="#">Community Guidelines</a>
        </div>
      </div>
      <div class="ft-btm">
        <div>© 2026 HotMeet, Inc. All rights reserved. 🇺🇸</div>
        <div class="ft-legal">
          <a class="ft-lnk" href="#">Terms of Service</a>
          <a class="ft-lnk" href="#">Privacy Policy</a>
          <a class="ft-lnk" href="#">Cookie Policy</a>
          <a class="ft-lnk" href="#">Accessibility</a>
          <a class="ft-lnk" href="#">Do Not Sell My Info (CA)</a>
        </div>
      </div>
    </div>
  </footer>`;
  $$('#footer-root [data-p]').forEach(b=>b.onclick=()=>go(b.dataset.p));
}

/* ─ PAGE DISPATCHER ──────────────────────────────── */
function render(p){
  switch(p){case'home':return rHome();case'discovery':return rDisc();
    case'matches':return rMatches();case'messages':return rMsgs();
    case'users':return rUsers();case'profile':return rProf();default:return rHome()}
}
function bind(p){
  switch(p){case'home':bHome();break;case'discovery':bDisc();break;
    case'matches':bMatches();break;case'messages':bMsgs();break;
    case'users':bUsers();break;case'profile':bProf();break}
}

/* ─ HOME ─────────────────────────────────────────── */
function rHome(){
  // Online users strip
  const onlineUsers=USERS.filter(u=>u.online);
  const chips=onlineUsers.map(u=>`
    <div class="online-user-chip" data-id="${u.id}" title="Message ${x(u.name)}">
      <img class="chip-av" src="${x(u.photos[0])}" alt="${x(u.name)}" loading="lazy"/>
      <span class="chip-name">${x(u.name.split(' ')[0])}</span>
      <span class="chip-msg-ico">💬</span>
    </div>`).join('');

  const cta=S.user
    ?`<button class="btn btn-flame btn-lg" id="h-disc">🔍 Discover Matches</button>`
    :`<button class="btn btn-flame btn-lg" id="h-up">🔥 Start for Free</button>
      <button class="btn btn-outline btn-lg" id="h-in">Log In →</button>`;

  return `
  <!-- Online users strip -->
  <div class="online-strip">
    <div class="container">
      <div class="online-strip-inner">
        <div class="online-strip-label"><span class="pulse" style="position:relative;top:0;left:0"></span> ${onlineCnt()} Online Now</div>
        ${chips}
      </div>
    </div>
  </div>

  <!-- Hero -->
  <section class="hero">
    <div class="container">
      <div class="hero-inner">
        <div>
          <div class="hero-eyebrow">🇺🇸 America's #1 Dating Platform</div>
          <h1 class="hero-title">Find Your<br><span class="acc">Perfect Match</span><br>Today</h1>
          <p class="hero-sub">Join millions of Americans discovering genuine connections. Real profiles, real sparks — only on HotMeet.</p>
          <div class="hero-cta">${cta}</div>
          <div class="hero-stats">
            <div class="stat"><div class="v">4.2M+</div><div class="l">Active Users</div></div>
            <div class="stat"><div class="v">180K+</div><div class="l">Daily Matches</div></div>
            <div class="stat"><div class="v">50 States</div><div class="l">Nationwide</div></div>
          </div>
          ${!S.user?`
          <div style="margin-top:24px;padding:14px 18px;background:rgba(255,60,95,.07);border:1.5px solid rgba(255,60,95,.18);border-radius:14px;font-size:14px;color:var(--coal)">
            Already have an account? <button class="lnk" id="h-in2">Log in here</button> &nbsp;·&nbsp;
            New to HotMeet? <button class="lnk" id="h-up2">Sign up free →</button>
          </div>`:''}
          <div class="hero-prem-bar" id="h-prem-row">
            <div class="hero-prem-txt">✨ Want <span>unlimited matches?</span> Verify your profile & go Premium — <strong>completely free</strong>.</div>
            <button class="btn btn-gold btn-sm" id="h-prem">⭐ Go Premium</button>
          </div>
        </div>
        <div class="hero-visual">
          <div class="card-stack">
            <div class="stack-c sc-back"><img src="${USERS[4].photos[0]}" alt="${x(USERS[4].name)}" loading="lazy"/></div>
            <div class="stack-c sc-mid" ><img src="${USERS[2].photos[0]}" alt="${x(USERS[2].name)}" loading="lazy"/></div>
            <div class="stack-c sc-main">
              <img src="${USERS[0].photos[0]}" alt="${x(USERS[0].name)}"/>
              <div class="sc-ov"><div class="sc-name">${x(USERS[0].name)}, ${USERS[0].age}</div><div class="sc-loc">📍 ${x(USERS[0].city)}, ${x(USERS[0].state)}</div></div>
            </div>
            <div class="fl-badge fl-match">💞 It's a Match!</div>
            <div class="fl-badge fl-like">❤️ 24 Likes Today</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Features -->
  <div class="feat-bar"><div class="container"><div class="feat-grid">
    <div class="feat-item"><div class="feat-ico">🔍</div><div class="feat-ttl">Smart Discovery</div><div class="feat-dsc">AI-powered matching based on city, state & preferences.</div></div>
    <div class="feat-item"><div class="feat-ico">🛡️</div><div class="feat-ttl">Verified Profiles</div><div class="feat-dsc">Every profile reviewed. No bots, no catfish — real people.</div></div>
    <div class="feat-item"><div class="feat-ico">💬</div><div class="feat-ttl">Live Messaging</div><div class="feat-dsc">Real-time chat with your matches. Never miss a spark.</div></div>
    <div class="feat-item"><div class="feat-ico">⭐</div><div class="feat-ttl">Premium Benefits</div><div class="feat-dsc">Unlimited likes, see who liked you, Premium Verified badge.</div></div>
  </div></div></div>`;
}
function bHome(){
  if(S.user){const d=$('#h-disc');if(d)d.onclick=()=>go('discovery')}
  else{
    const u=$('#h-up'),i=$('#h-in'),u2=$('#h-up2'),i2=$('#h-in2');
    if(u)u.onclick=()=>openAuth('signup');if(i)i.onclick=()=>openAuth('login');
    if(u2)u2.onclick=()=>openAuth('signup');if(i2)i2.onclick=()=>openAuth('login');
  }
  const hp=$('#h-prem');if(hp)hp.onclick=openPrem;
  // Online user chips → open chat
  $$('.online-user-chip').forEach(chip=>chip.onclick=()=>{
    const uid=+chip.dataset.id;
    S.chatId=uid;go('messages');
  });
}

/* ─ DISCOVERY ────────────────────────────────────── */
function getFiltered(){
  return USERS.filter(u=>
    (!S.fState||u.state===S.fState)&&
    (!S.fCity||u.city.toLowerCase().includes(S.fCity.toLowerCase()))
  );
}
function rDisc(){
  const list=getFiltered(),card=list[S.dIdx],back=list[S.dIdx+1];
  const isPrem=S.user?.premium;
  const llbl=isPrem?'∞':S.likesLeft;
  const ad=`
  <div class="ad-banner">
    <div>
      <div class="ad-lbl">📺 Sponsored${!isPrem?' — Go Premium to reduce to 1 ad/day':''}</div>
      <div class="ad-msg">Discover real connections near you. HotMeet Premium unlocks everything.</div>
    </div>
    <div class="ad-vid" title="Play ad">▶️</div>
  </div>`;
  const cardHtml=card?`
  <div class="cards-arena">
    ${back?`<div class="p-card card-back"><div class="photo-reel"><img src="${x(back.photos[0])}" alt="${x(back.name)}" loading="lazy"/></div></div>`:''}
    <div class="p-card card-front" id="mc">
      <div class="photo-reel" id="pr">
        <img src="${x(card.photos[S.dPhoto]||card.photos[0])}" alt="${x(card.name)}" id="ci"/>
        <div class="reel-dots">${card.photos.map((_,i)=>`<div class="rdot${i===S.dPhoto?' on':''}"></div>`).join('')}</div>
        <div class="rtap rtap-l" id="rp"></div>
        <div class="rtap rtap-r" id="rn"></div>
        <div class="c-stamp stamp-like" id="sl">LIKE ❤️</div>
        <div class="c-stamp stamp-nope" id="sn">NOPE ✕</div>
      </div>
      <div class="card-body">
        ${card.premium?'<div class="badge-prem" style="margin-bottom:8px">⭐ Premium Verified</div>':''}
        <span class="c-name">${x(card.name)}</span><span class="c-age">${card.age}</span>
        <div class="c-loc">📍 ${x(card.city)}, ${x(card.state)} ${card.online?'<span style="color:var(--ok);font-weight:700">· Online</span>':''}</div>
        <div class="c-bio">${x(card.bio)}</div>
      </div>
      <div class="card-actions">
        <button class="act-btn act-skip" id="b-sk" title="Skip">✕</button>
        <button class="act-btn act-msg"  id="b-mg" title="Message">💬</button>
        <button class="act-btn act-like" id="b-lk" title="Like">❤️</button>
      </div>
    </div>
  </div>
  ${!isPrem?`<div style="text-align:center;margin-top:10px"><button class="btn btn-gold btn-sm" id="dp">⭐ Get Unlimited Likes</button></div>`:''}`:
  `<div class="empty-st"><div class="e-ico">🎉</div><div class="e-ttl">You've seen everyone nearby!</div><div class="e-sub">Adjust filters or check back later.</div><button class="btn btn-flame btn-md" id="dr">🔄 Start Over</button></div>`;

  return `
  <div class="disc-page"><div class="container">
    <div class="disc-hdr"><h1>Discover Profiles</h1><p>Find your perfect match across the US</p></div>
    <div class="filter-bar">
      <select class="flt-sel" id="fs">${stateOpts(S.fState)}</select>
      <input  class="flt-inp" id="fc" placeholder="🏙️ Filter by city..." value="${x(S.fCity)}"/>
      <div class="likes-pill">❤️ ${llbl} like${llbl!=='∞'&&S.likesLeft!==1?'s':''} ${!isPrem?'left today':''}</div>
    </div>
    ${ad}${cardHtml}
  </div></div>`;
}
function bDisc(){
  const fs=$('#fs'),fc=$('#fc');
  if(fs)fs.onchange=e=>{S.fState=e.target.value;S.dIdx=0;rfr()};
  if(fc)fc.oninput =e=>{S.fCity =e.target.value;S.dIdx=0;rfr()};
  const dp=$('#dp'),dr=$('#dr');
  if(dp)dp.onclick=openPrem;
  if(dr)dr.onclick=()=>{S.dIdx=0;rfr()};
  const list=getFiltered(),card=list[S.dIdx];
  if(!card)return;
  const rp=$('#rp'),rn=$('#rn');
  if(rp)rp.onclick=()=>{S.dPhoto=Math.max(0,S.dPhoto-1);rfr()};
  if(rn)rn.onclick=()=>{S.dPhoto=Math.min(card.photos.length-1,S.dPhoto+1);rfr()};
  function sw(dir){
    const el=$('#mc');if(!el)return;
    const st=dir==='r'?$('#sl'):$('#sn');if(st)st.style.opacity='1';
    el.classList.add(dir==='r'?'card-sr':'card-sl');
    setTimeout(()=>{S.dIdx++;S.dPhoto=0;rfr()},400);
  }
  const blk=$('#b-lk'),bsk=$('#b-sk'),bmg=$('#b-mg');
  if(blk)blk.onclick=()=>{
    if(!S.user?.premium&&S.likesLeft<=0){openPrem();return}
    if(!S.user?.premium)S.likesLeft--;
    addMatch(card);toast(`Liked ${card.name}! 💞`,'❤️');sw('r');
  };
  if(bsk)bsk.onclick=()=>sw('l');
  if(bmg)bmg.onclick=()=>{S.chatId=card.id;go('messages')};
  function rfr(){$('#page-root').innerHTML=rDisc();bDisc()}
}

/* ─ USERS ────────────────────────────────────────── */
function rUsers(){
  const cards=USERS.map(u=>`
  <div class="u-card">
    <img src="${x(u.photos[0])}" alt="${x(u.name)}" class="u-card-img" loading="lazy"/>
    <div class="u-card-body">
      ${u.premium?'<div class="badge-prem" style="margin-bottom:7px">⭐ Premium Verified</div>':''}
      <div class="u-name-row">
        <span class="u-name">${x(u.name)}</span><span class="u-age">${u.age}</span>
        ${u.online?`<span class="pulse" style="position:relative;top:0;left:0;width:8px;height:8px;flex-shrink:0"></span>`:''}
      </div>
      <div class="u-loc">📍 ${x(u.city)}, ${x(u.state)}</div>
      <div class="u-actions">
        <button class="btn btn-flame btn-sm u-lk" data-id="${u.id}" data-name="${x(u.name)}">❤️ Like</button>
        <button class="btn btn-ghost  btn-sm u-mg" data-id="${u.id}">💬 Message</button>
        <button class="btn btn-outline btn-xs u-vw" data-id="${u.id}">👤 View</button>
      </div>
    </div>
  </div>`).join('');
  return `
  <div class="users-page"><div class="container">
    <div class="sec-ttl">👥 All Members</div>
    <div class="sec-sub">Discover HotMeet members across the United States — click 💬 to message anyone online</div>
    <div class="user-grid">${cards}</div>
  </div></div>`;
}
function bUsers(){
  $$('.u-lk').forEach(b=>b.onclick=()=>{
    const u=USERS.find(u=>u.id===+b.dataset.id);
    if(u){addMatch(u);toast(`Liked ${b.dataset.name}! 💞`,'❤️')}
  });
  $$('.u-mg').forEach(b=>b.onclick=()=>{S.chatId=+b.dataset.id;go('messages')});
  $$('.u-vw').forEach(b=>b.onclick=()=>toast('Full profile coming soon!','ℹ️'));
}

/* ─ MATCHES ──────────────────────────────────────── */
function rMatches(){
  const isPrem=S.user?.premium;
  const mg=S.matches.length?S.matches.map(m=>`
    <div class="m-card" data-id="${m.id}">
      ${m.online?'<div class="m-online"></div>':''}
      <img src="${x(m.photos[0])}" alt="${x(m.name)}" class="m-card-img" loading="lazy"/>
      <div class="m-card-body">
        <div class="m-name">${x(m.name)}, ${m.age}</div>
        <div class="m-loc">📍 ${x(m.city)}, ${x(m.state)}</div>
        <button class="btn btn-flame btn-sm btn-full" data-id="${m.id}" data-a="msg">💬 Send Message</button>
      </div>
    </div>`).join('')
  :`<div class="empty-st"><div class="e-ico">💔</div><div class="e-ttl">No matches yet</div><div class="e-sub">Like some profiles to start matching!</div><button class="btn btn-flame btn-md" id="gd">🔍 Discover</button></div>`;

  const lg=LIKED_ME.map(u=>`
    <div class="lk-card ${!isPrem?'blr':''}" data-id="${u.id}">
      <img src="${x(u.photos[0])}" alt="${x(u.name)}" loading="lazy"/>
      ${!isPrem?`<div class="lk-veil"><div class="lk-lock">🔒</div><div class="lk-txt">Go Premium to see who liked you</div></div>`:`<div class="lk-nm">${x(u.name)}</div>`}
    </div>`).join('');

  return `
  <div class="matches-page"><div class="container">
    <div class="sec-ttl">💞 Your Matches</div>
    <div class="sec-sub">${S.matches.length} mutual match${S.matches.length!==1?'es':''}</div>
    <div class="matches-grid">${mg}</div>
    <div class="liked-sec">
      <div class="sec-ttl">👀 Who Liked You</div>
      <div class="sec-sub">${LIKED_ME.length} people have liked your profile</div>
      <div class="liked-grid">${lg}</div>
      ${!isPrem?`<div style="text-align:center;margin-top:32px"><button class="btn btn-gold btn-lg" id="mp">⭐ Unlock Who Liked You — Free</button></div>`:''}
    </div>
  </div></div>`;
}
function bMatches(){
  $$('.m-card').forEach(el=>{
    el.onclick=()=>{S.chatId=+el.dataset.id;go('messages')};
    const mb=el.querySelector('[data-a="msg"]');
    if(mb)mb.onclick=e=>{e.stopPropagation();S.chatId=+el.dataset.id;go('messages')};
  });
  $$('.lk-card.blr').forEach(el=>el.onclick=openPrem);
  const mp=$('#mp'),gd=$('#gd');
  if(mp)mp.onclick=openPrem;
  if(gd)gd.onclick=()=>go('discovery');
}

/* ─ MESSAGES ─────────────────────────────────────── */
function rMsgs(){
  const contacts=[...S.matches,...USERS.slice(0,3)].filter((v,i,a)=>a.findIndex(t=>t.id===v.id)===i);
  if(!S.chatId&&contacts.length)S.chatId=contacts[0].id;
  const active=contacts.find(u=>u.id===S.chatId);
  const isPrem=S.user?.premium;
  const sidebar=contacts.map(c=>{
    const ms=S.messages[c.id]||[],last=ms[ms.length-1];
    return `<div class="c-row ${active?.id===c.id?'on':''}" data-id="${c.id}">
      <div class="c-av-wrap"><img src="${x(c.photos[0])}" alt="${x(c.name)}" class="c-av" loading="lazy"/>${c.online?'<div class="c-dot"></div>':''}</div>
      <div class="c-meta"><div class="c-nm">${x(c.name)}</div><div class="c-prev">${last?x(last.text):'Start chatting...'}</div></div>
      <div class="c-time">${last?last.time:''}</div>
    </div>`;
  }).join('');
  const bubs=(S.messages[active?.id]||[]).map(m=>`
    <div class="msg msg-${m.from}"><div class="msg-bub">${x(m.text)}</div><div class="msg-time">${m.time}</div></div>`).join('');
  const lb=!isPrem&&S.msgsLeft<=0
    ?`<div class="limit-bar">All free messages used. <button class="lnk" id="mp2">Go Premium →</button></div>`
    :(!isPrem?`<div class="limit-bar">${S.msgsLeft} free message${S.msgsLeft!==1?'s':''} left today</div>`:'');
  const main=active?`
    <div class="chat-topbar">
      <img src="${x(active.photos[0])}" alt="${x(active.name)}" class="ct-av"/>
      <div><div class="ct-nm">${x(active.name)}</div><div class="ct-st">${active.online?'🟢 Online now':'⚫ Offline'}</div></div>
      <div class="ct-acts"><button class="btn btn-ghost btn-sm">📞</button><button class="btn btn-ghost btn-sm">📹</button></div>
    </div>
    ${lb}
    <div class="chat-body" id="cb"><div class="msgs-wrap">${bubs}</div></div>
    <div class="chat-compose">
      <input class="chat-inp" id="ci" placeholder="${!isPrem&&S.msgsLeft<=0?'Upgrade to message...':'Type a message...'}" ${!isPrem&&S.msgsLeft<=0?'disabled':''}/>
      <button class="btn-send" id="bs">➤</button>
    </div>`:
  `<div class="chat-empty"><div class="chat-empty-ico">💬</div><div style="font-size:18px;font-weight:700">Select a Conversation</div></div>`;

  return `
  <div class="chat-shell">
    <div class="chat-rail" id="cr">
      <div class="rail-hdr"><div class="rail-ttl">💬 Messages</div><input class="chat-srch" placeholder="Search conversations..."/></div>
      <div class="convo-list">${sidebar}</div>
    </div>
    <div class="chat-main">${main}</div>
  </div>`;
}
function bMsgs(){
  $$('.c-row').forEach(el=>el.onclick=()=>{S.chatId=+el.dataset.id;$('#page-root').innerHTML=rMsgs();bMsgs()});
  const cb=$('#cb');if(cb)cb.scrollTop=cb.scrollHeight;
  const mp2=$('#mp2');if(mp2)mp2.onclick=openPrem;
  function send(){
    const ci=$('#ci');if(!ci||!ci.value.trim())return;
    if(!S.user?.premium&&S.msgsLeft<=0){openPrem();return}
    const id=S.chatId;if(!S.messages[id])S.messages[id]=[];
    S.messages[id].push({from:'me',text:ci.value.trim(),time:ts()});
    if(!S.user?.premium)S.msgsLeft--;
    $( '#page-root').innerHTML=rMsgs();bMsgs();
  }
  const bs=$('#bs'),ci=$('#ci');
  if(bs)bs.onclick=send;
  if(ci)ci.onkeydown=e=>{if(e.key==='Enter')send()};
}

/* ─ PROFILE ──────────────────────────────────────── */
function rProf(){
  const u=S.user;
  const slots=[0,1,2,3].map(i=>`<div class="ph-slot">${i<2?`<img src="https://randomuser.me/api/portraits/women/${44+i}.jpg" alt="photo ${i+1}"/>`:`<div class="ph-add">+</div>`}</div>`).join('');
  const setts=!u?`
    <button class="sett-row" id="s-up"><span class="sett-ico">✉️</span><div class="sett-inf"><span class="sett-lbl">Sign Up with Email</span><span class="sett-sub">Create a free HotMeet account</span></div><span class="sett-arr">›</span></button>
    <button class="sett-row" id="s-in"><span class="sett-ico">🔑</span><div class="sett-inf"><span class="sett-lbl">Log In</span><span class="sett-sub">Access your existing account</span></div><span class="sett-arr">›</span></button>`:
  `${!u.premium?`<button class="sett-row upg" id="s-pr"><span class="sett-ico">⭐</span><div class="sett-inf"><span class="sett-lbl" style="color:var(--gold-d)">Upgrade to Premium</span><span class="sett-sub">Unlimited likes, messages & more</span></div><span class="sett-arr">›</span></button>`:''}
    <button class="sett-row" id="s-nt"><span class="sett-ico">🔔</span><div class="sett-inf"><span class="sett-lbl">Notifications</span><span class="sett-sub">Manage push & email alerts</span></div><span class="sett-arr">›</span></button>
    <button class="sett-row" id="s-pv"><span class="sett-ico">🛡️</span><div class="sett-inf"><span class="sett-lbl">Privacy & Safety</span><span class="sett-sub">Control who sees your profile</span></div><span class="sett-arr">›</span></button>
    <button class="sett-row" id="s-em"><span class="sett-ico">✉️</span><div class="sett-inf"><span class="sett-lbl">Email Settings</span><span class="sett-sub">${x(u.email||'Not set')}</span></div><span class="sett-arr">›</span></button>
    <button class="sett-row dng" id="s-lo"><span class="sett-ico">🚪</span><div class="sett-inf"><span class="sett-lbl" style="color:var(--err)">Log Out</span><span class="sett-sub">Sign out of your account</span></div><span class="sett-arr">›</span></button>`;
  return `
  <div class="prof-page"><div class="container"><div class="prof-wrap">
    <div class="prof-card">
      <div class="prof-cover"><div class="prof-av-ring"><img src="https://randomuser.me/api/portraits/women/44.jpg" alt="avatar" class="prof-av"/></div></div>
      <div class="prof-body">
        <div class="prof-hdr">
          <div>
            ${u?.premium?'<div class="badge-prem" style="margin-bottom:8px">⭐ Premium Verified</div>':''}
            <div class="prof-dname">${x(u?.name||'Your Name')}</div>
            <div class="prof-loc">📍 ${x(u?.city||'—')}, ${x(u?.state||'—')} · Member since 2025</div>
          </div>
          <button class="btn btn-outline btn-sm" id="be">✏️ Edit Profile</button>
        </div>
        <p class="prof-bio" id="bs">Looking for a genuine connection. Love hiking, coffee shops, and weekend road trips 🌿</p>
        <textarea class="prof-bio-ta" id="bt">Looking for a genuine connection. Love hiking, coffee shops, and weekend road trips 🌿</textarea>
        <div style="margin-top:20px">
          <div style="font-size:14px;font-weight:700;color:var(--coal);margin-bottom:10px">📸 My Photos <span style="color:var(--g400);font-weight:400">(up to 4)</span></div>
          <div class="photos-row">${slots}</div>
        </div>
        <div class="sett-div"><div class="sett-ttl">⚙️ Account Settings</div><div class="sett-list">${setts}</div></div>
      </div>
    </div>
  </div></div></div>`;
}
function bProf(){
  let ed=false;
  const be=$('#be');
  if(be)be.onclick=()=>{
    ed=!ed;const bs=$('#bs'),bt=$('#bt');
    if(ed){bs.style.display='none';bt.style.display='block';be.textContent='✓ Save'}
    else{bs.textContent=bt.value;bs.style.display='';bt.style.display='none';be.textContent='✏️ Edit Profile';toast('Profile updated!','✅')}
  };
  const sup=$('#s-up'),sin=$('#s-in'),spr=$('#s-pr'),slo=$('#s-lo'),snt=$('#s-nt'),spv=$('#s-pv'),sem=$('#s-em');
  if(sup)sup.onclick=()=>openAuth('signup');
  if(sin)sin.onclick=()=>openAuth('login');
  if(spr)spr.onclick=openPrem;
  if(slo)slo.onclick=doLogout;
  if(snt)snt.onclick=()=>toast('Notification settings coming soon','ℹ️');
  if(spv)spv.onclick=()=>toast('Privacy settings coming soon','ℹ️');
  if(sem)sem.onclick=()=>toast('Email settings coming soon','ℹ️');
}

/* ─ AUTH MODAL ───────────────────────────────────── */
function openAuth(init='login'){
  let tab=init;
  const r=$('#modal-root');
  const sopts=US_STATES.map(s=>`<option value="${s}">${s}</option>`).join('');
  r.innerHTML=`
  <div class="mveil open" id="av">
    <div class="mbox">
      <div class="m-logo"><div class="nav-logo-icon" style="width:32px;height:32px;font-size:16px">🔥</div><span class="nav-logo-text" style="font-size:20px">HotMeet</span></div>
      <div class="auth-tabs"><button class="atab ${tab==='signup'?'on':''}" data-t="signup">Sign Up</button><button class="atab ${tab==='login'?'on':''}" data-t="login">Log In</button></div>
      <div id="af"></div>
    </div>
  </div>`;
  const av=$('#av');
  av.onclick=e=>{if(e.target===av)closeM()};
  $$('.atab',r).forEach(b=>b.onclick=()=>{tab=b.dataset.t;$$('.atab',r).forEach(t=>t.classList.toggle('on',t.dataset.t===tab));drawForm(tab)});
  function drawForm(t){
    const af=$('#af');
    if(t==='signup'){
      af.innerHTML=`
        <div class="fg2">
          <div class="fg"><label class="fl">Full Name</label><input class="fc" id="fn" placeholder="Your name"/></div>
          <div class="fg"><label class="fl">Age</label><input class="fc" id="fa" type="number" min="18" placeholder="25"/></div>
        </div>
        <div class="fg2">
          <div class="fg"><label class="fl">City</label><input class="fc" id="fct" placeholder="Miami"/></div>
          <div class="fg"><label class="fl">State</label><select class="fc" id="fst"><option value="">Select...</option>${sopts}</select></div>
        </div>
        <div class="fg"><label class="fl">Email Address</label><input class="fc" id="fe" type="email" placeholder="you@example.com"/></div>
        <div class="fg"><label class="fl">Password</label><input class="fc" id="fp" type="password" placeholder="Min. 8 characters"/></div>
        <button class="btn btn-flame btn-full btn-lg" id="as" style="margin-top:4px">🔥 Create My Account</button>
        <div class="m-foot">Already have an account? <button class="lnk" id="sw">Log In</button></div>
        <p class="m-legal">By signing up you agree to our <a href="#" class="lnk">Terms of Service</a> and <a href="#" class="lnk">Privacy Policy</a>. You must be 18+ to use HotMeet.</p>`;
    }else{
      af.innerHTML=`
        <div class="fg"><label class="fl">Email Address</label><input class="fc" id="fe" type="email" placeholder="you@example.com"/></div>
        <div class="fg"><label class="fl">Password</label><input class="fc" id="fp" type="password" placeholder="••••••••"/></div>
        <button class="btn btn-flame btn-full btn-lg" id="as" style="margin-top:4px">→ Log In</button>
        <div class="m-foot">New to HotMeet? <button class="lnk" id="sw">Sign Up Free</button></div>`;
    }
    const sw=$('#sw');if(sw)sw.onclick=()=>{tab=tab==='signup'?'login':'signup';$$('.atab',r).forEach(b=>b.classList.toggle('on',b.dataset.t===tab));drawForm(tab)};
    $('#as').onclick=()=>{
      const em=($('#fe')?.value||'').trim();
      const pw=($('#fp')?.value||'').trim();
      const nm=($('#fn')?.value||'').trim()||em.split('@')[0];
      const ct=($('#fct')?.value||'').trim();
      const st=($('#fst')?.value||'');
      if(!em||!pw){toast('Please fill in all required fields','⚠️');return}
      if(tab==='signup'){
        af.innerHTML=`
          <div class="conf-box">
            <div class="conf-ico">📧</div>
            <div class="conf-ttl">Check Your Email!</div>
            <div class="conf-sub">We sent a confirmation link to <strong>${x(em)}</strong>.<br/>Click the link to activate your HotMeet account and start matching!</div>
          </div>
          <button class="btn btn-flame btn-full btn-lg" id="cg" style="margin-top:24px">Continue to HotMeet →</button>`;
        $('#cg').onclick=()=>{S.user={name:nm,email:em,premium:false,city:ct,state:st};closeM();buildNav();go(S.page);toast(`Welcome to HotMeet, ${nm}! 🔥`,'🔥')};
      }else{
        S.user={name:nm,email:em,premium:false};closeM();buildNav();go(S.page);toast(`Welcome back, ${nm}! 🔥`,'🔥');
      }
    };
  }
  drawForm(tab);
}

/* ─ PREMIUM MODAL ────────────────────────────────── */
function openPrem(){
  const r=$('#modal-root');
  r.innerHTML=`
  <div class="mveil open" id="pv">
    <div class="mbox mbox-w">
      <div class="prem-crown">👑</div>
      <div class="prem-ttl">Unlock Unlimited Sparks</div>
      <p style="color:var(--g500);font-size:15px;margin-bottom:16px">Verify your profile & get full Premium access — completely free.</p>
      <div class="prem-price">Free<span class="prem-after">after profile ID verification</span></div>
      <ul class="prem-perks">
        <li class="perk"><span class="pchk">✓</span> Unlimited Likes every day</li>
        <li class="perk"><span class="pchk">✓</span> See everyone who liked you — unblurred</li>
        <li class="perk"><span class="pchk">✓</span> Unlimited messages to all your matches</li>
        <li class="perk"><span class="pchk">✓</span> Premium Verified badge on your profile</li>
        <li class="perk"><span class="pchk">✓</span> Priority in discovery results</li>
        <li class="perk"><span class="pchk">✓</span> Only 1 ad per day (vs 2 for free users)</li>
        <li class="perk"><span class="pchk">✓</span> Advanced search filters</li>
      </ul>
      <button class="btn btn-gold btn-full btn-xl" id="pg">⭐ Verify &amp; Go Premium — Free</button>
      <p class="prem-note">No credit card required. Verify your government-issued ID to unlock Premium.</p>
      <div style="margin-top:16px"><button class="lnk" id="pc">Maybe later</button></div>
    </div>
  </div>`;
  const pv=$('#pv');pv.onclick=e=>{if(e.target===pv)closeM()};
  $('#pc').onclick=closeM;
  $('#pg').onclick=()=>{
    if(!S.user){closeM();openAuth('signup');return}
    S.user.premium=true;S.likesLeft=999;S.msgsLeft=999;
    closeM();buildNav();go(S.page);toast('Welcome to Premium! ⭐','⭐');
  };
}

function closeM(){$('#modal-root').innerHTML=''}

/* ─ BOOT ─────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded',()=>{
  buildNav();
  buildFoot();
  $('#page-root').innerHTML=render('home');
  bind('home');
});
