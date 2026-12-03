const places = {
  island: {date:'Immigration station · 1910–1940',title:'Angel Island',body:'An island in the bay became a place of inspection and detention. Henry Wong’s account brings us inside the long wait for an admission decision.',link:'#island'},
  chinatown: {date:'Rebuilding a community · 1906',title:'San Francisco Chinatown',body:'After the earthquake and fire, relocation proposals threatened residents’ return. A Chinese-language newspaper outlined ways to rebuild the neighborhood.',link:'#chinatown'},
  oakland: {date:'A newspaper keeps publishing · 1906',title:'Oakland',body:'Chung Sai Yat Po published from temporary Oakland headquarters after the earthquake, circulating information and proposals for rebuilding Chinatown.',link:'#chinatown'}
};
const timeline = {
  1882:['Federal policy','The Chinese Exclusion Act','The act suspended Chinese labor immigration for ten years. Exclusion was later extended, shaping the system that Henry Wong encountered decades afterward.','https://www.archives.gov/milestone-documents/chinese-exclusion-act'],
  1906:['Community action','A proposal to rebuild','After the earthquake and fire, the April 29 Chung Sai Yat Po editorial urged attorneys, property owners and renters to act in support of rebuilding Chinatown.','https://www.chsa.org/wp-content/uploads/2013/04/Relocation.pdf'],
  1910:['A place of inspection','Angel Island station opens','The immigration station began operating in San Francisco Bay. Its history includes the inspection and detention of immigrants from many countries.','https://www.aiisf.org/history'],
  1927:['Personal testimony','Henry Wong waits','Wong later recalled repeated interviews and a continuing wait for admission. He remembered writing a poem on the wooden wall of the barracks corridor in August.','https://www.aiisf.org/vor-lost-poetry'],
  1943:['A change in the law','Exclusion laws repealed','Congress repealed the Chinese exclusion laws. A small immigration quota remained, and foreign-born Chinese gained the right to seek naturalization.','https://www.archives.gov/milestone-documents/chinese-exclusion-act']
};
const perspectives = {
law:`<div class="law-layout"><button class="image-open" data-image="exclusion-act.jpg" data-caption="Chinese Exclusion Act · May 6, 1882 · National Archives, Record Group 11. First page." aria-label="Enlarge the Chinese Exclusion Act"><img src="exclusion-act.jpg" alt="First page of the handwritten Chinese Exclusion Act of 1882."></button><div><p class="eyebrow">Federal document · 1882</p><h4>Who was permitted to enter?</h4><p>The act suspended immigration by Chinese laborers. Certain other categories of entrants had to document their eligibility.</p><p class="source-note">This document sets out the rules. Later extensions continued the exclusion system.</p><a class="underlink" href="https://www.archives.gov/milestone-documents/chinese-exclusion-act" target="_blank" rel="noopener">View the act &amp; transcript <span class="arrow-icon" aria-hidden="true"></span></a></div></div>`,
memory:`<div class="memory-text"><p class="eyebrow">Personal recollection · events of 1927</p><h4>How did waiting feel?</h4><p>Wong remembered repeated interviews across half a year, still without an admission decision. He wrote a poem with a fountain pen on a wooden corridor wall.</p><p class="source-note">Wong recalled this experience later in life. AIISF credits his family for providing the poem and translation in 2004.</p><a class="underlink" href="https://www.aiisf.org/vor-lost-poetry" target="_blank" rel="noopener">Read his account at AIISF <span class="arrow-icon" aria-hidden="true"></span></a></div>`
};
const strategies = {
lawyers:['Seek legal representation.','The editorial urged the community to hire attorneys to represent its interests.'],
owners:['Begin rebuilding.','The editorial called on Chinese property owners to restore their buildings, presenting ownership as a basis for returning to the neighborhood.'],
tenants:['Speak with the landlord.','The editorial advised renters to ask their landlords to rebuild and rent to them again. Their ability to return depended on another person’s decision.']
};
const sources = {
documents:[
['Personal recollection','Henry Wong’s lost poetry','Angel Island Immigration Station Foundation, Voices of Resilience (2020). Poem and translation provided by Wong’s family (2004).','https://www.aiisf.org/vor-lost-poetry'],
['Federal document','Chinese Exclusion Act','May 6, 1882. National Archives, Record Group 11. Scan, transcript and historical overview.','https://www.archives.gov/milestone-documents/chinese-exclusion-act'],
['Editorial in translation','Rebuilding Chinatown','Chung Sai Yat Po, April 29, 1906. Presented in Anna Naruta’s Relocation, CHSA (2006), p. 2. Translation by Danny Loong.','https://www.chsa.org/wp-content/uploads/2013/04/Relocation.pdf'],
['Historical context','1906 earthquake and Chinese displacement','National Park Service. Background on proposals to relocate Chinatown and its rebuilding at the original location.','https://www.nps.gov/prsf/learn/historyculture/1906-earthquake-chinese-treatment.htm'],
['Photograph','The Heart of Chinatown, San Francisco, Cal.','Detroit Publishing Co., circa 1906. Library of Congress, LC-DIG-det-4a13265. No known publication restrictions listed.','https://www.loc.gov/pictures/item/2016805947/'],
['Photograph','Immigration station, Angel Island, Cal.','Library of Congress, ds.03059. Contextual view of the station. The photograph does not identify Henry Wong.','https://www.loc.gov/pictures/item/2007660596/']
],
books:[
['Erika Lee · 2003','At America’s Gates','Chinese Immigration during the Exclusion Era, 1882–1943. University of North Carolina Press.','https://uncpress.org/9780807863138/at-americas-gates/'],
['Erika Lee & Judy Yung · 2010','Angel Island','Immigrant Gateway to America. Oxford University Press.','https://books.google.com/books?id=pVMMFDUgxdMC'],
['Him Mark Lai, Genny Lim & Judy Yung, editors · 2014','Island','Poetry and History of Chinese Immigrants on Angel Island, 1910–1940. Second edition. University of Washington Press.','https://uwapress.uw.edu/book/9780295994079/island/'],
['Yong Chen · 2000','Chinese San Francisco','1850–1943, A Trans-Pacific Community. Stanford University Press.','https://library.cca.edu/bib/75331'],
['Judy Yung · 1995','Unbound Feet','A Social History of Chinese Women in San Francisco. University of California Press.','https://www.ucpress.edu/book/9780520088672/unbound-feet'],
['Ibram X. Kendi · 2019','How to Be an Antiracist','One World. The course framework for considering policy, power and racial equity.','https://pegasus.law.columbia.edu/record/1105286']
]};
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
function animatePanel(panel) {
  panel.classList.remove('fade-in');
  requestAnimationFrame(() => panel.classList.add('fade-in'));
}
function activateTab(button) {
 const group=button.closest('[role="tablist"]');
 group.querySelectorAll('[role="tab"]').forEach(tab=>{
   const active=tab===button;
   tab.setAttribute('aria-selected',String(active));
   tab.tabIndex=active?0:-1;
 });
}
$$('.map-point').forEach(button=>button.addEventListener('click',()=>{
 const place=places[button.dataset.place];
 $$('.map-point').forEach(point=>{const active=point===button;point.classList.toggle('active',active);point.setAttribute('aria-pressed',String(active));});
 $('#place-date').textContent=place.date;
 $('#place-title').textContent=place.title;
 $('#place-body').textContent=place.body;
 $('#place-link').href=place.link;
 animatePanel($('.place-detail'));
}));
$$('[data-year]').forEach(button=>button.addEventListener('click',()=>{
 const [category,title,body,source]=timeline[button.dataset.year];
 activateTab(button);
 $('#timeline-panel').setAttribute('aria-labelledby',button.id);
 $('#timeline-year').textContent=button.dataset.year;
 $('#timeline-category').textContent=category;
 $('#timeline-title').textContent=title;
 $('#timeline-body').textContent=body;
 $('#timeline-source').href=source;
 animatePanel($('#timeline-panel'));
}));
function setPerspective(button){
 activateTab(button);
 $('#perspective-panel').setAttribute('aria-labelledby',button.id);
 $('#perspective-panel').innerHTML=perspectives[button.dataset.view];
 animatePanel($('#perspective-panel'));
}
$$('[data-view]').forEach(button=>button.addEventListener('click',()=>setPerspective(button)));
setPerspective($('#view-law'));
$$('[data-strategy]').forEach(button=>button.addEventListener('click',()=>{
 activateTab(button);
 $('#strategy-panel').setAttribute('aria-labelledby',button.id);
 const [title,body]=strategies[button.dataset.strategy];
 $('#strategy-panel').innerHTML=`<h5>${title}</h5><p>${body}</p>`;
 animatePanel($('#strategy-panel'));
}));
function renderSources(filter){
 $('#source-list').innerHTML=sources[filter].map(([category,title,description,url])=>`<a class="source-item" href="${url}" target="_blank" rel="noopener"><p class="eyebrow">${category}</p><h3>${title} <span class="arrow-icon" aria-hidden="true"></span></h3><p>${description}</p></a>`).join('');
}
sources.documents.push(
['Photograph','Sacramento Street in Chinatown','Lawrence & Houseworth, published 1866. Library of Congress, LC-USZ62-20319.','https://www.loc.gov/pictures/item/2002719264/'],
['Photograph','In the heart of modern Chinatown','Keystone View Company, 1929. Library of Congress, cph.3b44570.','https://www.loc.gov/item/89716184/']
);
renderSources('documents');
$$('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
 activateTab(button);
 $('#source-list').setAttribute('aria-labelledby',button.id);
 renderSources(button.dataset.filter);
}));
$$('[role="tablist"]').forEach(group=>group.addEventListener('keydown',event=>{
 if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
 const tabs=[...group.querySelectorAll('[role="tab"]')];
 const current=tabs.indexOf(document.activeElement);
 if(current<0)return;
 event.preventDefault();
 let next=current;
 if(event.key==='Home')next=0;
 else if(event.key==='End')next=tabs.length-1;
 else next=(current+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
 tabs[next].focus();tabs[next].click();
}));
document.addEventListener('click',event=>{
 const button=event.target.closest('.image-open');
 if(!button)return;
 $('#large-image').src=button.dataset.image;
 $('#large-image').alt=button.querySelector('img').alt;
 $('#image-caption').textContent=button.dataset.caption;
 $('#image-dialog').showModal();
});
$$('.source-open').forEach(button=>button.addEventListener('click',()=>$('#sources-dialog').showModal()));
$$('.close-dialog').forEach(button=>button.addEventListener('click',()=>button.closest('dialog').close()));
$$('dialog').forEach(dialog=>dialog.addEventListener('click',event=>{
 if(event.target!==dialog)return;
 const rect=dialog.getBoundingClientRect();
 if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();
}));
const feedback={
proposal:['Supported by the document.','The editorial records what its writers urged readers to do. To establish which actions happened, we would need more evidence.'],
completed:['Look for evidence of an outcome.','A recommendation records an intention. This editorial alone cannot establish whether every proposed action was carried out. Try another answer.'],
cause:['Look for evidence of causation.','Chinatown’s rebuilding is an outcome, but this editorial alone cannot establish why relocation efforts failed. Try another answer.']
};
$$('[data-answer]').forEach(button=>button.addEventListener('click',()=>{
 $$('.quiz-options button').forEach(option=>{option.classList.toggle('selected',option===button);option.setAttribute('aria-pressed',String(option===button));});
 const [title,body]=feedback[button.dataset.answer];
 $('#quiz-feedback').innerHTML=`<strong>${title}</strong>${body}`;
 $('#quiz-feedback').hidden=false;$('#quiz-reset').hidden=false;
}));
$('#quiz-reset').addEventListener('click',()=>{
 $$('.quiz-options button').forEach(button=>{button.classList.remove('selected');button.setAttribute('aria-pressed','false');});
 $('#quiz-feedback').hidden=true;$('#quiz-reset').hidden=true;
 $('.quiz-options button').focus();
});
$('#reflection-toggle').addEventListener('click',()=>{
 const open=$('#reflection-toggle').getAttribute('aria-expanded')!=='true';
 $('#reflection-toggle').setAttribute('aria-expanded',String(open));
 $('#reflection-notes').hidden=!open;
 if(open)$('#reflection').focus();
});
function drawMap(){
 const canvas=$('#bay-map');const box=canvas.getBoundingClientRect();
 const ratio=window.devicePixelRatio||1;
 canvas.width=box.width*ratio;canvas.height=box.height*ratio;
 const ctx=canvas.getContext('2d');ctx.scale(ratio,ratio);
 const w=box.width,h=box.height;
 ctx.fillStyle='#dde4de';ctx.fillRect(0,0,w,h);
 const land=points=>{ctx.beginPath();points.forEach(([x,y],i)=>{if(i===0)ctx.moveTo(x*w,y*h);else ctx.lineTo(x*w,y*h);});ctx.closePath();ctx.fillStyle='#edeade';ctx.fill();ctx.strokeStyle='#b9c5b6';ctx.lineWidth=1;ctx.stroke();};
 land([[0,0],[.34,0],[.36,.08],[.29,.17],[.23,.23],[.25,.30],[.16,.34],[0,.32]]);
 land([[0,.47],[.17,.48],[.24,.55],[.28,.66],[.31,.75],[.34,.89],[.38,1],[0,1]]);
 land([[1,0],[.84,0],[.85,.15],[.78,.28],[.74,.35],[.80,.44],[.76,.55],[.72,.67],[.68,.80],[.65,1],[1,1]]);
 land([[.33,.25],[.39,.25],[.42,.29],[.40,.35],[.35,.36],[.32,.30]]);
 
}
drawMap();window.addEventListener('resize',drawMap);
function updateProgress(){
 const total=document.documentElement.scrollHeight-window.innerHeight;
 $('#progress').style.width=(total>0?window.scrollY/total*100:0)+'%';
}
window.addEventListener('scroll',updateProgress,{passive:true});updateProgress();
const observer=new IntersectionObserver(entries=>{
 entries.forEach(entry=>{
  if(entry.isIntersecting){$$('.header nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+entry.target.id));}
 });
},{rootMargin:'-15% 0px -60% 0px'});
$$('#places,#island,#chinatown,#evidence').forEach(section=>observer.observe(section));

const photos = {
  1866:{image:'chinatown-1866.jpg',title:'Sacramento Street',credit:'Published 1866 · Lawrence & Houseworth · Library of Congress',caption:'San Francisco, Calif. — China Town, Sacramento St. · published 1866 · Lawrence & Houseworth · Library of Congress, LC-USZ62-20319.',alt:'A view along Sacramento Street in Chinatown, with a horse-drawn cart and rows of buildings.',question:'Look closely. What do the buildings and shop signs suggest about the life of this street?',url:'https://www.loc.gov/pictures/item/2002719264/'},
  1906:{image:'chinatown.jpg',title:'A neighborhood in ruins',credit:'Circa 1906 · Detroit Publishing Co. · Library of Congress',caption:'The Heart of Chinatown, San Francisco, Cal. · circa 1906 · Detroit Publishing Co. · Library of Congress, LC-DIG-det-4a13265.',alt:'A damaged Chinatown building with a metal staircase, surrounded by rubble after the earthquake and fire.',question:'A photograph shows physical destruction. What further evidence would help explain a proposal to move the neighborhood?',url:'https://www.loc.gov/pictures/item/2016805947/'},
  1929:{image:'chinatown-1929.jpg',title:'Life in the rebuilt city',credit:'1929 · Keystone View Company · Library of Congress',caption:'In the heart of modern Chinatown, San Francisco, Calif. · 1929 · Library of Congress, cph.3b44570.',alt:'A Chinatown street with cars, pedestrians, shop signs and buildings with pagoda-style roof details.',question:'The street is occupied again. What can this view tell us about rebuilding, and what can it leave out about the people who returned?',url:'https://www.loc.gov/item/89716184/'}
};
$$('[data-photo]').forEach(button=>button.addEventListener('click',()=>{
  const photo=photos[button.dataset.photo];
  activateTab(button);
  $('#photo-panel').setAttribute('aria-labelledby',button.id);
  $('#archive-photo').src=photo.image;
  $('#archive-photo').alt=photo.alt;
  $('#photo-enlarge').dataset.image=photo.image;
  $('#photo-enlarge').dataset.caption=photo.caption;
  $('#photo-title').textContent=photo.title;
  $('#photo-credit').textContent=photo.credit;
  $('#photo-question').textContent=photo.question;
  $('#photo-source').href=photo.url;
  animatePanel($('#photo-panel'));
}));
$('#menu-toggle').addEventListener('click',()=>{
  const open=$('#menu-toggle').getAttribute('aria-expanded')!=='true';
  $('#menu-toggle').setAttribute('aria-expanded',String(open));
  $('#menu-toggle').setAttribute('aria-label',open?'Close navigation':'Open navigation');
  $('#exhibit-nav').classList.toggle('open',open);
});
$('#exhibit-nav').addEventListener('click',event=>{
  if(!event.target.closest('a'))return;
  $('#exhibit-nav').classList.remove('open');
  $('#menu-toggle').setAttribute('aria-expanded','false');
  $('#menu-toggle').setAttribute('aria-label','Open navigation');
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&$('#exhibit-nav').classList.contains('open')){
    $('#exhibit-nav').classList.remove('open');
    $('#menu-toggle').setAttribute('aria-expanded','false');
    $('#menu-toggle').setAttribute('aria-label','Open navigation');
    $('#menu-toggle').focus();
  }
});
