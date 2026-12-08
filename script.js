const names = [
  'Short - 010SH5911','Short - 030SH0927 1','Short - 030SH0922','Short zigzag - 030SH0925','Bermuda - 030SH0933','Short c/elastano - 010SH5817','Short hot pants c/cinto - 010SH5867','Short hot pants c/cinto - 010SH5846','Short c/ elastano (nn acompanha o cinto) - 010SH5839','Short e bermuda 2x1 - 010SH5890','Short Hotpants - 010SH5855','Short hot pants c/cinto - 010SH5852','Bermuda Sarja - 030SH0932','Calça Barrel - 010CL5912','Calça Wid Leg - 010CL5937','Calça Wid Leg - 010CL5902','Calça skinny - 010CL5941','Short hotpants - 010SH5907','Short Hug - 010SH5799','Bermuda meia coxa - 010SH5868','Bermuda c/cinto - 010SH5883','Bermuda meia coxa c/cinto - 010SH5920','SHORT HUG COM ELASTANO - 010SH5945','CALÇA WIDE LEG - 010CL5937','CALÇA COM BRILHO - 010CL5993','SHORT DEGRADE - 030SH0937','CALÇA WIDE LEG - 030CL0949','CALÇA BORDADA - 030CL0851','SHORT COM LENÇO - 010SH5928','SHORT COM CINTO - 010SH5901','SHORT COM ELASTANO - 010SH5864','Calça black - 010CL5724','Micro short - 010SH5967','Micro short - 010SH5946','Short - 010SH5895','Calça Balloon - 010CL5884','Short hot pants c/cinto - 010SH5870','Calça Barrel - 010CL5914','Calça Skinny - 010CL5876','Bermuda Jeans - 010SH5915','Calça Wid Leg Dirty - 010CL5893','Short hot pants c/cinto - 010SH5878','Calça Ballon Black - 010CL5938','Calça Wid Leg retrô - 010CL5898','Calça Ballon - 010CL5892','Micro short - 010SH5859','Calça Skinny - 010CL5891','Calça Reta Black - 010CL5919','Calça ballon - 010CL5824','Bermuda c/cinto - 010SH5904','Bermuda Blue black c/cinto - 010SH5905','Calça Wid Leg com renda lateral - 010CL5979','Calça Wid Leg Brilho - 010CL5933','Calça reta 2 em 1 - 010CL5934','Calça Baggy - 010CL5914','Calça Oposé cós assimétrico - 030CL0944','Bermuda meia coxa - 010SH5853','Calça Wid Leg - 010CL5948','Short Hot pants - 010SH5908','Calça Skinny - 010CL5837','Jorts camuflado - 010SH5978','Short hot pants c/ cinto - 010SH5871','Calça Wid leg MN - 010SH5937','Short hot pants c/cinto - 010SH5982','Short hot pants c/cinto - 010SH5888','Short c/elastano - 010SH5865','Short hot pants - 010SH5862','Bermuda meia coxa - 010SH5932','Short hot pants c/cinto - 010SH5955','Wid leg Blue black - 010CL5931','Calça Pantalona Blue black - 010CL5954','Short hot pants c/cinto - 010SH5939','Micro short Listrado azul - 010SH6031','Calça Barrel - 010CL5912','Short hot pants c/cinto - 010SH5942','Bermuda meia coxa Black - 010SH5847','Short hot pants c/cinto - 010SH5910','Short hot pants c/cinto - 010SH5924','Short hot pants c/cinto - 010SH5950','Short hot pants c/cinto - 010SH5918','Short Glam - 010SH5908','Short hot pants c/cinto - 010SH5906','Micro short camuflado - 010SH5977','Short hot pants c/lenço - 010SH5869','Short floral - 010SH5857','CALÇA WID LEG JEANS - 010CL5894','CALÇA BAGGY - 010CL5881','CALÇA BALLOON ROSA - 010CL5926','CALÇA PANTALONA - 010CL5903','CALÇA BOOT CUT C/ELASTANO - 010CL5816','CALÇA WID LEG BLACK - 010CL5902','CALÇA PANTALONA - 010CL5797','SHORT LINHO - 010SH5575'
];

const allSizes = ['34','36','38','40','42','44'];
const products = names.map((label, index) => {
  const refMatch = label.match(/\b\d{3}[A-Z]{2}\d{4}(?:\s+\d)?\b/);
  const reference = refMatch ? refMatch[0] : '';
  const name = label.replace(/\s*-\s*\d{3}[A-Z]{2}\d{4}(?:\s+\d)?\s*$/, '').replace(/\s+-\s*$/, '');
  const isJumpsuit = /macac/i.test(label);
  const isPant = /calça|wid leg|ballon|baggy|pantalona/i.test(label);
  const isOpose = /030/.test(label);
  const category = isJumpsuit ? 'Diversos' : isPant ? 'Calças' : 'Shorts';
  const brand = isOpose ? 'Opose' : 'Miss Nina';
  const price = isJumpsuit ? 109 : isPant ? 198 : 130;
  let sizes;
  if (isOpose) sizes = ['44','46','48','50','52'].slice(index % 3);
  else if (index % 11 === 0) sizes = ['PP','P'];
  else sizes = allSizes.filter((_, n) => (n + index) % 3 !== 0);
  return { id:index+1, name, reference, brand, category, price, sizes, images:window.productPhotos?.[reference] || [] };
});

const catalog = document.querySelector('#catalog');
const searchInput = document.querySelector('#search');
const sizeSelect = document.querySelector('#size');
const sortSelect = document.querySelector('#sort');
const count = document.querySelector('#result-count');
const empty = document.querySelector('#empty');
const clearButton = document.querySelector('#clear');

const dialog = document.querySelector('#product-dialog');
let selectedBrand = '';
let selectedCategory = '';
let selectedSize = '';
let visibleCount = 0;
const batchSize = calculateBatchSize();
let currentProduct = null;
let imageIndex = 0;

const priceText = value => value.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const oldPrice = value => Math.round(value * 1.2 * 100) / 100;
const savings = value => oldPrice(value) - value;
const priceDetails = value => `<span class="old-price">${priceText(oldPrice(value))}</span><strong class="price">${priceText(value)}</strong><small class="savings">Você economiza ${priceText(savings(value))}</small>`;
const whatsapp = product => `https://wa.me/5591984915067?text=${encodeURIComponent(`Bia! Quero o (a) ${product.name}${product.reference ? ` (Ref. ${product.reference})` : ''}, de tamanho ${product.selectedSize || product.sizes[0]}`)}`;

function calculateBatchSize(){
  const columns=window.innerWidth<=660?2:window.innerWidth<=980?3:4;
  const horizontalPadding=window.innerWidth<=660?32:window.innerWidth<=980?48:72;
  const gap=window.innerWidth<=660?10:18;
  const cardWidth=(Math.min(window.innerWidth,1320)-horizontalPadding-gap*(columns-1))/columns;
  const cardHeight=cardWidth/0.79+180;
  const rowGap=window.innerWidth<=660?15:28;
  return columns*Math.max(1,Math.ceil(window.innerHeight*1.5/(cardHeight+rowGap)));
}
function populateSizes(){
  const sizes = [...new Set(products.flatMap(product => product.sizes))].sort((a,b)=>a.localeCompare(b,'pt-BR',{numeric:true}));
  sizeSelect.innerHTML = '<option value="">Todos os tamanhos</option>' + sizes.map(size=>`<option value="${size}">${size}</option>`).join('');
}
function filteredProducts(){
  const term = searchInput.value.trim().toLocaleLowerCase('pt-BR');
  const rows = products.filter(product => (!selectedBrand || product.brand === selectedBrand) && (!selectedCategory || product.category === selectedCategory) && (!selectedSize || product.sizes.includes(selectedSize)) && (!term || `${product.name} ${product.reference} ${product.brand} ${product.category}`.toLocaleLowerCase('pt-BR').includes(term)));
  const sort = sortSelect.value;
  if(sort==='name') rows.sort((a,b)=>a.name.localeCompare(b.name,'pt-BR'));
  if(sort==='price-up') rows.sort((a,b)=>a.price-b.price);
  if(sort==='price-down') rows.sort((a,b)=>b.price-a.price);
  return rows;
}
function card(product){
  const image = product.images.length ? `<img src="${product.images[0]}" alt="${product.name}" loading="eager" data-photo-index="0"><span class="discount-badge">20%OFF</span><span class="photo-number">1/${product.images.length}</span>` : '<span class="no-photo">Foto indisponível</span>';
  return `<article class="card"><button class="photo-button" data-open="${product.id}" aria-label="Ver fotos de ${product.name}">${image}</button><div class="card-body"><span class="brand">${product.brand}</span><span class="category-tag">${product.category}</span><h2>${product.name}</h2>${product.reference?`<span class="reference">Ref. ${product.reference}</span>`:''}<div class="price-details">${priceDetails(product.price)}</div><div class="size-label">Tam.:</div><div class="sizes">${product.sizes.map(size=>`<button class="size-chip ${(product.selectedSize||product.sizes[0])===size?'selected':''}" data-size="${product.id}" data-value="${size}" aria-pressed="${(product.selectedSize||product.sizes[0])===size}">${size}</button>`).join('')}</div><a class="card-buy" data-buy="${product.id}" href="${whatsapp(product)}" target="_blank" rel="noopener"><span>Comprar</span><svg viewBox="0 0 24 24"><path d="M7 17 17 7M7 7h10v10"/></svg></a></div></article>`;
}
function render(){
  const rows = filteredProducts();
  count.textContent = `${rows.length} ${rows.length === 1 ? 'peça' : 'peças'}`;
  catalog.innerHTML = rows.slice(0,visibleCount).map(card).join('');
  empty.classList.toggle('hidden',rows.length>0);
  catalog.classList.toggle('hidden',rows.length===0);
  clearButton.classList.toggle('hidden',!searchInput.value && !selectedBrand && !selectedCategory && !selectedSize);
}
function loadNextBatch(){
  const rows=filteredProducts();
  if(visibleCount>=rows.length)return;
  const nextRows=rows.slice(visibleCount,visibleCount+batchSize);
  catalog.insertAdjacentHTML('beforeend',nextRows.map(card).join(''));
  visibleCount+=nextRows.length;
}function updateBuyLink(product){
  const links = document.querySelectorAll(`[data-buy="${product.id}"]`);
  links.forEach(link=>link.href=whatsapp(product));
}
function openProduct(product){
  currentProduct=product;imageIndex=0;
  document.querySelector('#dialog-brand').textContent=product.brand;
  document.querySelector('#dialog-name').textContent=product.name;
  document.querySelector('#dialog-ref').textContent=`${product.reference ? `Ref. ${product.reference} · ` : ''}${product.category}`;
  document.querySelector('#dialog-price').innerHTML=priceDetails(product.price);
  document.querySelector('#dialog-size-list').innerHTML=product.sizes.map(size=>`<button data-dialog-size="${size}" class="${(product.selectedSize||product.sizes[0])===size?'selected':''}">${size}</button>`).join('');
  product.selectedSize ||= product.sizes[0];
  document.querySelector('#dialog-buy').href=whatsapp(product);
  updateDialogImage();
  dialog.showModal();
}
function updateDialogImage(){
  const image=document.querySelector('#dialog-img');
  if(!currentProduct.images.length){image.removeAttribute('src');image.style.visibility='hidden';document.querySelector('#photo-count').textContent='Foto indisponível';return;}
  image.style.visibility='visible';image.src=currentProduct.images[imageIndex];image.alt=currentProduct.name;
  document.querySelector('#photo-count').textContent=`${imageIndex+1} / ${currentProduct.images.length}`;
}

// Retry the next product photo when one image fails to load.
catalog.addEventListener('error',event=>{
  const image=event.target;
  if(!(image instanceof HTMLImageElement))return;
  const cardButton=image.closest('[data-open]');
  const product=cardButton?products.find(item=>item.id===Number(cardButton.dataset.open)):null;
  if(!product)return;
  const nextIndex=Number(image.dataset.photoIndex||0)+1;
  if(nextIndex<product.images.length){image.dataset.photoIndex=String(nextIndex);image.src=product.images[nextIndex];return;}
  const button=image.closest('.photo-button');
  if(button)button.innerHTML='<span class="no-photo">Foto indisponível</span>';
},{capture:true});
document.querySelector('#dialog-img').addEventListener('error',()=>{
  if(!currentProduct)return;
  const nextIndex=imageIndex+1;
  if(nextIndex<currentProduct.images.length){imageIndex=nextIndex;updateDialogImage();return;}
  document.querySelector('#dialog-img').style.visibility='hidden';
  document.querySelector('#photo-count').textContent='Foto indisponível';
});
searchInput.addEventListener('input',()=>{visibleCount=batchSize;render()});
sizeSelect.addEventListener('change',()=>{selectedSize=sizeSelect.value;visibleCount=batchSize;render()});
sortSelect.addEventListener('change',()=>{visibleCount=batchSize;render()});
document.querySelectorAll('[data-brand]').forEach(button=>button.addEventListener('click',()=>{selectedBrand=button.dataset.brand;document.querySelectorAll('[data-brand]').forEach(item=>item.classList.toggle('active',item===button));visibleCount=batchSize;render()}));
document.querySelectorAll('[data-category]').forEach(button=>button.addEventListener('click',()=>{selectedCategory=button.dataset.category;document.querySelectorAll('[data-category]').forEach(item=>item.classList.toggle('active',item===button));visibleCount=batchSize;render()}));
catalog.addEventListener('click',event=>{
  const photo=event.target.closest('[data-open]');
  const size=event.target.closest('[data-size]');
  if(photo) openProduct(products.find(product=>product.id===Number(photo.dataset.open)));
  if(size){event.preventDefault();event.stopPropagation();const product=products.find(item=>item.id===Number(size.dataset.size));product.selectedSize=size.dataset.value;catalog.querySelectorAll(`[data-size="${product.id}"]`).forEach(button=>{const active=button===size;button.classList.toggle('selected',active);button.setAttribute('aria-pressed',String(active));});updateBuyLink(product);}
});
document.querySelector('#dialog-size-list').addEventListener('click',event=>{
  const button=event.target.closest('[data-dialog-size]');if(!button||!currentProduct)return;
  currentProduct.selectedSize=button.dataset.dialogSize;
  document.querySelectorAll('[data-dialog-size]').forEach(item=>item.classList.toggle('selected',item===button));
  document.querySelector('#dialog-buy').href=whatsapp(currentProduct);updateBuyLink(currentProduct);
});
document.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
document.querySelector('.photo-arrow.prev').addEventListener('click',()=>{imageIndex=(imageIndex+currentProduct.images.length-1)%currentProduct.images.length;updateDialogImage()});
document.querySelector('.photo-arrow.next').addEventListener('click',()=>{imageIndex=(imageIndex+1)%currentProduct.images.length;updateDialogImage()});
clearButton.addEventListener('click',()=>{searchInput.value='';sizeSelect.value='';selectedSize='';selectedBrand='';selectedCategory='';document.querySelectorAll('[data-brand],[data-category]').forEach(button=>button.classList.toggle('active',button.dataset.brand===''||button.dataset.category===''));visibleCount=batchSize;render()});
visibleCount=batchSize;populateSizes();render();
const promoDialog=document.querySelector('#promo-dialog');
const today=new Date();
const todayText=new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'long',year:'numeric'}).format(today);
document.querySelector('#promo-date').textContent=todayText;
const countdownKey=`bia-promo-deadline-${today.toLocaleDateString('pt-BR')}`;
let promoDeadline=Number(sessionStorage.getItem(countdownKey));
if(!promoDeadline){promoDeadline=Date.now()+15*60*1000;sessionStorage.setItem(countdownKey,String(promoDeadline));}
const countdown=document.querySelector('#promo-countdown');
const updateCountdown=()=>{const remaining=Math.max(0,promoDeadline-Date.now());const minutes=String(Math.floor(remaining/60000)).padStart(2,'0');const seconds=String(Math.floor((remaining%60000)/1000)).padStart(2,'0');countdown.textContent=`${minutes}:${seconds}`;};
updateCountdown();
setInterval(updateCountdown,1000);
document.querySelector('.promo-close').addEventListener('click',()=>promoDialog.close());
document.querySelector('.promo-continue').addEventListener('click',()=>promoDialog.close());
promoDialog.showModal();

let scrollLoadPending=false;
let prefetchedOnFirstScroll=false;
window.addEventListener('scroll',()=>{
  if(scrollLoadPending)return;
  scrollLoadPending=true;
  requestAnimationFrame(()=>{
    scrollLoadPending=false;
    const firstScroll=!prefetchedOnFirstScroll;
    if(firstScroll)prefetchedOnFirstScroll=true;
    const nearBottom=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-window.innerHeight*0.5;
    if(firstScroll||nearBottom)loadNextBatch();
  });
},{passive:true});