(function(){
  var root = document.querySelector('[data-tabs]');
  var titles = [].slice.call(root.querySelectorAll('.tablist .tab-title'));
  var mobTitles = [].slice.call(root.querySelectorAll('.tab-mobile'));
  var panels = [].slice.call(root.querySelectorAll('.panel'));
  var mq = window.matchMedia('(max-width:767px)');

  function show(i){
    titles.forEach(function(t,k){ t.setAttribute('aria-selected', k===i ? 'true':'false'); t.tabIndex = k===i ? 0 : -1; });
    mobTitles.forEach(function(t,k){ t.setAttribute('aria-expanded', k===i ? 'true':'false'); });
    panels.forEach(function(p,k){ p.classList.toggle('active', k===i); });
  }
  function current(){ return panels.findIndex(function(p){ return p.classList.contains('active'); }); }

  titles.forEach(function(t,i){
    t.addEventListener('click', function(){ show(i); });
    t.addEventListener('keydown', function(e){
      var n = null;
      if (e.key==='ArrowRight') n=(i+1)%titles.length;
      if (e.key==='ArrowLeft') n=(i-1+titles.length)%titles.length;
      if (e.key==='Home') n=0;
      if (e.key==='End') n=titles.length-1;
      if (n!==null){ e.preventDefault(); show(n); titles[n].focus(); }
    });
  });
  // Mobile: the tabs turn into an accordion, like Elementor's nested tabs
  mobTitles.forEach(function(t,i){
    t.addEventListener('click', function(){
      if (current()===i) { show(-1); } else { show(i); }
    });
  });
  mq.addEventListener && mq.addEventListener('change', function(){ if (current()===-1) show(0); });
  show(mq.matches ? -1 : 0);
})();
