// ═══════════════════════════════════════════════
//  DEFAULT BUSES DATA
// ═══════════════════════════════════════════════
const DEFAULT_BUSES = [
  {id:'B001',name:'KPN Travels [TEST ₹1]',from:'Chennai',to:'Bangalore',time:'21:00',type:'AC Sleeper',price:1,distance:346,duration:6,seats:40},
  {id:'B002',name:'SRS Travels',from:'Chennai',to:'Bangalore',time:'22:30',type:'Non-AC Sleeper',price:450,distance:346,duration:6.5,seats:48},
  {id:'B003',name:'Greenline Travels',from:'Chennai',to:'Coimbatore',time:'20:00',type:'AC Seater',price:580,distance:510,duration:9,seats:44},
  {id:'B004',name:'TNSTC Express',from:'Chennai',to:'Madurai',time:'23:00',type:'Non-AC Seater',price:350,distance:460,duration:8,seats:52},
  {id:'B005',name:'Orange Travels',from:'Bangalore',to:'Hyderabad',time:'19:30',type:'AC Sleeper',price:900,distance:568,duration:10,seats:36},
  {id:'B006',name:'VRL Travels',from:'Bangalore',to:'Mangalore',time:'22:00',type:'AC Sleeper',price:680,distance:350,duration:7,seats:40},
  {id:'B007',name:'Sugama Tourist',from:'Bangalore',to:'Mysore',time:'07:00',type:'AC Seater',price:280,distance:145,duration:3,seats:44},
  {id:'B008',name:'KSRTC Airavat',from:'Bangalore',to:'Mysore',time:'18:00',type:'AC Seater',price:300,distance:145,duration:3,seats:44},
  {id:'B009',name:'Parveen Travels',from:'Hyderabad',to:'Chennai',time:'20:00',type:'AC Sleeper',price:1100,distance:625,duration:11,seats:36},
  {id:'B010',name:'Jabbar Travels',from:'Hyderabad',to:'Bangalore',time:'21:30',type:'Non-AC Sleeper',price:550,distance:568,duration:10,seats:48},
  {id:'B011',name:'APSRTC Garuda',from:'Vijayawada',to:'Hyderabad',time:'06:00',type:'AC Seater',price:480,distance:280,duration:5,seats:40},
  {id:'B012',name:'Konduskar Travels',from:'Kochi',to:'Bangalore',time:'20:30',type:'AC Sleeper',price:1200,distance:540,duration:10,seats:36},
  {id:'B013',name:'KSRTC Kerala',from:'Kochi',to:'Trivandrum',time:'08:00',type:'Non-AC Seater',price:220,distance:210,duration:5,seats:52},
  {id:'B014',name:'Kallada Travels',from:'Kozhikode',to:'Bangalore',time:'22:00',type:'AC Sleeper',price:950,distance:420,duration:8,seats:40},
  {id:'B015',name:'Bikaner Express',from:'Madurai',to:'Chennai',time:'21:00',type:'AC Seater',price:520,distance:460,duration:8,seats:44},
  {id:'B016',name:'Thirumurugan Exp',from:'Coimbatore',to:'Chennai',time:'22:00',type:'Non-AC Sleeper',price:400,distance:510,duration:9,seats:48},
  {id:'B017',name:'Blue Fox Travels',from:'Tirupati',to:'Chennai',time:'14:00',type:'AC Seater',price:380,distance:135,duration:3,seats:44},
  {id:'B018',name:'Dolphin Travels',from:'Visakhapatnam',to:'Hyderabad',time:'19:00',type:'AC Sleeper',price:850,distance:350,duration:7,seats:36},
  {id:'B019',name:'Prasanna Travels',from:'Mangalore',to:'Bangalore',time:'23:00',type:'AC Sleeper',price:700,distance:350,duration:7,seats:40},
  {id:'B020',name:'Chartered Bus',from:'Salem',to:'Coimbatore',time:'09:00',type:'Non-AC Seater',price:180,distance:165,duration:3.5,seats:52},
  {id:'B021',name:'Eagle Travels',from:'Chennai',to:'Pondicherry',time:'07:30',type:'AC Seater',price:250,distance:162,duration:3,seats:44},
  {id:'B022',name:'Star Travels',from:'Coimbatore',to:'Bangalore',time:'21:00',type:'AC Sleeper',price:720,distance:360,duration:6.5,seats:40},
  {id:'B023',name:'Kallada Holidays',from:'Trivandrum',to:'Kochi',time:'06:00',type:'AC Seater',price:280,distance:210,duration:5,seats:44},
  {id:'B024',name:'Karthikeya Exp',from:'Tirupati',to:'Bangalore',time:'22:00',type:'AC Sleeper',price:880,distance:262,duration:5,seats:36},
  {id:'B025',name:'VKT Travels',from:'Madurai',to:'Bangalore',time:'20:00',type:'AC Sleeper',price:950,distance:484,duration:9,seats:40},
  {id:'B026',name:'Reliance Tours',from:'Kannur',to:'Bangalore',time:'21:00',type:'AC Sleeper',price:1050,distance:480,duration:9,seats:40},
  {id:'B027',name:'Annamalai Exp',from:'Trichy',to:'Chennai',time:'23:30',type:'Non-AC Seater',price:290,distance:320,duration:6,seats:52},
  {id:'B028',name:'JK Travels',from:'Mysore',to:'Chennai',time:'20:00',type:'AC Sleeper',price:900,distance:480,duration:8,seats:36},
  {id:'B029',name:'Coastal Tours',from:'Mangalore',to:'Kochi',time:'06:30',type:'AC Seater',price:480,distance:360,duration:7,seats:44},
  {id:'B030',name:'Godavari Luxury',from:'Hyderabad',to:'Vijayawada',time:'20:00',type:'AC Sleeper',price:680,distance:280,duration:5,seats:36},
];
const ADMIN_CODE='GODA@2025';
let selGender='',currentBusId=null,selectedSeats=[],busLayout=null,currentDeck='lower';
let captchaAnswer={login:null,reg:null};
let captchaTimers={login:null,reg:null};
let confirmCallback=null,chatOpen=false,isChatTyping=false;
let currentOTP=null,otpTimer=null,pendingBookingData=null;

// ─── HELPERS ─────────────────────────────
const $=id=>document.getElementById(id);
function toast(msg,ok=true){
  const t=$('toast');t.textContent='';
  const icon=document.createElement('span');icon.textContent=ok?'✅':'⚠️';
  const txt=document.createElement('span');txt.textContent=msg;
  t.appendChild(icon);t.appendChild(txt);
  t.className='toast show '+(ok?'toast-ok':'toast-err');
  clearTimeout(t._t);t._t=setTimeout(()=>{t.className='toast';},3500);
}
function showMsg(id,msg,ok=false){const el=$(id);if(!el)return;el.innerHTML=`<div class="msg ${ok?'msg-ok':'msg-err'}">${msg}</div>`;}
function uid(){return 'TKT'+Date.now().toString(36).toUpperCase();}
function fmtDate(d){return new Date(d).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});}
function strongPwd(p){return p.length>=6&&/[A-Za-z]/.test(p)&&/\d/.test(p);}
const API_BASE = window.__GT_API_BASE__ || '/api';
let apiReady = false;
let apiStatus = 'offline';
let apiHealth = null;
function getAuthToken(){return localStorage.getItem('gt_token')||'';}
function setSession(user,token){
  localStorage.setItem('gt_me',JSON.stringify(user));
  if(token)localStorage.setItem('gt_token',token);
}

function syncBadgeHtml() {
  const labels = {
    connected: 'MongoDB',
    syncing: 'Syncing',
    saved: 'Saved',
    offline: 'Offline',
    error: 'Sync issue',
  };
  const title = apiHealth?.counts
    ? `MongoDB ${apiHealth.database?.state || 'connected'}: ${apiHealth.counts.buses} buses, ${apiHealth.counts.users} users, ${apiHealth.counts.bookings} bookings`
    : 'MongoDB sync status';
  const detail = apiHealth?.counts ? `<small>${apiHealth.counts.bookings} bookings</small>` : '';
  return `<span class="sync-pill ${apiStatus}" title="${title}">${labels[apiStatus] || 'MongoDB'}${detail}</span>`;
}

function setSyncStatus(status) {
  apiStatus = status;
  const nav = $('navMenu');
  if (nav) renderNav();
}

async function apiFetch(path, options = {}) {
  const token=getAuthToken();
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
    ...options,
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.error || `API ${path} failed with ${res.status}`);
  return body;
}

async function hydrateFromApi() {
  setSyncStatus('syncing');
  try {
    apiHealth = await apiFetch('/health');
    const snapshot = await apiFetch('/snapshot');
    if (Array.isArray(snapshot.buses)) localStorage.setItem('gt_buses', JSON.stringify(snapshot.buses));
    if (snapshot.users && typeof snapshot.users === 'object') localStorage.setItem('gt_users', JSON.stringify(snapshot.users));
    if (Array.isArray(snapshot.bookings)) localStorage.setItem('gt_bookings', JSON.stringify(snapshot.bookings));
    apiReady = true;
    setSyncStatus('connected');
  } catch (err) {
    apiReady = false;
    apiHealth = null;
    setSyncStatus('offline');
    console.warn('Mongo API unavailable; using browser cache.', err);
  }
}

async function refreshApiHealth() {
  if (!apiReady) return;
  try {
    apiHealth = await apiFetch('/health');
    renderNav();
  } catch (err) {
    console.warn('Health check failed', err);
  }
}

function persistToApi(collection, data) {
  if (!apiReady) return;
  setSyncStatus('syncing');
  apiFetch(`/${collection}/sync`, { method: 'PUT', body: JSON.stringify({ data }) })
    .then(() => {
      setSyncStatus('saved');
      refreshApiHealth();
    })
    .catch(err => {
      setSyncStatus('error');
      toast(`Mongo sync failed for ${collection}`, false);
      console.warn(`Failed to sync ${collection}`, err);
    });
}

async function checkUtrOnServer(utr) {
  if (!apiReady || !utr) return null;
  try {
    return await apiFetch(`/payments/utr/${encodeURIComponent(utr)}`);
  } catch (err) {
    console.warn('UTR check failed', err);
    return null;
  }
}
async function registerUserOnServer(user) {
  if (!apiReady) return null;
  return apiFetch('/auth/register', { method: 'POST', body: JSON.stringify({ data: user }) });
}
async function loginUserOnServer(id, password) {
  if (!apiReady) return null;
  return apiFetch('/auth/login', { method: 'POST', body: JSON.stringify({ id, password }) });
}
async function loginAdminOnServer(password, code) {
  if (!apiReady) return null;
  return apiFetch('/auth/admin-login', { method: 'POST', body: JSON.stringify({ password, code }) });
}
async function createBookingOnServer(booking) {
  if (!apiReady) return null;
  return apiFetch('/bookings', { method: 'POST', body: JSON.stringify({ data: booking }) });
}
async function updateBookingStatusOnServer(id, status) {
  if (!apiReady) return null;
  return apiFetch(`/bookings/${encodeURIComponent(id)}/status`, { method: 'PATCH', body: JSON.stringify({ status }) });
}
function getBuses(){return JSON.parse(localStorage.getItem('gt_buses')||'[]');}
function saveBuses(b){localStorage.setItem('gt_buses',JSON.stringify(b));persistToApi('buses', b);}
function getUsers(){return JSON.parse(localStorage.getItem('gt_users')||'{}');}
function saveUsers(u){localStorage.setItem('gt_users',JSON.stringify(u));persistToApi('users', u);}
function getAllBookings(){return JSON.parse(localStorage.getItem('gt_bookings')||'[]');}
function saveAllBookings(b){localStorage.setItem('gt_bookings',JSON.stringify(b));persistToApi('bookings', b);}
function currentUser(){return JSON.parse(localStorage.getItem('gt_me')||'null');}
function polishInterfaceCopy(){
  const setText=(selector,text)=>{const el=document.querySelector(selector);if(el)el.textContent=text;};
  setText('.nav-logo-text small','Reliable routes across South India');
  setText('.hero-badge','Live routes, secure seats, simple booking');
  setText('.hero-title','Reserve your bus seat with confidence');
  setText('.hero-sub','Search trusted operators, pick your seat, and keep every ticket in one clean dashboard.');
  setText('#busListTitle','Available buses today');
  setText('#bodyLogin .auth-title','Welcome back');
  setText('#bodyLogin .auth-sub','Sign in to manage tickets, payments, and profile details.');
  setText('#bodyRegister .auth-title','Create your account');
  setText('#bodyRegister .auth-sub','Save passenger details and book faster next time.');
  setText('.auth-logo-name','Godavari Travels');
  const searchBtn=document.querySelector('.btn-search-main');
  if(searchBtn)searchBtn.textContent='Search buses';
  const loginBtn=document.querySelector('#bodyLogin .btn-auth-submit');
  if(loginBtn)loginBtn.textContent='Login';
  const registerBtn=document.querySelector('#bodyRegister .btn-auth-submit');
  if(registerBtn)registerBtn.textContent='Create account';
  if(!document.querySelector('.whatsapp-fab')){
    const link=document.createElement('a');
    link.className='whatsapp-fab';
    link.href='https://wa.me/917396023506';
    link.target='_blank';
    link.rel='noopener noreferrer';
    link.setAttribute('aria-label','Chat on WhatsApp');
    link.title='Chat on WhatsApp';
    link.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.02 3.2A12.74 12.74 0 0 0 5.03 22.4L3.4 28.8l6.55-1.55A12.73 12.73 0 1 0 16.02 3.2Zm0 2.3a10.43 10.43 0 1 1-5.3 19.4l-.43-.25-3.77.9.94-3.66-.28-.45A10.43 10.43 0 0 1 16.02 5.5Zm-4.04 5.46c-.23 0-.6.08-.91.43-.31.34-1.2 1.17-1.2 2.86 0 1.68 1.23 3.31 1.4 3.54.17.23 2.37 3.8 5.87 5.18 2.91 1.15 3.5.92 4.13.86.64-.06 2.05-.84 2.34-1.65.29-.8.29-1.5.2-1.64-.08-.14-.31-.23-.65-.4-.34-.17-2.05-1.01-2.36-1.12-.32-.12-.55-.17-.78.17-.23.34-.9 1.12-1.1 1.35-.2.23-.4.26-.74.09-.34-.17-1.44-.53-2.75-1.7-1.02-.9-1.7-2.02-1.9-2.36-.2-.34-.02-.52.15-.69.15-.15.34-.4.51-.6.17-.2.23-.34.34-.57.12-.23.06-.43-.03-.6-.08-.17-.78-1.88-1.07-2.57-.28-.67-.57-.58-.78-.59h-.67Z"/></svg>';
    document.body.appendChild(link);
  }
}

// ─── INIT ────────────────────────────────
window.addEventListener('load',async()=>{
  polishInterfaceCopy();
  await hydrateFromApi();
  // Always re-seed B001 with test price
  if(!localStorage.getItem('gt_buses')){saveBuses(DEFAULT_BUSES);}
  else{
    const saved=getBuses(),ids=saved.map(b=>b.id);
    const merged=[...saved.filter(b=>b.id!=='B001'),...DEFAULT_BUSES.filter(b=>!ids.includes(b.id)||b.id==='B001')];
    saveBuses(merged);
  }
  setTimeout(()=>{$('loader').style.opacity='0';$('loader').style.transform='scale(1.05)';setTimeout(()=>$('loader').style.display='none',700);},2400);
  populateCities();
  renderBuses(getBuses());
  renderNav();
  genCaptcha('login');
  genCaptcha('reg');
  const today=new Date().toISOString().split('T')[0];
  $('depDate').value=today;$('depDate').min=today;
  showPage('homePage');
  initChat();
  // Show admin code field only when liId === 'admin'
  $('liId').addEventListener('input',function(){
    $('adminCodeSection').style.display=this.value.toLowerCase()==='admin'?'block':'none';
  });
});

// ─── PAGES ───────────────────────────────
function gotoPage(pg){
  const u=currentUser();
  if((pg==='ticketsPage'||pg==='adminPage'||pg==='profilePage')&&!u){showPage('authPage');return;}
  if(pg==='adminPage'&&u&&!u.isAdmin){showPage('homePage');return;}
  showPage(pg);
  if(pg==='ticketsPage')renderTickets();
  if(pg==='adminPage')renderAdmin();
  if(pg==='profilePage')renderProfile();
}
function showPage(pg){
  document.querySelectorAll('.page').forEach(p=>{p.classList.remove('active');p.style.display='none';});
  const el=$(pg);if(!el)return;
  el.classList.add('active');
  el.style.display=(pg==='authPage')?'flex':'block';
  window.scrollTo(0,0);
}
function renderNav(){
  const u=currentUser();
  const nm=$('navMenu');
  if(!u){
    nm.innerHTML=`${syncBadgeHtml()}<button class="nav-btn nav-btn-ghost" onclick="gotoPage('authPage')">Login</button><button class="nav-btn nav-btn-gold" onclick="gotoPage('authPage')">Sign Up</button>`;
  } else if(u.isAdmin){
    nm.innerHTML=`${syncBadgeHtml()}<button class="nav-btn nav-btn-ghost" onclick="gotoPage('adminPage')">Admin</button><span class="nav-welcome">Hi, Admin</span><button class="nav-btn nav-btn-ghost" onclick="doLogout()">Logout</button>`;
  } else {
    const avatarHtml=u.photo
      ?`<img src="${u.photo}" style="width:32px;height:32px;border-radius:50%;object-fit:cover;border:2px solid var(--gold);cursor:pointer" onclick="gotoPage('profilePage')" title="My Profile">`
      :`<div onclick="gotoPage('profilePage')" style="width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,var(--gold),var(--teal));display:flex;align-items:center;justify-content:center;font-size:14px;cursor:pointer;border:2px solid var(--gold);flex-shrink:0" title="My Profile">${u.name.charAt(0).toUpperCase()}</div>`;
    nm.innerHTML=`${syncBadgeHtml()}<button class="nav-btn nav-btn-ghost" onclick="gotoPage('ticketsPage')">My Tickets</button><button class="nav-btn nav-btn-ghost" onclick="gotoPage('profilePage')">Profile</button><span class="nav-welcome">Hi, ${u.name.split(' ')[0]}</span>${avatarHtml}<button class="nav-btn nav-btn-ghost" onclick="doLogout()">Logout</button>`;
  }
}

// ─── CITIES ─────────────────────────────
function populateCities(){
  const buses=getBuses();
  const all=[...new Set([...buses.map(b=>b.from),...buses.map(b=>b.to)])].sort();
  $('fromCity').innerHTML='<option value="">Select departure city</option>'+all.map(c=>`<option>${c}</option>`).join('');
  $('toCity').innerHTML='<option value="">Select destination</option>'+[...new Set(buses.map(b=>b.to))].sort().map(c=>`<option>${c}</option>`).join('');
}
function updateToCities(){
  const from=$('fromCity').value,buses=getBuses();
  const dests=[...new Set(buses.filter(b=>b.from===from).map(b=>b.to))].sort();
  $('toCity').innerHTML='<option value="">Select destination</option>'+dests.map(c=>`<option>${c}</option>`).join('');
}
function swapCities(){
  const f=$('fromCity').value,t=$('toCity').value;
  $('fromCity').value=t;updateToCities();$('toCity').value=f;
}

// ─── SEARCH & BUS RENDER ─────────────────
function doSearch(){
  const from=$('fromCity').value,to=$('toCity').value;
  if(!from||!to){toast('Select From and To cities',false);return;}
  if(from===to){toast('From and To cannot be same',false);return;}
  const buses=getBuses().filter(b=>b.from===from&&b.to===to);
  $('busListTitle').innerHTML=buses.length?`🚌 <span>${buses.length} Bus${buses.length>1?'es':''}</span> — ${from} → ${to}`:`🔍 No buses found`;
  renderBuses(buses);
  $('busesGrid').scrollIntoView({behavior:'smooth',block:'start'});
}
function filterBuses(type,el){
  document.querySelectorAll('.filter-tab').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
  const buses=getBuses();
  const filtered=type==='all'?buses:buses.filter(b=>b.type.toLowerCase().includes(type.toLowerCase()));
  renderBuses(filtered);
}
function renderBuses(buses){
  const grid=$('busesGrid');
  if(!buses.length){
    grid.innerHTML=`<div class="empty-state"><div class="empty-icon">🔍</div><div style="font-size:18px;font-weight:600;color:var(--text2);margin-bottom:8px">No buses found</div><div>Try a different route or date</div></div>`;return;
  }
  const bookedMap=getAllBookings().filter(b=>b.status==='Active').reduce((a,b)=>{a[b.busId]=(a[b.busId]||0)+b.seats.length;return a;},{});
  grid.innerHTML=buses.map((b,i)=>{
    const taken=bookedMap[b.id]||0,avail=b.seats-taken,pct=Math.round((avail/b.seats)*100);
    const isSleeper=b.type.toLowerCase().includes('sleeper');
    const isAC=b.type.toLowerCase().includes('ac');
    const typeClass=isAC&&isSleeper?'bc-type-ac':isSleeper?'bc-type-sl':isAC?'bc-type-sv':'bc-type-nac';
    const fillColor=pct>60?'linear-gradient(90deg,var(--green),var(--teal))':pct>25?'linear-gradient(90deg,var(--gold),orange)':'linear-gradient(90deg,var(--red),var(--pink))';
    return `<div class="bus-card" style="animation-delay:${i*50}ms">
      <div class="bc-main">
        <div>
          <div class="bc-route">
            <span class="bc-city">${b.from}</span>
            <div class="bc-route-arrow">
              <div class="bc-arrow-line"></div>
              <div class="bc-duration-badge">${b.duration}h</div>
            </div>
            <span class="bc-city">${b.to}</span>
          </div>
          <div class="bc-meta">
            <div class="bc-chip">🕐 ${b.time}</div>
            <div class="bc-chip">📍 ${b.distance}km</div>
            <div class="bc-chip">🚌 ${b.name}</div>
          </div>
        </div>
        <div class="bc-price-col">
          <div class="bc-price"><span class="bc-price-symbol">₹</span><span class="bc-price-amount">${Number(b.price).toLocaleString('en-IN')}</span></div>
          <div class="bc-price-label">per seat</div>
          <div class="bc-type-badge ${typeClass}">${b.type}</div>
        </div>
      </div>
      <div class="bc-footer">
        <div class="bc-seats-wrap">
          <div class="bc-seats-label"><span>Seat availability</span><span class="avail-count">${avail} available</span></div>
          <div class="bc-bar"><div class="bc-bar-fill" style="width:${pct}%;background:${fillColor}"></div></div>
        </div>
        ${avail>0?`<button class="btn-book" onclick="openSeatModal('${b.id}')">Select Seats →</button>`:`<button class="btn-book" disabled>Sold Out</button>`}
      </div>
    </div>`;
  }).join('');
}

// ═══════════════════════════════════════════════
//  3D SEAT SELECTOR
// ═══════════════════════════════════════════════
function buildLayout(bus,bookedMap){
  const isSleeper=bus.type.toLowerCase().includes('sleeper');
  const total=bus.seats||40,perDeck=Math.ceil(total/2);
  function makeSeats(start,count){
    return Array.from({length:count},(_,i)=>{const n=start+i;return{num:n,booked:bookedMap[n]||null,isSleeper};});
  }
  return{isSleeper,lowerSeats:makeSeats(1,perDeck),upperSeats:makeSeats(perDeck+1,total-perDeck)};
}
function getAdjacentSeats(seatNum,deckSeats,isSleeper){
  const cols=isSleeper?2:3;
  const idx=deckSeats.findIndex(s=>s.num===seatNum);if(idx===-1)return[];
  const row=Math.floor(idx/cols),col=idx%cols;
  return deckSeats.slice(row*cols,row*cols+cols).filter(s=>s.num!==seatNum);
}
function isGenderLocked(seatNum,deckSeats,isSleeper){
  if(selectedSeats.includes(seatNum))return false;
  const u=currentUser();const myGender=u?.gender||'';
  const adj=getAdjacentSeats(seatNum,deckSeats,isSleeper);
  for(const a of adj){
    if(a.booked&&a.booked!=='Other'){
      if(myGender==='Male'&&a.booked==='Female')return true;
      if(myGender==='Female'&&a.booked==='Male')return true;
    }
  }
  return false;
}
function openSeatModal(busId){
  const u=currentUser();
  if(!u){toast('Please login to book tickets',false);gotoPage('authPage');return;}
  if(u.blocked){toast('Your account is blocked. Contact support.',false);return;}
  const bus=getBuses().find(b=>b.id===busId);if(!bus)return;
  currentBusId=busId;selectedSeats=[];currentDeck='lower';
  $('seatModalTitle').textContent=`${bus.from} → ${bus.to}`;
  $('seatModalSub').textContent=`${bus.name} · ${bus.type} · ₹${bus.price}/seat`;
  const bookedMap={};
  getAllBookings().filter(b=>b.busId===busId&&b.status==='Active').flatMap(b=>b.seats).forEach(s=>{bookedMap[s.num]=s.gender||'Other';});
  busLayout=buildLayout(bus,bookedMap);
  renderDeck();updateSelSummary();
  $('seatModal').classList.add('open');
}
function closeSeatModal(){$('seatModal').classList.remove('open');selectedSeats=[];currentBusId=null;busLayout=null;}
function switchDeck(deck){
  currentDeck=deck;
  $('tabLower').classList.toggle('active',deck==='lower');
  $('tabUpper').classList.toggle('active',deck==='upper');
  renderDeck();
}
function renderDeck(){
  if(!busLayout)return;
  const deck=currentDeck==='lower'?busLayout.lowerSeats:busLayout.upperSeats;
  const isSleeper=busLayout.isSleeper;
  const cols=isSleeper?2:3;
  $('deckLabel').textContent=`${currentDeck==='lower'?'🔽 Lower':'🔼 Upper'} Deck — ${isSleeper?'Sleeper Berths':'Seater Configuration'}`;
  const rows=[];
  for(let i=0;i<deck.length;i+=cols)rows.push(deck.slice(i,i+cols));
  $('seatRows').innerHTML=rows.map((row,ri)=>{
    const cells=row.map(seat=>{
      const isSel=selectedSeats.includes(seat.num);
      const locked=!seat.booked&&!isSel&&isGenderLocked(seat.num,deck,isSleeper);
      let cls='',icon='',title='';
      if(isSel){cls='s-sel';icon=isSleeper?'🛏️':'💺';title=`Seat ${seat.num} — Selected`;}
      else if(seat.booked==='Male'){cls='s-taken-m';icon='👨';title=`Seat ${seat.num} — Booked (Male)`;}
      else if(seat.booked==='Female'){cls='s-taken-f';icon='👩';title=`Seat ${seat.num} — Booked (Female)`;}
      else if(seat.booked){cls='s-taken';icon='🧑';title=`Seat ${seat.num} — Booked`;}
      else if(locked){cls='s-locked';icon='🚫';title=`Seat ${seat.num} — Gender locked`;}
      else{cls='s-avail';icon=isSleeper?'🛏️':'💺';title=`Seat ${seat.num} — Available`;}
      const disabled=!!(seat.booked||locked)&&!isSel;
      const cellClass=isSleeper?'seat-cell sleeper-berth':'seat-cell';
      return `<div class="${cellClass}">
        <button class="seat-btn ${cls}" onclick="toggleSeat(${seat.num})" title="${title}" ${disabled?'disabled':''}>
          <span class="seat-icon">${icon}</span>
          <span class="seat-num">${seat.num}</span>
        </button></div>`;
    });
    let rowHtml='';
    if(!isSleeper){
      rowHtml=`${cells[0]||''}${cells[1]||''}<div class="aisle-gap"><div class="aisle-line"></div></div>${cells[2]||''}`;
    }else{
      rowHtml=`${cells[0]||''}<div class="aisle-gap"><div class="aisle-line"></div></div>${cells[1]||''}`;
    }
    return `<div class="seat-row"><div class="row-num">${ri+1}</div>${rowHtml}</div>`;
  }).join('');
}
function toggleSeat(num){
  const deck=currentDeck==='lower'?busLayout.lowerSeats:busLayout.upperSeats;
  const seat=deck.find(s=>s.num===num);if(!seat||seat.booked)return;
  const maxSeats=parseInt($('paxCount').value)||1;
  if(selectedSeats.includes(num)){selectedSeats=selectedSeats.filter(s=>s!==num);}
  else{if(selectedSeats.length>=maxSeats){toast(`Max ${maxSeats} seat(s) for your search`,false);return;}selectedSeats.push(num);}
  renderDeck();updateSelSummary();renderPassengerForms();
}
function updateSelSummary(){
  const n=selectedSeats.length,bus=getBuses().find(b=>b.id===currentBusId),total=bus?bus.price*n:0;
  $('selCount').textContent=`${n} seat(s) selected`;
  $('selTotal').textContent=`₹${total.toLocaleString('en-IN')}`;
}
function renderPassengerForms(){
  const pf=$('passengerForms');
  if(!selectedSeats.length){pf.innerHTML='';return;}
  const u=currentUser();
  pf.innerHTML=`<div style="font-size:11px;font-weight:700;color:var(--text3);text-transform:uppercase;letter-spacing:1px;margin-bottom:10px">Passenger Details</div>`+
    selectedSeats.map((s,i)=>{
      const deck=s<=(busLayout.lowerSeats.at(-1)?.num||0)?'Lower':'Upper';
      // Auto-fill first passenger from profile
      const autoName=i===0&&u?u.name:'';
      const autoAge=i===0&&u?u.age||'':'';
      const autoGender=i===0&&u?u.gender||'':'';
      const autoId=i===0&&u?u.aadhaar||'':'';
      const isAuto=i===0&&u&&autoName;
      return `<div class="passenger-form-card ${isAuto?'autofilled':''}">
        <div class="passenger-form-title" style="display:flex;align-items:center;justify-content:space-between">
          <span>💺 Seat ${s} (${deck}) — Passenger ${i+1}</span>
          ${isAuto?`<span style="font-size:10px;background:rgba(0,212,170,0.1);color:var(--teal);padding:3px 8px;border-radius:5px;border:1px solid rgba(0,212,170,0.2)">✨ Auto-filled from profile</span>`:''}
        </div>
        <div class="pf-grid">
          <input class="pf-input" id="pf-name-${s}" placeholder="Full Name *" value="${autoName}">
          <input class="pf-input" id="pf-age-${s}" type="number" placeholder="Age" min="1" max="120" value="${autoAge}">
          <select class="pf-input" id="pf-gender-${s}" onchange="renderDeck()">
            <option value="">Select Gender *</option>
            <option value="Male" ${autoGender==='Male'?'selected':''}>👨 Male</option>
            <option value="Female" ${autoGender==='Female'?'selected':''}>👩 Female</option>
            <option value="Other" ${autoGender==='Other'?'selected':''}>🧑 Other</option>
          </select>
          <input class="pf-input" id="pf-id-${s}" placeholder="Aadhaar / ID (optional)" value="${autoId}">
        </div>
      </div>`;
    }).join('');
  // Re-render deck to apply gender locks from auto-fill
  if(u&&u.gender)setTimeout(renderDeck,50);
}

// ═══════════════════════════════════════════════
//  PAYMENT + QR + OTP
// ═══════════════════════════════════════════════
function proceedToPayment(){
  if(!selectedSeats.length){toast('Select at least one seat',false);return;}
  const bus=getBuses().find(b=>b.id===currentBusId);
  for(const s of selectedSeats){
    const name=$(`pf-name-${s}`)?.value?.trim(),gender=$(`pf-gender-${s}`)?.value;
    if(!name){toast(`Enter passenger name for Seat ${s}`,false);return;}
    if(!gender){toast(`Select gender for Seat ${s}`,false);return;}
  }
  // Gender adjacency check
  for(const s of selectedSeats){
    const gender=$(`pf-gender-${s}`).value;
    const deck=s<=(busLayout.lowerSeats.at(-1)?.num||0)?busLayout.lowerSeats:busLayout.upperSeats;
    const adj=getAdjacentSeats(s,deck,busLayout.isSleeper);
    for(const a of adj){
      if(a.booked&&a.booked!=='Other'&&gender!=='Other'){
        if((gender==='Male'&&a.booked==='Female')||(gender==='Female'&&a.booked==='Male')){
          toast(`Seat ${s}: Cannot sit adjacent to ${a.booked} passenger`,false);return;
        }
      }
    }
  }
  // Build pending booking
  const u=currentUser();
  const passengers=selectedSeats.map(s=>({
    num:s,name:$(`pf-name-${s}`).value.trim(),age:$(`pf-age-${s}`).value||'N/A',
    gender:$(`pf-gender-${s}`).value,idNum:$(`pf-id-${s}`).value||'N/A',
    deck:s<=(busLayout.lowerSeats.at(-1)?.num||0)?'Lower':'Upper',
  }));
  pendingBookingData={busId:currentBusId,busName:bus.name,from:bus.from,to:bus.to,
    date:$('depDate').value,time:bus.time,type:bus.type,seats:passengers,
    total:bus.price*selectedSeats.length,pricePerSeat:bus.price,
    userId:u.email,userName:u.name,status:'Active',bookedAt:new Date().toISOString()};
  openPaymentModal(pendingBookingData.total);
}
function openPaymentModal(amount){
  $('paymentAmountDisplay').textContent=`₹${amount.toLocaleString('en-IN')}`;
  // Reset UTR input
  const utrEl=$('utrInput');
  if(utrEl){
    utrEl.value='';
    utrEl.style.borderColor='rgba(0,212,170,0.25)';
    utrEl.style.background='var(--bg2)';
    utrEl.style.animation='';
  }
  const errDiv=$('utrError');
  if(errDiv) errDiv.style.display='none';
  // Generate QR code
  $('qrCodeCanvas').innerHTML='';
  const ref='GT'+Date.now();
  const upiLink=`upi://pay?pa=krishnakalyanallampalli-1@oksbi&pn=GodavariTravels&am=${amount}&cu=INR&tn=BusTicket&mc=5411&tr=${ref}`;
  // GPay specific intent link (Android) + fallback
  const gPayLink=`intent://pay?pa=krishnakalyanallampalli-1@oksbi&pn=GodavariTravels&am=${amount}&cu=INR&tn=BusTicket&tr=${ref}#Intent;scheme=upi;package=com.google.android.apps.nbu.paisa.user;end`;
  // Store link on QR box for click handler
  const qrBox=$('qrClickable');
  if(qrBox){
    qrBox.dataset.upi=upiLink;
    qrBox.dataset.gpay=gPayLink;
    qrBox.dataset.amount=amount;
  }
  new QRCode($('qrCodeCanvas'),{text:upiLink,width:140,height:140,colorDark:'#0c1120',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.H});
  $('paymentModal').classList.add('open');
}
function openGPay(el){
  const upiLink=el.dataset.upi;
  const gPayLink=el.dataset.gpay;
  const amount=el.dataset.amount;
  if(!upiLink){toast('Payment not ready yet',false);return;}

  // Ripple animation on QR box
  const box=$('qrClickable');
  const ripple=document.createElement('div');
  ripple.className='qr-ripple';
  ripple.style.left='50%';ripple.style.top='50%';
  ripple.style.transform='translate(-50%,-50%) scale(0)';
  box.appendChild(ripple);
  setTimeout(()=>ripple.remove(),700);

  // Detect device
  const isAndroid=/android/i.test(navigator.userAgent);
  const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent);
  const isMobile=isAndroid||isIOS;

  if(isMobile){
    // Try GPay deep link first (Android), then fallback to UPI
    if(isAndroid){
      // Try to open GPay directly via intent
      window.location.href=gPayLink;
      // Fallback after 1.5s if GPay not installed
      setTimeout(()=>{
        // If page is still visible, GPay didn't open — try generic UPI
        window.location.href=upiLink;
      },1500);
    } else {
      // iOS — open UPI link (works with GPay, PhonePe etc)
      window.location.href=upiLink;
    }
    toast('Opening Google Pay… 📲');
  } else {
    // Desktop — can't open app, show helpful message
    toast('📱 Scan QR with your phone\'s GPay to pay',true);
    // Optionally open GPay web (if user is logged in on desktop)
    // Show a subtle popup with the UPI ID
    const popup=document.createElement('div');
    popup.style.cssText=`position:fixed;bottom:80px;left:50%;transform:translateX(-50%);background:var(--bg3);border:1px solid rgba(66,133,244,0.3);border-radius:14px;padding:16px 22px;font-size:13px;color:var(--text2);z-index:9999;box-shadow:0 8px 32px rgba(0,0,0,0.5);text-align:center;animation:fadeUp .3s ease;max-width:320px;width:90%`;
    popup.innerHTML=`<div style="font-size:18px;margin-bottom:6px">💻 On Desktop?</div><div>Open <strong style="color:#4285f4">Google Pay</strong> on your phone and scan the QR code, or pay to UPI ID:<br><strong style="color:var(--gold);font-size:14px;letter-spacing:.5px">krishnakalyanallampalli-1@oksbi</strong><br><span style="font-size:12px;color:var(--text3);margin-top:4px;display:block">Amount: ₹${parseInt(amount).toLocaleString('en-IN')}</span></div>`;
    document.body.appendChild(popup);
    setTimeout(()=>{popup.style.opacity='0';popup.style.transform='translateX(-50%) translateY(10px)';setTimeout(()=>popup.remove(),400);},4000);
  }
}

function closePaymentModal(){
  $('paymentModal').classList.remove('open');
}
function onUtrInput(el){
  const val=el.value.trim();
  const errDiv=$('utrError');
  // Reset styles
  el.style.borderColor=val.length>5?'rgba(0,212,170,0.6)':'rgba(0,212,170,0.25)';
  el.style.background=val.length>5?'rgba(0,212,170,0.03)':'var(--bg2)';
  errDiv.style.display='none';
  if(val.length<4)return;
  // Live duplicate check
  const dup=getAllBookings().find(b=>b.utr&&b.utr.toLowerCase()===val.toLowerCase());
  if(dup){
    el.style.borderColor='rgba(255,82,82,0.7)';
    el.style.background='rgba(255,82,82,0.04)';
    $('utrErrorMsg').textContent=`Already used for Ticket ${dup.id} (${dup.from}→${dup.to}, ${dup.userName})`;
    errDiv.style.display='flex';
  }
}
async function verifyPayment(){
  const utrEl=$('utrInput');
  const utr=utrEl?utrEl.value.trim():'';
  const errDiv=$('utrError');

  // Empty check
  if(!utr){
    toast('Please enter your Transaction ID / UTR number',false);
    if(utrEl)utrEl.focus();
    return;
  }
  // Length check
  if(utr.length<6){
    toast('Transaction ID looks too short — please check',false);
    if(utrEl)utrEl.focus();
    return;
  }
  // Duplicate check
  const duplicate=getAllBookings().find(b=>b.utr&&b.utr.toLowerCase()===utr.toLowerCase());
  if(duplicate){
    utrEl.style.borderColor='rgba(255,82,82,0.7)';
    utrEl.style.background='rgba(255,82,82,0.04)';
    $('utrErrorMsg').textContent=`This Transaction ID is already used for Ticket ${duplicate.id} (${duplicate.from}→${duplicate.to}, ${duplicate.userName})`;
    errDiv.style.display='flex';
    utrEl.style.animation='utrShake .4s ease';
    setTimeout(()=>{utrEl.style.animation='';},450);
    toast('❌ Duplicate Transaction ID detected!',false);
    return;
  }
  const serverDuplicate=await checkUtrOnServer(utr);
  if(serverDuplicate?.exists){
    utrEl.style.borderColor='rgba(255,82,82,0.7)';
    utrEl.style.background='rgba(255,82,82,0.04)';
    $('utrErrorMsg').textContent=`MongoDB already has this Transaction ID for Ticket ${serverDuplicate.ticketId}${serverDuplicate.route?` (${serverDuplicate.route})`:''}`;
    errDiv.style.display='flex';
    utrEl.style.animation='utrShake .4s ease';
    setTimeout(()=>{utrEl.style.animation='';},450);
    toast('❌ Duplicate Transaction ID found in MongoDB!',false);
    return;
  }

  // All good
  errDiv.style.display='none';
  if(pendingBookingData) pendingBookingData.utr=utr;
  closePaymentModal();
  confirmBooking();
}
async function confirmBooking(){
  if(!pendingBookingData)return;
  const booking={...pendingBookingData,id:uid(),utr:pendingBookingData.utr||'N/A',status:'PendingApproval'};
  try{
    await createBookingOnServer(booking);
  }catch(err){
    toast(err.message||'MongoDB could not save this ticket',false);
    console.warn('Booking API failed',err);
    return;
  }
  const allB=getAllBookings();
  allB.push(booking);
  if(apiReady)localStorage.setItem('gt_bookings',JSON.stringify(allB));
  else saveAllBookings(allB);
  const users=getUsers();
  if(users[booking.userId]){
    users[booking.userId].bookings=(users[booking.userId].bookings||[]);
    users[booking.userId].bookings.push(booking.id);
    if(apiReady)localStorage.setItem('gt_users',JSON.stringify(users));
    else saveUsers(users);
    localStorage.setItem('gt_me',JSON.stringify(users[booking.userId]));
  }
  refreshApiHealth();
  closeSeatModal();
  renderBuses(getBuses());
  pendingBookingData=null;
  $('successText').textContent=`Payment submitted! Seats: ${booking.seats.map(s=>s.num).join(', ')} · Total: ₹${booking.total.toLocaleString('en-IN')} · Awaiting admin approval.`;
  $('successModal').classList.add('open');
}
function closeSuccessAndGo(){
  $('successModal').classList.remove('open');
  showPage('ticketsPage');renderTickets();
}

// ─── MY TICKETS ─────────────────────────
function renderTickets(){
  const u=currentUser();
  const allB=getAllBookings().filter(b=>b.userId===u.email);
  const list=$('ticketsList');
  if(!allB.length){list.innerHTML=`<div class="empty-state"><div class="empty-icon">🎟</div><div style="font-size:18px;font-weight:600;margin-bottom:8px">No Tickets Yet</div><div>Book a bus to see your tickets here</div><button class="btn-book" style="margin-top:20px" onclick="gotoPage('homePage')">Browse Buses</button></div>`;return;}
  list.innerHTML=[...allB].reverse().map(b=>{
    const isPending=b.status==='PendingApproval';
    const isActive=b.status==='Active';
    const isCancelled=b.status==='Cancelled';
    const badgeClass=isPending?'badge-pending-pay':isActive?'badge-active':'badge-cancelled';
    const badgeLabel=isPending?'⏳ Awaiting Approval':isActive?'✅ Active':'❌ Cancelled';
    const statusClass=isPending?'ticket-pending':isActive?'ticket-active':'ticket-cancelled';
    return `<div class="ticket-3d-wrap">
    <div class="ticket-card-inner">
    <div class="ticket-card ${statusClass}" style="${isPending?'border-color:rgba(245,166,35,0.2);':''}">
      <div class="tc-top">
        <div><div class="tc-route">${b.from}<span class="arr">→</span>${b.to}</div><div style="font-size:13px;color:var(--text3);margin-top:4px">${b.busName} · ${b.type}</div></div>
        <div class="tc-badge ${badgeClass}">${badgeLabel}</div>
      </div>
      <div class="tc-info">
        <div class="tc-info-item"><strong>${fmtDate(b.date)}</strong>Date</div>
        <div class="tc-info-item"><strong>${b.time}</strong>Departure</div>
        <div class="tc-info-item"><strong>${b.seats.length} seat(s)</strong>Seats: ${b.seats.map(s=>s.num).join(', ')}</div>
        <div class="tc-info-item"><strong>₹${b.total.toLocaleString('en-IN')}</strong>Total Paid</div>
        <div class="tc-info-item"><strong style="font-family:'Syne',sans-serif;font-size:12px;color:var(--teal)">${b.id}</strong>Ticket ID</div>
      </div>
      ${isPending?`<div class="awaiting-box">
        <div class="awaiting-spinner"></div>
        <div class="awaiting-title">Waiting for Admin Approval</div>
        <div class="awaiting-sub">Your payment (UTR: <strong style="color:var(--gold)">${b.utr}</strong>) is being verified.<br>Your ticket will be confirmed once admin approves.</div>
      </div>`:''}
      <div class="tc-actions" style="margin-top:12px">
        ${isActive?`<button class="btn-sm btn-pdf" onclick="downloadPDF('${b.id}')">📄 Download PDF</button>`:''}
        ${isActive?`<button class="btn-sm btn-cancel-ticket" onclick="cancelTicket('${b.id}')">✕ Cancel</button>`:''}
        ${isPending?`<button class="btn-sm" style="background:rgba(245,166,35,0.08);color:var(--gold);border:1px solid rgba(245,166,35,0.2);cursor:default">🔒 PDF available after approval</button>`:''}
      </div>
    </div>
    </div></div>`;
  }).join('');
}
function cancelTicket(id){
  showConfirm('⚠️','Cancel this Ticket?',`Ticket ${id} will be cancelled. Refund processed in 3-5 days.`,()=>{
    const allB=getAllBookings();const idx=allB.findIndex(b=>b.id===id);
    if(idx>-1){allB[idx].status='Cancelled';allB[idx].cancelledAt=new Date().toISOString();}
    updateBookingStatusOnServer(id,'Cancelled').catch(err=>console.warn('Status API failed',err));
    saveAllBookings(allB);renderTickets();renderBuses(getBuses());toast('Ticket cancelled. Refund initiated.');
  });
}

// ─── PDF ─────────────────────────────────
function downloadPDF(id){
  const b=getAllBookings().find(t=>t.id===id);
  if(!b){toast('Ticket not found',false);return;}
  if(b.status==='PendingApproval'){toast('Ticket not yet approved by admin',false);return;}
  const{jsPDF}=window.jspdf;
  const doc=new jsPDF({orientation:'portrait',unit:'mm',format:'a4'});
  const W=210,H=297;

  // ── Background ──
  doc.setFillColor(8,12,24);doc.rect(0,0,W,H,'F');

  // ── Subtle grid lines ──
  doc.setDrawColor(255,255,255,0.03);doc.setLineWidth(0.1);
  for(let x=0;x<W;x+=10){doc.line(x,0,x,H);}
  for(let y=0;y<H;y+=10){doc.line(0,y,W,y);}

  // ── TOP HEADER BAND ──
  // Gold gradient band
  doc.setFillColor(245,166,35);doc.rect(0,0,W,36,'F');
  // Teal accent stripe
  doc.setFillColor(0,212,170);doc.rect(0,33,W,5,'F');
  // Dark overlay on right side for contrast
  doc.setFillColor(180,100,0);doc.rect(140,0,70,36,'F');

  // Header text
  doc.setTextColor(10,8,0);
  doc.setFontSize(22);doc.setFont('helvetica','bold');
  doc.text('GODAVARI',18,16);
  doc.setFontSize(22);doc.text('TRAVELS',18,26);
  doc.setFontSize(8);doc.setFont('helvetica','normal');
  doc.setTextColor(40,25,0);
  doc.text('SOUTH INDIA\'S PREMIER BUS NETWORK',18,32);

  // Bus icon area (right side of header)
  doc.setTextColor(255,255,255);
  doc.setFontSize(9);doc.setFont('helvetica','bold');
  doc.text('BUS TICKET',155,13,{align:'center'});
  doc.setFontSize(7);doc.setFont('helvetica','normal');
  doc.setTextColor(255,220,150);
  doc.text(b.id,155,20,{align:'center'});

  // Status pill in header
  const isActive=b.status==='Active';
  doc.setFillColor(isActive?0:200,isActive?200:50,isActive?100:50);
  doc.roundedRect(136,24,38,8,2,2,'F');
  doc.setTextColor(255,255,255);doc.setFontSize(8);doc.setFont('helvetica','bold');
  doc.text(b.status.toUpperCase(),155,29.5,{align:'center'});

  // ── ROUTE SECTION ──
  doc.setFillColor(14,20,38);doc.rect(0,38,W,28,'F');

  // From city
  doc.setTextColor(245,166,35);doc.setFontSize(7);doc.setFont('helvetica','bold');
  doc.text('FROM',22,47);
  doc.setTextColor(232,234,240);doc.setFontSize(20);doc.setFont('helvetica','bold');
  doc.text(b.from.toUpperCase(),22,58);

  // Arrow line
  doc.setDrawColor(0,212,170);doc.setLineWidth(0.8);
  doc.line(75,54,135,54);
  // Arrowhead
  doc.setFillColor(0,212,170);
  doc.triangle(135,54,131,52,131,56,'F');
  // Duration badge
  doc.setFillColor(0,60,50);doc.roundedRect(93,49,24,9,2,2,'F');
  doc.setTextColor(0,212,170);doc.setFontSize(7);doc.setFont('helvetica','bold');
  doc.text(`${b.type.includes('Sleeper')?'SLEEPER':'SEATER'}`,105,55,{align:'center'});

  // To city
  doc.setTextColor(245,166,35);doc.setFontSize(7);doc.setFont('helvetica','bold');
  doc.text('TO',148,47);
  doc.setTextColor(232,234,240);doc.setFontSize(20);doc.setFont('helvetica','bold');
  doc.text(b.to.toUpperCase(),148,58);

  // ── TICKET BODY ──
  // Two-column info grid
  const infoY=72;
  const cols=[
    [{label:'DATE OF JOURNEY',val:fmtDate(b.date)},{label:'DEPARTURE TIME',val:b.time},{label:'BUS OPERATOR',val:b.busName}],
    [{label:'BUS TYPE',val:b.type},{label:'TOTAL PAID',val:'Rs. '+b.total.toLocaleString('en-IN')},{label:'TXN ID / UTR',val:b.utr||'N/A'}]
  ];
  cols.forEach((col,ci)=>{
    col.forEach((item,ri)=>{
      const x=ci===0?14:108;const y=infoY+(ri*22);
      doc.setFillColor(17,24,42);doc.roundedRect(x,y,90,18,2,2,'F');
      doc.setDrawColor(255,255,255,0.04);doc.setLineWidth(0.3);doc.roundedRect(x,y,90,18,2,2,'S');
      doc.setTextColor(100,130,170);doc.setFontSize(6.5);doc.setFont('helvetica','bold');
      doc.text(item.label,x+5,y+6);
      doc.setTextColor(230,234,245);doc.setFontSize(10.5);doc.setFont('helvetica','bold');
      // Truncate long values
      const val=String(item.val).length>18?String(item.val).substring(0,18)+'…':String(item.val);
      doc.text(val,x+5,y+14);
    });
  });

  // ── DASHED SEPARATOR ──
  const sepY=142;
  doc.setDrawColor(245,166,35);doc.setLineWidth(0.4);
  // Dashed line with scissors icon area
  for(let x=20;x<185;x+=6){doc.line(x,sepY,x+3.5,sepY);}
  // Circles on sides (perforation look)
  doc.setFillColor(8,12,24);doc.circle(6,sepY,6,'F');doc.circle(204,sepY,6,'F');
  doc.setTextColor(245,166,35);doc.setFontSize(10);doc.text('✂',100,sepY+2,{align:'center'});

  // ── PASSENGER SECTION ──
  const pasY=152;
  doc.setTextColor(245,166,35);doc.setFontSize(9);doc.setFont('helvetica','bold');
  doc.text('PASSENGER DETAILS',14,pasY);
  // Teal underline
  doc.setDrawColor(0,212,170);doc.setLineWidth(1.5);doc.line(14,pasY+2,90,pasY+2);

  // Passenger cards
  b.seats.forEach((s,i)=>{
    const py=pasY+8+(i*22);
    // Card bg
    doc.setFillColor(17,24,42);doc.roundedRect(14,py,182,18,2,2,'F');
    // Left accent
    doc.setFillColor(0,212,170);doc.rect(14,py,3,18,'F');
    // Seat number pill
    doc.setFillColor(245,166,35);doc.roundedRect(20,py+4,22,10,2,2,'F');
    doc.setTextColor(20,10,0);doc.setFontSize(8);doc.setFont('helvetica','bold');
    doc.text(`SEAT ${s.num}`,31,py+10.5,{align:'center'});
    // Passenger info
    doc.setTextColor(232,234,240);doc.setFontSize(10);doc.setFont('helvetica','bold');
    doc.text(s.name.toUpperCase(),48,py+8);
    doc.setTextColor(160,180,200);doc.setFontSize(8);doc.setFont('helvetica','normal');
    doc.text(`Age: ${s.age}  |  ${s.gender}  |  ${s.deck} Deck  |  ID: ${s.idNum}`,48,py+14);
  });

  // ── BOOKING INFO ROW ──
  const biY=pasY+8+(b.seats.length*22)+8;
  doc.setFillColor(14,20,38);doc.rect(0,biY,W,18,'F');
  doc.setTextColor(100,130,170);doc.setFontSize(7);doc.setFont('helvetica','normal');
  doc.text(`Booked by: ${b.userName}`,14,biY+7);
  doc.text(`Booked on: ${new Date(b.bookedAt).toLocaleDateString('en-IN')}`,80,biY+7);
  doc.text(`Seats: ${b.seats.map(s=>s.num).join(', ')}`,145,biY+7);
  doc.setTextColor(0,212,170);
  doc.text(`✔ Payment Verified`,14,biY+14);
  doc.setTextColor(245,166,35);
  doc.text(`Ticket ID: ${b.id}`,145,biY+14);

  // ── BOTTOM FOOTER ──
  const footY=H-28;
  doc.setFillColor(245,166,35);doc.rect(0,footY,W,5,'F');
  doc.setFillColor(14,20,38);doc.rect(0,footY+5,W,23,'F');
  doc.setTextColor(160,180,200);doc.setFontSize(7.5);doc.setFont('helvetica','normal');
  doc.text('Thank you for choosing Godavari Travels! Have a safe and comfortable journey.',W/2,footY+12,{align:'center'});
  doc.text('Helpline: 1800-GODAVARI (Toll Free, 24/7)  |  www.godavaritravels.com',W/2,footY+18,{align:'center'});
  // Barcode-style strip
  doc.setFillColor(8,12,24);doc.rect(0,footY+20,W,8,'F');
  for(let x=0;x<W;x+=3){
    const h=Math.random()*5+1;
    doc.setFillColor(245,166,35,0.6);
    doc.rect(x,footY+20,1.5,h,'F');
  }
  doc.setTextColor(245,166,35);doc.setFontSize(6.5);doc.setFont('helvetica','bold');
  doc.text(b.id+'  |  GODAVARI TRAVELS  |  '+new Date().toLocaleDateString('en-IN'),W/2,footY+26,{align:'center'});

  doc.save(`GodavariTicket_${b.id}.pdf`);
  toast('🎫 Beautiful PDF downloaded!');
}

// ─── AUTH ────────────────────────────────
function switchAuthTab(t){
  $('tabLogin').classList.toggle('active',t==='login');
  $('tabRegister').classList.toggle('active',t==='register');
  $('bodyLogin').style.display=t==='login'?'block':'none';
  $('bodyRegister').style.display=t==='register'?'block':'none';
  $('loginMsg').innerHTML='';$('regMsg').innerHTML='';
  genCaptcha(t);
}
function pickGender(g,el){
  selGender=g;
  document.querySelectorAll('.gender-pill').forEach(p=>p.classList.remove('active'));
  el.classList.add('active');
}
function genCaptcha(which){
  clearTimeout(captchaTimers[which]);
  const ops=['+','-','×'];const op=ops[Math.floor(Math.random()*3)];
  let a=Math.floor(Math.random()*12)+1,b=Math.floor(Math.random()*9)+1,ans;
  if(op==='+'){ans=a+b;}else if(op==='-'){a+=b;ans=a-b;}else{ans=a*b;}
  captchaAnswer[which]=ans;
  const areaId=which==='login'?'loginCaptchaArea':'regCaptchaArea';
  const inputId=which==='login'?'loginCaptcha':'regCaptcha';
  $(areaId).innerHTML=`<div class="captcha-box"><div class="captcha-q">${a} ${op} ${b} = ?</div><input class="captcha-inp" id="${inputId}" placeholder="?" maxlength="4" type="number"><button class="captcha-refresh" onclick="genCaptcha('${which}')" title="Refresh">↻</button></div>`;
  captchaTimers[which]=setTimeout(()=>genCaptcha(which),15000);
}
function checkCaptcha(which){
  const id=which==='login'?'loginCaptcha':'regCaptcha';
  return parseInt($(id)?.value)===captchaAnswer[which];
}
async function doRegister(){
  const name=$('rName').value.trim(),age=parseInt($('rAge').value),phone=$('rPhone').value.trim(),email=$('rEmail').value.trim().toLowerCase(),pwd=$('rPwd').value;
  if(!name||!age||!phone||!email||!pwd||!selGender){showMsg('regMsg','All fields are required');return;}
  if(age<18){showMsg('regMsg','Age must be 18+');return;}
  if(!/^\d{10}$/.test(phone)){showMsg('regMsg','Phone must be exactly 10 digits');return;}
  if(!email.endsWith('@gmail.com')){showMsg('regMsg','Email must end with @gmail.com');return;}
  if(!strongPwd(pwd)){showMsg('regMsg','Password: letters + numbers, min 6 chars');return;}
  if(!checkCaptcha('reg')){showMsg('regMsg','Wrong CAPTCHA answer');genCaptcha('reg');return;}
  const users=getUsers();
  if(users[email]||Object.values(users).some(u=>u.phone===phone)){showMsg('regMsg','Account already exists');return;}
  const user={name,age,phone,email,gender:selGender,password:pwd,bookings:[],blocked:false,joinedAt:new Date().toISOString()};
  try{
    const result=await registerUserOnServer(user);
    users[email]=result?.user||user;
    if(apiReady)localStorage.setItem('gt_users',JSON.stringify(users));
    else saveUsers(users);
    setSession(users[email],result?.token);
  }catch(err){
    showMsg('regMsg',err.message||'Registration failed');
    return;
  }
  renderNav();showMsg('regMsg','Account created! Redirecting…',true);
  setTimeout(()=>showPage('homePage'),1400);
}
async function doLogin(){
  const id=$('liId').value.trim().toLowerCase(),pwd=$('liPwd').value;
  if(id==='admin'){
    const code=$('adminCode').value.trim();
    if(!checkCaptcha('login')){showMsg('loginMsg','Wrong CAPTCHA');genCaptcha('login');return;}
    let admin={name:'Administrator',email:'admin',isAdmin:true};
    let token=null;
    if(apiReady){
      try{
        const result=await loginAdminOnServer(pwd,code);
        admin=result.user;token=result.token;
      }catch(err){
        showMsg('loginMsg',err.message||'Invalid admin credentials');
        return;
      }
    }else{
      if(pwd!=='admin123'){showMsg('loginMsg','Invalid admin password');return;}
      if(code!==ADMIN_CODE){showMsg('loginMsg','Invalid admin verification code');return;}
      localStorage.removeItem('gt_token');
    }
    setSession(admin,token);
    renderNav();showPage('adminPage');renderAdmin();return;
  }
  if(!checkCaptcha('login')){showMsg('loginMsg','Wrong CAPTCHA answer');genCaptcha('login');return;}
  if(apiReady){
    try{
      const result=await loginUserOnServer(id,pwd);
      setSession(result.user,result.token);
      const users=getUsers();
      users[result.user.email]=result.user;
      localStorage.setItem('gt_users',JSON.stringify(users));
      renderNav();showPage('homePage');toast('Welcome back, '+result.user.name.split(' ')[0]+'! 👋');
      return;
    }catch(err){
      showMsg('loginMsg',err.message||'Invalid credentials');
      return;
    }
  }
  const users=getUsers();
  const user=users[id]||Object.values(users).find(u=>u.phone===id);
  if(!user||user.password!==pwd){showMsg('loginMsg','Invalid credentials');return;}
  if(user.blocked){showMsg('loginMsg','Your account has been blocked. Contact support.');return;}
  localStorage.removeItem('gt_token');
  setSession(user);
  renderNav();showPage('homePage');toast('Welcome back, '+user.name.split(' ')[0]+'! 👋');
}
function doLogout(){localStorage.removeItem('gt_me');localStorage.removeItem('gt_token');renderNav();showPage('homePage');toast('Logged out. See you soon!');}
function forgotPwd(){
  const id=prompt('Enter your registered Email or Phone:');if(!id)return;
  const users=getUsers();const key=Object.keys(users).find(k=>k===id.toLowerCase()||users[k].phone===id);
  if(!key){alert('User not found');return;}
  const np=prompt('Enter new password (letters+numbers, min 6):');
  if(!np||!strongPwd(np)){alert('Weak password');return;}
  users[key].password=np;saveUsers(users);toast('Password updated! Please login.');
}
function changeContact(){
  const id=prompt('Enter current Email or Phone:');if(!id)return;
  const users=getUsers();const key=Object.keys(users).find(k=>k===id.toLowerCase()||users[k].phone===id);
  if(!key){alert('User not found');return;}
  const ne=prompt('New email (@gmail.com):',users[key].email);
  const np=prompt('New phone (10 digits):',users[key].phone);
  if(!ne||!ne.endsWith('@gmail.com')||!np||!/^\d{10}$/.test(np)){alert('Invalid details');return;}
  const user=users[key];delete users[key];
  user.email=ne.toLowerCase();user.phone=np;users[ne.toLowerCase()]=user;
  saveUsers(users);toast('Contact updated!');
}

// ═══════════════════════════════════════════════
//  ADMIN PANEL
// ═══════════════════════════════════════════════
function renderAdmin(){
  adminSection('dash');
  updateApprovalBadge();
  $('adminWelcomeSub').textContent='Godavari Travels Control Center';
  $('adminWelcomeMsg').textContent=`Welcome back, Administrator — ${new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'})}`;
}
function adminSection(sec){
  document.querySelectorAll('.admin-section').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.admin-nav-item').forEach(b=>b.classList.remove('active'));
  $(`as-${sec}`).classList.add('active');
  const navEl=$(`aN-${sec}`);if(navEl)navEl.classList.add('active');
  if(sec==='dash'){loadAdminStats();loadRecentBookings();updateApprovalBadge();}
  if(sec==='buses'){loadAdminBuses();}
  if(sec==='bookings'){loadAllBookings();$('bookingBadge').textContent=getAllBookings().filter(b=>b.status==='Active').length;}
  if(sec==='approvals'){loadApprovals();}
  if(sec==='users'){loadAdminUsers();}
  if(sec==='revenue'){loadRevenue();}
}
function updateApprovalBadge(){
  const pending=getAllBookings().filter(b=>b.status==='PendingApproval').length;
  const badge=$('approvalBadge');
  if(badge){badge.textContent=pending;badge.style.display=pending>0?'inline-flex':'none';}
}
function loadApprovals(){
  const pending=getAllBookings().filter(b=>b.status==='PendingApproval');
  updateApprovalBadge();
  const pc=$('pendingCount');
  if(pc)pc.textContent=pending.length?`${pending.length} pending`:'All clear ✓';
  $('approvalsTable').innerHTML=pending.length?pending.map(b=>`<tr class="pending-admin-row">
    <td class="td-mono">${b.id}</td>
    <td class="td-highlight">${b.userName}</td>
    <td>${b.from} → ${b.to}</td>
    <td>${fmtDate(b.date)}</td>
    <td>${b.seats.map(s=>s.num).join(', ')}</td>
    <td class="td-highlight">₹${b.total.toLocaleString('en-IN')}</td>
    <td><span class="utr-display">${b.utr||'—'}</span></td>
    <td><div class="action-btns">
      <button class="btn-approve" onclick="approvePayment('${b.id}')">✅ Approve</button>
      <button class="btn-reject" onclick="rejectPayment('${b.id}')">✕ Reject</button>
    </div></td>
  </tr>`).join(''):`<tr><td colspan="8" style="text-align:center;padding:40px;opacity:.4">
    <div style="font-size:36px;margin-bottom:8px">✅</div>
    <div style="font-size:15px;font-weight:600">No pending approvals</div>
    <div style="font-size:13px;margin-top:4px">All payments have been reviewed</div>
  </td></tr>`;
}
function approvePayment(id){
  showConfirm('✅','Approve this Payment?',`Confirm payment for Ticket ${id}. The user will see their ticket immediately.`,()=>{
    const allB=getAllBookings();
    const idx=allB.findIndex(b=>b.id===id);
    if(idx>-1){allB[idx].status='Active';allB[idx].approvedAt=new Date().toISOString();}
    updateBookingStatusOnServer(id,'Active').catch(err=>console.warn('Status API failed',err));
    saveAllBookings(allB);
    loadApprovals();loadAdminStats();updateApprovalBadge();
    toast('Payment approved! Ticket is now active. ✅');
  });
}
function rejectPayment(id){
  showConfirm('❌','Reject this Payment?',`Ticket ${id} will be cancelled. The user will be notified to contact support.`,()=>{
    const allB=getAllBookings();
    const idx=allB.findIndex(b=>b.id===id);
    if(idx>-1){allB[idx].status='Cancelled';allB[idx].rejectedAt=new Date().toISOString();}
    updateBookingStatusOnServer(id,'Cancelled').catch(err=>console.warn('Status API failed',err));
    saveAllBookings(allB);
    loadApprovals();loadAdminStats();updateApprovalBadge();
    toast('Payment rejected. Booking cancelled.',false);
  });
}
function loadAdminStats(){
  const buses=getBuses(),bookings=getAllBookings(),users=getUsers();
  const active=bookings.filter(b=>b.status==='Active');
  const revenue=active.reduce((s,b)=>s+b.total,0);
  $('adminStats').innerHTML=`
    <div class="stat-card"><div class="stat-card-icon" style="background:rgba(245,166,35,0.1);font-size:22px">🚌</div><div class="stat-card-num" style="color:var(--gold)">${buses.length}</div><div class="stat-card-label">Total Buses</div><div class="stat-card-trend trend-up">Active</div></div>
    <div class="stat-card"><div class="stat-card-icon" style="background:rgba(0,212,170,0.1);font-size:22px">👥</div><div class="stat-card-num" style="color:var(--teal)">${Object.keys(users).length}</div><div class="stat-card-label">Registered Users</div></div>
    <div class="stat-card"><div class="stat-card-icon" style="background:rgba(255,107,157,0.1);font-size:22px">🎟</div><div class="stat-card-num" style="color:var(--pink)">${bookings.length}</div><div class="stat-card-label">Total Bookings</div></div>
    <div class="stat-card"><div class="stat-card-icon" style="background:rgba(78,154,241,0.1);font-size:22px">💰</div><div class="stat-card-num" style="color:var(--blue)">₹${(revenue/1000).toFixed(0)}K</div><div class="stat-card-label">Revenue</div></div>
    <div class="stat-card"><div class="stat-card-icon" style="background:rgba(0,230,118,0.1);font-size:22px">✅</div><div class="stat-card-num" style="color:var(--green)">${active.length}</div><div class="stat-card-label">Active Bookings</div></div>`;
}
function loadRecentBookings(){
  const bks=getAllBookings().slice(-10).reverse();
  $('recentBookings').innerHTML=bks.length?bks.map(b=>`<tr>
    <td class="td-mono">${b.id}</td>
    <td class="td-highlight">${b.userName}</td>
    <td>${b.from} → ${b.to}</td>
    <td>${fmtDate(b.date)}</td>
    <td class="td-highlight">₹${b.total.toLocaleString('en-IN')}</td>
    <td><span class="tc-badge badge-${b.status==='Active'?'active':'cancelled'}">${b.status}</span></td>
  </tr>`).join(''):`<tr><td colspan="6" style="text-align:center;opacity:.4;padding:24px">No bookings yet</td></tr>`;
}
let allBusesCache=[];
function loadAdminBuses(){
  allBusesCache=getBuses();
  renderAdminBusTable(allBusesCache);
}
function renderAdminBusTable(buses){
  $('adminBusTable').innerHTML=buses.length?buses.map(b=>`<tr>
    <td class="td-highlight">${b.name}</td>
    <td>${b.from} → ${b.to}</td>
    <td><span class="tc-badge badge-active">${b.type}</span></td>
    <td>${b.time}</td>
    <td class="td-highlight">₹${b.price}</td>
    <td>${b.seats}</td>
    <td><div class="action-btns"><button class="btn-action btn-del" onclick="delBus('${b.id}')">Delete</button></div></td>
  </tr>`).join(''):`<tr><td colspan="7" style="text-align:center;opacity:.4;padding:24px">No buses added</td></tr>`;
}
function filterAdminBuses(q){
  const filtered=allBusesCache.filter(b=>b.name.toLowerCase().includes(q.toLowerCase())||b.from.toLowerCase().includes(q.toLowerCase())||b.to.toLowerCase().includes(q.toLowerCase()));
  renderAdminBusTable(filtered);
}
function addBusAdmin(){
  const fields=['ab-name','ab-from','ab-to','ab-time','ab-type','ab-price','ab-dist','ab-dur','ab-seats'];
  const vals=fields.map(f=>$(f).value.trim());
  if(!vals[0]||!vals[1]||!vals[2]||!vals[3]||!vals[5]){toast('Fill required fields',false);return;}
  const buses=getBuses();
  buses.push({id:'B'+Date.now(),name:vals[0],from:vals[1],to:vals[2],time:vals[3],type:vals[4],price:parseInt(vals[5])||500,distance:parseInt(vals[6])||200,duration:parseFloat(vals[7])||4,seats:parseInt(vals[8])||40});
  saveBuses(buses);fields.forEach(f=>$(f).value='');
  loadAdminBuses();populateCities();loadAdminStats();toast('Bus added!');
}
function delBus(id){
  showConfirm('🗑️','Delete this bus?','This permanently removes the bus from all listings.',()=>{
    saveBuses(getBuses().filter(b=>b.id!==id));loadAdminBuses();populateCities();loadAdminStats();toast('Bus removed.');
  });
}
let allBookingsCache=[];
function loadAllBookings(){
  allBookingsCache=getAllBookings().reverse();
  renderAllBookingsTable(allBookingsCache);
}
function renderAllBookingsTable(bks){
  $('allBookingsTable').innerHTML=bks.length?bks.map(b=>`<tr>
    <td class="td-mono">${b.id}</td>
    <td class="td-highlight">${b.userName}</td>
    <td>${b.from} → ${b.to}</td>
    <td>${fmtDate(b.date)}</td>
    <td>${b.seats.map(s=>s.num).join(', ')}</td>
    <td class="td-highlight">₹${b.total.toLocaleString('en-IN')}</td>
    <td class="td-mono" style="color:var(--gold)">${b.utr||'—'}</td>
    <td><span class="tc-badge badge-${b.status==='Active'?'active':'cancelled'}">${b.status}</span></td>
  </tr>`).join(''):`<tr><td colspan="8" style="text-align:center;opacity:.4;padding:24px">No bookings</td></tr>`;
}
function filterBookings(q){
  const filtered=allBookingsCache.filter(b=>b.userName.toLowerCase().includes(q.toLowerCase())||(b.from+b.to).toLowerCase().includes(q.toLowerCase())||b.id.toLowerCase().includes(q.toLowerCase()));
  renderAllBookingsTable(filtered);
}
let allUsersCache=[];
function loadAdminUsers(){
  allUsersCache=Object.values(getUsers());
  renderUsersTable(allUsersCache);
}
function renderUsersTable(users){
  $('usersTable').innerHTML=users.length?users.map(u=>`<tr>
    <td>
      <div style="display:flex;align-items:center;gap:10px">
        <div style="width:36px;height:36px;border-radius:50%;overflow:hidden;flex-shrink:0;background:var(--bg2);border:2px solid rgba(245,166,35,0.25);display:flex;align-items:center;justify-content:center;font-size:16px">
          ${u.photo?`<img src="${u.photo}" style="width:100%;height:100%;object-fit:cover">`:u.name.charAt(0).toUpperCase()}
        </div>
        <div><div class="td-highlight">${u.name}</div><div style="font-size:11px;color:var(--text3)">${u.gender||''} · ${u.age||''}yrs</div></div>
      </div>
    </td>
    <td>${u.email}</td>
    <td>${u.phone}</td>
    <td>${(u.bookings||[]).length}</td>
    <td><span class="user-status-badge ${u.blocked?'status-blocked':'status-active'}">${u.blocked?'🚫 Blocked':'✅ Active'}</span></td>
    <td><div class="action-btns">
      <button class="btn-action" style="background:rgba(78,154,241,0.1);color:var(--blue);border:1px solid rgba(78,154,241,0.2)" onclick="viewUserProfile('${u.email}')">👤 View</button>
      ${u.blocked
        ?`<button class="btn-action btn-unblock" onclick="toggleBlockUser('${u.email}',false)">Unblock</button>`
        :`<button class="btn-action btn-block" onclick="toggleBlockUser('${u.email}',true)">Block</button>`}
      <button class="btn-action btn-del" onclick="deleteUser('${u.email}')">Delete</button>
    </div></td>
  </tr>`).join(''):`<tr><td colspan="6" style="text-align:center;opacity:.4;padding:24px">No users registered</td></tr>`;
}
function filterUsers(q){
  const filtered=allUsersCache.filter(u=>u.name.toLowerCase().includes(q.toLowerCase())||u.email.toLowerCase().includes(q.toLowerCase())||u.phone.includes(q));
  renderUsersTable(filtered);
}
function toggleBlockUser(email,block){
  const action=block?'Block':'Unblock';
  showConfirm(block?'🚫':'✅',`${action} this user?`,`User ${email} will be ${block?'blocked from accessing the platform':'restored to active status'}.`,()=>{
    const users=getUsers();
    if(users[email]){users[email].blocked=block;saveUsers(users);}
    loadAdminUsers();loadAdminStats();
    toast(`User ${block?'blocked':'unblocked'} successfully.`);
  });
}
function deleteUser(email){
  showConfirm('🗑️','Delete this user?','All user data and booking history will be permanently removed.',()=>{
    const users=getUsers();delete users[email];saveUsers(users);
    loadAdminUsers();loadAdminStats();toast('User deleted.');
  });
}
function loadRevenue(){
  const bookings=getAllBookings().filter(b=>b.status==='Active');
  const total=bookings.reduce((s,b)=>s+b.total,0);
  const avgTicket=bookings.length?Math.round(total/bookings.length):0;
  const cancelled=getAllBookings().filter(b=>b.status==='Cancelled').length;
  $('revenueStats').innerHTML=`
    <div class="stat-card"><div class="stat-card-icon" style="background:rgba(245,166,35,0.1)">💰</div><div class="stat-card-num" style="color:var(--gold)">₹${total.toLocaleString('en-IN')}</div><div class="stat-card-label">Total Revenue</div></div>
    <div class="stat-card"><div class="stat-card-icon" style="background:rgba(0,212,170,0.1)">📈</div><div class="stat-card-num" style="color:var(--teal)">₹${avgTicket.toLocaleString('en-IN')}</div><div class="stat-card-label">Avg Ticket Value</div></div>
    <div class="stat-card"><div class="stat-card-icon" style="background:rgba(255,107,157,0.1)">🎟</div><div class="stat-card-num" style="color:var(--pink)">${bookings.length}</div><div class="stat-card-label">Active Bookings</div></div>
    <div class="stat-card"><div class="stat-card-icon" style="background:rgba(255,82,82,0.1)">❌</div><div class="stat-card-num" style="color:var(--red)">${cancelled}</div><div class="stat-card-label">Cancellations</div></div>`;
  // Revenue by type
  const byType={};
  bookings.forEach(b=>{byType[b.type]=(byType[b.type]||0)+b.total;});
  const maxVal=Math.max(...Object.values(byType),1);
  $('revenueBars').innerHTML=Object.entries(byType).sort((a,b)=>b[1]-a[1]).map(([type,val])=>`
    <div class="rev-bar-row">
      <div class="rev-bar-label" style="font-size:11px">${type}</div>
      <div class="rev-bar-track"><div class="rev-bar-fill" style="width:${Math.round(val/maxVal*100)}%"></div></div>
      <div class="rev-bar-val">₹${(val/1000).toFixed(1)}K</div>
    </div>`).join('')||'<div style="color:var(--text3);font-size:13px;padding:12px">No revenue data yet</div>';
  // Routes
  const byRoute={};
  bookings.forEach(b=>{const k=`${b.from}→${b.to}`;if(!byRoute[k])byRoute[k]={count:0,rev:0};byRoute[k].count++;byRoute[k].rev+=b.total;});
  const routes=Object.entries(byRoute).sort((a,b)=>b[1].rev-a[1].rev).slice(0,8);
  $('routeRevenueTable').innerHTML=routes.length?routes.map(([route,d])=>`<tr>
    <td class="td-highlight">${route}</td>
    <td>${d.count}</td>
    <td style="color:var(--gold);font-weight:600">₹${d.rev.toLocaleString('en-IN')}</td>
    <td>₹${Math.round(d.rev/d.count).toLocaleString('en-IN')}</td>
  </tr>`).join(''):`<tr><td colspan="4" style="text-align:center;opacity:.4;padding:24px">No revenue data yet</td></tr>`;
}

// ─── CONFIRM & SUCCESS ───────────────────
function showConfirm(icon,title,sub,cb){
  $('confirmIcon').textContent=icon;$('confirmTitle').textContent=title;$('confirmSub').textContent=sub;
  $('confirmModal').classList.add('open');
  $('confirmYes').onclick=()=>{closeConfirm();cb();};
}
function closeConfirm(){$('confirmModal').classList.remove('open');}

// ═══════════════════════════════════════════════
//  PROFILE PAGE
// ═══════════════════════════════════════════════
let editGender='';

function renderProfile(){
  const u=currentUser();if(!u)return;
  // Avatar
  const avatarEl=$('profileAvatarDisplay');
  if(u.photo){avatarEl.innerHTML=`<img src="${u.photo}" style="width:100%;height:100%;object-fit:cover;border-radius:50%">`;}
  else{avatarEl.innerHTML=`<span style="font-size:44px">${u.name.charAt(0).toUpperCase()}</span>`;}
  $('profileDisplayName').textContent=u.name;
  $('profileDisplayEmail').textContent=u.email;
  // Badges
  const bookings=getAllBookings().filter(b=>b.userId===u.email&&b.status==='Active');
  const spent=bookings.reduce((s,b)=>s+b.total,0);
  let tier='🥉 Bronze';
  if(bookings.length>=10||spent>=10000)tier='🥇 Gold';
  else if(bookings.length>=5||spent>=5000)tier='🥈 Silver';
  $('profileBadges').innerHTML=`
    <span class="profile-badge" style="background:rgba(245,166,35,0.1);color:var(--gold);border:1px solid rgba(245,166,35,0.2)">${tier} Member</span>
    <span class="profile-badge" style="background:rgba(0,212,170,0.1);color:var(--teal);border:1px solid rgba(0,212,170,0.2)">📍 ${u.gender||'Traveller'}</span>
    <span class="profile-badge" style="background:rgba(78,154,241,0.1);color:var(--blue);border:1px solid rgba(78,154,241,0.2)">🎂 Age ${u.age||'—'}</span>`;
  // Stats
  const cancelled=getAllBookings().filter(b=>b.userId===u.email&&b.status==='Cancelled').length;
  $('profileStatRow').innerHTML=`
    <div class="stat-mini"><div class="stat-mini-num" style="color:var(--gold)">${bookings.length}</div><div class="stat-mini-label">Total Trips</div></div>
    <div class="stat-mini"><div class="stat-mini-num" style="color:var(--teal)">₹${spent.toLocaleString('en-IN')}</div><div class="stat-mini-label">Total Spent</div></div>
    <div class="stat-mini"><div class="stat-mini-num" style="color:var(--pink)">${cancelled}</div><div class="stat-mini-label">Cancelled</div></div>`;
  // Form fields
  $('edit-name').value=u.name||'';
  $('edit-age').value=u.age||'';
  $('edit-email').value=u.email||'';
  $('edit-phone').value=u.phone||'';
  $('edit-aadhaar').value=u.aadhaar||'';
  $('edit-emergency').value=u.emergency||'';
  editGender=u.gender||'';
  document.querySelectorAll('.gender-opt').forEach(el=>{
    el.classList.toggle('active',el.textContent.includes(editGender));
  });
  // Prefs
  if($('pref-seattype'))$('pref-seattype').value=u.prefs?.seattype||'';
  if($('pref-bustype'))$('pref-bustype').value=u.prefs?.bustype||'';
  if($('pref-routes'))$('pref-routes').value=u.prefs?.routes||'';
}

function profileTab(tab,el){
  document.querySelectorAll('.profile-tab').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.profile-section').forEach(s=>s.classList.remove('active'));
  el.classList.add('active');
  $(`ps-${tab}`).classList.add('active');
}

function pickEditGender(g,el){
  editGender=g;
  document.querySelectorAll('.gender-opt').forEach(p=>p.classList.remove('active'));
  el.classList.add('active');
}

function uploadProfilePhoto(input){
  const file=input.files[0];if(!file)return;
  if(file.size>2*1024*1024){toast('Image must be under 2MB',false);return;}
  const reader=new FileReader();
  reader.onload=e=>{
    const photo=e.target.result;
    // Save to user
    const users=getUsers();const u=currentUser();
    if(!u||u.isAdmin)return;
    users[u.email].photo=photo;saveUsers(users);
    u.photo=photo;localStorage.setItem('gt_me',JSON.stringify(u));
    renderProfile();renderNav();
    toast('Profile photo updated! 📸');
  };
  reader.readAsDataURL(file);
}

function saveProfile(){
  const u=currentUser();if(!u||u.isAdmin)return;
  const name=$('edit-name').value.trim();
  const age=parseInt($('edit-age').value);
  const phone=$('edit-phone').value.trim();
  const aadhaar=$('edit-aadhaar').value.trim();
  const emergency=$('edit-emergency').value.trim();
  if(!name){toast('Name cannot be empty',false);return;}
  if(age&&age<18){toast('Age must be 18+',false);return;}
  if(phone&&!/^\d{10}$/.test(phone)){toast('Phone must be 10 digits',false);return;}
  const users=getUsers();
  users[u.email]={...users[u.email],name,age:age||u.age,phone:phone||u.phone,gender:editGender||u.gender,aadhaar,emergency};
  saveUsers(users);
  localStorage.setItem('gt_me',JSON.stringify(users[u.email]));
  renderProfile();renderNav();
  toast('✅ Profile updated successfully!');
}

function savePrefs(){
  const u=currentUser();if(!u||u.isAdmin)return;
  const prefs={
    seattype:$('pref-seattype').value,
    bustype:$('pref-bustype').value,
    routes:$('pref-routes').value,
  };
  const users=getUsers();
  users[u.email].prefs=prefs;saveUsers(users);
  localStorage.setItem('gt_me',JSON.stringify(users[u.email]));
  toast('✅ Preferences saved!');
}

function changePassword(){
  const u=currentUser();if(!u||u.isAdmin)return;
  const current=$('sec-current').value;
  const newPwd=$('sec-new').value;
  const confirm=$('sec-confirm').value;
  const users=getUsers();
  if(users[u.email].password!==current){showMsg('secMsg','Current password is incorrect',false);return;}
  if(!strongPwd(newPwd)){showMsg('secMsg','New password must have letters + numbers, min 6 chars',false);return;}
  if(newPwd!==confirm){showMsg('secMsg','Passwords do not match',false);return;}
  users[u.email].password=newPwd;saveUsers(users);
  $('sec-current').value='';$('sec-new').value='';$('sec-confirm').value='';
  showMsg('secMsg','Password updated successfully!',true);
  toast('🔒 Password changed!');
}

function togglePwd(id,btn){
  const inp=$(id);
  if(inp.type==='password'){inp.type='text';btn.textContent='🙈';}
  else{inp.type='password';btn.textContent='👁';}
}

function deleteMyAccount(){
  showConfirm('⚠️','Delete your account?','All your data and booking history will be permanently removed. This cannot be undone.',()=>{
    const u=currentUser();
    const users=getUsers();delete users[u.email];saveUsers(users);
    localStorage.removeItem('gt_me');
    renderNav();showPage('homePage');
    toast('Account deleted.');
  });
}

// Admin view user profile
function viewUserProfile(email){
  const users=getUsers();const u=users[email];if(!u)return;
  const bookings=getAllBookings().filter(b=>b.userId===email);
  const active=bookings.filter(b=>b.status==='Active');
  const spent=active.reduce((s,b)=>s+b.total,0);
  $('upmBody').innerHTML=`
    <div style="display:flex;align-items:center;gap:16px;margin-bottom:18px">
      <div class="upm-avatar">${u.photo?`<img src="${u.photo}">`:(u.name.charAt(0).toUpperCase())}</div>
      <div>
        <div class="upm-name">${u.name}</div>
        <div class="upm-email">${u.email}</div>
        <span class="user-status-badge ${u.blocked?'status-blocked':'status-active'}">${u.blocked?'🚫 Blocked':'✅ Active'}</span>
      </div>
    </div>
    <div class="upm-grid">
      <div class="upm-field"><div class="upm-field-label">Phone</div><div class="upm-field-val">${u.phone}</div></div>
      <div class="upm-field"><div class="upm-field-label">Age</div><div class="upm-field-val">${u.age||'—'}</div></div>
      <div class="upm-field"><div class="upm-field-label">Gender</div><div class="upm-field-val">${u.gender||'—'}</div></div>
      <div class="upm-field"><div class="upm-field-label">Joined</div><div class="upm-field-val">${fmtDate(u.joinedAt)}</div></div>
      <div class="upm-field"><div class="upm-field-label">Aadhaar/ID</div><div class="upm-field-val">${u.aadhaar||'Not provided'}</div></div>
      <div class="upm-field"><div class="upm-field-label">Emergency Contact</div><div class="upm-field-val">${u.emergency||'Not provided'}</div></div>
      <div class="upm-field"><div class="upm-field-label">Total Bookings</div><div class="upm-field-val" style="color:var(--gold)">${bookings.length}</div></div>
      <div class="upm-field"><div class="upm-field-label">Total Spent</div><div class="upm-field-val" style="color:var(--teal)">₹${spent.toLocaleString('en-IN')}</div></div>
    </div>
    <div style="font-family:'Syne',sans-serif;font-weight:700;font-size:14px;margin-bottom:10px">Recent Bookings</div>
    <div style="display:flex;flex-direction:column;gap:7px">
      ${bookings.slice(-4).reverse().map(b=>`
        <div style="background:var(--bg2);border-radius:10px;padding:11px 14px;border:1px solid rgba(255,255,255,0.05);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
          <div>
            <div style="font-size:13px;font-weight:600">${b.from} → ${b.to}</div>
            <div style="font-size:11px;color:var(--text3)">${fmtDate(b.date)} · ${b.busName}</div>
          </div>
          <div style="text-align:right">
            <div style="color:var(--gold);font-weight:700;font-size:13px">₹${b.total.toLocaleString('en-IN')}</div>
            <span class="tc-badge badge-${b.status==='Active'?'active':b.status==='PendingApproval'?'pending':'cancelled'}" style="font-size:10px">${b.status}</span>
          </div>
        </div>`).join('')||`<div style="color:var(--text3);font-size:13px;text-align:center;padding:16px">No bookings yet</div>`}
    </div>
    <div style="display:flex;gap:8px;margin-top:16px">
      ${u.blocked
        ?`<button class="btn-approve" onclick="toggleBlockUser('${email}',false);closeUserProfile()">✅ Unblock User</button>`
        :`<button class="btn-action btn-block" style="padding:10px 18px" onclick="toggleBlockUser('${email}',true);closeUserProfile()">🚫 Block User</button>`}
      <button class="btn-action btn-del" style="padding:10px 18px" onclick="deleteUser('${email}');closeUserProfile()">🗑️ Delete</button>
    </div>`;
  $('userProfileModal').classList.add('open');
}
function closeUserProfile(){$('userProfileModal').classList.remove('open');}

// ─── CHATBOT ────────────────────────────
const botKB={
  'hello|hi|hey':'Hello! 👋 I\'m Goda AI. I can help with bookings, routes, cancellations, and more!',
  'book|ticket|seat':'To book: 1) Choose From/To cities 2) Select date 3) Click Search 4) Pick your seats 5) Fill passenger details 6) Pay via QR + OTP. 🎟',
  'cancel|refund':'Cancel from "My Tickets" page. Cancellations 24h+ before journey get 90% refund; within 24h get 80%. 💰',
  'otp|qr|payment':'After selecting seats, you\'ll see a QR code. Scan with GPay/PhonePe/Paytm, pay, and enter the 6-digit OTP to confirm! 🔐',
  'pdf|download':'Go to "My Tickets" → click "Download PDF" for a printable ticket. 📄',
  'admin':'Admin login: use email "admin" + password "admin123" + special code. Admins manage buses, users, bookings, and revenue analytics. ⚙️',
  'routes|cities':'We cover 5 South Indian states: TN, Karnataka, AP, Telangana, Kerala — with 40+ routes! 🗺️',
  'price|fare|cost':'Fares from ₹180 (short routes) to ₹1200 (long AC Sleeper). Shown per seat on each bus card. 💸',
  'gender|female|male':'Gender-based seating: Male passengers cannot sit next to Female passengers. Adjacent seats are auto-locked for safety. 🔒',
  'support|help|contact':'Helpline: 1800-GODAVARI (24/7). We\'re always here for you! 📞',
  'sleeper|berth|upper':'Sleeper buses have upper + lower berths shown in our 3D seat selector. Pick your preferred deck! 🛏️',
  'block|account':'Blocked accounts cannot log in or make bookings. Contact support at 1800-GODAVARI to appeal. 📩',
};
const quickRepliesData=['How to book?','QR Payment?','Cancel ticket?','Download PDF','Routes available','Contact support'];

function initChat(){
  setTimeout(()=>{addBotMsg('Hi! 👋 I\'m Goda AI. Ask about bookings, QR payment, cancellations, or anything about Godavari Travels!');renderQuickReplies();},2800);}
function toggleChat(){chatOpen=!chatOpen;$('chatPanel').classList.toggle('open',chatOpen);}
function renderQuickReplies(){$('quickReplies').innerHTML=quickRepliesData.map(q=>`<button class="qr-chip" onclick="handleQR('${q}')">${q}</button>`).join('');}
function handleQR(q){addUserMsg(q);$('quickReplies').innerHTML='';processChat(q);}
function sendChat(){const inp=$('chatInput'),msg=inp.value.trim();if(!msg)return;addUserMsg(msg);inp.value='';processChat(msg);}
function addUserMsg(msg){const c=$('chatMessages');c.innerHTML+=`<div class="chat-msg user">${msg}</div>`;c.scrollTop=c.scrollHeight;}
function addBotMsg(msg){const c=$('chatMessages');c.innerHTML+=`<div class="chat-msg bot">${msg}</div>`;c.scrollTop=c.scrollHeight;}
function showTyping(){const c=$('chatMessages');c.innerHTML+=`<div class="chat-msg bot chat-typing" id="chatTyping"><div class="chat-dot"></div><div class="chat-dot"></div><div class="chat-dot"></div></div>`;c.scrollTop=c.scrollHeight;}
async function processChat(msg){
  if(isChatTyping)return;isChatTyping=true;showTyping();
  const lower=msg.toLowerCase();
  let reply=null;
  for(const[keys,resp]of Object.entries(botKB)){if(keys.split('|').some(k=>lower.includes(k))){reply=resp;break;}}
  if(!reply){
    if(lower.includes('bus')&&lower.includes('count'))reply=`We have ${getBuses().length} buses in our network! 🚌`;
    else if(lower.includes('user'))reply=`${Object.keys(getUsers()).length} users registered on Godavari Travels! 🌟`;
    else if(lower.includes('booking'))reply=`${getAllBookings().length} total bookings on our platform! 📊`;
  }
  if(!reply){
    try{
      const res=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({model:'claude-sonnet-4-20250514',max_tokens:1000,
          system:`You are Goda AI, the friendly chatbot for Godavari Travels, a premium bus booking platform serving South India (Tamil Nadu, Karnataka, Andhra Pradesh, Telangana, Kerala). Help users with: booking buses, QR+OTP payment process, cancelling tickets, downloading PDF tickets, finding routes, admin panel usage, account issues, and travel tips in South India. Key features: 3D seat selector, gender-based seating (males and females cannot sit adjacent), double-decker buses (upper/lower deck), QR code payment with OTP verification, professional admin panel with revenue analytics, user management (block/delete users). Keep responses concise (2-4 sentences), warm, and use relevant emojis. Current stats: ${getBuses().length} buses, ${getAllBookings().length} bookings, ${Object.keys(getUsers()).length} users.`,
          messages:[{role:'user',content:msg}]})});
      const data=await res.json();
      reply=data.content?.map(c=>c.text||'').join('')||null;
    }catch(e){reply='Having trouble connecting. Please try again or call 1800-GODAVARI! 📞';}
  }
  setTimeout(()=>{const t=$('chatTyping');if(t)t.remove();addBotMsg(reply);if(Math.random()>.5)setTimeout(renderQuickReplies,500);isChatTyping=false;},800+Math.random()*500);
}
