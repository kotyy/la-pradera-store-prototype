/* Store name prototype: cart, language and small helpers. Sample data only. */
(function(){
var PRODUCTS=[{"id": "asado-box", "cat": "boxes", "name": "The Asado Box", "es": "Pack Asado", "size": "Serves 6 to 8 · about 7.5 lb", "price": 189, "img": "box_asado", "url": "product.html"}, {"id": "tasting-box", "cat": "boxes", "name": "The Tasting Box", "es": "Pack Degustación", "size": "4 premium cuts · about 5 lb", "price": 219, "img": "box_tasting", "url": "product-tasting-box.html"}, {"id": "freezer-box", "cat": "boxes", "name": "The Freezer Box", "es": "Pack Freezer", "size": "Everyday cuts · about 10 lb", "price": 249, "img": "box_freezer", "url": "product-freezer-box.html"}, {"id": "ribeye", "cat": "beef", "name": "Ribeye", "es": "Ojo de bife", "size": "2 steaks · 1.5 lb", "price": 44, "img": "ribeye", "url": "product-ribeye.html"}, {"id": "ny-strip", "cat": "beef", "name": "NY strip", "es": "Bife de chorizo", "size": "2 steaks · 1.5 lb", "price": 39, "img": "strip", "url": "product-ny-strip.html"}, {"id": "tenderloin", "cat": "beef", "name": "Tenderloin", "es": "Lomo", "size": "2 lb", "price": 64, "img": "lomo", "url": "product-tenderloin.html"}, {"id": "rump", "cat": "beef", "name": "Rump", "es": "Cuadril", "size": "2 lb", "price": 42, "img": "cuadril", "url": "product-rump.html"}, {"id": "flank", "cat": "beef", "name": "Flank / bavette", "es": "Vacío", "size": "2.5 lb", "price": 38, "img": "vacio", "url": "product-flank.html"}, {"id": "skirt", "cat": "beef", "name": "Outside skirt", "es": "Entraña", "size": "1 lb", "price": 29, "img": "entrana", "url": "product-skirt.html"}, {"id": "short-rib", "cat": "beef", "name": "Cross-cut short rib", "es": "Costilla", "size": "3 lb", "price": 36, "img": "costilla", "url": "product-short-rib.html"}, {"id": "eye-of-round", "cat": "beef", "name": "Eye of round", "es": "Peceto", "size": "2 lb", "price": 26, "img": "peceto", "url": "product-eye-of-round.html"}, {"id": "pork-shoulder", "cat": "pork", "name": "Pork shoulder", "es": "Bondiola", "size": "2 lb", "price": 24, "img": "bondiola", "url": "product-pork-shoulder.html"}, {"id": "chicken", "cat": "chicken", "name": "Chicken pieces", "es": "Pollo", "size": "3 lb", "price": 18, "img": "chicken", "url": "product-chicken.html"}, {"id": "chorizo", "cat": "deli", "name": "Grilling chorizo", "es": "Chorizo parrillero", "size": "8 links · 2 lb", "price": 16, "img": "chorizo", "url": "product-chorizo.html"}, {"id": "milanesas", "cat": "burgers", "name": "Breaded milanesas", "es": "Milanesas", "size": "6 pieces · 2 lb", "price": 21, "img": "milanesa", "url": "product-milanesas.html"}, {"id": "burgers", "cat": "burgers", "name": "Beef burgers", "es": "Hamburguesas", "size": "8 patties · 2.5 lb", "price": 19, "img": "burger", "url": "product-burgers.html"}];
var BY={};PRODUCTS.forEach(function(p){BY[p.id]=p;});
var KEY='lp_cart',LK='lp_lang';
function money(n){return '$'+n.toFixed(2);}
function load(){try{return JSON.parse(localStorage.getItem(KEY))||[];}catch(e){return [];}}
function save(c){localStorage.setItem(KEY,JSON.stringify(c));updateCount();}
function add(id,qty,line){var c=load();qty=qty||1;
  if(line){c.push(Object.assign({qty:qty},line));}
  else{var p=BY[id];if(!p)return;var ex=c.filter(function(l){return l.id===id;})[0];
    if(ex)ex.qty+=qty;else c.push({id:p.id,name:p.name,sub:p.es+' · '+p.size,price:p.price,img:p.img,qty:qty,url:p.url});}
  save(c);}
function setQty(i,q){var c=load();if(!c[i])return;if(q<=0)c.splice(i,1);else c[i].qty=q;save(c);}
function subtotal(c){return c.reduce(function(s,l){return s+l.price*l.qty;},0);}
function count(c){return c.reduce(function(s,l){return s+l.qty;},0);}
function updateCount(){var n=count(load());
  document.querySelectorAll('[data-cart-count]').forEach(function(e){e.textContent=n;e.style.display=n?'':'none';});
  document.querySelectorAll('[data-cart-label]').forEach(function(e){e.textContent=T('Cart')+' ('+n+')';});}
/* demo mode */
var DK='lp_demo';function demo(){return localStorage.getItem(DK)==='1';}
var DEMO={"Plus [OFFER] on your first order.":"Plus 10% off your first order.",
"Insulated box with dry ice, delivered in [N] days.":"Insulated box with dry ice, delivered in 2 days.",
"Yes. The cattle are raised on open pasture in Argentina, which gives the beef its lean, deep flavor. [Confirm with La Pradera how the cattle are finished before launch.]":"Yes. The cattle are raised on open pasture in Argentina, which gives the beef its lean, deep flavor."};
function D(s){if(!demo())return s;var k=s.trim();return DEMO[k]!=null?s.replace(k,DEMO[k]):s;}
function applyDemo(){var on=demo();document.documentElement.classList.toggle('demo',on);
  document.querySelectorAll('[data-demo-btn]').forEach(function(b){b.setAttribute('aria-pressed',on?'true':'false');b.textContent=on?'Show mockup notes':'Demo mode';});}
/* language */
var ES=window.LP_ES||{},PAT=window.LP_ES_PATTERNS||[];
function lang(){return localStorage.getItem(LK)||'en';}
function T(s){if(lang()!=='es')return s;var k=s.trim();if(ES[k]!=null)return s.replace(k,ES[k]);
  for(var i=0;i<PAT.length;i++){var m=k.match(PAT[i][0]);if(m)return s.replace(k,PAT[i][1].replace(/\$(\d)/g,function(_,d){var g=m[+d]||"";return ES[g]!=null?ES[g]:g;}));}return s;}
function applyLang(root){var es=lang()==='es';document.documentElement.lang=es?'es':'en';
  var w=document.createTreeWalker(root||document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentNode&&n.parentNode.nodeName;return (p==='SCRIPT'||p==='STYLE')?2:1;}});
  var n;while((n=w.nextNode())){if(!/[A-Za-z]/.test(n.nodeValue))continue;if(n._en==null)n._en=n.nodeValue;var src=D(n._en);n.nodeValue=es?T(src):src;}
  (root||document).querySelectorAll('[placeholder],[aria-label]').forEach(function(e){['placeholder','aria-label'].forEach(function(a){var v=e.getAttribute(a);if(v==null)return;if(e['_en_'+a]==null)e['_en_'+a]=v;e.setAttribute(a,es?T(e['_en_'+a]):e['_en_'+a]);});});
  document.querySelectorAll('[data-lang-btn]').forEach(function(b){b.textContent=es?'English':'Español';b.setAttribute('aria-label',es?'Switch to English':'Cambiar a español');});}
function toggleLang(){localStorage.setItem(LK,lang()==='es'?'en':'es');applyLang();updateCount();}
window.LP={products:PRODUCTS,by:BY,load:load,save:save,add:add,setQty:setQty,subtotal:subtotal,count:count,money:money,T:T,applyLang:applyLang,updateCount:updateCount,FREE:199,SHIP:24.99};
document.addEventListener('click',function(e){
  var dm=e.target.closest('[data-demo-btn]');if(dm){localStorage.setItem(DK,demo()?'0':'1');applyDemo();applyLang();return;}
  var b=e.target.closest('[data-lang-btn]');if(b){e.preventDefault();toggleLang();return;}
  var a=e.target.closest('[data-add]');if(a){e.preventDefault();var q=1,qi=document.getElementById('qty');if(qi&&a.hasAttribute('data-use-qty'))q=Math.max(1,parseInt(qi.value,10)||1);
    add(a.getAttribute('data-add'),q);location.href=a.getAttribute('href')||'cart.html';}
});
document.addEventListener('DOMContentLoaded',function(){updateCount();applyDemo();applyLang();
  if(location.hash&&document.querySelector('[data-filter="'+location.hash.slice(1)+'"]'))document.querySelector('[data-filter="'+location.hash.slice(1)+'"]').click();});
})();
