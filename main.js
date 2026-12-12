/* Lebo's Cakery - shared script used by every page */
var WA="27000000000"; /* replace with the real WhatsApp number: country code first, no + or spaces */
var $=function(i){return document.getElementById(i)};
var page=document.body.getAttribute("data-page")||"home";

/* menu and active link */
document.querySelectorAll("#nav a").forEach(function(a){
  a.classList.toggle("on",a.dataset.p===page);
  a.addEventListener("click",function(){$("nav").classList.remove("open");$("menu").setAttribute("aria-expanded","false")});
});
$("menu").onclick=function(){var o=$("nav").classList.toggle("open");$("menu").setAttribute("aria-expanded",o)};

/* pop-ups: close buttons and click outside */
document.querySelectorAll("[data-close]").forEach(function(b){b.addEventListener("click",function(){b.closest(".ov").classList.remove("show")})});
document.querySelectorAll(".ov").forEach(function(o){o.addEventListener("click",function(e){if(e.target===o)o.classList.remove("show")})});

/* cookie notice */
function getC(){try{return localStorage.getItem("cbb-cookie")}catch(e){return null}}
function setC(v){try{localStorage.setItem("cbb-cookie",v)}catch(e){}$("cookie").classList.remove("show")}
if(!getC()){setTimeout(function(){$("cookie").classList.add("show")},700)}
$("c-yes").onclick=function(){setC("accepted")};
$("c-no").onclick=function(){setC("declined")};

/* welcome bubble (home page only) */
if($("hi")){
  setTimeout(function(){if(!$("cookie").classList.contains("show"))$("hi").classList.add("show")},6000);
  $("hi-x").onclick=function(){$("hi").classList.remove("show")};
}

/* WhatsApp links */
var WAMSG=encodeURIComponent("Hi Lebo’s Cakery! I would like to enquire about a cake.");
["wa-hero","wa-fab","wa-foot"].forEach(function(i){var e=$(i);if(e)e.href="https://wa.me/"+WA+"?text="+WAMSG});

/* order page: send one cake straight to WhatsApp */
if($("send")){
  $("send").onclick=function(){
    var n=$("f-name").value.trim(),d=$("f-date").value;
    if(!n||!d){$("err").textContent="Please add your name and the date you need the cake.";return}
    $("err").textContent="";
    var t="Hi Lebo’s Cakery! I would like to order:\n"+
      "Name: "+n+"\nDate needed: "+d+"\nCake: "+$("f-type").value+"\nFlavour: "+$("f-flavour").value+
      "\nSize: "+$("f-size").value+"\n"+$("f-del").value+"\nIdeas: "+($("f-note").value.trim()||"None yet");
    $("wa-link").href="https://wa.me/"+WA+"?text="+encodeURIComponent(t);
    $("ov-order").classList.add("show");
  };
}

/* pop-up reveal effect */
(function(){
  if(window.matchMedia("(prefers-reduced-motion:reduce)").matches||!("IntersectionObserver" in window))return;
  var sel=".lp-copy > *,.collage > img,.band > h2,.fcard,.fl,.flav > .lead,.about > *,.rv,.cta,.ph,details,.form,.how,.abt > *,.pull,.facts > div,.phead > *";
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;var el=e.target;io.unobserve(el);
    requestAnimationFrame(function(){el.classList.add("in")});
    setTimeout(function(){el.classList.remove("pp","in");el.style.transitionDelay=""},1500+(parseInt(el.style.transitionDelay)||0));
  })},{threshold:.1,rootMargin:"0px 0px -4% 0px"});
  document.querySelectorAll(sel).forEach(function(el){
    var n=0,p=el.previousElementSibling;while(p&&n<8){n++;p=p.previousElementSibling}
    el.classList.add("pp");el.style.transitionDelay=(Math.min(n,6)*90)+"ms";io.observe(el);
  });
})();

/* gallery: photo pop-up */
var curPh="";
if($("photos")){
  $("photos").addEventListener("click",function(e){
    var b=e.target.closest(".ph");if(!b)return;
    var img=b.querySelector("img");
    curPh=b.dataset.name;
    $("ph-img").src=img.src;$("ph-img").alt=curPh;$("ph-t").textContent=curPh;
    $("ov-photo").classList.add("show");
  });
  $("ph-add").onclick=function(){addCake(curPh,"");$("ov-photo").classList.remove("show")};
}

/* cart */
var cart=[];
try{cart=JSON.parse(localStorage.getItem("cbb-cart")||"[]")}catch(e){cart=[]}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function saveCart(){try{localStorage.setItem("cbb-cart",JSON.stringify(cart))}catch(e){}}
function renderCart(){
  var c=cart.length;$("cart-n").textContent=c||"";
  $("cart-list").innerHTML=c?cart.map(function(x,i){return '<div class="ci"><div><b>'+esc(x.n)+'</b>'+(x.d?'<span>'+esc(x.d)+'</span>':'')+'</div><button type="button" data-rm="'+i+'" aria-label="Remove">×</button></div>'}).join(""):'<p class="empty">Your cart is empty. Add a cake from the gallery or the order page.</p>';
}
var tt;
function toast(m){var t=$("toast");t.textContent=m;t.classList.add("show");clearTimeout(tt);tt=setTimeout(function(){t.classList.remove("show")},1800)}
function addCake(n,d){
  cart.push({n:n,d:d||""});saveCart();renderCart();toast("Added to cart");
  var b=$("cart-btn");b.classList.remove("bump");void b.offsetWidth;b.classList.add("bump");
}
renderCart();
document.addEventListener("click",function(e){var b=e.target.closest("[data-add]");if(b)addCake(b.dataset.add,"")});
if($("add-form")){
  $("add-form").onclick=function(){
    var d=[$("f-flavour").value,$("f-size").value,$("f-del").value].join(", "),n=$("f-note").value.trim();
    addCake($("f-type").value,d+(n?". Ideas: "+n:""));
  };
}
$("cart-list").onclick=function(e){var b=e.target.closest("[data-rm]");if(!b)return;cart.splice(+b.dataset.rm,1);saveCart();renderCart()};
$("cart-clear").onclick=function(){cart=[];saveCart();renderCart();$("c-err").textContent=""};
$("cart-btn").onclick=function(){
  if($("f-name")&&!$("c-name").value)$("c-name").value=$("f-name").value;
  if($("f-date")&&!$("c-date").value)$("c-date").value=$("f-date").value;
  $("c-err").textContent="";$("ov-cart").classList.add("show");
};
$("cart-wa").addEventListener("click",function(e){
  var n=$("c-name").value.trim(),d=$("c-date").value;
  if(!cart.length){e.preventDefault();$("c-err").textContent="Your cart is empty.";return}
  if(!n||!d){e.preventDefault();$("c-err").textContent="Please add your name and the date you need your cakes.";return}
  $("c-err").textContent="";
  var t="Hi Lebo’s Cakery! I would like to order:\nName: "+n+"\nDate needed: "+d+"\n\nCakes:\n"+cart.map(function(x,i){return (i+1)+". "+x.n+(x.d?" - "+x.d:"")}).join("\n");
  this.href="https://wa.me/"+WA+"?text="+encodeURIComponent(t);
});
