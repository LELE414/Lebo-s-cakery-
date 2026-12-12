

/* opening glitter (landing page only) */
(function(){
  if(document.body.getAttribute("data-page")!=="home")return;
  if(window.matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  var g=document.createElement("div");g.className="glitter";g.setAttribute("aria-hidden","true");
  var n=window.innerWidth<600?45:75;
  for(var i=0;i<n;i++){
    var p=document.createElement("i"),s=3+Math.random()*7;
    p.style.cssText="left:"+(Math.random()*100).toFixed(1)+"%;--s:"+s.toFixed(1)+"px;--d:"+(3.5+Math.random()*3).toFixed(1)+"s;--l:"+(Math.random()*2).toFixed(2)+"s;--x:"+Math.round(Math.random()*120-60)+"px";
    if(Math.random()<.4){p.className="st";p.style.setProperty("--s",(7+Math.random()*8).toFixed(1)+"px")}
    g.appendChild(p);
  }
  document.body.appendChild(g);
  setTimeout(function(){g.remove()},9000);
})();
