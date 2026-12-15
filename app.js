const $=id=>document.getElementById(id),money=v=>v.toLocaleString('ru-RU')+' сом', wa=t=>'https://wa.me/'+phone+'?text='+encodeURIComponent(t);
const bundlePrice=500000;
const priced=products.filter(p=>p.price);
const separate=priced.reduce((s,p)=>s+p.price,0);
const saved=separate-bundlePrice;
const bundleLink=wa('Виталий, привет! Хочу забрать всю витрину за '+money(bundlePrice)+', включая DJI RS 3 Mini. Когда можно посмотреть комплект?');
$('offer').innerHTML=`
<div><span class="trade">Спецпредложение для магазинов</span><strong>Вся витрина за ${money(bundlePrice)}</strong>
<small>В комплекте ${products.length} ${new Intl.PluralRules("ru").select(products.length)==="one"?"позиция":new Intl.PluralRules("ru").select(products.length)==="few"?"позиции":"позиций"}, включая DJI RS 3 Mini</small></div>
<div><b>Выгода ${money(saved)} <em>−${Math.floor(saved*100/separate)}%</em></b>
<small>Все позиции по отдельности ${money(separate)}</small></div>
<a target="_blank" rel="noopener" href="${bundleLink}"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 17a10 10 0 1 1 3 3L2 22z"/><path fill="currentColor" stroke="none" d="M8 6q-3 2 0 6.5t7 5q3 0 3-3l-3-1.5-1.6 1.5q-3-1-4-4L11 9 9.5 6Z"/></svg>Забрать всё в WhatsApp</a>`;
const popup=$('popup'),inside=$('inside'),set=new Set();
try{JSON.parse(localStorage.savin||'[]').forEach(n=>products.some(p=>p.id===n&&p.price)&&set.add(n))}catch{}
let cat='Все',active=null;
$('contact').href=wa('Виталий, привет! Хочу уточнить детали по технике.');
function prices(p){
 if(p.id===21)return `<div class="price retail">На старте в 2017 г. <b>499,99 $</b></div><div class="price normal">Продаю за <b>${money(p.price)}</b></div><div class="price sale"><span>В наборе<small>Фиксированная цена</small></span><b>${money(p.low)}</b></div>`;
 const analog=p.retail.analog;
 const comparison=p.id===23?'Combo в 2019 г.':analog?'Новый аналог':p.qty===2?'Новые за пару':'Новое';
 const diff=p.newPrice-p.price;
 return `<div class="price retail">${comparison}<b>${p.id===23?'499 $':'≈ '+money(p.newPrice)}</b></div>
 ${p.market?`<div class="price market">${[22,23].includes(p.id)?'Б/у аналог':[20,25].includes(p.id)?'Б/у в США':'Рынок б/у'} <b>≈ ${money(p.market)}</b></div>`:''}
 ${p.buy?`<div class="price">Покупал за <b>${money(p.buy)}</b></div>`:''}
 ${!p.price?'<div class="pending">Цена по запросу</div>':`
 <div class="price normal">Продаю за <b>${money(p.price)}</b></div>
 ${!analog&&diff>0?`<div class="saving">Выгода от цены нового ≈ ${money(diff)}</div>`:''}
 <div class="price sale"><span>Мегаскидка<small>От 2 позиций</small></span><b>${money(p.low)}</b></div>`}`;
}
function priceDetails(p){
 if(p.id===23)return `<details class="source"><summary>С чем сравниваем цены</summary><div><a href="${p.retail.url}" target="_blank" rel="noopener noreferrer">DJI</a> объявила цену 499 $ за новый Fly More Combo в 2019 году. Состав моего комплекта указан в описании.</div><div>За похожий комплект с тремя аккумуляторами на <a href="https://lalafo.kg/dzhal/ads/dji-mavic-mini-fly-more-combo-kvadrokopter-s-id-113461544" target="_blank" rel="noopener noreferrer">Lalafo</a> просили 24 000 сом.</div></details>`;
 if(p.id===21)return `<details class="source"><summary>О цене и состоянии</summary>Цена на старте продаж по данным <a href="${p.retail.url}" target="_blank" rel="noopener noreferrer">GoPro</a>. Цена покупки неизвестна. Состояние камеры видно на трёх живых фото.</details>`;
 const {unit,currency,shop,url,analog}=p.retail;
 return `<details class="source"><summary>С чем сравниваем цены</summary>
 <div>Цена нового${analog?' аналога ('+analog+')':''} · <a href="${url}" target="_blank" rel="noopener noreferrer">${shop} ↗</a> · ${p.qty===2?'2 × ':''}${unit.toLocaleString('ru-RU')} ${currency}.</div>
 ${p.note?`<div>Б/у · ${p.note}. ${p.price<p.market?'Моя цена ниже ориентира примерно на '+money(p.market-p.price)+'.':''}</div>`:''}
 <div>Ориентиры на 15.12.2026. ${currency==='KGS'?'':'Курс за 1 '+currency+' ≈ '+rates[currency].toLocaleString('ru-RU',{maximumFractionDigits:4})+' сома. '}Без доставки. Наличие и комплектацию уточняйте в магазине.</div>
 ${p.buy?'':'<div>Цену покупки уточняю.</div>'}</details>`;
}
const full=p=>p.name+(p.qty===2?' × 2':'');
function grid(){
$('tabs').innerHTML=['Все',...new Set(products.map(p=>p.cat))].map(c=>`<button aria-pressed="${cat===c}" onclick="cat=this.firstChild.textContent;grid();this.blur()">${c}<small>${products.filter(p=>c==='Все'||p.cat===c).length}</small></button>`).join('');
$('grid').innerHTML=products.filter(p=>cat==='Все'||p.cat===cat).map(p=>`<article>${p.pics.length?`<button class="switch" aria-pressed="false" onclick="preview(this)">${p.id===7?'Фото коробки':'Живое фото'}</button>`:'<span class="switch">Пример</span>'}${p.price?`<button class="add" data-id="${p.id}" onclick="toggle(${p.id})"></button>`:''}<button class="open" onclick="detail(${p.id})"><span class="frame"><img src="img/${p.id}.webp" alt="${p.name}" loading="${p.cat==='Объективы'?'eager':'lazy'}">${p.pics.length?`<img class="real" src="img/p${p.pics[0]}.webp" alt="Фото продавца" loading="lazy">`:''}</span><div class="meta">${p.cat}${p.qty===2?' · Цена за пару':''}</div><h3>${p.name}</h3><span class="blurb">${p.short}</span>${prices(p)}<span class="more">${p.pics.length?'Фото и описание':p.price?'Описание':'Узнать цену'}</span></button></article>`).join('');
refresh()
}
function preview(b){
const on=b.parentElement.classList.toggle('live');
b.dataset.original ||= b.textContent;
b.textContent=on?'Обложка':b.dataset.original;
b.setAttribute('aria-pressed',on)
}
function refresh(){
$('count').textContent=set.size;
document.querySelectorAll('.add').forEach(b=>{const id=+b.dataset.id,on=set.has(id);b.textContent=on?'✓':'+';b.classList.toggle('on',on);b.setAttribute('aria-label',(on?'Убрать из набора ':'В набор ')+full(products.find(p=>p.id===id)));b.setAttribute('aria-pressed',on)})
}
function toggle(id){if(set.has(id))set.delete(id);else set.add(id);try{localStorage.savin=JSON.stringify([...set])}catch{}refresh()}
function show(html){inside.innerHTML=html;if(!popup.open)popup.showModal();popup.scrollTop=0}
function detail(id,idx=0){
const p=products.find(p=>p.id===id);if(!p)return;
active=p;
const pics=p.pics.length?p.pics.map(n=>'img/p'+n+'.webp'):['img/'+id+'.webp'];
show(`<div class="detail"><div><button class="stage" aria-label="Увеличить фото"><img src="${pics[idx]}" alt="${p.name}"></button><div class="thumbs">${pics.length>1?pics.map((src,i)=>`<button class="${idx===i?'active':''}" onclick="detail(${id},${i})"><img src="${src}" alt="Фото ${i+1}"></button>`).join(''):''}</div><div class="meta">${p.pics.length?'Мои фото · '+(idx+1)+' / '+pics.length:'Примерный вид · Живое фото добавлю позже'}</div></div><div><label>${p.cat}${p.qty===2?' · Цена за пару':''}</label><h2>${p.name}</h2><b>${p.title}</b><p>${p.description}</p>${prices(p)}${priceDetails(p)}${p.price?`<button class="primary" onclick="toggle(${id});basket()">${set.has(id)?'Убрать из набора':'Добавить в набор'}</button>`:''}<a target="_blank" rel="noopener" class="${p.price?'secondary':'primary'}" href="${wa('Виталий, привет! Интересует '+full(p)+(p.price?' за '+money(p.price)+'. Ещё в продаже?':'. Подскажите модель, цену и комплектацию.'))}">Спросить в WhatsApp</a></div></div>`);
inside.querySelector('.stage').onclick=()=>show(`<button class="zoom" onclick="detail(${id},${idx})"><img src="${pics[idx]}" alt="Вернуться к описанию"></button>`)
}
function basket(){
const items=products.filter(p=>set.has(p.id)),discount=items.length>=2,key=discount?'low':'price',sum=items.reduce((a,p)=>a+p[key],0),save=items.reduce((a,p)=>a+p.price,0)-sum;
show(`<div class="basket"><h2>Мой набор</h2>${sum>=bundlePrice?`<a class="bundleTip" href="${bundleLink}" target="_blank" rel="noopener">Вся витрина с DJI за ${money(bundlePrice)}${sum>bundlePrice?' · На '+money(sum-bundlePrice)+' дешевле вашего набора':''}. <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 17a10 10 0 1 1 3 3L2 22z"/><path fill="currentColor" stroke="none" d="M8 6q-3 2 0 6.5t7 5q3 0 3-3l-3-1.5-1.6 1.5q-3-1-4-4L11 9 9.5 6Z"/></svg>Забрать всё в WhatsApp</a>`:''}<p>${discount?'Скидки на выбранные позиции учтены. Экономия '+money(save)+'.':items.length?'Добавьте ещё одну позицию для мегаскидки.':'Выберите товары кнопкой «+». От двух разных позиций действует мегаскидка.'}</p>${items.map(p=>`<div class="row"><img src="img/${p.id}.webp" alt=""><span>${full(p)}</span><b>${money(p[key])}</b><button aria-label="Убрать ${p.name}" onclick="toggle(${p.id});basket()">×</button></div>`).join('')}${items.length?`<div class="row total">Итого <b>${money(sum)}</b></div><a target="_blank" rel="noopener" class="primary" href="${wa('Виталий, привет! Хочу взять следующие позиции.\n'+items.map(p=>full(p)+' · '+money(p[key])).join('\n')+'\nИтого '+money(sum)+'. Всё ещё в продаже?')}">Написать в WhatsApp</a>`:''}<button class="secondary" onclick="popup.close()">Вернуться в каталог</button></div>`)
}
$('bag').onclick=basket;popup.onclick=e=>{if(e.target===popup)popup.close()};grid();
const deadline=Date.parse('2027-01-01T00:00:00+06:00');
function countdown(){
const left=Math.max(0,Math.floor((deadline-Date.now())/1000));
$('clock').innerHTML=left?'<div>До Нового года<small>по Бишкеку</small></div>'+[Math.floor(left/86400),Math.floor(left/3600)%24,Math.floor(left/60)%60,left%60].map((v,i)=>'<strong>'+String(v).padStart(2,'0')+'<small>'+['дн','ч','мин','сек'][i]+'</small></strong>').join(''):'С Новым годом!';
if(!left)document.querySelector('.hook').textContent='Выберите подарок себе или близким';
}
countdown();setInterval(countdown,1000);
