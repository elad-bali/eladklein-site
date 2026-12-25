(function(){
var nv=document.querySelector("nav"),bgr=nv&&nv.querySelector(".burger");
if(bgr){var setNav=function(o){nv.classList.toggle("open",o);bgr.setAttribute("aria-expanded",o)};
bgr.addEventListener("click",function(){setNav(!nv.classList.contains("open"))});
nv.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){setNav(false)})});
document.addEventListener("click",function(e){if(!nv.contains(e.target))setNav(false)});
addEventListener("keydown",function(e){if(e.key==="Escape")setNav(false)});}
var grid=document.querySelector(".lgrid");
if(grid){
 var setF=function(t,on){t.classList.toggle("on",on);t.setAttribute("aria-pressed",on);t.querySelector(".fr").setAttribute("aria-hidden",on);t.querySelector(".bk").setAttribute("aria-hidden",!on)};
 var flip=function(t){var on=!t.classList.contains("on");grid.querySelectorAll(".ltile.on").forEach(function(o){if(o!==t)setF(o,false)});setF(t,on)};
 grid.addEventListener("click",function(e){if(e.target.closest("a"))return;var t=e.target.closest(".ltile");if(t)flip(t)});
 grid.addEventListener("keydown",function(e){var t=e.target.closest(".ltile");if(t&&e.target===t&&(e.key==="Enter"||e.key===" ")){e.preventDefault();flip(t)}});
}
var im=document.getElementById("imodal"),data=document.getElementById("islands");
if(im&&data){
 var ISL=JSON.parse(data.textContent),last=null;
 var open=function(r,p){var x=ISL.find(function(q){return q.r===r});if(!x)return;
  document.getElementById("imt").textContent=x.n;document.getElementById("imd").textContent=x.d;
  var i=document.getElementById("iimg");if(x.img){i.src=x.img;i.alt=x.alt||"";i.hidden=false}else{i.hidden=true}
  const hl=document.getElementById("ihref");hl.href=x.href;hl.textContent="עוד על "+x.n+" ←";last=p;im.hidden=false;document.body.style.overflow="hidden";im.querySelector(".iclose").focus()};
 var close=function(){im.hidden=true;document.body.style.overflow="";if(last)last.focus()};
 im.addEventListener("click",function(e){if(e.target===im||e.target.closest(".iclose"))close()});
 addEventListener("keydown",function(e){if(e.key==="Escape"&&!im.hidden)close()});
 document.querySelectorAll(".pin").forEach(function(p){p.addEventListener("click",function(e){e.preventDefault();open(p.dataset.r,p)})});
}
var cp=document.getElementById("cp");
if(cp)cp.onclick=async function(e){var b=e.target,addr=document.querySelector(".mail b").textContent.trim();try{await navigator.clipboard.writeText(addr);b.textContent="הועתק"}catch(x){var r=document.createRange();r.selectNodeContents(document.querySelector(".mail b"));var sl=getSelection();sl.removeAllRanges();sl.addRange(r);b.textContent="סומן, לחצו להעתקה"}setTimeout(function(){b.textContent="העתקה"},2000)};
})();
