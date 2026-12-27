(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var T=7,M=0,QS=[],I=0,SC=0,STK=0,DONE=false;
function round(){QS=[1,2,3,4,5,6,7,8,9,10];if(M)QS.sort(function(){return Math.random()-.5;});I=0;SC=0;STK=0;DONE=false;show();$('tt-f').textContent='Type your answer and press check.';$('tt-f').className='pu-fb';}
function show(){$('tt-c').textContent=(I+1)+' / 10';$('tt-q').innerHTML=T+' &times; '+QS[I]+' = ?';$('tt-s').textContent=SC;$('tt-k').textContent=STK;var st=SC>=10?3:SC>=8?2:SC>=5?1:0;$('tt-st').innerHTML=Array(st+1).join('&#9733;')+Array(4-st).join('&#9734;');$('tt-a').value='';}
function check(){if(DONE){round();return;}var v=$('tt-a').value.trim();if(v===''){$('tt-f').textContent='Have a go first!';return;}var ans=T*QS[I];if(+v===ans){SC++;STK++;$('tt-f').textContent='Correct! '+T+' × '+QS[I]+' = '+ans;$('tt-f').className='pu-fb ok';}else{STK=0;$('tt-f').textContent='Nearly. '+T+' × '+QS[I]+' = '+ans;$('tt-f').className='pu-fb no';}
 I++;if(I>=10){DONE=true;I=9;$('tt-s').textContent=SC;var st=SC>=10?3:SC>=8?2:SC>=5?1:0;$('tt-st').innerHTML=Array(st+1).join('&#9733;')+Array(4-st).join('&#9734;');$('tt-f').textContent+=' Round complete: '+SC+' out of 10. Press check to play again.';$('tt-c').textContent='Done';return;}show();try{$('tt-a').focus({preventScroll:true});}catch(e){}}
function grp(id,fn,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.addEventListener('click',function(){fn(x.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(y){y.classList.toggle('on',y===x);});cb();});});}
if($('tt-go')){grp('tt-n',function(v){T=+v;},round);grp('tt-m',function(v){M=+v;},round);$('tt-go').addEventListener('click',check);$('tt-a').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();check();}});$('tt-r').addEventListener('click',round);round();}
var AG=1,SUB={Reading:1,Maths:1,Science:1},COL={Reading:'#7FB7BE',Maths:'#EE6C4D',Spelling:'#C69C6D',Science:'#35604B',Writing:'#B98BC8',Languages:'#E0A93B'};
function sc(){var d=+$('sc-d').value;$('sc-dv').textContent=d;var len=[15,25,35][AG],per=[1,2,2][AG],subs=Object.keys(SUB);if(!subs.length)subs=['Reading'];var days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],on=[[0,2],[0,2,4],[0,1,3,4],[0,1,2,3,4],[0,1,2,3,4,5],[0,1,2,3,4,5,6]][d-2],k=0,mins=0;
 $('sc-w').innerHTML=days.map(function(n,i){if(on.indexOf(i)<0)return '<div class="pu-day off"><b>'+n+'</b><em>rest and play</em></div>';var h='';for(var j=0;j<per;j++){var s=subs[k%subs.length];k++;mins+=len;h+='<span style="background:'+COL[s]+';animation-delay:'+(k*40)+'ms">'+s+' '+len+'m</span>';}return '<div class="pu-day"><b>'+n+'</b>'+h+'<em>'+(per>1?'5 min break between':'')+'</em></div>';}).join('');
 $('sc-t').textContent='About '+Math.round(mins/6)/10+' hours of focused learning a week, in '+len+' minute sessions. Keep sessions short, and stop while it is still enjoyable.';}
if($('sc-d')){$('sc-d').addEventListener('input',sc);grp('sc-a',function(v){AG=+v;},sc);[].slice.call(document.querySelectorAll('#sc-s button')).forEach(function(b){b.addEventListener('click',function(){var v=b.dataset.v;if(SUB[v]){if(Object.keys(SUB).length>1)delete SUB[v];}else SUB[v]=1;b.classList.toggle('on',!!SUB[v]);sc();});});sc();}
})();
