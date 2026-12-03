'use strict';
const $ = (s) => document.querySelector(s);
const fields = $('#fields'), result = $('#result'), errorBox = $('#error');
let mode = 'exact', liveTimer = null;
const todayISO = () => { const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
const dateField = (id,label,value='',hint='') => `<div class="field"><label for="${id}">${label}</label><input id="${id}" type="date" min="1000-01-01" max="9999-12-31" value="${value}" ${hint}></div>`;
const descriptions={exact:'Enter your date of birth to calculate your exact age.',compare:'Compare two birthdays and see the exact age gap between them.',baby:'Track a little one’s age in years, months, weeks and days.',eligibility:'Check whether a person has reached a chosen age on a selected date.'};
function renderFields(){
 $('#modeDescription').textContent=descriptions[mode]; $('#formOptions').style.display=['exact','baby'].includes(mode)?'flex':'none';
 if(mode==='exact'||mode==='baby') fields.innerHTML=dateField('birthDate','DATE OF BIRTH')+dateField('asOfDate','CALCULATE AGE AS OF',todayISO());
 if(mode==='compare') fields.innerHTML=dateField('birthDate','FIRST DATE OF BIRTH')+dateField('secondDate','SECOND DATE OF BIRTH');
 if(mode==='eligibility') fields.innerHTML=dateField('birthDate','DATE OF BIRTH')+`<div class="field"><label for="threshold">AGE REQUIREMENT</label><input id="threshold" type="number" min="0" max="120" value="18"></div>`;
 $('#useToday').checked=true; $('#includeTime').checked=false; $('#asOfDate')?.toggleAttribute('disabled',true);
}
function parseDate(id){const v=$(`#${id}`)?.value;if(!v||!/^\d{4}-\d{2}-\d{2}$/.test(v))return null;const [y,m,d]=v.split('-').map(Number);if(y<1000||y>9999)return null;const date=new Date(y,m-1,d);if(date.getFullYear()!==y||date.getMonth()!==m-1||date.getDate()!==d)return null;return date;}
function addMonths(date,n){const d=new Date(date.getFullYear(),date.getMonth()+n,1);const day=Math.min(date.getDate(),new Date(d.getFullYear(),d.getMonth()+1,0).getDate());d.setDate(day);return d;}
function diffYMD(start,end){let years=end.getFullYear()-start.getFullYear();let anchor=new Date(start);anchor.setFullYear(start.getFullYear()+years);if(anchor>end)years--;anchor=new Date(start);anchor.setFullYear(start.getFullYear()+years);let months=0;while(months<12&&addMonths(anchor,months+1)<=end)months++;anchor=addMonths(anchor,months);const days=Math.floor((Date.UTC(end.getFullYear(),end.getMonth(),end.getDate())-Date.UTC(anchor.getFullYear(),anchor.getMonth(),anchor.getDate()))/86400000);return{years,months,days};}
function nextBirthday(birth,now){let next=new Date(now.getFullYear(),birth.getMonth(),birth.getDate());if(birth.getMonth()===1&&birth.getDate()===29&&next.getMonth()!==1)next=new Date(now.getFullYear(),2,1);if(next<new Date(now.getFullYear(),now.getMonth(),now.getDate())){next=new Date(now.getFullYear()+1,birth.getMonth(),birth.getDate());if(birth.getMonth()===1&&birth.getDate()===29&&next.getMonth()!==1)next=new Date(now.getFullYear()+1,2,1);}return next;}
function show(html){result.classList.remove('empty');result.innerHTML=html;}
function ageResult(birth,asOf,heading='YOUR EXACT AGE'){
 const diff=diffYMD(birth,asOf);
 const days=Math.floor((Date.UTC(asOf.getFullYear(),asOf.getMonth(),asOf.getDate())-Date.UTC(birth.getFullYear(),birth.getMonth(),birth.getDate()))/86400000);
 const totalSeconds=Math.max(0,Math.floor((asOf-birth)/1000));
 const next=nextBirthday(birth,asOf);
 const toBirthday=Math.ceil((Date.UTC(next.getFullYear(),next.getMonth(),next.getDate())-Date.UTC(asOf.getFullYear(),asOf.getMonth(),asOf.getDate()))/86400000);
 $('#heroYears').innerHTML=`${diff.years}<small>years</small>`;
 $('#heroSummary').textContent=`${diff.months} months · ${diff.days} days`;
 $('#heroDays').textContent=days.toLocaleString();
 $('#heroNext').textContent=toBirthday;
 const totalWeeks=Math.floor(days/7),hours=Math.floor(totalSeconds/3600),minutes=Math.floor(totalSeconds/60);
 const elapsedDays=Math.floor(totalSeconds/86400);
 const remainder=totalSeconds%86400;
 const clockHours=String(Math.floor(remainder/3600)).padStart(2,'0');
 const clockMinutes=String(Math.floor((remainder%3600)/60)).padStart(2,'0');
 const clockSeconds=String(remainder%60).padStart(2,'0');
 const liveNow=asOf.toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit',second:'2-digit'});
 const lastMilestone=Math.floor(days/1000)*1000;
 let milestoneMarkup;
 if(lastMilestone>=1000){
   const milestoneDate=new Date(birth);
   milestoneDate.setDate(milestoneDate.getDate()+lastMilestone);
   milestoneMarkup=`<div class="milestone-celebration"><span class="milestone-sparkle">✦</span><div><strong>Last milestone: ${lastMilestone.toLocaleString()} days lived</strong><p>Reached on ${milestoneDate.toLocaleDateString(undefined,{day:'numeric',month:'long',year:'numeric'})}. Congratulations!</p></div></div>`;
 }else{
   milestoneMarkup=`<div class="milestone-celebration upcoming"><span class="milestone-sparkle">✧</span><div><strong>Your first milestone is ahead</strong><p>Your 1,000-day celebration is still to come. Keep counting!</p></div></div>`;
 }
 show(`<div class="result-head"><div><div class="result-kicker">${heading}</div><div class="result-age">${diff.years} years, ${diff.months} months, ${diff.days} days</div><div class="result-sub">Born ${birth.toLocaleDateString(undefined,{day:'numeric',month:'long',year:'numeric'})}</div></div><div class="live-dot">LIVE</div></div><div class="live-recorder"><div class="recorder-heading"><span class="recorder-pulse"></span><span>LIVE TIME RECORDER</span><small>Updated ${liveNow}</small></div><div class="recorder-time"><span>${elapsedDays.toLocaleString()} <small>days</small></span><strong>${clockHours}<i>:</i>${clockMinutes}<i>:</i>${clockSeconds}</strong></div><p>Elapsed time since your date of birth, measured against the current local clock.</p></div><div class="result-grid"><div class="metric"><b>${days.toLocaleString()}</b><span>Total calendar days</span></div><div class="metric"><b>${totalWeeks.toLocaleString()}</b><span>Total weeks</span></div><div class="metric"><b>${hours.toLocaleString()}</b><span>Total hours</span></div><div class="metric"><b>${minutes.toLocaleString()}</b><span>Total minutes</span></div><div class="metric"><b>${totalSeconds.toLocaleString()}</b><span>Total seconds</span></div><div class="metric"><b>${(diff.years*12+diff.months).toLocaleString()}</b><span>Completed months</span></div></div><div class="extra-line">✦ Next birthday: <b>${next.toLocaleDateString(undefined,{day:'numeric',month:'long',year:'numeric'})}</b> · ${toBirthday} days to go</div>${milestoneMarkup}`);
}
function calculate(){errorBox.textContent='';clearInterval(liveTimer);try{
 if(mode==='compare'){const a=parseDate('birthDate'),b=parseDate('secondDate');if(!a||!b)throw Error('Please enter both dates using four-digit years (1000–9999).');const first=a<=b?a:b,second=a<=b?b:a,d=diffYMD(first,second),days=Math.round((second-first)/86400000);show(`<div class="result-kicker">AGE DIFFERENCE</div><div class="result-age">${d.years} years, ${d.months} months, ${d.days} days</div><p>${days.toLocaleString()} days between the two dates.</p><div class="extra-line">Earlier date: ${first.toLocaleDateString()} · Later date: ${second.toLocaleDateString()}</div>`);return;}
 const birth=parseDate('birthDate');if(!birth)throw Error('Please enter a valid date of birth using a four-digit year (1000–9999).');if($('#includeTime').checked){const time=$('#birthTime')?.value||'00:00';const [hh,mm]=time.split(':').map(Number);birth.setHours(hh,mm,0,0);}if(birth>new Date())throw Error('Date of birth cannot be in the future.');
 if(mode==='eligibility'){const threshold=Number($('#threshold').value);if(!Number.isInteger(threshold)||threshold<0||threshold>120)throw Error('Enter an age requirement between 0 and 120.');const cutoff=new Date(birth);cutoff.setFullYear(cutoff.getFullYear()+threshold);const now=parseDate('asOfDate')||new Date();const eligible=now>=cutoff;show(`<div class="result-kicker">ELIGIBILITY CHECK</div><div class="result-age">${eligible?'Age requirement reached':'Not yet eligible'}</div><p>${eligible?'The selected date is on or after':'The selected date is before'} the ${threshold}-year threshold.</p><div class="extra-line">Threshold date: ${cutoff.toLocaleDateString(undefined,{day:'numeric',month:'long',year:'numeric'})}</div>`);return;}
 const live=$('#useToday').checked;const asOf=live?new Date():parseDate('asOfDate');if(!asOf)throw Error('Please choose a valid calculation date with a four-digit year (1000–9999).');if(asOf<birth)throw Error('The calculation date cannot be before the date of birth.');clearInterval(liveTimer);const heading=mode==='baby'?'BABY AGE BREAKDOWN':'YOUR EXACT AGE';ageResult(birth,asOf,heading);if(live){liveTimer=setInterval(()=>{const now=new Date();if(now>=birth)ageResult(birth,now,heading);},1000);}
 }catch(e){errorBox.textContent=e.message;}}
$('.tabs').addEventListener('click',e=>{const btn=e.target.closest('.tab');if(!btn)return;clearInterval(liveTimer);mode=btn.dataset.mode;document.querySelectorAll('.tab').forEach(t=>{t.classList.toggle('active',t===btn);t.setAttribute('aria-selected',t===btn?'true':'false');});renderFields();result.className='result-card empty';result.innerHTML='<div class="empty-icon">✧</div><h3>Your result appears here</h3><p>Enter the required details and calculate.</p>';errorBox.textContent='';});
$('#useToday').addEventListener('change',e=>{clearInterval(liveTimer);const input=$('#asOfDate');if(input){input.disabled=e.target.checked;input.value=e.target.checked?todayISO():input.value;}});
$('#includeTime').addEventListener('change',e=>{if(!['exact','baby'].includes(mode))return;const existing=$('#birthTime');if(e.target.checked&&!existing){const node=document.createElement('div');node.className='field';node.innerHTML='<label for="birthTime">TIME OF BIRTH (OPTIONAL)</label><input id="birthTime" type="time" value="00:00">';fields.appendChild(node);}else if(!e.target.checked&&existing){existing.closest('.field').remove();}clearInterval(liveTimer);});
$('#calculateBtn').addEventListener('click',calculate);$('#resetBtn').addEventListener('click',()=>{clearInterval(liveTimer);renderFields();errorBox.textContent='';result.className='result-card empty';result.innerHTML='<div class="empty-icon">✧</div><h3>Your exact age appears here</h3><p>Choose a date of birth and calculate to reveal your timeline.</p>';$('#heroYears').innerHTML='—<small>years</small>';$('#heroSummary').textContent='Your story, counted precisely.';$('#heroDays').textContent='—';$('#heroNext').textContent='—';});
renderFields();
