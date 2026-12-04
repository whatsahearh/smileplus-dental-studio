'use strict';

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
const iconPaths = {
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 4h2m4 0h2"/>',
  menu: '<path d="M3 7h18M3 12h18M3 17h18"/>',
  pin: '<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  door: '<path d="M3 21h18M6 21V4l10-1v18m0-16h3v16m-7-8h.1"/>',
  chat: '<path d="M20 15a3 3 0 0 1-3 3H9l-5 3v-5a3 3 0 0 1-1-2V7a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3Z"/><path d="M7 9h9m-9 4h6"/>',
  clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1"/><path d="m8 13 2 2 5-5"/>'
};
$$('i[data-icon]').forEach(node => {
  node.setAttribute('aria-hidden', 'true');
  node.innerHTML = '<svg viewBox="0 0 24 24">' + iconPaths[node.dataset.icon] + '</svg>';
});

const services = [
  {id:'first', title:'First visit & checkup', image:'team', alt:'A dentist listening to a patient in the studio', minutes:60, fee:1200,
   intro:'A conversation, an exam, and a plan for what comes next.', description:'Meet your dentist and talk through your dental history and priorities. There is time for an examination, questions and a written outline of the next steps.', team:['mira','leo']},
  {id:'clean', title:'Hygiene & cleaning', image:'consult', alt:'A dental mirror resting next to a model of teeth', minutes:45, fee:1800,
   intro:'A dedicated cleaning visit with time for everyday care questions.', description:'Your clinician talks through your usual routine, explains the cleaning appointment and makes time for questions about caring for your smile at home.', team:['leo','mira']},
  {id:'cosmetic', title:'Cosmetic consultation', image:'ceramic', alt:'A dentist comparing ceramic enamel shades', minutes:45, fee:1500,
   intro:'Explore the details you would like to change about your smile.', description:'Bring your ideas or a reference photo. Discuss your priorities, compare shade samples, and explore possible options, costs and timelines with the dentist.', team:['nina']}
];
const clinicians = {
  mira:{name:'Dr. Mira Allen',days:[0,3,4,6]}, leo:{name:'Dr. Leo Reed',days:[1,2,4,5]},
  nina:{name:'Dr. Nina Park',days:[1,3,5,6]}
};
const currency = new Intl.NumberFormat('en-US',{maximumFractionDigits:0});
const fee = s => '₴' + currency.format(s.fee);
const serviceById = id => services.find(s => s.id === id);
$('#treatment-list').innerHTML = services.map(s => `<button class="card reveal" data-detail="${s.id}" aria-label="Explore ${s.title}"><span class="card-media"><img src="./assets/${s.image}.webp" loading="lazy" alt="${s.alt}"></span><span class="card-copy"><span class="card-title">${s.title}</span><span class="card-desc">${s.intro}</span><span class="card-foot"><span>${s.minutes} min · ${fee(s)}</span><span class="plus" aria-hidden="true"><svg viewBox="0 0 16 16" width="16" height="16"><path d="M3 8h10M8 3v10" fill="none" stroke="currentColor" stroke-width="2"/></svg></span></span></span></button>`).join('');

const questions = [
 ['What happens at my first visit?', 'We start with a conversation about your goals, followed by an exam and time to discuss your questions. The first-visit appointment allows 60 minutes.'],
 ['How much does a visit cost?', 'The demo fee is ₴1,200 for a first visit, ₴1,800 for a hygiene visit and ₴1,500 for a cosmetic consultation. Each treatment card shows its fee before you book.'],
 ['Can I choose my dentist?', 'Yes. Choose a treatment, then select a dentist to see their appointment days and start times. All times are shown in Kyiv time.'],
 ['Are weekend appointments available?', 'Yes. Saturday and Sunday studio hours are 09:00–15:00. Weekend availability depends on the treatment and dentist.'],
 ['Does this demo create a real appointment?', 'This is a portfolio experience. Try the booking with sample details. Confirmation is shown in this tab and no email is sent or appointment created at a clinic.']
];
$('#questions').innerHTML = questions.map(([q,a],i) => `<details ${i===0?'open':''}><summary>${q}</summary><p>${a}</p></details>`).join('');
const reviews = [
 ['I came in with a list of questions. We actually sat down and went through every one before I got into the chair.', 'Alex M.', 'First visit'],
 ['Choosing a Saturday appointment around my shifts was simple. I knew exactly how long to set aside.', 'Jamie R.', 'Hygiene visit'],
 ['Seeing the shade samples and talking through the options helped me decide what I wanted to do next.', 'Sam T.', 'Cosmetic consultation']
];
let reviewIndex = 0;
function showReview(index) {
  reviewIndex = (index + reviews.length) % reviews.length;
  const [quote,name,treatment] = reviews[reviewIndex];
  $('#review').innerHTML = `<div class="motion"><blockquote>${quote}</blockquote><p class="review-person"><strong>${name}</strong> · ${treatment}</p></div>`;
  $$('#review-dots button').forEach((b,i) => b.setAttribute('aria-pressed',String(i===reviewIndex)));
}
reviews.forEach((_,i) => {
  const b = document.createElement('button'); b.className='dot';
  b.setAttribute('aria-label','Read review '+(i+1)); b.onclick=()=>showReview(i);
  $('#review-dots').append(b);
});
$('#prev-review').onclick=()=>showReview(reviewIndex-1);
$('#next-review').onclick=()=>showReview(reviewIndex+1);
showReview(0);

const menu = $('#menu'), nav = $('#nav');
function toggleMenu(open) {
  nav.classList.toggle('open',open); menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Close menu':'Open menu');
}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target) && (!nav.contains(e.target)||e.target.closest('a'))) toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}});
if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('seen');reveal.unobserve(entry.target)}
  }),{threshold:.08});
  $$('.reveal').forEach(el=>reveal.observe(el));
  new IntersectionObserver(([entry])=>$('.mobilebook').classList.toggle('show',entry.boundingClientRect.bottom<0)).observe($('.hero'));
}

const detail = $('#detail'), booking = $('#booking'), body = $('#booking-body');
$$('dialog').forEach(dialog=>{
  $('.close',dialog).onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  });
});
function showDetail(s) {
  $('#detail-body').innerHTML = `<img class="detail-img" src="./assets/${s.image}.webp" alt="${s.alt}"><h2 id="detail-title">${s.title}</h2><p>${s.description}</p><div class="detail-facts"><span>Visit length<b>${s.minutes} minutes</b></span><span>Example fee<b>${fee(s)}</b></span></div><button class="pill dark" data-book="${s.id}">Book this visit</button>`;
  detail.showModal();
}

const busy = new Set(); // Only occupied slots, in memory for the lifetime of this tab.
let step, draft;
const stages = ['Treatment','Dentist & time','Your details','Review'];
function startBooking(id) {
  if(detail.open)detail.close();
  toggleMenu(false);
  draft={service:serviceById(id)?.id||'',doctor:'',date:'',time:'',name:'',email:''};
  step=1; renderStep(false); booking.showModal();
}
booking.addEventListener('close',()=>{draft=null;body.replaceChildren()});
document.addEventListener('click',e=>{
  const book=e.target.closest('[data-book]'), guide=e.target.closest('[data-detail]');
  if(book)startBooking(book.dataset.book);
  else if(guide)showDetail(serviceById(guide.dataset.detail));
});
function kyivDay() {
  const parts = new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Kyiv',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  const field=t=>parts.find(p=>p.type===t).value;
  return field('year')+'-'+field('month')+'-'+field('day');
}
function shiftDay(day,offset) {
  const date=new Date(day+'T12:00:00Z');date.setUTCDate(date.getUTCDate()+offset);return date.toISOString().slice(0,10);
}
const weekday = day=>new Date(day+'T12:00:00Z').getUTCDay();
const displayDay = day=>new Intl.DateTimeFormat('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(day+'T12:00:00Z'));
function availableDays() {
  const today=kyivDay(), days=[];
  for(let n=1;n<=30;n++){const day=shiftDay(today,n);if(clinicians[draft.doctor].days.includes(weekday(day)))days.push(day)}
  return days;
}
function times() {
  if(!draft.date || !availableDays().includes(draft.date))return [];
  const day=weekday(draft.date), hours=day===0||day===6?[9,10,11,13,14]:[9,10,11,13,14,16,17,18];
  return hours.map(h=>String(h).padStart(2,'0')+':00').filter(t=>!busy.has([draft.doctor,draft.date,t].join('|')));
}
function initSchedule() {
  const team=serviceById(draft.service).team;
  if(!team.includes(draft.doctor)) draft.doctor=team[0];
  const days=availableDays();
  if(!days.includes(draft.date)){draft.date=days[0]||'';draft.time=''}
  if(!times().includes(draft.time))draft.time='';
}
const escapeHTML=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function summary() {
  const s=serviceById(draft.service);
  const rows=[['Treatment',s.title],['Dentist',clinicians[draft.doctor].name],['Date',displayDay(draft.date)],['Time',draft.time+' · Kyiv time'],['Length / fee',s.minutes+' min · '+fee(s)],['Guest',draft.name],['Email',draft.email]];
  return '<dl class="summary">'+rows.map(([k,v])=>'<dt>'+k+'</dt><dd>'+escapeHTML(v)+'</dd>').join('')+'</dl>';
}
function scheduleFields() {
  const s=serviceById(draft.service),available=times();
  const options=(items,current)=>items.map(([id,label])=>`<option value="${id}" ${id===current?'selected':''}>${label}</option>`).join('');
  return `<div class="two"><label class="field">Dentist<select id="doctor">${options(s.team.map(id=>[id,clinicians[id].name]),draft.doctor)}</select></label><label class="field">Available date<select id="date">${options(availableDays().map(d=>[d,displayDay(d)]),draft.date)}</select></label></div><strong class="slot-label">Start time <small>(Kyiv time)</small></strong><div class="slots">${available.map(t=>`<button class="slot" type="button" aria-pressed="${t===draft.time}" data-time="${t}">${t}</button>`).join('')}</div>${available.length?'':'<p>No openings on this date. Choose another day.</p>'}`;
}
function renderStep(focusTitle=true) {
  let title,desc,fields;
  if(step===1){
    title='Choose your visit.';desc='Explore example fees and appointment lengths.';
    fields='<div class="choices">'+services.map(s=>`<button type="button" class="choice" data-service="${s.id}" aria-pressed="${draft.service===s.id}"><b>${s.title}</b><span>${s.minutes} min · ${fee(s)}</span></button>`).join('')+'</div>';
  }else if(step===2){
    initSchedule();title='Find a time.';desc=serviceById(draft.service).title+' · Appointments in the next 30 days.';fields=scheduleFields();
  }else if(step===3){
    title='Your details.';desc='Use sample details to try the booking. They stay in this tab.';
    fields=`<label class="field">Name<input name="name" id="guest-name" required maxlength="80" autocomplete="off" placeholder="Alex Taylor" value="${escapeHTML(draft.name)}"></label><label class="field">Email<input name="email" required type="email" maxlength="150" autocomplete="off" placeholder="alex@example.com" value="${escapeHTML(draft.email)}"></label>`;
  }else{
    title='Review your visit.';desc='Check the details before confirming your demo visit.';fields=summary();
  }
  body.innerHTML=`<div class="steps" aria-hidden="true">${stages.map((_,i)=>`<span class="${i<step?'on':''}"></span>`).join('')}</div><span class="step-label">Step ${step} of 4 · ${stages[step-1]}</span><div class="motion"><h2 id="booking-title" tabindex="-1">${title}</h2><p>${desc}</p><form id="step-form">${fields}<div class="controls">${step>1?'<button type="button" class="back">Back</button>':''}<button class="pill dark next" ${(step===1&&!draft.service)||(step===2&&!draft.time)?'disabled':''}>${step===4?'Confirm demo visit':'Continue'}</button></div></form></div>`;
  booking.scrollTop=0;
  if(focusTitle)$('#booking-title').focus({preventScroll:true});
}
body.addEventListener('input',e=>{
  if(step===3 && ['name','email'].includes(e.target.name)){draft[e.target.name]=e.target.value;e.target.setCustomValidity('')}
});
body.addEventListener('change',e=>{
  if(!['doctor','date'].includes(e.target.id))return;
  draft[e.target.id]=e.target.value;
  if(e.target.id==='doctor')draft.date='';
  draft.time='';renderStep(false);$('#'+e.target.id).focus();
});
body.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.classList.contains('back')){step--;renderStep();return}
  if(b.dataset.service){
    if(draft.service!==b.dataset.service) Object.assign(draft,{service:b.dataset.service,doctor:'',date:'',time:''});
    $$('.choice',body).forEach(el=>el.setAttribute('aria-pressed',String(el===b)));$('.next',body).disabled=false;
  }else if(b.dataset.time){
    draft.time=b.dataset.time;$$('.slot',body).forEach(el=>el.setAttribute('aria-pressed',String(el===b)));$('.next',body).disabled=false;
  }else if(b.id==='finish')booking.close();
});
body.addEventListener('submit',e=>{
  e.preventDefault();
  if(step===1&&!serviceById(draft.service))return;
  if(step===2&&!times().includes(draft.time)){renderStep();return}
  if(step===3){
    draft.name=e.target.elements.name.value.trim();draft.email=e.target.elements.email.value.trim();
    if(!draft.name){const input=e.target.elements.name;input.setCustomValidity('Enter a name for this demo visit.');input.reportValidity();return}
  }
  if(step<4){step++;renderStep();return}
  if(!times().includes(draft.time)){step=2;draft.time='';renderStep();return}
  busy.add([draft.doctor,draft.date,draft.time].join('|'));
  body.innerHTML=`<div class="motion"><span class="done-icon" aria-hidden="true">✓</span><h2 id="booking-title" tabindex="-1">Demo visit confirmed.</h2><p>${escapeHTML(draft.name)}, your sample visit is set for ${displayDay(draft.date)} at ${draft.time} Kyiv time.</p>${summary()}<p class="hint">This slot is held for the rest of this page session. This portfolio demo does not contact a clinic or send email.</p><button class="pill dark" id="finish">Done</button></div>`;
  booking.scrollTop=0;$('#booking-title').focus({preventScroll:true});
});
