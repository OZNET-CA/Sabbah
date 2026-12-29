'use strict'
const $=s=>document.querySelector(s), main=$('main'),modal=$('dialog')
const h=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const icon=(k,n=22)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k]||''}</svg>`
const btn=(label,a,cls='btn',id='')=>`<button type="button" class="${cls}" data-a="${a}" data-id="${h(id)}">${label}</button>`
const tool=(k,label,a,id='',x='')=>`<button type="button" title="${h(label)}" aria-label="${h(label)}" class="tool ${x}" data-a="${a}" data-id="${h(id)}">${icon(k)}</button>`
const link=(key,r=key,cls='')=>`<a href="#${h(r)}" class="${cls}">${h(t(key))}</a>`
const money=v=>new Intl.NumberFormat(lang==='fr'?'fr-CA':'en-CA',{style:'currency',currency:'CAD',minimumFractionDigits:v%100?2:0}).format(v/100)
const pick=(k,arr,selected='',extra='')=>`<select name="${k}" aria-label="${h(t(k))}" ${extra}>${arr.map(q=>{let [v,label]=Array.isArray(q)?q:[q,t(q)];return `<option value="${h(v)}" ${v===selected?'selected':''}>${h(label)}</option>`}).join('')}</select>`
const field=(name,label=name,type='text',value='',extra='required')=>`<label>${h(t(label))}<input type="${type}" name="${name}" value="${h(value)}" ${extra}></label>`
const area=(name,label=name,value='',required='required')=>`<label>${h(t(label))}<textarea name="${name}" rows="3" maxlength="1500" ${required}>${h(value)}</textarea></label>`
const check=(name,label,yes)=>`<label class="check"><input type="checkbox" name="${name}" ${yes?'checked':''}>${h(t(label))}</label>`
const submit=(k='submit')=>`<button class="btn" type="submit">${h(t(k))}</button>`
const form=(id,body,key='submit',p='')=>`<form autocomplete="off" data-f="${id}" data-id="${h(p)}">${body}${key?submit(key):''}</form>`
const heading=(k,sub='')=>`<div class="heading"><h1>${h(t(k))}</h1>${sub}</div>`
const pack=(k,body,cls='')=>`<section class="page ${cls}">${heading(k)}${body}</section>`
const empty=()=>`<div class="empty"><p>${t('empty')}</p>${link('continue','shop','btn')}</div>`
const groups=['rings','bands','ayah','gifts','extras']
const colors={Black:'#232222',White:'#fff',Gold:'#dcb578',Silver:'#c0bfbf',Blue:'#6885a1',Rose:'#b94c6a',Green:'#346452',Purple:'#786696'}
let state,me,conf,cart,wish,items,page,param,orderBy='sort',variant,qty,activePic,quote,promo=sessionStorage.promo||'',timer,backTo='',editCart=null
const stash=(k)=>JSON.parse(localStorage.getItem('sb'+k)||'[]')
const item=id=>items.find(p=>p.id===id)
const label=p=>h(p?.name||t('out'))
const desc=p=>lang==='en'?h(p.desc):h(t(p.id+'Desc'))
const approved=()=>me?.role==='commercial'&&me.approved
const isStaff=()=>['rep','admin'].includes(me?.role)
const totalUnits=()=>cart.reduce((n,l)=>n+l.qty,0)
function sync(d){state=d;items=d.items;me=d.me;conf=d.settings;cart=me?.cart||stash('cart');wish=me?.wish||stash('wish')}
function toast(message){let e=$('#notice');e.textContent=message;e.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>e.classList.remove('show'),3700)}
async function api(op,values={}){
 const data=await demoRequest(op,values);if(data.error)throw Error(t(data.error));if(data.items)sync(data);return data
}
function go(r){if(location.hash==='#'+r)route();else location.hash=r}
const shopMenu=()=>[link('all','shop'),...groups.map(g=>link(g,'shop/'+g))].join('')
function shell(){
 document.documentElement.dir=['ar','ur'].includes(lang)?'rtl':'ltr';document.documentElement.lang=lang
 const n=totalUnits()
 $('header').innerHTML=`<div class="bar"><span>${t('devNotice')}</span><div class="locale">${icon('Globe',15)}<span>${lang.toUpperCase()}</span>${icon('ChevronDown',13)}${pick('language',Object.entries(languages),lang,'id="language"')}</div></div>
 <div class="nav"><div class="smallNav">${tool('Menu','Menu','menu')}${tool('Search',t('search'),'search')}</div>
 <a href="#home" class="brand" aria-label="Sabbah"><img src="emblem.svg" alt=""><img src="script.svg" alt="Sabbah"></a>
 <nav><details id="shopmenu"><summary>${t('shop')} ${icon('ChevronDown',15)}</summary><section>${shopMenu()}</section></details>${link('rings','shop/rings')}${link('ayah','shop/ayah')}${link('gifts','shop/gifts')}${link('story')}</nav>
 <div class="tools">${tool('Search',t('search'),'search')}${tool('UserRound',t('account'),'account','',me?'member':'')}${tool('Heart',t('wishlist'),'wishlist','',wish.length?'red':'')}<span>${tool('ShoppingBag',t('bag'),'bag')}${n?`<b class="count">${n}</b>`:''}</span></div></div>`
 $('footer').innerHTML=`<div class="foot"><a href="#home"><img width="110" alt="Sabbah | سبّح" src="champagne.svg"></a>
 <div><strong>${t('shop')}</strong>${shopMenu()}${link('films')}</div><div><strong>${t('support')}</strong>${['account','orders','wishlist','warranty','returns'].map(k=>link(k)).join('')}</div>
 <div><strong>${t('partners')}</strong>${link('business','commercial')}${link('affiliate')}${link('refer')}${link('giving')}${link('story')}</div></div>
 <div class="legal"><span>© Sabbah · Canada · CAD</span>${link('Staff portal','admin')}</div>`
}
function asset(key){return key+'.webp'}
function visual(key,alt='',custom=''){
 return `<span class="photo ${custom?'custom':key}"><img alt="${h(alt)}" loading="lazy" src="${previewAssets[custom||asset(key)]}"></span>`
}
function picture(p,key=''){
 if(!p)return ''
 if(!key&&p.group==='gifts'&&!p.picture)return `<span class="bundle">${visual(p.media[0],p.name)}${visual('bangle')}</span>`
 return visual(key||p.media[0],p.name,key?'':p.picture)
}
const heart=p=>tool('Heart',t('wishlist'), 'heart',p.id,'fav '+(wish.includes(p.id)?'red':''))
const stars=n=>`<span class="stars" aria-label="${n}/5">${[1,2,3,4,5].map(i=>`<i class="${i<=Math.round(n)?'on':''}">${icon('Star',15)}</i>`).join('')}</span>`
const reviews=p=>state.reviews.filter(r=>r.product===p.id)
function score(p){let r=reviews(p);return r.length?stars(r.reduce((a,b)=>a+b.rating,0)/r.length)+' ('+r.length+')':''}
const dots=p=>p.choices.filter(c=>colors[c]).map(c=>`<i title="${t(c)}" style="--c:${colors[c]}"></i>`).join('')
function card(p){return `<article class="product"><a href="#p/${p.id}"><div class="art">${picture(p)}${!p.stock?`<small>${t('out')}</small>`:''}</div>
 <div class="productline"><h3>${label(p)}</h3><span>${money(p.price)}</span></div><div class="mini">${t(p.group)} <div class="dots">${dots(p)}</div></div>${score(p)}</a>${heart(p)}</article>`}
const grid=a=>a.length?`<div class="grid">${a.map(card).join('')}</div>`:empty()
const available=()=>items.filter(p=>p.enabled)
const section=(k,list)=>`<section class="selection"><div class="title"><h2>${h(t(k))}</h2>${link('viewall','shop','under')}</div>${grid(list.filter(p=>p?.enabled))}</section>`
const film=p=>{
 const poster=/^(noor|case|safa)\.mp4$/.test(p.video)?p.video.replace('.mp4','-cover.webp'):''
 return `<div class="player"><video aria-label="${h(p.name)} · Sabbah" playsinline preload="none" ${poster?'poster="'+(typeof previewAssets!=='undefined'?previewAssets[poster]:poster)+'"':''} src="${previewAssets[p.video]}"></video><button type="button" class="startFilm" data-a="play" aria-label="${h(t('playFilm'))} · ${label(p)}"><span aria-hidden="true"></span></button></div>`
}
const cinema=()=>{let list=available().filter(p=>p.video)
 if(!list.length)return ''
 return `<section class="films"><div class="title"><h2>${h(t('films'))}</h2>${link('viewall','shop','under')}</div><div class="reels">${list.map(p=>`<article>${film(p)}<h3><a href="#p/${h(p.id)}">${label(p)} <span aria-hidden="true">${lang==='ar'||lang==='ur'?'↖':'↗'}</span></a></h3></article>`).join('')}</div></section>`
}
document.addEventListener('ended',e=>{
 const v=e.target
 if(v.tagName==='VIDEO'&&v.nextElementSibling?.classList.contains('startFilm')){v.controls=false;v.nextElementSibling.hidden=false;v.currentTime=0}
},true)
document.addEventListener('play',e=>{if(e.target.tagName==='VIDEO')document.querySelectorAll('video').forEach(v=>{if(v!==e.target)v.pause()})},true)
function home(){
 return `<section class="hero"><img class="scene" src="hero.webp" fetchpriority="high" alt="Sabbah"><div class="copy"><div class="kicker">${t('eyebrow')}</div>
 <h1>${t('headline')}<br><em>${t('italic')}</em></h1><p>${t('lead')}</p>${link('explore','shop','btn')}</div></section>
 ${section('featured',['q806','q806l','q709','bangle'].map(item))}
 <section class="editorial"><div>${picture(item('bangle'),'bracelet')}</div><div><img class="orn" src="emblem.svg" alt=""><h2>${t('ayah')}</h2><p>${desc(item('bangle')||{id:'bangle',desc:''})}</p>${link('explore','shop/ayah','under')}</div></section>
 ${cinema()}
 ${section('gifts',available().filter(p=>p.group==='gifts'))}<section class="giving"><img class="orn" alt="" src="emblem.svg"><h2>${t('giving')}</h2><p>${t('givingText',conf.give)}</p>${link('giving','giving','under')}</section>`
}
function catalogue(){
 let f=groups.includes(param)?param:'',list=available().filter(p=>!f||p.group===f)
 if(orderBy!=='sort')list.sort((a,b)=>(a.price-b.price)*(orderBy==='low'?1:-1))
 return pack(f||'collection',`<div class="filters"><div>${['',...groups].map(g=>link(g||'all',g?'shop/'+g:'shop',g===f?'under':'')).join('')}</div>${pick('sort',['sort','low','high'],orderBy)}</div>${grid(list)}`)
}
const pricing=()=>`<div class="priceinfo"><b>${t('volume')}</b> · ${t('minimum')} ${conf.min}<div class="tiers">${conf.tiers.map(([q,p])=>`<span>${q}+ &nbsp; −${p}%</span>`).join('')}</div></div>`
const options=(p,k,list)=>!list?.length?'':`<fieldset><legend>${t(k==='choice'?'option':'size')} ${p.paired?(k==='size'?1:2):''} · <span>${t(variant[k])}</span></legend><div class="row">${list.map((v,i)=>btn(colors[v]?`<i style="--c:${colors[v]}"></i><span class="sr">${t(v)}</span>`:t(v),'choose','choice '+(variant[k]===v?'selected ':'')+(colors[v]?'swatch':''),k+':'+i)).join('')}</div></fieldset>`
const choices=(p,k)=>k==='choice'?p.choices:p.paired?['18 mm','20 mm','22 mm']:p.sizes
function step(n,key='detail'){return `<div class="step">${tool('Minus','−','less',key)}<span>${n}</span>${tool('Plus','+','more',key)}</div>`}
function product(p){
 if(!p||!p.enabled)return pack('collection',empty())
 let r=reviews(p),eligible=state.orders.some(o=>o.paid&&o.lines.some(l=>l.id===p.id))
 let pics=['',...(p.picture||p.group==='gifts'?p.media:p.media.slice(1))]
 return `<section class="page pd"><div class="crumb">${link('shop')} / ${link(p.group,'shop/'+p.group)} / ${label(p)}</div>
 <div class="split"><div><div class="art large">${picture(p,activePic)}${heart(p)}${tool('Search',t('zoom'),'enlarge',p.id,'enlarge')}</div>
 ${pics.length>1?`<div class="thumbs">${pics.map(k=>btn(picture(p,k),'pic','art '+(activePic===k?'current':''),k)).join('')}</div>`:''}
 ${p.video?film(p):""}</div>
 <div class="pinfo"><div class="kicker">Sabbah · ${h(p.model)}</div><h1>${label(p)}</h1><div class="price">${money(p.price)} CAD &nbsp; ${score(p)}</div>
 <p>${desc(p)}</p>${approved()?pricing():''}
 ${options(p,'choice',p.choices)}${options(p,'size',choices(p,'size'))}${p.paired?options(p,'size2',choices(p,'size2')):''}
 <div class="buy">${p.stock?step(qty)+btn(t('add'),'add','btn',p.id):`<button class="btn" disabled>${t('out')}</button>`}</div>
 ${btn(icon('QrCode',19)+t('qr'),'qr','qrLink',p.id)}
 <details><summary>${t('returns')}${icon('Plus',17)}</summary><p>${t('rules',conf.returns)}</p>${link('returns','returns','under')}</details>
 <details><summary>${t('warranty')}${icon('Plus',17)}</summary><p>${t('warrantyText')}</p>${link('warranty','warranty','under')}</details>
 <details id="reviews"><summary>${t('reviews')} (${r.length})${icon('Plus',17)}</summary>
 ${r.map(z=>`<div class="entry">${stars(z.rating)} ${h(z.author)}<p>${h(z.text)}</p></div>`).join('')}
 ${eligible?form('review',pick('rating',[5,4,3,2,1].map(n=>[n,'★'.repeat(n)]))+area('text','review'),'submit',p.id):`<p>${t('reviewInfo')}</p>`}</details>
 </div></div></section>${section('more',available().filter(x=>x.id!==p.id).slice(0,4))}`
}
function drawer(k,body){
 modal.innerHTML=`<div class="drawerHead"><h2 id="drawer-title">${h(t(k))}</h2>${tool('X',t('close'),'close')}</div>${body}`
 if(!modal.open)modal.showModal();modal.scrollTop=0
}
function loadingError(e){console.error(e);if(modal.open){modal.querySelector('.err')?.remove();modal.scrollTop=0;modal.insertAdjacentHTML('afterbegin',`<p class="err">${h(e.message)}</p>`)}else toast(e.message)}
function qrSvg(url){
 let obj=new QRCode(-1,1);obj.addData(url);obj.make()
 let n=obj.modules.length+8,path=''
 obj.modules.forEach((row,y)=>row.forEach((v,x)=>{if(v)path+='M'+(x+4)+' '+(y+4)+'h1v1h-1Z'}))
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${path}"/></svg>`
}
function fileDownload(name,body,type='text/html;charset=utf-8'){
 let url=URL.createObjectURL(new Blob([body],{type})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),10000)
}
function qr(id){
 let p=item(id),url=state.base+'#p/'+id
 drawer('qr',`<div class="qrcode"><h3>${label(p)}</h3><p>${t('qrInfo')}</p>${qrSvg(url)}<p dir="ltr">${h(url)}</p>${false?'<small>'+t('localQr')+'</small>':''}${btn(t('download'),'downloadqr','btn',id)}</div>`)
}
const lineOpt=l=>[l.choice,l.size,l.size2].filter(Boolean).map(x=>t(x)).join(' · ')
function linesHtml(lines,edit=false){
 return lines.map((l,i)=>{let p=item(l.id);return `<div class="line"><a href="#p/${l.id}" class="art">${picture(p)}</a><div><h3>${h(l.name||p?.name||l.id)}</h3><small>${lineOpt(l)}</small><div class="inline">${edit?step(l.qty,''+i)+tool('Trash2',t('remove'),'remove',i):'× '+l.qty}</div></div><span>${money(l.amount??(p?.price||0)*l.qty)}</span></div>`}).join('')
}
function summary(q){
 return `<div class="summary">${[['subtotal',q.subtotal],['volume',-q.bulk],['discount',-q.discount],['delivery',q.freight],['total',q.total]].filter(([key,v])=>v||key==='total'||key==='delivery').map(([key,v])=>`<div><span>${t(key)}</span><b>${money(v)}</b></div>`).join('')}</div>`
}
async function refreshQuote(){
 if(!me||!cart.length)return ''
 try{quote=(await api('quote',{code:promo})).quote;return ''}catch(e){quote=null;return `<p class="err">${h(e.message)}</p>`}
}
async function bag(){
 let err=await refreshQuote()
 drawer('bag',cart.length?`${approved()?pricing():''}${linesHtml(cart,true)}
 ${me?form('code',`<div class="inline">${field('code','code','text',promo,'maxlength="32"')}${submit('apply')}</div>`,'')+err:''}
 ${me?(quote?summary(quote):''):`<div class="title"><b>${t('subtotal')}</b><b>${money(cart.reduce((s,l)=>s+(item(l.id)?.price||0)*l.qty,0))} CAD</b></div>`}
 ${me&&quote?.minimum?`<p class="err">${t('minimum')} ${conf.min}</p>`:''}
 ${btn(t('checkout'),'checkout','btn wide')}${link('continue','shop','continue')}`:empty())
}
function checkout(){
 if(!cart.length)return pack('bag',empty())
 if(!me)return authPage('login')
 if(!quote||quote.minimum)return pack('bag',btn(t('bag'),'bag'))
 return pack('checkout',`<div class="split"><div>${form('order',field('name','name','text',me.name)+area('address')+`<label>${t('charity')}${pick('charity',[['',t('none')],...conf.charities.map(n=>[n,n])])}</label><small>${t('givingText',conf.give)}</small><div class="info">${t('test')}</div>`,'order')}</div><div>${linesHtml(quote.lines)}${summary(quote)}</div></div>`)
}


function authPage(mode){
 let log=mode==='login',trade=mode==='commercial'
 return pack(log?'login':'register','<p class="info">'+t('demoNote')+'</p>'+`<div class="tabs">${['login','personal','commercial'].map(k=>link(k,k,k===mode?'under':'')).join('')}</div>
 ${trade?pricing():''}${form(log?'login':'register',(!log?field('name'):'')+field('email','email','email')+field('password','password','password','','required minlength="8" maxlength="128" autocomplete="'+(log?'current':'new')+'-password"')+(trade?field('company')+field('hst','hst','text','','required placeholder="123456789RT0001"'):'')+`<input type="hidden" name="role" value="${mode}">`,log?'login':'register')}
 ${log?link('register','personal','continue'):link('login','login','continue')}`,'narrow')
}
const referrals=()=>`<p>${t('referText',conf.ref)}</p><div class="inline"><b>${h(me.ref)}</b>${btn(icon('Copy',17)+t('copy'),'copy','qrLink')}</div>${(me.bonuses||[]).map(c=>h(c)).join(' ')}`
const library=()=>`<h2>${t('library')}</h2><div class="list">${[['Sabbah','sabbah.svg'],[t('collection'),'hero.webp'],...available().filter(p=>p.video).map(p=>[p.name+' · '+p.video.split('.').pop().toUpperCase(),p.video]),...available().filter(p=>p.group!=='gifts').map(p=>[p.name,p.picture||asset(p.media[0])])].map(([name,file])=>`<a download="Sabbah-${h(file)}" href="${previewAssets[file]}">${h(name)}${icon('Download',18)}</a>`).join('')}</div>`
function accountPage(){
 if(!me)return authPage('login')
 return pack('account',`<div class="title"><h2>${h(me.name)}</h2>${btn(t('logout'),'logout','under')}</div><div class="accountGrid">
 <div><p>${h(me.email)} · ${t(me.role)}</p>${me.company?`<p>${h(me.company)} · ${t(me.approved?'approved':'pending')}</p>`:''}${approved()?pricing():''}
 <div class="list">${[...(isStaff()?['admin']:[]),'orders','wishlist','warranty','returns','refer'].map(k=>`<a href="#${k}">${t(k)}${icon('ChevronRight',17)}</a>`).join('')}</div>
 <h2>${t('remind')}</h2>${form('preferences',check('emailOpt','email',me.emailOpt)+check('sms','SMS',me.sms)+field('phone','phone','tel',me.phone||'','placeholder="+16135550123"'),'save')}
 </div><div><h2>${t('refer')}</h2>${referrals()}${approved()?library():''}<h2>${t('requests')}</h2>${state.cases.filter(c=>c.user===me.id).map(c=>`<div class="entry">${c.id} · ${t(c.type)} · ${t(c.status)}<p>${h(c.reply)}</p></div>`).join('')||t('empty')}</div></div>`,'account')
}
function tracking(o){
 if(!o.tracking)return ''
 let urls={'Canada Post':'https://www.canadapost-postescanada.ca/track-reperage/en#/search?searchFor=','UPS':'https://www.ups.com/track?tracknum=','FedEx':'https://www.fedex.com/fedextrack/?trknbr=','DHL':'https://www.dhl.com/ca-en/home/tracking.html?tracking-id='}
 return `<p>${h(o.carrier)} · ${h(o.tracking)} ${Object.hasOwn(urls,o.carrier)?`<a class="under" rel="noreferrer" target="_blank" href="${urls[o.carrier]+encodeURIComponent(o.tracking)}">${t('track')}</a>`:''}</p>`
}
function orderList(){
 if(!me)return authPage('login')
 let list=state.orders.filter(o=>o.user===me.id)
 return pack('orders',list.length?list.map(o=>`<article class="order"><div class="title"><h3>${o.id} · ${t(o.status)}</h3><span>${new Date(o.at).toLocaleDateString()}</span></div>
 ${tracking(o)}${linesHtml(o.lines)}${summary(o)}<p>${t(o.paid?'paid':'unpaid')}</p><div class="row">${btn(t('invoice'),'print','outline',o.id)}${o.paid?btn(t('receipt'),'receipt','outline',o.id):''}${btn(t('reorder'),'reorder','btn',o.id)}${btn(t('editorder'),'editorder','under',o.id)}</div></article>`).join(''):empty(),'medium')
}
function documentFor(o,paid){
 if(paid&&!o.paid)return
 let k=t(paid?'receipt':'invoice')
 let html=`<!doctype html><html lang="${lang}" dir="${document.documentElement.dir}"><meta charset="utf-8"><title>Sabbah · ${o.id}</title><style>body{font:16px/1.6 Arial;margin:6%;color:#302620}h1,h2{font-family:Georgia;color:#580e21}td,th{padding:14px 4px;border-bottom:1px solid #ccc;text-align:start}table{width:100%;border-collapse:collapse;margin:40px 0}.summary{max-width:350px;margin-inline-start:auto}.summary div{display:flex;justify-content:space-between}small{display:block;margin-top:55px}</style><h1>Sabbah · سبّح</h1><h2>${k} ${o.id}</h2>${new Date(o.at).toLocaleDateString()} · CAD · ${t(o.status)} · ${t(o.paid?'paid':'unpaid')}<p>${h(o.name)} ${h(o.company)}<br>${h(o.address)}<br>${h(o.email)}</p><table>${o.lines.map(l=>`<tr><td>${h(l.name)} · ${h(l.model)} · ${lineOpt(l)}</td><td>${l.qty} × ${money(l.price)}</td><td>${money(l.qty*l.price)}</td></tr>`).join('')}</table>${summary(o)}<small>${t('test')}</small></html>`
 fileDownload('Sabbah-'+o.id+(paid?'-receipt':'-invoice')+'.html',html)
}
function support(k){
 const aff=k==='affiliate',w=k==='warranty',lines=state.orders.filter(o=>o.user===me?.id&&o.status!=='Cancelled').flatMap(o=>o.lines.map(l=>[o.id+'|'+l.id,o.id+' · '+l.name+' '+lineOpt(l)]))
 return pack(k,`${!aff?`<p>${w?t('warrantyText'):t('rules',conf.returns)}</p>`:''}${!aff&&!me?link('login','login','btn'):!aff&&!lines.length?link('orders','orders','under'):form('support',
 (me?'':field('name')+field('email','email','email'))+(aff?field('channel'):pick('item',lines)+(w?field('serial'):pick('type',['Return','Exchange'])))+area('text','details'),'submit',k)}`,'narrow')
}
async function route(){
 modal.close();[page,param]=(location.hash.slice(1)||'home').split('/')
 if(!['login','personal','commercial'].includes(page))backTo=''
 if(['login','commercial','personal'].includes(page)&&me)page='account'
 if(!me&&['refer','orders','checkout','account'].includes(page))backTo=page
 shell()
 let title=page,body
 switch(page){
 case 'p':{
  let p=item(param)
  if(p){variant={choice:p.choices[0]||'',size:'',size2:''};qty=1;activePic='';api('view',{id:p.id}).catch(()=>{});title=p.name}
  body=product(p);break}
 case 'films':body=cinema()||catalogue();break
 case 'shop':body=catalogue();break
 case 'wishlist':body=pack('wishlist',grid(available().filter(p=>wish.includes(p.id))));break
 case 'bag':case 'home':body=home();title='Sabbah';break
 case 'checkout':await refreshQuote();body=checkout();break
 case 'commercial':case 'personal':case 'login':body=authPage(page);break
 case 'orders':body=orderList();break
 case 'account':body=accountPage();break
 case 'returns':case 'warranty':case 'affiliate':body=support(page);break
 case 'refer':body=me?pack('refer',referrals(),'narrow'):authPage('login');break
 case 'giving':body=pack('giving',`<p>${t('givingText',conf.give)}</p><div class="list">${conf.charities.map(c=>`<div>${icon('HandHeart')}${h(c)}</div>`).join('')}</div><p>${t('test')}</p>${link('shop','shop','btn')}`,'narrow');break
 case 'story':body=`<section class="story"><img src="sabbah.svg" alt="Sabbah"><div><h1>${t('story')}</h1><p>${t('about')}</p>${link('explore','shop','btn')}</div></section>`;break
 case 'admin':await api('load');shell();body=adminPage();break
 default:body=home()
 }
 document.title=title==='Sabbah'?'Sabbah | '+t('eyebrow'):t(title)+' · Sabbah'
 main.innerHTML=body;window.scrollTo(0,0)
 if(page==='bag')await bag()
}
function reloadDetail(){let y=scrollY;main.innerHTML=product(item(param));window.scrollTo(0,y)}
async function storeCart(next){
 if(me)await api('cart',{cart:next});else{cart=next;localStorage.sbcart=JSON.stringify(cart)}
 quote=null;shell()
}
function combine(lines){
 let result=[]
 for(let row of lines){let {id,choice='',size='',size2='',qty}=row,l=result.find(x=>x.id===id&&x.choice===choice&&x.size===size&&x.size2===size2)
 if(l)l.qty+=qty;else result.push({id,choice,size,size2,qty})}
 return result
}
function findProducts(q=''){let r=available().filter(p=>(p.name+' '+p.model+' '+t(p.group)+' '+desc(p)).toLowerCase().includes(q.trim().toLowerCase()))
 $('#results').innerHTML=r.map(p=>`<a href="#p/${p.id}" class="line"><div class="art">${picture(p)}</div><h3>${label(p)}</h3>${money(p.price)}</a>`).join('')||t('empty')}
function editOrder(){
 drawer('editorder',linesHtml(editCart,true)+btn(t('add'),'acceptEdit','btn wide'))
}
async function action(a,id,element){
 switch(a){
 case 'close':modal.close();break
 case 'menu':drawer('shop',`<div class="list">${shopMenu()}${link('films')}${link('story')}${link('account')}${link('business','commercial')}</div>`);break
 case 'search':drawer('search',`<input autofocus type="search" id="query" placeholder="${t('search')}"><div id="results"></div>`);findProducts();$('#query').focus();break
 case 'bag':editCart=null;await bag();break
 case 'wishlist':case 'account':go(a);break
 case 'heart':{
  if(me)await api('wish',{id});else {wish=wish.includes(id)?wish.filter(x=>x!==id):[...wish,id];localStorage.sbwish=JSON.stringify(wish)}
  shell();if(page==='wishlist')main.innerHTML=pack('wishlist',grid(available().filter(p=>wish.includes(p.id))))
  else element.classList.toggle('red',wish.includes(id));break}
 case 'play':{
  const v=element.previousElementSibling
  try{v.controls=true;element.hidden=true;await v.play();v.focus({preventScroll:true})}
  catch(e){element.hidden=false;v.controls=false;throw e}
  break
 }
 case 'enlarge':{
  const p=item(id)
  drawer(p.name,'<div class="art enlarged">'+picture(p,activePic)+'</div>');break
 }
 case 'pic':activePic=id;reloadDetail();break
 case 'choose':{
  let [k,i]=id.split(':'),p=item(param);variant[k]=choices(p,k)[i]
  if(k==='choice'){
   const map={q806:{Black:'',Gold:'gold'},q806l:{Gold:'',Black:'q806'},q702:{Gold:'',Black:'q702black'}}
   activePic=map[p.id]?.[variant.choice]||''
  }
  reloadDetail();break}
 case 'less':case 'more':case 'remove':{
  let diff=a==='more'?1:-1
  if(id==='detail'){qty=Math.max(1,Math.min(999,item(param).stock,qty+diff));reloadDetail();break}
  let list=structuredClone(editCart||cart)
  if(a==='remove')list.splice(+id,1);else list[id].qty=Math.max(1,Math.min(999,list[id].qty+diff))
  if(editCart){editCart=list;editOrder()}else{await storeCart(list);await bag()}break}
 case 'add':{
  let p=item(id)
  if((choices(p,'size').length&&!variant.size)||(p.paired&&!variant.size2))throw Error(t('selectSize'))
  let next=combine([...cart,{id,...variant,qty}]);if(next.filter(l=>l.id===id).reduce((n,l)=>n+l.qty,0)>p.stock)throw Error(t('Not enough stock'))
  await storeCart(next);await bag();break}
 case 'checkout':if(!me){backTo='checkout';go('login')}else if(quote&&!quote.minimum)go('checkout');else await bag();break
 case 'qr':qr(id);break
 case 'downloadqr':fileDownload('Sabbah-'+id+'.svg',qrSvg(state.base+'#p/'+id),'image/svg+xml');break
 case 'copy':{let url=state.base+'?ref='+me.ref+'#shop';try{await navigator.clipboard.writeText(url);toast(t('saved'))}catch{drawer('refer',`<input readonly value="${h(url)}">`)}break}
 case 'logout':await api('logout');sessionStorage.removeItem('promo');promo='';go('home');break
 case 'receipt':case 'print':documentFor(state.orders.find(o=>o.id===id),a==='receipt');break
 case 'editorder':editCart=combine(state.orders.find(o=>o.id===id).lines);editOrder();break
 case 'reorder':case 'acceptEdit':{
  let lines=editCart||state.orders.find(o=>o.id===id).lines
  await storeCart(combine([...cart,...lines]));editCart=null;await bag();break}
 default:await adminAction(a,id)
 }
}
async function send(kind,d,id){
 switch(kind){
 case 'login':case 'register':{
  let destination=backTo||'account'
  await api(kind,{...d,cart:stash('cart'),wish:stash('wish'),locale:lang})
  localStorage.removeItem('sbcart');localStorage.removeItem('sbwish');if(destination==='checkout'&&promo){let error=await refreshQuote();if(error){go('bag');return}}go(destination);break}
 case 'code':sessionStorage.promo=promo=d.code.trim();await bag();break
 case 'order':{let o=await api('order',{...d,code:promo,total:quote.total});promo='';sessionStorage.removeItem('promo');quote=null;go('orders');toast(t('Received')+' · '+o.orderId);break}
 case 'preferences':await api(kind,d);toast(t('saved'));break
 case 'review':await api(kind,{...d,id});reloadDetail();$('#reviews').open=true;toast(t('saved'));break
 case 'support':{
  let [order,product]=(d.item||'').split('|')
  let r=await api('case',{...d,order,product,type:id==='affiliate'?'Affiliate':id==='warranty'?'Warranty':d.type})
  main.innerHTML=pack('Received',`<h2>${h(r.ticket)}</h2>${link(me?'account':'continue',me?'account':'shop','under')}`,'narrow');window.scrollTo(0,0);break}
 default:await adminSubmit(kind,d,id)
 }
}
document.addEventListener('click',ev=>{
 const el=ev.target.closest('[data-a]'),anchor=ev.target.closest('a[href^="#"]')
 if(!ev.target.closest('#shopmenu')&&$('#shopmenu'))$('#shopmenu').open=false
 if(anchor){modal.close();if(anchor.hash===location.hash)route().catch(loadingError);return}
 if(ev.target===modal&&ev.clientX<modal.getBoundingClientRect().left)modal.close()
 if(!el||el.disabled)return
 el.disabled=true;action(el.dataset.a,el.dataset.id,el).catch(loadingError).finally(()=>el.disabled=false)
})
modal.addEventListener('close',()=>{if(!modal.open)editCart=null})
document.addEventListener('submit',ev=>{
 ev.preventDefault();const f=ev.target,button=f.querySelector('[type="submit"]');if(button?.disabled)return
 let data=Object.fromEntries(new FormData(f));if(button)button.disabled=true
 send(f.dataset.f,data,f.dataset.id).catch(loadingError).finally(()=>{if(button)button.disabled=false})
})
document.addEventListener('change',e=>{
 if(e.target.id==='language'){lang=localStorage.sbLang=e.target.value;route().catch(loadingError)}
 if(e.target.name==='sort'){orderBy=e.target.value;main.innerHTML=catalogue()}
})
document.addEventListener('input',e=>{if(e.target.id==='query')findProducts(e.target.value)})
window.addEventListener('hashchange',()=>route().catch(loadingError))
window.addEventListener('DOMContentLoaded',async()=>{
 try{let ref=new URLSearchParams(location.search).get('ref');if(ref&&/^SB[A-F0-9]{8}$/.test(ref))sessionStorage.promo=promo=ref
 await api('load',{visit:true});await route()}catch(e){main.innerHTML=pack('Sabbah','<p>'+h(e.message)+'</p>');console.error(e)}
})

