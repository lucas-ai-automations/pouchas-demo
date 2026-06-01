/* ============================================================
   POUCHAS — shared shop engine (data + cart + cards + chrome)
   Included on: index-light.html, produktai.html, produktas.html
   ============================================================ */
(function(){
const CDN="https://cdn.shopify.com/s/files/1/0925/2998/3811/files/";

/* ---------- CANONICAL PRODUCT DATA (single source of truth) ---------- */
const PRODUCTS=[
  // Iceberg · 150mg
  {handle:"iceberg-watermelon-mint",title:"Watermelon Mint",price:7.90,mg:150,brand:"iceberg",type:"single",img:CDN+"Icebergwatermelon.png?v=1743631177"},
  {handle:"iceberg-emerald",title:"Emerald",price:7.90,mg:150,brand:"iceberg",type:"single",img:CDN+"icebergemerald.png?v=1743630605"},
  {handle:"iceberg-arasaka",title:"Arasaka",price:7.90,mg:150,brand:"iceberg",type:"single",img:CDN+"iceberg_araska.png?v=1743630882"},
  {handle:"iceberg-black",title:"Black",price:7.90,mg:150,brand:"iceberg",type:"single",img:CDN+"iceberg_black.png?v=1743630740"},
  {handle:"iceberg-sweet-mint",title:"Sweet Mint",price:7.90,mg:150,brand:"iceberg",type:"single",img:CDN+"sweetmint.png?v=1743674668"},
  // Glick · 100mg
  {handle:"glick-static-passion",title:"Static Passion",price:6.75,mg:100,brand:"glick",type:"single",img:CDN+"glickstatic.png?v=1742945268"},
  {handle:"energy",title:"Energy",price:6.75,mg:100,brand:"glick",type:"single",img:CDN+"3abc6455-7721-4166-9cf0-2d53ccb8567d.jpg?v=1744120814"},
  {handle:"glick-cappucino-100mg",title:"Cappucino",price:6.75,mg:100,brand:"glick",type:"single",img:CDN+"glickcapuccino.png?v=1742945468"},
  {handle:"glick-black-currant-100mg",title:"Black Currant",price:6.75,mg:100,brand:"glick",type:"single",img:CDN+"glickblackcurrant.png?v=1742945297"},
  {handle:"glick-acid-smoothie",title:"Acid Smoothie",price:6.75,mg:100,brand:"glick",type:"single",img:CDN+"glickacid.png?v=1742945331"},
  // Camo · 77mg
  {handle:"camo-bubble-gum",title:"Bubble Gum",price:6.25,mg:77,brand:"camo",type:"single",img:CDN+"camobubblegum_c7a074d3-a1a6-4247-9410-4cddbda2aaa4.png?v=1742945366"},
  {handle:"camo-cherry-cola-lime",title:"Cherry Cola Lime",price:6.25,mg:77,brand:"camo",type:"single",img:CDN+"camo-cherry-cola-lime-pouches-camo-417589_197cac7c-9be6-4468-bf06-ad060f89a577.png?v=1779917583"},
  {handle:"camo-creamy-latte",title:"Creamy Latte",price:6.25,mg:77,brand:"camo",type:"single",img:CDN+"camo-creamy-latte-caffeine-pouches-camo-699106_b19871a7-940f-4974-94d4-55abb7a7fb4d.png?v=1779917585"},
  {handle:"camo-tictac",title:"TicTac",price:6.25,mg:77,brand:"camo",type:"single",img:CDN+"camo-tictac-caffeine-pouches-camo-77mg-497029_dda73bfe-78bd-4398-8cd8-f458f0992d45.png?v=1779959359"},
  // Niccos · 75mg
  {handle:"mix-berries-75mg",title:"Mix Berries",price:6.25,mg:75,brand:"niccos",type:"single",img:CDN+"nicosmixberries.jpg?v=1742945687"},
  {handle:"strawberry-kiwi-75mg",title:"Strawberry Kiwi",price:6.25,mg:75,brand:"niccos",type:"single",img:CDN+"111_15c6b1f1-f7cd-4de0-8d66-fd9de86d200d.jpg?v=1742945650"},
  {handle:"apple-75mg",title:"Apple",price:6.25,mg:75,brand:"niccos",type:"single",img:CDN+"niccos_appel.png?v=1742945617"},
  // Limited rinkiniai
  {handle:"bestselleriu-rinkinys",title:"BestSeller'ių 🌟",price:22.99,compare:26.75,mg:null,brand:"mix",type:"limited",img:CDN+"e620a477-bf83-4899-a2c9-9fb3b50bf5dd.png?v=1744407919"},
  {handle:"stipriausiu-rinkinys",title:"Stipriausio 💪",price:29.99,compare:31.75,mg:null,brand:"mix",type:"limited",img:CDN+"ae34afc2-f8c1-4946-8660-6e13aeccf5b5.png?v=1765279726"},
  {handle:"egzotiniu-vaisiu",title:"Egzotinių vaisių 🍍",price:20.99,compare:22.50,mg:null,brand:"mix",type:"limited",img:CDN+"vaius.png?v=1743619508"},
  {handle:"coffee-break-2pack",title:"Coffee Break ☕",price:12.50,compare:13.00,mg:null,brand:"mix",type:"limited",img:CDN+"coffee-break-espresso-bar.png?v=1780054538"},
  {handle:"sweet-tooth-rinkinys",title:"Sweet Tooth 🍬",price:15.99,compare:18.75,mg:null,brand:"mix",type:"limited",img:CDN+"sweet-tooth-cottoncandy.png?v=1780086166"},
  // Brand rinkiniai
  {handle:"iceberg-5vnt-rinkinys",title:"Iceberg 5vnt. Rinkinys",price:32.99,compare:null,mg:150,brand:"iceberg",type:"pack",img:CDN+"Icebergrinkinys.png?v=1743764257"},
  {handle:"glick-4vnt-rinkinys",title:"Glick 5vnt. Rinkinys",price:27.50,compare:null,mg:100,brand:"glick",type:"pack",img:CDN+"da151e94-c6d6-4af4-b928-d9b5b1ac9964.jpg?v=1744631991"},
  {handle:"camo-4vnt-rinkinys",title:"Camo 4vnt. Rinkinys",price:21.99,compare:null,mg:77,brand:"camo",type:"pack",img:CDN+"camo-4vnt-rinkinys-v3.png?v=1779959425"},
  {handle:"niccos-3vnt-rinkinys",title:"Niccos 3vnt. Rinkinys",price:15.99,compare:null,mg:75,brand:"niccos",type:"pack",img:CDN+"niccos_rinkinys.png?v=1742945585"}
];
const BEST=["iceberg-watermelon-mint","iceberg-emerald","camo-bubble-gum","iceberg-black","mix-berries-75mg","strawberry-kiwi-75mg","iceberg-arasaka","glick-static-passion"];
const NEW=["apple-75mg","mix-berries-75mg","strawberry-kiwi-75mg","iceberg-watermelon-mint","energy"];
const byHandle=h=>PRODUCTS.find(p=>p.handle===h);

/* ---------- helpers ---------- */
const FREE_SHIP=25;
const money=n=>n.toFixed(2).replace('.',',')+' €';
const CAT={coffee:{a:'#c08457',s:'#f4e6d7'},mint:{a:'#36b89a',s:'#d6f1ea'},berry:{a:'#9d5cd1',s:'#ecdcf7'},cola:{a:'#d1556b',s:'#f7dde2'},energy:{a:'#e0a91f',s:'#f8eccf'}};
function catOf(t){const s=t.toLowerCase();
  if(/mint|mėt|frozen|ice|cold|emerald|watermelon/.test(s))return'mint';
  if(/coffee|kava|cappuc|latte|mocha|cream|vanilla|espresso|break|acid/.test(s))return'coffee';
  if(/cola|tictac|bubble|gum/.test(s))return'cola';
  if(/energy|citrus|static|black|stipriaus|💪/.test(s))return'energy';
  return'berry';}
function flavorFilter(t){const c=catOf(t);return c==='energy'?'berry':c;}
const ratingOf=t=>(4.6+(t.length%4)*0.1).toFixed(1);
const reviewsOf=t=>20+(t.charCodeAt(0)%80);
const qtyDiscount=q=>q>=10?.15:q>=5?.10:q>=3?.05:0;
const coffeeEq=mg=>(mg/80).toFixed(1).replace('.',',');

/* product description (placeholder copy, generated per flavor/brand) */
function descOf(p){
  const c=catOf(p.title);
  const flav={mint:"gaivus, vėsus mėtos skonis",coffee:"sodrus kavos/saldumynų skonis",berry:"saldus vaisių ir uogų skonis",cola:"klasikinis gazuotų gėrimų skonis",energy:"grynas, stiprus energijos skonis"}[c];
  if(p.type!=='single')return "Paruoštas skonių rinkinys — puikus būdas pabandyti kelis skonius vienu metu su nuolaida.";
  return `${p.title} — ${flav} su ${p.mg} mg kofeino. Švari, stabili energija be cukraus ir kalorijų. Įdėk po lūpa, laikyk 10–30 min — be vandens, be kramtymo.`;
}
function relatedOf(p){
  // same brand, different flavor — fall back to bestsellers
  let r=PRODUCTS.filter(x=>x.type==='single'&&x.brand===p.brand&&x.handle!==p.handle);
  if(r.length<3)r=r.concat(BEST.map(byHandle).filter(x=>x&&x.handle!==p.handle&&!r.includes(x)));
  return r.slice(0,4);
}

/* ---------- CART (localStorage, shared across pages) ---------- */
let cart=JSON.parse(localStorage.getItem('pouchas_cart')||'[]');
function save(){localStorage.setItem('pouchas_cart',JSON.stringify(cart));}
function lineTotal(it){
  if(it.kind==='single')return it.price*it.qty*(1-qtyDiscount(it.qty));
  return it.price*it.qty;
}
function lineBase(it){return it.price*it.qty;}
function cartTotal(){return cart.reduce((s,it)=>s+lineTotal(it),0);}
function cartCount(){return cart.reduce((s,it)=>s+it.qty,0);}

function addToCart(handle,qty){
  const p=byHandle(handle); if(!p)return;
  qty=qty||1;
  const ex=cart.find(c=>c.handle===handle);
  if(ex)ex.qty+=qty; else cart.push({handle,title:p.title,price:p.price,img:p.img,qty,kind:p.type==='single'?'single':'pack'});
  save();renderCart();toast(`${p.title}${qty>1?` ×${qty}`:''} pridėta ✓`);
}
function addCustom(obj){ // Mix&Match custom bundle
  cart.push({handle:'custom-'+Date.now(),title:obj.title,price:obj.price,img:obj.img,qty:1,kind:'custom'});
  save();renderCart();toast('Rinkinys pridėtas į krepšelį ✓');
}
function removeLine(i){cart.splice(i,1);save();renderCart();}

/* ---------- chrome injection (shipbar, drawer, toast, popup, mobile) ---------- */
const NAV=[
  {label:'Pradžia',href:'index-light.html',icon:'🏠'},
  {label:'Skoniai',href:'produktai.html',icon:'🔎'},
  {label:'Rask savo skonį',href:'index-light.html#quiz',icon:'✨'},
  {label:'Sukurk rinkinį',href:'index-light.html#builder',icon:'📦'},
  {label:'Rinkiniai',href:'produktai.html#packs',icon:'🎁'},
  {label:'Skaičiuoklė',href:'index-light.html#calc',icon:'🧮'}
];
function mountChrome(){
  const div=document.createElement('div');
  div.innerHTML=`
  <div class="shipbar" id="shipBar">
    <span id="shipMsg">🚚 Nemokamas siuntimas užsakymams nuo <b>${FREE_SHIP}&nbsp;€</b></span>
    <span class="prog"><i id="shipFill"></i></span>
    <span class="tiny">· 18+ · sudėtyje kofeino</span>
  </div>
  <!-- mobile slide menu -->
  <div class="mnav-overlay" id="mnavOverlay"></div>
  <aside class="mnav" id="mnav">
    <div class="mnav-head"><span class="logo"><span class="dot"></span>POUCHAS</span><button class="icon-btn" id="mnavClose">✕</button></div>
    <nav class="mnav-links">${NAV.map(n=>`<a href="${n.href}"><span>${n.icon}</span>${n.label}</a>`).join('')}</nav>
    <a href="produktai.html" class="btn" style="width:100%;justify-content:center;margin-top:18px">Pirkti skonius</a>
  </aside>
  <!-- mobile bottom bar -->
  <nav class="bottombar">
    <a href="index-light.html"><span>🏠</span>Pradžia</a>
    <a href="produktai.html"><span>🔎</span>Skoniai</a>
    <a href="index-light.html#quiz"><span>✨</span>Quiz</a>
    <button id="bbCart"><span>🛒<i class="bb-badge" id="bbBadge">0</i></span>Krepšelis</button>
  </nav>
  <!-- cart drawer -->
  <div class="overlay" id="overlay"></div>
  <aside class="drawer" id="drawer">
    <div class="drawer-head"><h3>Krepšelis</h3><button class="icon-btn" id="closeCart">✕</button></div>
    <div class="dr-ship" id="drShip"><span id="drShipMsg"></span><div class="bar"><i id="drShipFill"></i></div></div>
    <div class="drawer-body" id="drawerBody"></div>
    <div class="drawer-foot">
      <div class="dr-total"><span>Iš viso</span><span id="drawerTotal">0,00 €</span></div>
      <button class="btn" style="width:100%;justify-content:center">Pereiti prie apmokėjimo</button>
    </div>
  </aside>
  <div class="toast" id="toast"><span class="dot"></span><span id="toastMsg">Pridėta</span></div>
  <!-- first-order popup -->
  <div class="popup-overlay" id="popupOverlay">
    <div class="popup" role="dialog">
      <button class="popup-x" id="popupX">✕</button>
      <div class="popup-emoji">⚡</div>
      <h3>−10% pirmam užsakymui</h3>
      <p>Palik el. paštą — atsiųsim nuolaidos kodą ir naujienas apie naujus skonius.</p>
      <form id="popupForm"><input type="email" placeholder="tavo@paštas.lt" required /><button class="btn accent" type="submit">Gauti kodą</button></form>
      <button class="popup-no" id="popupNo">Ne, ačiū</button>
    </div>
  </div>`;
  document.body.appendChild(div);
}

/* ---------- render cart + ship ---------- */
function shipUI(total,fill,msg,wrap){
  const pct=Math.min(100,total/FREE_SHIP*100);
  fill.style.width=pct+'%';
  if(total>=FREE_SHIP){wrap.classList.add('done');msg.innerHTML='🎉 Turi <b>nemokamą siuntimą!</b>';}
  else{wrap.classList.remove('done');msg.innerHTML=`🚚 Dar <b>${money(FREE_SHIP-total)}</b> iki nemokamo siuntimo`;}
}
function renderCart(){
  save();
  const n=cartCount(), total=cartTotal();
  document.querySelectorAll('#cartBadge').forEach(b=>{b.textContent=n;b.classList.toggle('show',n>0);});
  const bb=document.getElementById('bbBadge'); if(bb){bb.textContent=n;bb.classList.toggle('show',n>0);}
  const body=document.getElementById('drawerBody');
  if(body){
    if(!cart.length)body.innerHTML='<div class="dr-empty">Krepšelis tuščias 🛒<br><br>Pridėk skonių iš katalogo.</div>';
    else{
      body.innerHTML=cart.map((c,i)=>{
        const disc=c.kind==='single'?qtyDiscount(c.qty):0;
        const lt=lineTotal(c);
        return `<div class="dr-item"><img src="${c.img||''}" alt=""><div class="info"><b>${c.title}</b><br>
          <small>${c.qty} × ${money(c.price)}${disc?` · <span class="dr-disc">−${disc*100}%</span>`:''}</small></div>
          <span class="dr-line">${money(lt)}</span><span class="x" data-i="${i}">✕</span></div>`;
      }).join('');
      // nudge
      const left=FREE_SHIP-total;
      let nudge='';
      // suggest qty bump on a single line that's below a tier
      const single=cart.find(c=>c.kind==='single'&&c.qty<5);
      if(left>0&&left<=8)nudge=`Dar <b>${money(left)}</b> iki <b>nemokamo siuntimo</b> 🚚`;
      else if(single)nudge=`Pridėk dar <b>${5-single.qty}</b> vnt. „${single.title}" ir gauk <b>−10%</b> 🎯`;
      if(nudge)body.innerHTML+=`<div class="dr-nudge">${nudge}</div>`;
      // upsell
      const up=PRODUCTS.find(p=>p.type==='single'&&!cart.some(c=>c.handle===p.handle));
      if(up)body.innerHTML+=`<div class="dr-upsell"><div class="u-h">Gali patikti</div><div class="u-row"><img src="${up.img}"><div><b>${up.title}</b><br><small>${up.mg}mg · ${money(up.price)}</small></div><button class="u-add" data-up="${up.handle}">+ Pridėti</button></div></div>`;
    }
    body.querySelectorAll('.x').forEach(x=>x.onclick=()=>removeLine(+x.dataset.i));
    body.querySelectorAll('.u-add').forEach(b=>b.onclick=()=>addToCart(b.dataset.up,1));
  }
  const dt=document.getElementById('drawerTotal'); if(dt)dt.textContent=money(total);
  const drFill=document.getElementById('drShipFill');
  if(drFill)shipUI(total,drFill,document.getElementById('drShipMsg'),document.getElementById('drShip'));
  const top=document.getElementById('shipBar');
  if(top){
    if(total>0)shipUI(total,document.getElementById('shipFill'),document.getElementById('shipMsg'),top);
    else{document.getElementById('shipFill').style.width='0';top.classList.remove('done');document.getElementById('shipMsg').innerHTML=`🚚 Nemokamas siuntimas užsakymams nuo <b>${FREE_SHIP}&nbsp;€</b>`;}
  }
}
function openCart(){document.getElementById('overlay').classList.add('open');document.getElementById('drawer').classList.add('open');}
function closeCart(){document.getElementById('overlay').classList.remove('open');document.getElementById('drawer').classList.remove('open');}
let toastT;
function toast(m){const t=document.getElementById('toast');if(!t)return;document.getElementById('toastMsg').textContent=m;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),2200);}

/* ---------- product card factory ---------- */
function badgeFor(p){
  if(p.type==='limited')return '<span class="tag new">Limited</span>';
  if(p.type==='pack')return '<span class="tag strong">Rinkinys</span>';
  if(BEST.indexOf(p.handle)>-1&&BEST.indexOf(p.handle)<5)return '<span class="tag top">★ TOP</span>';
  if(p.mg>=150)return '<span class="tag strong">Stipriausias</span>';
  if(NEW.indexOf(p.handle)>-1)return '<span class="tag new">Naujiena</span>';
  return '';
}
function productCard(p){
  const c=CAT[catOf(p.title)];
  const isSingle=p.type==='single';
  const mgChip=p.mg?`<span class="mg-chip">${p.mg} mg</span>`:'';
  const price=`<div class="price">${money(p.price)} ${p.compare?`<span class="cmp">${money(p.compare)}</span>`:''}</div>`;
  const qtyRow=isSingle?`<div class="qty-row" data-handle="${p.handle}">
      <div class="qchips"><button class="qchip on" data-q="1">1</button><button class="qchip" data-q="3">3</button><button class="qchip" data-q="5">5</button></div>
      <button class="qadd">Į krepšelį</button>
      <div class="qhint" data-base="${p.price}">vnt. kaina ${money(p.price)}</div>
    </div>`:`<button class="card-add" data-handle="${p.handle}">Į krepšelį</button>`;
  return `<article class="card-p" data-acc="${c.a}" style="--ca:${c.a};--cs:${c.s}">
    <a class="card-link" href="produktas.html?handle=${p.handle}">
      <div class="imgwrap">${badgeFor(p)}${mgChip}<img src="${p.img}" alt="${p.title}" loading="lazy"></div>
    </a>
    <div class="rate">★ ${ratingOf(p.title)} <span class="muted">(${reviewsOf(p.title)})</span></div>
    <a class="card-link" href="produktas.html?handle=${p.handle}"><h4>${p.title}</h4></a>
    ${price}
    ${qtyRow}
  </article>`;
}
function bindCards(root){
  root=root||document;
  // accent glow hook (optional element #flavorsGlow)
  const glow=document.getElementById('flavorsGlow');
  root.querySelectorAll('.card-p').forEach(card=>{
    if(glow)card.addEventListener('mouseenter',()=>glow.style.background=`radial-gradient(circle, ${card.dataset.acc}, transparent 62%)`);
    const qrow=card.querySelector('.qty-row');
    if(qrow){
      const hint=qrow.querySelector('.qhint'),base=+hint.dataset.base;
      let q=1;
      qrow.querySelectorAll('.qchip').forEach(ch=>ch.onclick=()=>{
        qrow.querySelectorAll('.qchip').forEach(x=>x.classList.remove('on'));ch.classList.add('on');
        q=+ch.dataset.q;const d=qtyDiscount(q);
        hint.innerHTML=d?`${q} vnt. = <b>${money(base*q*(1-d))}</b> <span class="qsave">−${d*100}%</span>`:`vnt. kaina ${money(base)}`;
      });
      qrow.querySelector('.qadd').onclick=()=>addToCart(qrow.dataset.handle,q);
    }
    const ca=card.querySelector('.card-add');
    if(ca)ca.onclick=()=>addToCart(ca.dataset.handle,1);
  });
}

/* ---------- mobile nav + popup wiring ---------- */
function initMobileNav(){
  const open=()=>{document.getElementById('mnav').classList.add('open');document.getElementById('mnavOverlay').classList.add('open');};
  const close=()=>{document.getElementById('mnav').classList.remove('open');document.getElementById('mnavOverlay').classList.remove('open');};
  document.querySelectorAll('#navToggle').forEach(b=>b.onclick=open);
  document.getElementById('mnavClose').onclick=close;
  document.getElementById('mnavOverlay').onclick=close;
  const bb=document.getElementById('bbCart'); if(bb)bb.onclick=openCart;
}
function initPopup(){
  if(localStorage.getItem('pouchas_popup'))return;
  const ov=document.getElementById('popupOverlay');
  let shown=false;
  const show=()=>{if(shown)return;shown=true;ov.classList.add('open');};
  const dismiss=()=>{ov.classList.remove('open');localStorage.setItem('pouchas_popup','1');};
  const t=setTimeout(show,12000);
  // exit intent (desktop)
  document.addEventListener('mouseout',e=>{if(e.clientY<=0)show();});
  document.getElementById('popupX').onclick=dismiss;
  document.getElementById('popupNo').onclick=dismiss;
  ov.onclick=e=>{if(e.target===ov)dismiss();};
  document.getElementById('popupForm').onsubmit=e=>{e.preventDefault();dismiss();toast('Ačiū! Patikrink el. paštą 📩 (kodas POUCHAS10)');};
}

/* ---------- boot ---------- */
function init(){
  mountChrome();
  document.querySelectorAll('#cartBtn').forEach(b=>b.onclick=openCart);
  document.getElementById('closeCart').onclick=closeCart;
  document.getElementById('overlay').onclick=closeCart;
  initMobileNav();
  initPopup();
  renderCart();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();

/* ---------- expose ---------- */
window.Shop={PRODUCTS,byHandle,BEST,NEW,CAT,catOf,flavorFilter,money,ratingOf,reviewsOf,qtyDiscount,coffeeEq,descOf,relatedOf,
  addToCart,addCustom,openCart,renderCart,toast,productCard,bindCards,FREE_SHIP};
})();
