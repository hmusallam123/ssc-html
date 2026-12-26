/* Motion layer. Everything here is decoration: without it, all content is simply visible. */
(function(){
var d=document,$=function(s,r){return [].slice.call((r||d).querySelectorAll(s))},calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var AR=d.documentElement.lang==='ar';
function T(e,a){return AR?a:e}
function wk(n){return AR?(n===1?'أسبوع واحد':n===2?'أسبوعان':n<=10?n+' أسابيع':n+' أسبوعًا'):n+(n===1?' week':' weeks')}
function mName(x){return x.toLocaleDateString(AR?'ar-EG-u-nu-latn':'en-GB',{month:'long',year:'numeric'})}
function el(c,css){var e=d.createElement('span');e.className=c;if(css)e.style.cssText=css;return e}

/* Header shadow */
function onScroll(){d.documentElement.classList.toggle('scrolled',scrollY>20)}
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* Menu groups open and close inside the drawer */
$('.site-header .has-child').forEach(function(li){var b=li.querySelector('button');if(!b)return;b.setAttribute('aria-expanded','false');
	b.addEventListener('click',function(){var on=li.classList.toggle('open');setTimeout(function(){b.setAttribute('aria-expanded',on)},0)})});
$('.wp-block-navigation__responsive-container-open').forEach(function(o){o.addEventListener('click',function(){setTimeout(function(){$('.site-header .has-child').forEach(function(li){li.querySelector('button').setAttribute('aria-expanded',li.classList.contains('open'))})},50)})});

/* Drop-down menus in the header bar: open on hover, click, tap or keyboard */
(function(){var L=$('.top-links>li').filter(function(li){return li.querySelector('ul')});if(!L.length)return;
	function set(li,on){clearTimeout(li._t);li.classList.toggle('open',on);li.firstElementChild.setAttribute('aria-expanded',on)}
	function only(li){L.forEach(function(x){set(x,x===li)})}
	L.forEach(function(li){var a=li.firstElementChild;li.classList.add('drop');a.setAttribute('aria-expanded','false');a.setAttribute('role','button');
		li.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){clearTimeout(li._t);only(li)}});
		li.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')li._t=setTimeout(function(){set(li,false)},260)});
		a.addEventListener('click',function(e){e.preventDefault();var on=li.classList.contains('open');if(on&&li._p!=='mouse')set(li,false);else only(li);li._p=''});
		a.addEventListener('pointerdown',function(e){li._p=e.pointerType});
		a.addEventListener('keydown',function(e){if(e.key===' '||e.key==='ArrowDown'){e.preventDefault();only(li);li.querySelector('ul a').focus()}});
		li.addEventListener('focusout',function(e){if(e.relatedTarget&&!li.contains(e.relatedTarget))set(li,false)})});
	d.addEventListener('keydown',function(e){if(e.key==='Escape')L.forEach(function(li){if(li.classList.contains('open')){if(li.contains(d.activeElement))li.firstElementChild.focus();set(li,false)}})});
	d.addEventListener('pointerdown',function(e){if(!e.target.closest('.top-links'))only(null)})})();

/* Endless strip */
$('.marquee').forEach(function(m){var u=m.querySelector('ul');if(!u||calm)return;for(var i=0;i<3;i++){var c=u.cloneNode(true);c.setAttribute('aria-hidden','true');m.append(c)}m.classList.add('run')});

/* Letter by letter headings */
$('.letters h2').forEach(function(h){h.setAttribute('aria-label',h.textContent);var n=0;
	(function walk(node){[].slice.call(node.childNodes).forEach(function(c){if(c.nodeType===3){var f=d.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(w){if(!w.trim()){f.append(w);return}var g=el('','display:inline-block;white-space:nowrap');g.setAttribute('aria-hidden','true');(AR?[w]:w.split('')).forEach(function(ch){var l=el('ltr','--n:'+n++);l.textContent=ch;g.append(l)});f.append(g)});c.replaceWith(f)}else walk(c)})})(h)});

/* Count up */
function count(e){var t=e.textContent,m=t.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);if(!m||calm||/\d:\d/.test(t))return;var end=+m[2],dec=(m[2].split('.')[1]||'').length,t0;
	(function f(now){t0=t0||now;var p=Math.min(1,(now-t0)/2000),v=end*(1-Math.pow(1-p,3));e.textContent=m[1]+v.toFixed(dec)+m[3];if(p<1)requestAnimationFrame(f);else e.textContent=t})(performance.now())}

/* Entrances */
var groups='.cards>*,.shots>*,.bens>*,.dl>li,.num-tiles>*,.rel-links>li,.sector-grid>*,.defs>li,.strip .cards>*';
function add(e,c,delay){if(e.classList.contains('rv'))return;e.className+=' rv '+(c||'');if(delay)e.style.setProperty('--rd',delay+'s')}
$('.page-head').forEach(function(s){
	$('.page-head:not(.look-photo) .head-in>*,.head-side,.page-head>.drawing,.plat-head>*,.end-row>*,.hero-grid>:first-child>:not(.badge)',s).forEach(function(e,i){add(e,'',i*.08)});$('.hero-grid>:last-child',s).forEach(function(e){add(e,'',.2)})});
$(groups).forEach(function(e){var i=[].indexOf.call(e.parentNode.children,e);add(e,e.parentNode.classList.contains('bens')?'r':'',Math.min(i%6,5)*.1)});
$('.explorer,.photo-split>.wp-block-image,.cta-grid>*,.head-c,.letters,.duo .count-tag,.mission,.sec>h2,.sec>.lead,.sec>.wp-block-buttons,.split>*,.form-card,.viewer,.sec>.plan,.wp-block-table,.wp-block-details,.news-card,.sbx,.st-quiz fieldset').forEach(function(e){add(e)});
$('.phases').forEach(function(p){[].forEach.call(p.children,function(c,i){c.style.setProperty('--n',i)})});
var seen=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;var e=x.target;seen.unobserve(e);e.classList.add('in');
	$('.num',e).forEach(count);setTimeout(function(){e.classList.add('done')},1500)})},{threshold:.08,rootMargin:'0px 0px -40px'});
$('.rv').forEach(function(e){seen.observe(e)});

/* Tabs, shared by the platform viewer and the roadmaps */
function tabs(w,ps,label,name,wi){var bar=el('tabs');bar.setAttribute('role','tablist');bar.setAttribute('aria-label',label);
	function pick(i,focus){ps.forEach(function(p,n){p.hidden=n!==i;bs[n].setAttribute('aria-selected',n===i);bs[n].tabIndex=n===i?0:-1});if(focus)bs[i].focus()}
	var bs=ps.map(function(p,i){var b=d.createElement('button');b.type='button';b.textContent=name(p);b.id='tab-'+wi+'-'+i;p.id=p.id||'panel-'+wi+'-'+i;b.setAttribute('role','tab');b.setAttribute('aria-controls',p.id);p.setAttribute('role','tabpanel');p.setAttribute('aria-labelledby',b.id);
		b.onclick=function(){pick(i)};b.onkeydown=function(e){var k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();pick((i+k+ps.length)%ps.length,true)}};bar.append(b);return b});
	w.prepend(bar);pick(0)}
function autoplay(w,bs,bar,LEN){if(calm)return;var n=0,t=0,last=0,seen=false,over=false,stop=false;w.classList.add('auto');
	w.addEventListener('focusin',function(e){over=e.target.matches(':focus-visible')});w.addEventListener('focusout',function(){over=false});
	w.addEventListener('click',function(e){if(e.isTrusted){stop=true;w.classList.remove('auto')}});
	new IntersectionObserver(function(es){seen=es[0].isIntersecting;if(seen)$('img',w).forEach(function(m){m.loading='eager'})},{threshold:.2}).observe(w);
	(function go(now){if(stop)return;var dt=Math.min(80,now-(last||now));last=now;if(seen&&!over&&!d.hidden){t+=dt;if(t>=LEN){t=0;n=(n+1)%bs.length;bs[n].click();if(bar.scrollWidth>bar.clientWidth+4)bar.scrollTo({left:bs[n].offsetLeft-24,behavior:'smooth'})}bs[n].style.setProperty('--p',t/LEN)}requestAnimationFrame(go)})(0)}
$('.viewer').forEach(function(w,i){var f=$('figure',w);f.forEach(function(x){var m=x.querySelector('img');if(m)m.loading='lazy'});tabs(w,f,T('GRCSense screens','شاشات GRCSense'),function(p){return p.querySelector('figcaption').textContent},'v'+i);
	autoplay(w,$('.tabs button',w),w.querySelector('.tabs'),4500)});

/* Clips play only while on screen, and rest on the finished picture. [start, rest at, seconds of rest] */
var REST={'hero-loop':[0,8.3,2.5],'paper-to-dots':[0,6.5,3],'phone-task':[0,7,1.5],'loop-ai-assistant':[.5,6,4],'loop-ai-evidence':[.4,6,4],'loop-ai-gap-analysis':[1,6,3],'loop-control-mapping':[1,6,4],'loop-department-manager':[1,6,3.5],'loop-employee':[.5,6,3]};
$('.clip video').forEach(function(v){var stop=calm,tm,b=d.createElement('button'),r=REST[(v.getAttribute('src').match(/([a-z0-9-]+)\.mp4/)||[])[1]]||[0,1e9,0],cut=r[0]>0;
	v.controls=false;v.muted=true;v.loop=!cut;b.type='button';b.className='clip-p';
	function label(){b.setAttribute('aria-label',stop?T('Play clip','تشغيل المقطع'):T('Pause clip','إيقاف المقطع'));b.classList.toggle('paused',stop)}
	function play(){var p=v.play();if(p)p.catch(function(){})}
	function on(){if(!v._rest){play();return}clearTimeout(tm);tm=setTimeout(function(){
		if(!cut){v._rest=0;v._past=1;play();return}
		v.classList.add('swap');setTimeout(function(){v._rest=0;v.currentTime=r[0];v.classList.remove('swap');if(!stop&&v._on)play()},280)},r[2]*1000)}
	function go(){if(stop||!v._on){v.pause();clearTimeout(tm)}else on()}
	function tick(){if(v.currentTime<r[1]-1)v._past=0;if(!v.paused&&!v._past&&v.currentTime>=r[1]){v._rest=1;v.pause();on()}if(!v.paused)requestAnimationFrame(tick)}
	v.addEventListener('play',function(){requestAnimationFrame(tick)});
	v.addEventListener('loadedmetadata',function(){if(cut)v.currentTime=r[0]},{once:true});
	b.onclick=function(){stop=!stop;label();go()};label();v.after(b);
	new IntersectionObserver(function(es){v._on=es[es.length-1].isIntersecting;go()},{threshold:.35}).observe(v)});

/* Module picker: names on one side, one large picture on the other. It moves on by itself until somebody uses it */
$('.picker').forEach(function(w,n){var F=$('.feat',w),list=el('pk-list'),stage=el('pk-stage'),I=[],cur=-1,held=calm||innerWidth<=860,seen=false,left=0,last=0,LEN=7000;
	F.forEach(function(f,i){var box=f.firstElementChild,h=box.querySelector('h3'),fig=f.querySelector('figure'),it=d.createElement('div'),b=d.createElement('button'),hh=d.createElement('h3');
		it.className='pk-item';it.id=f.id;b.type='button';b.textContent=h.textContent;b.setAttribute('aria-expanded','false');box.id='pk'+n+'-'+i;b.setAttribute('aria-controls',box.id);
		h.remove();box.classList.add('pk-text');hh.appendChild(b);it.appendChild(hh);it.appendChild(box);list.appendChild(it);stage.appendChild(fig);
		b.onclick=function(){held=true;w.classList.remove('auto');show(i)};I.push({it:it,b:b,box:box,fig:fig,id:f.id});f.remove()});
	w.appendChild(list);w.appendChild(stage);w.classList.add('live');if(!held)w.classList.add('auto');
	function show(i){cur=i;left=LEN;I.forEach(function(x,k){var on=k===i;x.it.classList.toggle('on',on);x.b.setAttribute('aria-expanded',on);x.box.hidden=!on;x.fig.classList.toggle('on',on);x.fig.setAttribute('aria-hidden',!on)})}
	show(0);
	function hash(){var k=I.findIndex(function(x){return'#'+x.id===location.hash});if(k<0)return;held=true;w.classList.remove('auto');show(k);setTimeout(function(){w.scrollIntoView({block:'start'})},60)}
	hash();addEventListener('hashchange',hash);
	w.addEventListener('focusin',function(){held=true;w.classList.remove('auto')});
	var over=false;w.addEventListener('pointerenter',function(e){over=e.pointerType==='mouse'});w.addEventListener('pointerleave',function(){over=false});
	new IntersectionObserver(function(es){seen=es[es.length-1].isIntersecting;if(seen&&!held){last=0;requestAnimationFrame(step)}},{threshold:.4}).observe(w);
	function step(t){if(!seen||held)return;if(last&&!over){left-=Math.min(100,t-last);if(left<=0)show((cur+1)%I.length);I[cur].it.style.setProperty('--p',1-left/LEN)}last=t;requestAnimationFrame(step)}});

/* The chat button steps aside where the page already ends with a way to contact us */
(function(){var f=d.querySelector('.fab'),E=$('.end,.end-slim,.closing');if(!f||!E.length)return;var S=new Set();
	var io=new IntersectionObserver(function(es){es.forEach(function(e){S[e.isIntersecting?'add':'delete'](e.target)});f.classList.toggle('away',S.size>0)});E.forEach(function(e){io.observe(e)})})();

/* Roadmap tabs */
$('.road-tabs').forEach(function(w,i){var ps=$('.panel',w);if(ps.length>1)tabs(w,ps,T('Choose a standard','اختر المواصفة'),function(p){return p.querySelector('h2').textContent},'r'+i)});

/* Certification planner */
$('.plan:not(.show)').forEach(function(p){var data=JSON.parse(p.dataset.plan),g=function(k){return p.querySelector('[data-p='+k+']')},sel=g('std'),list=g('bars');
	var start=new Date();start=new Date(start.getFullYear(),start.getMonth()+1,1);
	function mon(x){return mName(x)}
	function up(){var pace=+p.querySelector('input:checked').value,ph=data[sel.value],tot=0,w=ph.map(function(x){var n=x[1]+(x[2]-x[1])*pace;tot+=n;return n}),at=0,tail=ph[ph.length-1][2]?100:88;
		var end=new Date(start);end.setDate(end.getDate()+Math.round(tot*7));
		g('when').textContent=mon(end);g('len').textContent=T('if you start in '+mon(start)+', '+wk(Math.round(tot))+' of work','إذا بدأت في '+mon(start)+'، '+wk(Math.round(tot))+' من العمل');
		while(list.children.length>ph.length)list.lastChild.remove();while(list.children.length<ph.length){var li=d.createElement('li');li.append(d.createElement('span'),d.createElement('em'));list.append(li)}
		ph.forEach(function(x,i){var li=list.children[i],go=!x[2],n=Math.round(w[i]);li.children[0].textContent=x[0];li.children[1].textContent=go?T('ongoing','مستمر'):wk(n);li.className=go?'on':'';
			li.style.setProperty('--x',at/tot*tail+'%');li.style.setProperty('--w',(go?100-at/tot*tail:w[i]/tot*tail)+'%');at+=w[i]});
		var txt='I would like you to check this plan: '+sel.value+', starting '+mon(start)+', '+p.querySelector('input:checked+span').textContent.toLowerCase()+' in place already, about '+Math.round(tot)+' weeks, ready around '+mon(end)+'.';
		txt=txt.replace('starting fresh in place already','starting fresh');
		if(AR)txt='أرجو مراجعة هذه الخطة: '+sel.value+'، البداية '+mon(start)+'، المتوفر حاليًا: '+p.querySelector('input:checked+span').textContent+'، نحو '+wk(Math.round(tot))+'، والجاهزية في حدود '+mon(end)+'.';
		g('cta').href=(AR?'/ar':'')+'/contact/?service='+sel.value.toLowerCase().replace(' ','-')+'&note='+encodeURIComponent(txt)}
	sel.onchange=up;$('input',p).forEach(function(r){r.onchange=up});p.classList.add('live');up()});

/* Home page: timelines that play by themselves, one standard after another */
$('.show').forEach(function(p){var data=JSON.parse(p.dataset.plan),subs=JSON.parse(p.dataset.subs),names=Object.keys(data),g=function(k){return p.querySelector('[data-p='+k+']')},list=g('bars'),nav=g('nav');
	var RUN=5200,HOLD=2600,cur=0,t=0,last=0,playing=!calm,seen=false,tot=0,ph=[],w=[];
	var start=new Date();start=new Date(start.getFullYear(),start.getMonth()+1,1);
	function mon(weeks){var x=new Date(start);x.setDate(x.getDate()+Math.round(weeks*7));return mName(x)}
	var rows=Math.max.apply(0,names.map(function(n){return data[n].length}));list.style.setProperty('--rows',rows);
	var pause=d.createElement('button');pause.type='button';pause.className='show-p';
	function label(){pause.setAttribute('aria-label',playing?T('Pause animation','إيقاف الحركة'):T('Play animation','تشغيل الحركة'));pause.classList.toggle('paused',!playing)}
	pause.onclick=function(){playing=!playing;label()};label();
	var dots=names.map(function(n,i){var b=d.createElement('button');b.type='button';b.textContent=n.replace('ISO ','');b.setAttribute('aria-label',T('Show ','عرض ')+n);b.onclick=function(){load(i);if(calm||!playing){t=RUN;draw()}};nav.append(b);return b});nav.append(pause);
	function load(i){cur=i;t=0;ph=data[names[i]];tot=0;w=ph.map(function(x){var v=(x[1]+x[2])/2;tot+=v;return v});
		var tail=ph[ph.length-1][2]?100:88,at=0;g('std').textContent=names[i];g('sub').textContent=subs[names[i]];list.textContent='';
		ph.forEach(function(x,n){var li=d.createElement('li'),a=d.createElement('span'),e=d.createElement('em'),b=d.createElement('i'),go=!x[2];a.textContent=x[0];e.textContent=go?T('ongoing','مستمر'):wk(Math.round(w[n]));if(go)li.className='on';
			li.style.setProperty('--x',at/tot*tail+'%');li.style.setProperty('--w',(go?100-at/tot*tail:w[n]/tot*tail)+'%');li.style.setProperty('--n',n);li.append(a,b,e);list.append(li);li._a=at;li._w=w[n];at+=w[n]});
		dots.forEach(function(b,n){b.classList.toggle('now',n===i);b.style.setProperty('--p',0);if(n===i)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});draw()}
	function draw(){var f=Math.min(1,t/RUN);f=f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2;var now=f*tot;
		[].forEach.call(list.children,function(li){var go=!li._w,q=go?(now>=li._a&&f>0?1:0):Math.max(0,Math.min(1,(now-li._a)/li._w));li.style.setProperty('--f',q);li.classList.toggle('done',q>=1);li.classList.toggle('now',q>0&&q<1)});
		g('lead').textContent=f>=1?T('Ready around','الجاهزية في حدود'):T('Start in ','البداية في ')+mon(0);g('when').textContent=mon(now);g('len').textContent=T(Math.round(now)+' of '+Math.round(tot)+' weeks',Math.round(now)+' من '+wk(Math.round(tot)));
		dots[cur].style.setProperty('--p',Math.min(1,t/(RUN+HOLD)));p.classList.toggle('ready',f>=1)}
	function frame(now){var dt=Math.min(80,now-(last||now));last=now;if(playing&&seen&&!d.hidden){t+=dt;if(t>=RUN+HOLD)load((cur+1)%names.length);else draw()}requestAnimationFrame(frame)}
	p.classList.add('live');load(0);if(calm){t=RUN;draw()}
	new IntersectionObserver(function(es){seen=es[0].isIntersecting},{threshold:.25}).observe(p);requestAnimationFrame(frame)});

/* Service explorer: names on the left, the matching screen and facts on the right, moving on by itself */
$('.explorer').forEach(function(w){var xs=$('.xp',w),top=d.createElement('div'),nav=d.createElement('div'),stage=d.createElement('div');top.className='xp-top';nav.className='xp-nav';stage.className='xp-stage';nav.setAttribute('role','tablist');nav.setAttribute('aria-label',T('Services','الخدمات'));
	var bs=[],gs=[],of=[];$('.xp-set',w).forEach(function(set,g){var t=d.createElement('button'),first=bs.length;t.type='button';t.textContent=set.querySelector('.xp-g').textContent;t.onclick=function(){pick(first)};gs.push(t);top.append(t);
		$('.xp',set).forEach(function(x){var i=bs.length,b=d.createElement('button');b.type='button';b.id='xp-t'+i;x.id='xp-p'+i;b.textContent=x.querySelector('h3').textContent;b.setAttribute('role','tab');b.setAttribute('aria-controls',x.id);x.setAttribute('role','tabpanel');x.setAttribute('aria-labelledby',b.id);of.push(g);
			b.onclick=function(){pick(i)};b.onkeydown=function(e){var k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();var n=(i+k+bs.length)%bs.length;pick(n);bs[n].focus()}};bs.push(b);nav.append(b);stage.append(x)})});
	function pick(i){xs.forEach(function(x,n){x.classList.toggle('on',n===i);x.inert=n!==i;bs[n].hidden=of[n]!==of[i];bs[n].setAttribute('aria-selected',n===i);bs[n].tabIndex=n===i?0:-1});gs.forEach(function(b,g){b.setAttribute('aria-pressed',g===of[i]);if(g===of[i]&&top.scrollWidth>top.clientWidth+4)top.scrollTo({left:b.offsetLeft-24,behavior:'smooth'})})}
	/* On its own it visits one service from each group in turn, so every group is seen early */
	var order=[];for(var k=0;order.length<bs.length;k++)gs.forEach(function(_,g){var m=bs.filter(function(b,n){return of[n]===g});if(m[k])order.push(m[k])});
	w.textContent='';w.append(top,nav,stage);w.classList.add('live');pick(0);autoplay(w,order,nav,5000)});

/* Contact form arrives filled in */
var sp=new URLSearchParams(location.search),tp=d.getElementById('st-topic'),ms=d.getElementById('st-msg');
if(tp){$('option',tp).forEach(function(o){if(o.dataset.s&&o.dataset.s===sp.get('service'))tp.value=o.value});if(ms&&sp.get('note')&&!ms.value)ms.value=sp.get('note').slice(0,1000)}

/* Risk sandbox */
$('.sbx').forEach(function(b){var x=b.querySelector('[name=exposure]'),m=b.querySelector('[name=maturity]'),h=b.querySelector('.heat');for(var i=0;i<50;i++)h.append(d.createElement('i'));
	function up(){var e=+x.value,k=+m.value,r=e*(1-k/100*8/9);b.querySelector('[data-o=e]').textContent=e+'%';b.querySelector('[data-o=m]').textContent=k+'%';b.querySelector('[data-o=r]').textContent=r.toFixed(1)+'%';b.querySelector('[data-o=a]').textContent=k+'%';b.querySelector('[data-o=t]').textContent=Math.round(Math.min(100,e*1.2));
		[].forEach.call(h.children,function(c,i){var v=(i%10+5-Math.floor(i/10))/14*60+r;c.style.backgroundColor=['#d9e9df','#e6ecd3','#fbebc8','#f8ddb0','#f6cfa0','#f1b79a','#e88f86','#d9645c'][Math.max(0,Math.min(7,Math.floor(v/11)))]})}
	x.oninput=m.oninput=up;up()});

/* Readiness check */
	var quiz=d.getElementById('st-quiz');if(quiz)quiz.addEventListener('submit',function(e){e.preventDefault();
		var t=0,gaps=[];this.querySelectorAll('fieldset').forEach(function(f){var v=+f.querySelector('input:checked').value;t+=v;if(v<2)gaps.push(f.dataset.area)});
		var pc=Math.round(t/12*100),h=pc>=80?T('You look close to ready','يبدو أنكم قريبون من الجاهزية'):pc>=45?T('You have a base to build on','لديكم أساس يمكن البناء عليه'):T('You are at the start','أنتم في البداية'),r=document.getElementById('st-result');
		var g=gaps.join(T(', ','، ')),at=T('You answered '+t+' of 12 points.','نتيجتك '+t+' من 12 نقطة.'),low=g.toLowerCase().replace('ai ','AI ').replace(/[&<>"']/g,'');
		r.innerHTML='<h2>'+h+'</h2><div class="st-meter" role="img" aria-label="'+pc+'%"><i style="width:'+pc+'%"></i></div><p class="lead">'+at+(g?T(' Look first at: ',' ابدأ بهذه المجالات: ')+low+'.':T(' Every area is covered.',' جميع المجالات مغطاة.'))+'</p><p>'+T('This is a quick self-check, not an audit. A lead auditor can confirm it against your target standard.','هذا فحص ذاتي سريع وليس تدقيقًا. يمكن لمدقق رئيسي تأكيد النتيجة وفق المواصفة التي تستهدفونها.')+'</p><div class="wp-block-buttons"><div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="'+(AR?'/ar':'')+'/contact/?note='+encodeURIComponent(T('Readiness check: '+t+' of 12 points.'+(g?' Gaps: '+g+'.':''),'فحص الجاهزية: '+t+' من 12 نقطة.'+(g?' الفجوات: '+g+'.':'')))+'">'+T('Send my result to an auditor','أرسل نتيجتي إلى مدقق')+'</a></div></div>';
		r.hidden=false;r.focus();});
})();
