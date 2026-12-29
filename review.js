
const previewAssets={"alert.webp":"alert.webp","ayahlife.webp":"ayahlife.webp","bangle.webp":"bangle.webp","bracelet.webp":"bracelet.webp","case-cover.webp":"case-cover.webp","case.mp4":"case.mp4","case.webp":"case.webp","champagne.svg":"champagne.svg","commute.webp":"commute.webp","cradle.webp":"cradle.webp","crest.svg":"crest.svg","emblem.svg":"emblem.svg","gold.webp":"gold.webp","hero.webp":"hero.webp","inside.webp":"inside.webp","night.webp":"night.webp","noor-cover.webp":"noor-cover.webp","noor.mp4":"noor.mp4","q702.webp":"q702.webp","q702black.webp":"q702black.webp","q702l.webp":"q702l.webp","q708.webp":"q708.webp","q709.webp":"q709.webp","q806.webp":"q806.webp","q809.webp":"q809.webp","quiet.webp":"quiet.webp","s666.webp":"s666.webp","s668.webp":"s668.webp","s968.webp":"s968.webp","s976.webp":"s976.webp","sabbah.svg":"sabbah.svg","safa-cover.webp":"safa-cover.webp","safa.mp4":"safa.mp4","script.svg":"script.svg"}
const demoRequest=(()=>{
const env={},publicURL=location.href.split('#')[0].split('?')[0],preview=true
const uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(15)),x=>x.toString(16).padStart(2,'0')).join(''),hash=s=>s,digest=x=>x
const blank={items:[{"id":"q806","name":"Noor Pro","model":"QB806 Pro","group":"rings","price":12900,"cost":6450,"media":["q806","gold","commute","night","quiet","alert"],"choices":["Black","Gold","Silver"],"sizes":["8","9","10","11","12","13"],"desc":"A polished 316L stainless steel band with a touch counter, five daily prayer reminders and a portable charging case. Keep up to 99,999 counts on the ring.","stock":30,"threshold":5,"enabled":true,"views":0,"video":"noor.mp4","picture":"","details":{}},{"id":"q702","name":"Safa","model":"QB702","group":"rings","price":10900,"cost":5450,"media":["q702","q702black","cradle"],"choices":["Gold","Black","Silver"],"sizes":["18 mm","20 mm","22 mm"],"desc":"A sculpted zinc alloy ring with a tactile counting button and an OLED display. The charging case fits easily into a travel bag.","stock":30,"threshold":5,"enabled":true,"views":0,"video":"safa.mp4","picture":"","details":{}},{"id":"q709","name":"Luna","model":"QB709","group":"rings","price":18900,"cost":9450,"media":["q709"],"choices":["White","Black"],"sizes":["18 mm","20 mm","22 mm"],"desc":"Smooth ceramic in white or black. A side button advances your count on the OLED screen. A magnetic charging case is included.","stock":30,"threshold":5,"enabled":true,"views":0,"video":"","picture":"","details":{}},{"id":"q806l","name":"Noor Lite","model":"QB806 Lite","group":"rings","price":9500,"cost":4750,"media":["gold","q806"],"choices":["Gold","Black","Silver"],"sizes":["8","9","10","11","12","13"],"desc":"A slim digital counter with a bright display. Choose from three finishes and six ring sizes for everyday dhikr.","stock":30,"threshold":5,"enabled":true,"views":0,"video":"","picture":"","details":{}},{"id":"s666","name":"Salam","model":"SQ666","group":"rings","price":17900,"cost":8950,"media":["s666"],"choices":["Black","Gold","Silver"],"sizes":["8","9","10","11","12","13"],"desc":"A stainless steel ring with a dot-matrix display, quiet prayer alerts and a charging case. A light touch records each repetition.","stock":30,"threshold":5,"enabled":true,"views":0,"video":"","picture":"","details":{}},{"id":"q702l","name":"Safa Lite","model":"QB702 Lite","group":"rings","price":7900,"cost":3950,"media":["q702l"],"choices":["Black","Gold","Silver"],"sizes":["18 mm","20 mm","22 mm"],"desc":"A lightweight digital ring with a physical button, an OLED counter and a charging cable.","stock":30,"threshold":5,"enabled":true,"views":0,"video":"","picture":"","details":{}},{"id":"q708","name":"Sukun","model":"QB708","group":"rings","price":11900,"cost":5950,"media":["q708"],"choices":["Silver"],"sizes":["7","8","9","10","11","12","13","14"],"desc":"Count with a discreet vibration and indicator light. This screen-free design keeps your attention on remembrance.","stock":30,"threshold":5,"enabled":true,"views":0,"video":"","picture":"","details":{}},{"id":"s668","name":"Hilal","model":"SQ668","group":"rings","price":13900,"cost":6950,"media":["s668"],"choices":["Black"],"sizes":["7","8","9","10","11","12","13"],"desc":"A black ring with an OLED display, magnetic charging and quiet reminders for the daily prayers.","stock":30,"threshold":5,"enabled":true,"views":0,"video":"","picture":"","details":{}},{"id":"s976","name":"Raha Fit","model":"SQ976","group":"rings","price":11500,"cost":5750,"media":["s976"],"choices":["White","Black","Blue","Rose","Purple","Green"],"sizes":[],"desc":"A touch counter with an OLED display and wireless charging. Five interchangeable bands are included for a personal fit.","stock":30,"threshold":5,"enabled":true,"views":0,"video":"","picture":"","details":{}},{"id":"q809","name":"Huda","model":"QB809","group":"rings","price":3900,"cost":1950,"media":["q809"],"choices":["Black","White","Blue","Green","Purple","Rose"],"sizes":[],"desc":"An easy first counter with a touch display and USB-C charging. Switch between the included 18, 20 and 22 mm loops.","stock":30,"threshold":5,"enabled":true,"views":0,"video":"","picture":"","details":{}},{"id":"s968","name":"Salam Band","model":"SQ968","group":"bands","price":12500,"cost":6250,"media":["s968"],"choices":["Display","Screen-free"],"sizes":[],"desc":"Silent prayer reminders on your wrist, with activity and sleep tracking. Choose the LED display for on-wrist counting or the screen-free style for quiet alerts.","stock":0,"threshold":5,"enabled":true,"views":0,"video":"","picture":"","details":{}},{"id":"bangle","name":"Ayah Bracelet","model":"NB01","group":"ayah","price":2900,"cost":1450,"media":["bangle"],"choices":["Patience","Gratitude"],"sizes":[],"desc":"Bring a compatible NFC phone close to the bracelet to open a Quran reflection. Choose Patience or Gratitude. No charging required.","stock":30,"threshold":5,"enabled":true,"views":0,"video":"","picture":"","details":{}},{"id":"ayah","name":"Ayah Ring","model":"NR01","group":"ayah","price":3500,"cost":1750,"media":["ayahlife"],"choices":["Patience","Gratitude"],"sizes":["18 mm","20 mm","22 mm"],"desc":"A signet ring that opens a Quran reflection with a tap of an NFC-enabled phone. Choose Patience or Gratitude. No battery required.","stock":30,"threshold":5,"enabled":true,"views":0,"video":"","picture":"","details":{}},{"id":"pair","name":"Together","model":"Duo","group":"gifts","price":19500,"cost":9750,"media":["s976","bangle"],"choices":[],"sizes":[],"desc":"Two Raha Fit rings and two Ayah bracelets. A matching set for two people to share a daily practice.","stock":30,"threshold":5,"enabled":true,"views":0,"video":"","picture":"","details":{}},{"id":"little","name":"Little Believer","model":"Starter","group":"gifts","price":11900,"cost":5950,"media":["q809","bangle"],"choices":[],"sizes":[],"desc":"Three Huda counters and three Ayah bracelets for families beginning a shared routine.","stock":30,"threshold":5,"enabled":true,"views":0,"video":"","picture":"","details":{}},{"id":"parents","name":"Parents’ Blessing","model":"Parents","group":"gifts","price":32900,"cost":16450,"media":["q709","bangle"],"choices":[],"sizes":[],"desc":"A pair of ceramic Luna rings and two Ayah bracelets. Select each ring size separately.","paired":2,"stock":30,"threshold":5,"enabled":true,"views":0,"video":"","picture":"","details":{}},{"id":"family","name":"Family Barakah","model":"Family","group":"gifts","price":54900,"cost":27450,"media":["s976","q809","bangle"],"choices":[],"sizes":[],"desc":"Four Raha Fit rings, four Huda counters and four Ayah bracelets in one family set.","stock":30,"threshold":5,"enabled":true,"views":0,"video":"","picture":"","details":{}},{"id":"case","name":"Noor Charging Case","model":"QB806 Case","group":"extras","price":2900,"cost":1450,"media":["case","inside"],"choices":[],"sizes":[],"desc":"A spare wireless charging case for the QB806 series. Check the model on your ring before ordering.","stock":30,"threshold":5,"enabled":true,"views":0,"video":"case.mp4","picture":"","details":{}}],users:[],sessions:{},orders:[],reviews:[],cases:[],outbox:[],codes:[],visits:0,settings:{min:6,tiers:[[6,15],[12,20],[24,25]],give:2,charities:['Islamic Relief Canada','Human Concern International','National Zakat Foundation Canada'],returns:30,threshold:10000,shipping:1000,ref:10}}
const fail=message=>{throw Object.assign(new Error(message),{safe:true})}
const ok=(c,m='Invalid details')=>{if(!c)fail(m)}
function val(x,n=120,optional=false){let v=typeof x==='string'?x.trim():'';ok((optional||v)&&v.length<=n);return v}
const num=(n,min=0,max=1e6)=>{ok(n!==''&&Number.isInteger(+n)&&+n>=min&&+n<=max);return +n}
const email=x=>{let e=val(x,180).toLowerCase();ok(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e));return e}
const lookup=(a,id)=>a.find(x=>x.id===id)||fail('Unavailable')
const staff=u=>['admin','rep'].includes(u?.role)
const trade=u=>u?.role==='commercial'&&u.approved
const account=(name,mail,pw,role)=>{let id=uid(),salt=uid();return {name,email:mail,salt,pw:digest(pw,salt),role,id,ref:'SB'+id.slice(0,8).toUpperCase(),cart:[],wish:[],approved:false,created:Date.now(),locale:'en'}}
const mailTo=env.ALERT_EMAIL||env.ADMIN_EMAIL||'team@sabbah.invalid'
function notify(s,to,subject,message,channel='email',tag=''){s.outbox.unshift({id:uid(),to,subject,message,channel,tag,at:Date.now(),status:env.NOTIFY_WEBHOOK?'queued':'preview',tries:0})}
function low(s,p){if(p.stock>p.threshold)p.flag=false;else if(!p.flag){p.flag=true;notify(s,mailTo,'Low stock · '+p.name,p.model+' has '+p.stock+' units remaining. Alert threshold '+p.threshold+'.')}}
function cleanUser(u){if(!u)return null;let {pw,salt,...safe}=u;return safe}
const orderSafe=o=>({...o,lines:o.lines.map(({cost,...l})=>l)})
function view(s,u){
 let admin=u?.role==='admin', rep=staff(u)
 return {me:cleanUser(u),preview,base:publicURL,settings:s.settings,items:s.items.filter(p=>rep||p.enabled).map(({cost,views,threshold,flag,...p})=>rep?{...p,cost,views,threshold}:p),
 reviews:s.reviews.map(({user,...r})=>r),orders:s.orders.filter(o=>admin||o.user===u?.id).map(orderSafe),cases:s.cases.filter(c=>admin||c.user&&c.user===u?.id),
 ...(rep?{codes:s.codes.filter(c=>admin||!c.owner),visits:s.visits,metrics:s.orders.filter(o=>o.status!=='Cancelled').map(o=>({lines:o.lines,paid:o.paid,net:o.net,gift:o.gift,charity:o.charity,at:o.at}))}:{}),
 ...(admin?{users:s.users.filter(u=>!staff(u)).map(({id,name,email,role,approved,company,hst,created})=>({id,name,email,role,approved,company,hst,created})),outbox:s.outbox.slice(0,100)}:{})}
}
function checkLines(s,lines,active=true){
 ok(Array.isArray(lines)&&lines.length<=100)
 return lines.map(l=>{
  let p=lookup(s.items,l.id);if(active)ok(p.enabled,'Unavailable')
  let opts=p.choices.length?p.choices:[''],sizes=p.paired?['18 mm','20 mm','22 mm']:p.sizes.length?p.sizes:['']
  ok(opts.includes(l.choice||'')&&sizes.includes(l.size||'')&&(!p.paired||sizes.includes(l.size2)))
  return {id:p.id,qty:num(l.qty,1,999),choice:l.choice||'',size:l.size||'',size2:p.paired?l.size2:''}
 })
}
function price(s,u,data){
 const lines=checkLines(s,u.cart),n=lines.reduce((a,l)=>a+l.qty,0),conf=s.settings
 ok(n>0,'Empty bag')
 let volume=trade(u)?Math.max(0,...conf.tiers.filter(([qty])=>n>=qty).map(([,pct])=>pct)):0
 let code=val(data.code,32,true).toUpperCase(),promo=s.codes.find(d=>d.code===code&&d.active&&(!d.exp||Date.parse(d.exp+'T23:59:59Z')>=Date.now())&&(!d.owner||d.owner===u.id&&!d.used))
 let friend=s.users.find(x=>x.ref===code&&x.id!==u.id&&!staff(x)&&!s.orders.some(o=>o.user===u.id&&o.status!=='Cancelled'))
 if(code)ok(promo||friend,'Invalid discount code')
 let qty={},subtotal=0,bulk=0,discount=0
 for(let l of lines){
  let p=lookup(s.items,l.id)
  qty[l.id]=(qty[l.id]||0)+l.qty;ok(qty[l.id]<=p.stock,'Not enough stock')
  let gross=p.price*l.qty,tier=Math.round(gross*volume/100)
  let cut=Math.round((gross-tier)*(friend?conf.ref:promo&&(!promo.product||promo.product===p.id)?promo.percent:0)/100)
  Object.assign(l,{price:p.price,cost:p.cost,name:p.name,model:p.model,amount:gross-tier-cut})
  subtotal+=gross;bulk+=tier;discount+=cut
 }
 if(code)ok(discount>0,'Invalid discount code')
 let net=subtotal-bulk-discount,freight=net>=conf.threshold?0:conf.shipping
 return {lines,subtotal,bulk,volume,code,discount,net,freight,total:net+freight,minimum:trade(u)?Math.max(0,conf.min-n):0,friend:friend?.id}
}
function setCart(s,u,lines){
 u.cart=lines;u.changed=Date.now();u.reminded=false
 for(let m of s.outbox)if(m.tag==='cart:'+u.id&&['queued','preview'].includes(m.status))m.status='cancelled'
}
function session(s,u,ctx){
 delete s.sessions[ctx.sid]
 const token=uid()+uid()
 s.sessions[hash(token)]={user:u.id,until:Date.now()+604800000}
 ctx.cookie='sb='+token+'; Path=/; HttpOnly; SameSite=Strict; Max-Age=604800'+(publicURL.startsWith('https:')?'; Secure':'')
 return u
}
function action(s,ctx,d){
 let ticket=s.sessions[ctx.sid],u=ticket?.until>Date.now()?s.users.find(x=>x.id===ticket.user):null
 if(u?.localOnly&&!preview)u=null
 const {op,id}=d,auth=()=>ok(u,'Sign in'),admin=()=>ok(u?.role==='admin','Access denied'),sales=()=>ok(staff(u),'Access denied')
 let message,extra={}
 switch(op){
 case 'load':if(d.visit)s.visits++;break
 case 'view':{let p=lookup(s.items,id);if(!staff(u)&&p.enabled)p.views++;return {ok:true}}
 case 'preview':{
  ok(preview&&ctx.local,'Access denied')
  let who=s.users.find(x=>x.localOnly);if(!who){who=account('Sabbah','review@sabbah.invalid',uid(),'admin');who.localOnly=true;s.users.push(who)}
  u=session(s,who,ctx);break}
 case 'register':case 'login':{
  const e=email(d.email),pw=val(d.password,128);let who=s.users.find(x=>x.email===e)
  if(op==='register'){
   ok(!who&&!e.endsWith('@sabbah.invalid'),'Email in use');ok(pw.length>=8,'Use at least 8 characters')
   who=account(val(d.name),e,pw,d.role==='commercial'?'commercial':'personal');who.locale=['en','ar','ur','fr','so'].includes(d.locale)?d.locale:'en'
   if(who.role==='commercial'){
    who.company=val(d.company);who.hst=val(d.hst,24).replace(/[\s-]/g,'').toUpperCase();ok(/^\d{9}(RT\d{4})?$/.test(who.hst),'Check the HST number')
    notify(s,mailTo,'Commercial application',who.company+' has applied. Review the HST number in Accounts.')
   }
   s.users.push(who)
  }else ok(who&&!who.localOnly&&who.pw===digest(pw,who.salt),'Incorrect email or password')
  if(Array.isArray(d.wish))who.wish=[...new Set([...who.wish,...d.wish.filter(id=>s.items.some(p=>p.id===id))])]
  if(d.cart?.length){let cart=checkLines(s,[...who.cart,...d.cart],false);setCart(s,who,cart)}
  u=session(s,who,ctx);break}
 case 'logout':delete s.sessions[ctx.sid];u=null;ctx.cookie='sb=; Path=/; HttpOnly; Max-Age=0; SameSite=Strict';break
 case 'wish':auth();lookup(s.items,id);u.wish=u.wish.includes(id)?u.wish.filter(x=>x!==id):[...u.wish,id];break
 case 'cart':auth();setCart(s,u,checkLines(s,d.cart,false));break
 case 'preferences':{
  auth();const phone=val(d.phone,25,true)
  if(d.sms)ok(/^\+[1-9]\d{7,14}$/.test(phone),'Enter a phone number with country code')
  Object.assign(u,{phone,emailOpt:!!d.emailOpt,sms:!!d.sms,consentAt:Date.now()})
  setCart(s,u,u.cart);break}
 case 'quote':auth();return {quote:orderSafe(price(s,u,d))}
 case 'order':{
  auth();let q=price(s,u,d);ok(!q.minimum,'Minimum order');ok(q.total===d.total,'Price changed')
  const charity=val(d.charity,120,true);ok(!charity||s.settings.charities.includes(charity))
  const order={...q,user:u.id,id:'SB-'+String(10001+s.orders.length),at:Date.now(),name:val(d.name),email:u.email,company:u.company||'',address:val(d.address,500),status:'Received',paid:false,charity,gift:charity?Math.round(q.net*s.settings.give/100):0}
  for(let l of q.lines){let p=lookup(s.items,l.id);p.stock-=l.qty;low(s,p)}
  let reward=s.codes.find(c=>c.owner===u.id&&c.code===q.code);if(reward){reward.used=true;u.bonuses=(u.bonuses||[]).filter(c=>c!==q.code)}
  s.orders.unshift(order);setCart(s,u,[]);notify(s,u.email,'Sabbah · '+order.id,'We received your order. Follow its progress in your account. '+publicURL+'/#orders')
  extra.orderId=order.id;break}
 case 'review':{
  auth();lookup(s.items,id);ok(s.orders.some(o=>o.user===u.id&&o.paid&&o.status!=='Cancelled'&&o.lines.some(l=>l.id===id)),'Purchase required')
  let r={id:uid(),user:u.id,product:id,author:u.name.split(' ')[0],rating:num(d.rating,1,5),text:val(d.text,1200),at:Date.now()}
  s.reviews=s.reviews.filter(x=>x.user!==u.id||x.product!==id);s.reviews.unshift(r);break}
 case 'case':{
  let type=d.type;ok(['Warranty','Return','Exchange','Affiliate'].includes(type))
  let c={type,id:'SR-'+(1001+s.cases.length),user:u?.id||'',name:u?.name||val(d.name),email:u?.email||email(d.email),text:val(d.text,1500),at:Date.now(),status:'Received'}
  if(type==='Affiliate')c.channel=val(d.channel,300)
  else {
   auth();let o=lookup(s.orders,d.order);ok(o.user===u.id&&o.status!=='Cancelled','Access denied')
   c.order=o.id;c.product=lookup(o.lines,d.product).name
   if(type==='Warranty')c.serial=val(d.serial)
  }
  s.cases.unshift(c);extra.ticket=c.id;notify(s,mailTo,type+' · '+c.id,'New request from '+c.name+'. Review in the Sabbah portal.');break}
 case 'approve':{
  admin();let a=lookup(s.users,id);ok(a.role==='commercial');a.approved=!!d.approved
  if(a.approved){
   const text={en:'Welcome to Sabbah. Your commercial application has been approved. Sign in for volume pricing and marketing materials.',fr:'Bienvenue chez Sabbah. Votre demande de compte commercial est approuvée. Connectez-vous pour accéder aux tarifs de gros et aux supports promotionnels.',ar:'أهلًا بك في سبّح. تمت الموافقة على طلب حسابك التجاري. سجّل الدخول للاطلاع على أسعار الجملة والمواد التسويقية.',ur:'سبّح میں خوش آمدید۔ آپ کی تجارتی درخواست منظور ہو گئی ہے۔ تھوک نرخ اور تشہیری مواد کے لیے سائن ان کریں۔',so:'Ku soo dhawoow Sabbah. Codsigaaga ganacsi waa la ansixiyey. Gal si aad u hesho qiimaha jumlada iyo agabka xayeysiiska.'}
   notify(s,a.email,'Sabbah · Welcome',text[a.locale]+' '+publicURL+'/#account')
  }break}
 case 'product':{
  sales();let p=lookup(s.items,id)
  const video=val(d.video,220,true),picture=val(d.picture,220,true)
  for(let file of [video,picture])ok(!file||/^[a-z0-9_-]+\.(mp4|webm|png|webp|jpg|avif)$/i.test(file)&&Object.hasOwn(previewAssets,file),'Use an existing local media filename')
  Object.assign(p,{name:val(d.name),price:num(d.price,1),cost:num(d.cost),stock:num(d.stock),threshold:num(d.threshold),enabled:!!d.enabled,desc:val(d.desc,1600),picture,video})
  low(s,p);break}
 case 'coupon':{
  sales();let code=val(d.code,28).toUpperCase();ok(/^[A-Z0-9_-]{3,28}$/.test(code)&&!code.startsWith('SB'))
  if(d.product)lookup(s.items,d.product)
  let exp=val(d.exp,10,true);ok(!exp||/^\d{4}-\d\d-\d\d$/.test(exp))
  s.codes=s.codes.filter(c=>c.code!==code);s.codes.unshift({code,active:!!d.active,percent:num(d.percent,1,95),product:d.product||'',exp});break}
 case 'settings':{
  admin();let tiers=d.tiers.map(([q,p])=>[num(q,1,999),num(p,1,95)])
  ok(tiers.length===3&&tiers.every(([q,p],i)=>!i||tiers[i-1][0]<q&&tiers[i-1][1]<p),'Check tiers')
  let charities=val(d.charities,360).split('\n').filter(Boolean).map(x=>val(x));ok(charities.length>=1)
  Object.assign(s.settings,{min:num(d.min,1,999),tiers,charities,give:num(d.give,0,100),ref:num(d.ref,1,90),returns:num(d.returns,1,365),shipping:num(d.shipping),threshold:num(d.threshold)});break}
 case 'fulfil':{
  admin();let o=lookup(s.orders,id);ok(o.status!=='Cancelled');ok(['Received','Processing','Shipped','Delivered','Cancelled'].includes(d.status))
  if(d.status==='Cancelled'){
   ok(!o.paid&&!d.paid,'Cannot cancel a paid order')
   for(let l of o.lines){let p=lookup(s.items,l.id);p.stock+=l.qty;low(s,p)}
   let r=s.codes.find(c=>c.owner===o.user&&c.code===o.code);if(r){r.used=false;let owner=lookup(s.users,o.user);owner.bonuses=[...(owner.bonuses||[]),o.code]}
  }
  if(d.paid&&!o.paid&&o.friend){
   let f=lookup(s.users,o.friend),code='SBTHANKS'+uid().slice(-7).toUpperCase()
   s.codes.push({code,owner:f.id,percent:s.settings.ref,active:true});f.bonuses=[...(f.bonuses||[]),code]
   notify(s,f.email,'A thank you from Sabbah','Use '+code+' for '+s.settings.ref+'% off a future order.')
  }
  Object.assign(o,{status:d.status,paid:o.paid||!!d.paid,carrier:val(d.carrier,50,true),tracking:val(d.tracking,80,true)})
  notify(s,o.email,'Sabbah · '+id,o.status+' '+o.carrier+' '+o.tracking+' '+publicURL+'/#orders');break}
 case 'resolve':{
  admin();let c=lookup(s.cases,id);ok(['In review','Approved','Registered','Declined','Completed'].includes(d.status))
  c.status=d.status;c.reply=val(d.reply,500,true);notify(s,c.email,'Sabbah · '+id,c.status+' '+c.reply);break}
 case 'dismiss':admin();s.reviews=s.reviews.filter(r=>r.id!==id);break
 case 'tick':admin();queue(s);break
 default:fail('Unknown request')
 }
 return {...view(s,u),...extra}
}
function queue(s){
 for(let item of s.items)low(s,item)
 for(let [k,v] of Object.entries(s.sessions))if(v.until<Date.now())delete s.sessions[k]
 for(let u of s.users)if(u.cart.length&&!u.reminded&&Date.now()-u.changed>=Number(env.REMINDER_MINUTES||120)*60000&&(u.emailOpt||u.sms)){
  const msg='Your Sabbah bag is saved. Continue at '+publicURL+'/#bag . Manage reminders at '+publicURL+'/#account'
  if(u.emailOpt)notify(s,u.email,'Your Sabbah bag',msg,'email','cart:'+u.id)
  if(u.sms)notify(s,u.phone,'Sabbah',msg+' . Reply STOP to opt out.','sms','cart:'+u.id)
  u.reminded=true
 }
}

let data=blank,sid=''
return async function(op,values){
 const d={...values,op}
 if(op==='login'||op==='register'){
  if(!crypto.subtle)throw Error('Open this preview in a current browser.')
  const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(d.password))
  d.password=Array.from(new Uint8Array(bytes),x=>x.toString(16).padStart(2,'0')).join('')
 }
 const s=structuredClone(data),ctx={sid,local:true}
 queue(s)
 const result=action(s,ctx,d)
 if(ctx.cookie)sid=ctx.cookie.split(';')[0].slice(3)
 data=s
 return structuredClone(result)
}
})()
