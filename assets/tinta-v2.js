/* TINTA MELAYU v2 — shared behaviour: nav, reveal, counters, catalogue shortcut */
(function(){
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.from((r||document).querySelectorAll(s))};
  var burger=$('#burger'),links=$('#links');
  if(burger){burger.onclick=function(){var o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
    links.onclick=function(e){if(e.target.closest('a'))links.classList.remove('open')}}

  // reveal on scroll
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
  $$('.rv').forEach(function(el){io.observe(el)});
  setTimeout(function(){$$('.rv').forEach(function(el){if(el.getBoundingClientRect().top<innerHeight)el.classList.add('in')})},50);

  // counters
  var co=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;co.unobserve(e.target);
    var el=e.target,to=+el.dataset.count,t0=performance.now();
    (function f(t){var p=Math.min(1,(t-t0)/1500),v=Math.round(to*(1-Math.pow(1-p,3)));el.textContent=v;if(p<1)requestAnimationFrame(f)})(t0);
  })},{threshold:.6});
  $$('[data-count]').forEach(function(el){co.observe(el)});

  // search: "Cari" goes to the catalogue page; Ctrl/Cmd+K focuses its search box (or opens the page)
  addEventListener('keydown',function(e){
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
      e.preventDefault();var q=$('#cq');
      if(q){q.focus();q.select()}else location.href='katalog.html';
    }
  });
})();
