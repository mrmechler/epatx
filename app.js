const neighborhoods=[
  [
    "Paley Park",
    "urban",
    "Urban homes",
    "Located between Kieke Park and the planned Slaughter Lane extension; detached homes with rear-loaded garages and shared garden areas.",
    "paley-park",
    "Now selling",
    "1,086–1,794 sq. ft. · 2–4 beds",
    "Brookfield Residential · Tri Pointe Homes",
    null,
    null
  ],
  [
    "Prospect Park",
    "traditional",
    "Courtyard & single-family",
    "On the eastern side of the community, close to Highway 183. The developer describes substantial parkland as part of the neighborhood plan.",
    "prospect-park",
    "Now selling",
    "1,465–3,800 sq. ft. · 2–5 beds",
    "Brookfield Residential · Highland Homes · Perry Homes · Taylor Morrison",
    null,
    null
  ],
  [
    "Balboa Park",
    "traditional",
    "Courtyard homes",
    "Near Northfork Creek, with connections to the community trail system.",
    "balboa-park",
    "Now selling",
    "1,700–2,749 sq. ft. · 3–5 beds",
    "Newmark Homes · Pacesetter Homes",
    "assets/neighborhoods/balboa-park.webp",
    "Balboa Park neighborhood entrance"
  ],
  [
    "Pilot Park",
    "traditional",
    "Single-family",
    "Near McKinney Falls Parkway, with aviation-themed park features.",
    "pilot-park",
    "Now selling",
    "1,410–2,250 sq. ft. · 3–4 beds",
    "Brookfield Residential · Perry Homes",
    "assets/neighborhoods/pilot-park.webp",
    "Pilot Park outdoor recreation area"
  ],
  [
    "Union Park",
    "urban traditional",
    "Urban homes; established single-family homes in Union Park West",
    "Near The Union, Easton Bark and community trails. Union Park East and West are distinct sections.",
    "union-park",
    "Limited availability",
    "1,086–1,719 sq. ft. · 2–3 beds (listed new-home offering)",
    "Brookfield Residential",
    "assets/neighborhoods/union-park.webp",
    "Union Park gathering area"
  ],
  [
    "Union Village",
    "urban",
    "Urban homes",
    "Just off William Cannon Drive, with a play area featuring rolling terrain.",
    "union-village",
    "Now selling",
    "1,086–1,719 sq. ft. · 2–3 beds",
    "Brookfield Residential",
    "assets/neighborhoods/union-village.webp",
    "Union Village park"
  ],
  [
    "Discovery Park",
    "traditional",
    "Courtyard & single-family",
    "South of Newton Collins Elementary. Its park incorporates nature-inspired play and public art.",
    "discovery-park",
    "Now selling",
    "1,465–3,800 sq. ft. · 2–5 beds",
    "Brookfield Residential · Taylor Morrison · Perry Homes · Pacesetter Homes · Newmark Homes",
    "assets/neighborhoods/discovery-park.webp",
    "Discovery Park playground"
  ],
  [
    "Kieke Park",
    "traditional",
    "Courtyard & single-family",
    "East of Apogee Road in the southern part of the community, named for the family who owned much of the original land.",
    "kieke-park",
    "Limited availability",
    "1,465–3,800 sq. ft. · 3–4 beds",
    "Brookfield Residential · Newmark Homes · Pacesetter Homes · Perry Homes · Taylor Morrison",
    "assets/neighborhoods/kieke-park.webp",
    "Walkway at Kieke Park"
  ],
  [
    "Nelson Village",
    "urban traditional",
    "Townhomes & single-family",
    "Gated section with pocket parks and a dog park; near Newton Collins Elementary.",
    "nelson-village",
    "Now selling",
    "1,380–2,828 sq. ft. · 3–5 beds",
    "David Weekley Homes",
    null,
    null
  ],
  [
    "Skyline Park",
    "traditional",
    "Courtyard & single-family",
    "The neighborhood surrounds the 21-acre signature park and its scenic high point.",
    "skyline-park",
    "Developer sold out",
    null,
    null,
    "assets/neighborhoods/skyline-park.webp",
    "Skyline Park playground"
  ],
  [
    "Knob Hill",
    "traditional",
    "Single-family",
    "North of William Cannon Drive, featuring a hilltop park and a repurposed Austin trolley play structure.",
    "knob-hill",
    "Developer sold out",
    null,
    null,
    "assets/neighborhoods/knob-hill.webp",
    "Easton Park Trolley at Knob Hill"
  ],
  [
    "Bryant Park",
    "traditional",
    "Single-family",
    "Easton Park’s first neighborhood, where residents began moving in during 2017; features a large lawn and pavilion.",
    "bryant-park",
    "Developer sold out",
    null,
    null,
    "assets/neighborhoods/bryant-park.webp",
    "Bryant Park lawn"
  ]
];
const list=document.querySelector('#neighborhood-list'),count=document.querySelector('#count');
function filterNeighborhoods(f){
 const filtered=neighborhoods.filter(n=>f==='all'||n[1].split(' ').includes(f)||f==='new'&&n[5]!=='Developer sold out'||f==='resale'&&n[5]==='Developer sold out');
 list.innerHTML=filtered.map(n=>{const [name,types,home,description,slug,status,range,builders,img,caption]=n;const url='https://www.eastonparkatx.com/neighborhood/'+slug+'/';return '<details class="neighborhood"><summary><span>'+name+'<small class="neighborhood-status">'+status+'</small></span></summary><div class="neighborhood-content">'+(img?'<figure><img src="'+img+'" alt="'+caption+'" loading="lazy"><figcaption>'+caption+' · Easton Park developer</figcaption></figure>':'')+'<p><strong>'+home+'</strong><br>'+description+'</p>'+(range?'<p><strong>New-home plan range</strong><br>'+range+'</p>':'')+(builders?'<p><strong>Builders listed by developer</strong><br>'+builders+'</p>':'<p>Resale and rental opportunities may still be available.</p>')+'<a href="'+url+'">Official neighborhood details</a></div></details>';}).join('');
 count.textContent=filtered.length+' neighborhoods';
}
filterNeighborhoods('all');document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));filterNeighborhoods(b.dataset.filter);}));
const header=document.querySelector('#header'),menu=document.querySelector('.menu');menu.onclick=()=>{const open=header.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Close':'Menu';};document.querySelectorAll('nav a').forEach(a=>a.onclick=()=>{header.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='Menu';});
const scenes=[...document.querySelectorAll('.scene')],chapters=[...document.querySelectorAll('[data-scene]')],dots=[...document.querySelectorAll('.stage-dots i')],names=['The outdoors','Skyline Park','The Union'];
let last=-1,ticking=false;function scroll(){header.classList.toggle('solid',window.scrollY>window.innerHeight*.78);document.documentElement.style.setProperty('--hero-shift',Math.min(window.scrollY*.19,120)+'px');let active=0,min=Infinity;chapters.forEach((c,i)=>{let r=c.getBoundingClientRect(),d=Math.abs(r.top+r.height/2-window.innerHeight*.62);if(d<min){min=d;active=i;}});if(active!==last){scenes.forEach((s,i)=>s.classList.toggle('on',i===active));dots.forEach((d,i)=>d.classList.toggle('active',i===active));document.querySelector('#stage-name').textContent=names[active];last=active;}ticking=false;}
window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(scroll);}},{passive:true});window.addEventListener('resize',scroll);scroll();
const a=window.EPATX_AGENT;document.querySelector('#agent-photo').src=a.photo;document.querySelector('#agent-photo').alt=a.name;document.querySelector('#agent-name').textContent=a.name;document.querySelector('#agent-title').textContent=a.title+' | '+a.brokerage;document.querySelector('#agent-logo').src=a.logo;document.querySelector('#agent-logo').alt=a.brokerage;let phone=document.querySelector('#agent-phone');phone.href='tel:'+a.phoneURI;phone.textContent=a.phone;let email=document.querySelector('#agent-email');email.href='mailto:'+a.email;email.textContent=a.email;for(const [id,url] of [['iabs',a.iabs],['cpn',a.cpn],['agent-profile',a.profile]])document.querySelector('#'+id).href=url;document.querySelector('#year').textContent=new Date().getFullYear();
document.querySelectorAll('[data-intent]').forEach(link=>link.addEventListener('click',()=>{document.querySelector('#intent').value=link.dataset.intent;}));document.querySelector('#inquiry').addEventListener('submit',e=>{e.preventDefault();const val=id=>document.getElementById(id).value;location.href='mailto:'+a.email+'?subject='+encodeURIComponent('EPATX.COM — '+val('intent'))+'&body='+encodeURIComponent('Name: '+val('name')+'\nEmail: '+val('email')+'\nInterest: '+val('intent')+'\n\n'+val('notes'));});
