(function(){var d=document,r=d.documentElement,b=d.getElementById('burger'),c=d.getElementById('drawer-close');
function set(o){r.classList.toggle('nav-open',o);if(b)b.setAttribute('aria-expanded',o?'true':'false')}
if(b)b.addEventListener('click',function(){set(!r.classList.contains('nav-open'))});
if(c)c.addEventListener('click',function(){set(false)});
d.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
var dr=d.getElementById('drawer');if(dr)dr.addEventListener('click',function(e){if(e.target.tagName==='A')set(false)});
})();
