(function(){
  var root=document.documentElement;
  // theme
  try{var t=localStorage.getItem('theme');if(t)root.setAttribute('data-theme',t);}catch(e){}
  document.getElementById('themeBtn').addEventListener('click',function(){
    var dark=root.getAttribute('data-theme')==='dark'||(!root.getAttribute('data-theme')&&matchMedia('(prefers-color-scheme: dark)').matches);
    var next=dark?'light':'dark';
    root.setAttribute('data-theme',next);
    try{localStorage.setItem('theme',next);}catch(e){}
    draw();
  });
  // mobile menu
  var nav=document.getElementById('nav'),mb=document.getElementById('menuBtn');
  mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);});
  nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');mb.setAttribute('aria-expanded','false');}});
  // copy email
  var cb=document.getElementById('copyBtn');
  cb.addEventListener('click',function(){
    var m='archanakavi2001@gmail.com';
    var done=function(){cb.textContent='Copied';setTimeout(function(){cb.textContent='Copy email address';},1800);};
    if(navigator.clipboard){navigator.clipboard.writeText(m).then(done,function(){cb.textContent=m;});}else{cb.textContent=m;}
  });
  document.getElementById('yr').textContent=new Date().getFullYear();

  // sensor signal
  var cv=document.getElementById('wave'),ctx=cv.getContext('2d'),val=document.getElementById('val');
  var amp=1,target=1,ph=0,w=0,h=130,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size(){var r=window.devicePixelRatio||1;w=cv.clientWidth;cv.width=w*r;cv.height=h*r;ctx.setTransform(r,0,0,r,0,0);}
  function css(n){return getComputedStyle(root).getPropertyValue(n).trim();}
  function f(x){return Math.sin(x*.018+ph)*.55+Math.sin(x*.047+ph*1.7)*.28+Math.sin(x*.11+ph*2.9)*.1;}
  function draw(){
    ctx.clearRect(0,0,w,h);
    ctx.strokeStyle=css('--line');ctx.lineWidth=1;
    for(var y=h/2-40;y<=h/2+40;y+=40){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();}
    ctx.strokeStyle=css('--signal');ctx.lineWidth=2.5;ctx.beginPath();
    for(var x=0;x<=w;x+=3){var y2=h/2-f(x)*amp*38;x?ctx.lineTo(x,y2):ctx.moveTo(x,y2);}
    ctx.stroke();
    val.textContent=(f(w*.9)*amp).toFixed(2);
  }
  function loop(){amp+=(target-amp)*.08;ph+=.03;draw();requestAnimationFrame(loop);}
  cv.parentNode.addEventListener('pointermove',function(e){var r=cv.getBoundingClientRect();target=.4+Math.abs((e.clientY-r.top)/r.height-.5)*0+(e.clientX-r.left)/r.width*1.4;});
  cv.parentNode.addEventListener('pointerleave',function(){target=1;});
  window.addEventListener('resize',function(){size();draw();});
  size();draw();
  if(!reduce)requestAnimationFrame(loop);
})();
