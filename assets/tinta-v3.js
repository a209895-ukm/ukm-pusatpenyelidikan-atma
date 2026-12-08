/* TINTA MELAYU v3 — shared: mobile menu, Ctrl/Cmd+K → catalogue search */
(function(){
  var b=document.getElementById('burger'),m=document.getElementById('mn');
  if(b&&m){b.onclick=function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)};m.onclick=function(e){if(e.target.closest('a'))m.classList.remove('open')}}
  addEventListener('keydown',function(e){
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();var q=document.getElementById('cq');if(q){q.focus();q.select()}else location.href='third-katalog.html'}
  });
})();
