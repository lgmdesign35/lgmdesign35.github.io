/* LGMDesign35 — Carte du voyage commune aux jeux (progression locale) */
(function(){
"use strict";
var cfg=null,state=null,els={};
function load(){try{state=JSON.parse(localStorage.getItem("lgm-voyage-"+cfg.id)||"{}")}catch(e){state={}}
 state.unlocked=Math.max(1,Math.min(cfg.total,state.unlocked||1));state.completed=state.completed||[];state.current=Math.max(1,Math.min(cfg.total,state.current||state.unlocked));}
function save(){try{localStorage.setItem("lgm-voyage-"+cfg.id,JSON.stringify(state))}catch(e){}}
function label(n){return cfg.labels&&cfg.labels[n-1]?cfg.labels[n-1]:("Niveau "+n)}
function css(){if(document.getElementById("lgm-voyage-css"))return;var s=document.createElement("style");s.id="lgm-voyage-css";s.textContent=
"#lgmVoyageBtn{position:fixed;right:12px;bottom:12px;z-index:9998;min-height:48px;border:0;border-radius:999px;padding:10px 16px;background:#7c3aed;color:#fff;font:900 16px Quicksand,system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.25);cursor:pointer}"+
".lgmVoyageOverlay{position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,.62);display:flex;align-items:center;justify-content:center;padding:14px}"+
".lgmVoyageCard{background:#fff8ec;border-radius:28px;max-width:560px;width:100%;max-height:92dvh;overflow:auto;padding:20px;text-align:center;font-family:Quicksand,system-ui,sans-serif;color:#1e293b;box-shadow:0 20px 60px rgba(0,0,0,.35)}"+
".lgmVoyageCard h2{font-family:Fredoka,Quicksand,sans-serif;margin:4px 0 6px;font-size:30px}.lgmVoyagePath{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin:16px 0}"+
".lgmVoyageNode{min-height:58px;border-radius:50%;border:4px solid #cbd5e1;background:#fff;font:900 18px Quicksand,sans-serif;cursor:pointer}.lgmVoyageNode.done{background:#bbf7d0;border-color:#22c55e}.lgmVoyageNode.current{background:#fde68a;border-color:#f59e0b;transform:scale(1.08)}.lgmVoyageNode:disabled{opacity:.45;cursor:not-allowed}"+
".lgmVoyageActions{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.lgmVoyageActions button{min-height:50px;border:0;border-radius:999px;padding:11px 18px;font:900 16px Quicksand,sans-serif;cursor:pointer}.lgmNext{background:#16a34a;color:#fff}.lgmReplay{background:#e0f2fe;color:#075985}.lgmClose{background:#e2e8f0;color:#334155}"+
".lgmLapin{width:128px;height:128px;object-fit:contain;animation:lgmJump .55s ease-in-out 4 alternate}@keyframes lgmJump{from{transform:translateY(0) rotate(-3deg)}to{transform:translateY(-24px) rotate(3deg)}}"+
"@media(prefers-reduced-motion:reduce){.lgmLapin{animation:none}}";document.head.appendChild(s)}
function close(){if(els.overlay)els.overlay.remove();els.overlay=null}
function renderMap(){close();var o=document.createElement("div");o.className="lgmVoyageOverlay";o.setAttribute("role","dialog");o.setAttribute("aria-label","Carte du voyage");
 var nodes="";for(var n=1;n<=cfg.total;n++){var done=state.completed.indexOf(n)>=0,cur=n===state.current,locked=n>state.unlocked;
  nodes+='<button type="button" class="lgmVoyageNode '+(done?"done":"")+(cur?" current":"")+'" data-level="'+n+'" '+(locked?"disabled":"")+' aria-label="'+label(n)+(locked?", verrouillé":"")+'">'+(done?"✅":locked?"🔒":cur?"⭐":n)+'<br><small>'+n+'</small></button>'}
 o.innerHTML='<div class="lgmVoyageCard"><div style="font-size:42px">🗺️</div><h2>La carte du voyage</h2><p><strong>'+cfg.title+'</strong><br>Du plus facile au plus difficile · Niveau '+state.current+' / '+cfg.total+'</p><div class="lgmVoyagePath">'+nodes+'</div><div class="lgmVoyageActions"><button class="lgmClose" type="button">Fermer</button></div></div>';
 document.body.appendChild(o);els.overlay=o;
 o.querySelector(".lgmClose").onclick=close;o.addEventListener("click",function(e){if(e.target===o)close()});
 Array.prototype.forEach.call(o.querySelectorAll("[data-level]"),function(b){b.onclick=function(){var n=+b.getAttribute("data-level");state.current=n;save();close();if(cfg.onSelect)cfg.onSelect(n)}})}
function celebrate(level,opts){opts=opts||{};level=Math.max(1,Math.min(cfg.total,level||state.current));
 if(state.completed.indexOf(level)<0)state.completed.push(level);
 state.unlocked=Math.max(state.unlocked,Math.min(cfg.total,level+1));state.current=Math.min(cfg.total,level+1);save();close();
 var last=level>=cfg.total,o=document.createElement("div");o.className="lgmVoyageOverlay";o.setAttribute("role","dialog");o.setAttribute("aria-label","Bravo");
 o.innerHTML='<div class="lgmVoyageCard"><img class="lgmLapin" src="images/mascotte-lapin.png" alt="Lapin qui saute et applaudit"><div style="font-size:34px">👏🎉👏</div><h2>Bravo !</h2><p>Tu as terminé le <strong>niveau '+level+'</strong> du voyage !<br>'+(last?"Tu as fini toute la carte ! 🏆":"Lapin applaudit ! On continue ?")+'</p><div class="lgmVoyageActions">'+(last?"":'<button class="lgmNext" type="button">▶ Niveau suivant</button>')+'<button class="lgmReplay" type="button">↻ Rejouer ce niveau</button><button class="lgmClose" type="button">🗺️ Carte</button></div></div>';
 document.body.appendChild(o);els.overlay=o;
 var next=o.querySelector(".lgmNext");if(next)next.onclick=function(){close();if(opts.next)opts.next(level+1);else if(cfg.onSelect)cfg.onSelect(level+1)};
 o.querySelector(".lgmReplay").onclick=function(){state.current=level;save();close();if(opts.replay)opts.replay(level);else if(cfg.onSelect)cfg.onSelect(level)};
 o.querySelector(".lgmClose").onclick=renderMap}
window.LGMVoyage={init:function(c){cfg=c;load();css();var b=document.createElement("button");b.id="lgmVoyageBtn";b.type="button";b.textContent="🗺️ Voyage "+state.current+"/"+cfg.total;b.onclick=renderMap;document.body.appendChild(b);els.btn=b;return state},
 celebrate:celebrate,map:renderMap,state:function(){return state},setCurrent:function(n){state.current=Math.max(1,Math.min(cfg.total,n));save();if(els.btn)els.btn.textContent="🗺️ Voyage "+state.current+"/"+cfg.total}};
})();
