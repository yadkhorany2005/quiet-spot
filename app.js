'use strict';
const rooms=[{id:'2A',floor:1,capacity:4,times:[14,15,17]},{id:'3B',floor:2,capacity:4,times:[10,12,14,15,17]},{id:'4C',floor:2,capacity:6,times:[15,16,17]},{id:'1D',floor:1,capacity:2,times:[10,12,14,16]}];
const times=[10,12,14,16];const days=['Today','Tomorrow','Wed'];
const store={get(k,f){try{return JSON.parse(localStorage.getItem('quietspot.'+k))??f}catch{return f}},set(k,v){try{localStorage.setItem('quietspot.'+k,JSON.stringify(v))}catch{}}};
const state={screen:'login',signedIn:store.get('signedIn',false),booking:store.get('booking',null),day:'Today',time:14,group:'2–4',room:null,slot:null,reminder:false,minutes:10,timer:null,origin:'results',history:[]};
const app=document.getElementById('app');
const icons={logo:'<path d="M4 4h6a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H4zM20 4h-4a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h4z"/>',check:'<path d="m5 12 4 4L19 6"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m16 16 4 4"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',room:'<path d="M3 19h18M5 19V5h14v14M8 8h8v6H8zM10 19v-3m4 3v-3"/>'};
const icon=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[n]}</svg>`;
const time=h=>String(h).padStart(2,'0')+':00';const range=(h,end=h+1)=>`${time(h)} – ${time(end)}`;const roomName=r=>'Room '+r.id;const bookingText=b=>`${b.day}, ${range(b.start,b.end)}`;
const brand=()=>`<div class="brand"><span class="logo">${icon('logo')}</span>Quiet Spot</div>`;
const button=(label,action,cls='',disabled=false)=>`<button class="button ${cls}" data-action="${action}" ${disabled?'disabled':''}>${label}</button>`;
const nav=(label='‹ Back',action='back')=>`<div class="top"><button class="nav" data-action="${action}">${label}</button></div>`;
const chip=(label,action,selected)=>`<button class="chip" data-action="${action}" aria-pressed="${selected}">${label}</button>`;
const bottom=(...items)=>`<div class="bottom">${items.join('')}</div>`;
const cardBooking=b=>`<div class="card booking"><h2>${roomName(b.room)} · Floor ${b.room.floor}</h2><small>${bookingText(b)}</small>${b.reminder?`<small>Reminder preference: ${b.minutes} min before</small>`:''}</div>`;
const details=(r,d,h,end=h+1)=>`<div class="card"><dl class="details"><dt>Room</dt><dd>${roomName(r)}</dd><dt>Day</dt><dd>${d}</dd><dt>Time</dt><dd>${range(h,end)}</dd></dl></div>`;
const centered=(symbol,title,sub,success=false)=>`<div class="center" role="status"><span class="state-icon ${success?'success':''}">${icon(symbol)}</span><h1>${title}</h1><p class="muted">${sub}</p></div>`;
function go(s){if(state.timer){clearTimeout(state.timer);state.timer=null}state.screen=s;render();window.scrollTo(0,0)}
function saveBooking(b){state.booking=b;store.set('booking',b)}
function matches(){let required=state.group==='1'?1:state.group==='2–4'?4:5;return rooms.filter(r=>r.capacity>=required&&r.times.includes(state.time))}
function roomCard(r){return `<div class="card"><div class="row"><button class="room-title" data-action="room:${r.id}">${roomName(r)}</button><small>Floor ${r.floor} · ${r.capacity} people</small></div><div class="chips">${r.times.map(h=>chip(time(h),`quick:${r.id}:${h}`,false)).join('')}</div></div>`}
function reminder(){return `<div class="card"><div class="row"><span>Enable reminder</span><button class="switch" role="switch" aria-label="Enable reminder" aria-checked="${state.reminder}" data-action="toggle"><span class="track"><span class="knob"></span></span></button></div>${state.reminder?`<small>Remind me before booking</small><div class="chips">${[5,10,15,30].map(m=>chip(m+' min','minutes:'+m,state.minutes===m)).join('')}</div><small>Saved preference only in this demo.</small>`:''}</div>`}
function render(){let html='';const b=state.booking;switch(state.screen){
case 'login':html=`<div class="top"></div>${brand()}<h1>Welcome back</h1><p class="muted">Sign in to manage your study spaces.</p><div class="field"><label for="email">University email</label><input id="email" type="email" value="student@ukh.edu.krd" readonly></div><div class="field"><label for="password">Password</label><input id="password" type="password" value="demo1234" readonly></div><p class="note">Prototype only — no real credentials required.</p>${button('Continue as student','login')}`;break;
case 'home':html=`${nav('My booking','manage')}${brand()}<h1>Your dashboard</h1><p class="muted">Find a quiet space or manage your booking.</p><div class="stats"><div class="card stat"><small>Active bookings</small><strong>${b?1:0}</strong></div><div class="card stat"><small>Study rooms</small><strong>${rooms.length}</strong></div></div><div class="label">Your booking</div>${b?cardBooking(b):'<div class="card"><p>No active booking. Find your next quiet spot.</p></div>'}${button('Find a room','search')}<div class="label">Free right now · demo</div>${[rooms[0],rooms[2],rooms[3]].map(r=>`<button class="room-link row" data-action="homeRoom:${r.id}"><strong>${roomName(r)}</strong><small>Floor ${r.floor} · ${r.capacity} people</small></button>`).join('')}${bottom(button('Sign out','logout','secondary'))}`;break;
case 'search':html=`${nav('‹ Back','home')}<h1>Find a room</h1><div class="label">Day</div><div class="chips">${days.map(d=>chip(d,'day:'+d,state.day===d)).join('')}</div><div class="label">Time</div><div class="chips">${times.map(t=>chip(time(t),'time:'+t,state.time===t)).join('')}</div><div class="label">Group size</div><div class="chips">${['1','2–4','5+'].map(g=>chip(g,'group:'+g,state.group===g)).join('')}</div>${bottom(button('Search','results'))}`;break;
case 'results':html=`${nav('‹ Back','search')}<h1>Available rooms</h1><small>${state.day} · ${time(state.time)} · group of ${state.group}</small>${matches().length?matches().map(roomCard).join(''):centered('search','No rooms match your search','Try another time or a smaller group.')}${bottom(button('Change search','search','secondary'))}`;break;
case 'room':{let r=state.room;html=`${nav('‹ Back',state.origin)}<h1>${roomName(r)}</h1><div class="room-visual" role="img" aria-label="Study room placeholder illustration">${icon('room')}</div><small>Floor ${r.floor} · capacity ${r.capacity} · quiet zone</small><div class="label">Pick a time slot</div><div class="chips">${r.times.map(h=>chip(time(h),'slot:'+h,state.slot===h)).join('')}</div>${bottom(button(state.slot===null?'Book':'Book '+time(state.slot),'confirm','',state.slot===null),`<small style="text-align:center">${state.slot===null?'Choose a time above to enable booking.':state.day+', '+range(state.slot)}</small>`)}`;break;}
case 'confirm':case 'error':{const err=state.screen==='error';html=`${nav('‹ Back','room')}<h1>Confirm booking</h1>${details(state.room,state.day,state.slot)}${reminder()}${err?'<div class="error" role="alert"><strong>⚠ Slot just taken</strong><span>Someone booked this slot a moment ago. Please pick another time.</span></div>':''}${b&&!err?'<div class="card"><small>Confirming will replace your current booking in this demo.</small></div>':''}${bottom(err?button('Choose another time','retry'):button('Confirm','submit'),...(err?[button('Change search','search','secondary')]:[]))}`;break;}
case 'loading':html=`${nav('Cancel','confirm')}<div class="center" role="status"><span class="spinner" aria-hidden="true"></span><h2>Booking your room…</h2><small>This takes a few seconds.</small></div>`;break;
case 'booked':case 'extended':html=`${nav('Home','home')}${centered('check',state.screen==='booked'?'Booking confirmed':'Booking extended',b?roomName(b.room)+' · '+bookingText(b):'',true)}${bottom(button('Go to my booking','manage'))}`;break;
case 'manage':html=`${nav('Home','home')}<h1>My booking</h1>${b?`${cardBooking(b)}${button('Extend by 1 hour','extend')}<small>Extend your booking by one hour, or cancel it to release the room.</small>${button('Cancel booking','cancel','secondary')}`:centered('calendar','No active booking','Find a quiet space to get started.')}${!b?bottom(button('Find a room','search')):''}`;break;
case 'cancel':html=`${nav('Keep booking','manage')}<h1>Cancel this booking?</h1>${details(b.room,b.day,b.start,b.end)}<p class="muted">Your room will be released immediately. This cannot be undone.</p>${bottom(button('Yes, cancel booking','cancelYes','danger'))}`;break;
case 'cancelled':html=`${nav('Home','home')}<h1>My booking</h1>${centered('calendar','Booking cancelled','Your room has been released. You have no active booking.')}${bottom(button('Find a room','search'))}`;break;
case 'unavailable':html=`${nav('‹ Back','manage')}<h1>Extend booking</h1>${centered('calendar','No extension available','The next hour is unavailable. Your current booking is unchanged.')}${bottom(button('Back to my booking','manage'))}`;break;
default:html=brand();}
app.innerHTML=`<section class="screen" aria-label="${state.screen}">${html}</section>`;}
app.addEventListener('click',e=>{const target=e.target.closest('button[data-action]');if(!target||target.disabled)return;const [action,arg,extra]=target.dataset.action.split(':');switch(action){
case 'login':state.signedIn=true;store.set('signedIn',true);go('home');break;
case 'logout':state.signedIn=false;store.set('signedIn',false);go('login');break;
case 'day':state.day=arg;render();break;case 'time':state.time=Number(arg);render();break;case 'group':state.group=arg;render();break;
case 'homeRoom':case 'room':case 'quick':state.room=rooms.find(r=>r.id===arg);state.slot=action==='quick'?Number(extra):null;state.origin=action==='homeRoom'?'home':'results';state.reminder=false;state.minutes=10;go('room');break;
case 'slot':state.slot=Number(arg);render();break;case 'toggle':state.reminder=!state.reminder;render();break;case 'minutes':state.minutes=Number(arg);render();break;
case 'submit':if(state.slot===17){go('error');break;}go('loading');state.timer=setTimeout(()=>{state.timer=null;saveBooking({room:state.room,day:state.day,start:state.slot,end:state.slot+1,reminder:state.reminder,minutes:state.minutes,extended:false});go('booked')},1000);break;
case 'retry':state.slot=null;go('room');break;
case 'extend':if(!state.booking){go('manage');break;}if(state.booking.extended){go('unavailable');break;}saveBooking({...state.booking,end:state.booking.end+1,extended:true});go('extended');break;
case 'cancelYes':saveBooking(null);go('cancelled');break;
case 'search':state.room=null;state.slot=null;go('search');break;
case 'confirm':if(state.slot!==null&&state.room)go('confirm');break;
case 'cancel':if(state.booking)go('cancel');break;
case 'back':go('home');break;
case 'home':case 'results':case 'manage':go(action);break;
}});
go(state.signedIn?'home':'login');
