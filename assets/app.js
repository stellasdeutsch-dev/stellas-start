(function(){
var $=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* недели */
var W=[['Неделя 1: звуки',[['ei · ie · eu · sch','ай · долгое и · ой · ш'],['Guten Tag! Wie geht es Ihnen?','Добрый день! Как у вас дела?']]],
['Неделя 2: о себе',[['Ich heiße … Ich komme aus …','Меня зовут… Я из…'],['Ich wohne in … Ich arbeite als …','Я живу в… Я работаю кем…']]],
['Неделя 3: дела',[['Was kostet das?','Сколько это стоит?'],['Wie spät ist es?','Который час?']]],
['Неделя 4: разговор',[['Können Sie bitte langsamer sprechen?','Говорите, пожалуйста, медленнее'],['Wie sagt man das auf Deutsch?','Как это сказать по-немецки?']]]];
var steps=$('.step'),hop=document.querySelector('.hop'),cur=0,touched=false;
function place(i,jump){var s=steps[i],x=s.offsetLeft+(s.offsetWidth-44)/2,y=-s.offsetHeight;
 if(!window.gsap||reduce||!jump){if(window.gsap)gsap.set(hop,{x:x,y:y});else hop.style.transform='translate('+x+'px,'+y+'px)';return}
 gsap.to(hop,{x:x,duration:.5,ease:'power1.inOut',overwrite:'auto'});
 gsap.timeline().to(hop,{y:Math.min(y,-steps[cur].offsetHeight)-30,duration:.25,ease:'power2.out'}).to(hop,{y:y,duration:.3,ease:'bounce.out'})}
function week(i){if(i===cur)return;place(i,true);cur=i;
 steps.forEach(function(b,k){b.setAttribute('aria-pressed',k===i)});
 document.getElementById('wt').textContent=W[i][0];
 document.getElementById('wl').innerHTML=W[i][1].map(function(p){return '<li><b lang="de">'+p[0]+'</b><span>'+p[1]+'</span></li>'}).join('');
 if(window.gsap&&!reduce)gsap.fromTo('#wl li',{x:40,opacity:0},{x:0,opacity:1,stagger:.08,duration:.35})}
steps.forEach(function(b,i){b.onclick=function(){touched=true;week(i)}});
place(0);addEventListener('resize',function(){place(cur)});

/* мокап */
var scr=$('.scr'),n=0,mkOn=false;
/* гайды */
var cards=$('.deck figure'),tabs=$('.gtabs button'),g=0,deckOn=false,gHold=false;
function deck(i){g=i;cards.forEach(function(c,k){var d=(k-i+cards.length)%cards.length;
 var off=d===0?0:d===1?1:d===2?2:d===cards.length-1?-1:-2;
 c.style.transform='translateX('+off*19+'%) rotate('+off*5+'deg) scale('+(1-Math.abs(off)*.11)+')';
 c.style.zIndex=10-Math.abs(off);c.style.opacity=1;
 var v=c.querySelector('video');if(!v)return;
 if(d===0&&deckOn&&!reduce){if(!v.src)v.src=v.dataset.src;v.muted=true;var p=v.play();if(p)p.catch(function(){})}else v.pause()});
 tabs.forEach(function(b,k){b.setAttribute('aria-pressed',k===i)})}
tabs.forEach(function(b,i){b.onclick=function(){gHold=true;deck(i)}});
deck(0);
if('IntersectionObserver' in window){
 new IntersectionObserver(function(e){deckOn=e[0].isIntersecting;deck(g)},{threshold:.35}).observe(document.querySelector('.deck'));
 new IntersectionObserver(function(e){mkOn=e[0].isIntersecting}).observe(document.querySelector('.mk'));
}
if(!reduce){
 setInterval(function(){if(!mkOn||document.hidden)return;n++;scr.forEach(function(s){var im=s.querySelectorAll('img');im.forEach(function(x,k){x.classList.toggle('on',k===n%im.length)})})},2200);
 setInterval(function(){if(deckOn&&!gHold&&!document.hidden)deck((g+1)%cards.length)},3600);
 var names=['neu hier','Anfängerin','dabei!'],ni=0,el=document.getElementById('name');
 setInterval(function(){var t=names[ni=(ni+1)%names.length],k=0;el.textContent='';var id=setInterval(function(){el.textContent=t.slice(0,++k);if(k>=t.length)clearInterval(id)},90)},2800);
}

if(!window.gsap||reduce)return;
gsap.registerPlugin(ScrollTrigger,SplitText);
document.fonts.ready.then(function(){
 gsap.from('.hero h1 span',{yPercent:60,rotation:6,stagger:.12,duration:.8,ease:'back.out(1.6)'});
 gsap.from('.books i',{x:120,stagger:{each:.14,from:'start'},duration:.6,ease:'back.out(1.4)'});
 gsap.from('.hg',{y:40,duration:.8,ease:'elastic.out(1,.6)'});
 gsap.from('.badge',{scale:1.8,rotation:-14,duration:.6,delay:.3,ease:'back.out(2)'});
 $('.split').forEach(function(h){var s=new SplitText(h,{type:'words',wordsClass:'w'});
  gsap.from(s.words,{y:34,rotation:8,opacity:0,stagger:.08,duration:.5,ease:'back.out(2)',scrollTrigger:{trigger:h,start:'top 90%'}})});
 /* лестница идёт за прокруткой */
 ScrollTrigger.create({trigger:'.stairs',start:'top 62%',end:'top 12%',onUpdate:function(st){if(!touched)week(Math.min(3,Math.floor(st.progress*4)))}});
 /* трамвай едет вместе с прокруткой */
 gsap.fromTo('.tram',{x:-250},{x:function(){return innerWidth},ease:'none',scrollTrigger:{trigger:'.tram-line',start:'top bottom',end:'bottom top',scrub:.6,invalidateOnRefresh:true}});
 $('.obj li').forEach(function(li,i){var q=li.querySelector('q');
  gsap.from(li,{x:i%2?60:-60,opacity:0,duration:.5,scrollTrigger:{trigger:li,start:'top 92%'}});
  gsap.fromTo(q,{'--k':'0%'},{'--k':'100%',ease:'none',scrollTrigger:{trigger:li,start:'top 78%',end:'top 52%',scrub:true}})});
 gsap.from('.mk',{scale:.82,rotation:-3,scrollTrigger:{trigger:'.mk',start:'top bottom',end:'top 40%',scrub:.5}});
 $('.shot').forEach(function(s,i){gsap.from(s,{rotation:i%2?7:-7,x:i%2?70:-70,scrollTrigger:{trigger:s,start:'top bottom',end:'top 62%',scrub:.5}})});
 $('.stats b').forEach(function(b){var o={v:0},to=+b.dataset.n;gsap.to(o,{v:to,duration:1.4,ease:'power2.out',scrollTrigger:{trigger:b,start:'top 92%'},onUpdate:function(){b.textContent=Math.round(o.v)+'+'}})});
 gsap.from('.revs img',{scale:.6,rotation:function(i){return i?6:-6},opacity:0,stagger:.2,duration:.6,ease:'back.out(1.7)',scrollTrigger:{trigger:'.revs',start:'top 85%'}});
 gsap.from('.price',{rotationX:70,transformPerspective:700,opacity:0,stagger:.14,duration:.6,clearProps:'all',scrollTrigger:{trigger:'.prices',start:'top 88%'}});
});
})();
