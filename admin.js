const tabs={overview:'Overview',inventory:'Products',discounts:'Discounts',orders:'Orders',users:'Accounts',requests:'Requests',reviews:'Reviews',outbox:'Messages',settings:'Settings'}
const numeric=(k,title,value,min=0,step='1')=>field(k,title,'number',value,'required min="'+min+'" step="'+step+'"')
const cash=(k,title,v)=>numeric(k,title,v/100,0,'0.01')
const cents=n=>Math.round(Number(n)*100)
const table=(headers,rows)=>`<div class="table"><table><thead><tr>${headers.map(k=>`<th>${k}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>${rows.length?'':'<p>No records yet.</p>'}</div>`
const margin=(price,cost)=>price?((price-cost)/price*100).toFixed(1)+'%':'—'
const stat=(title,value)=>`<div><small>${title}</small><h3>${value}</h3></div>`
const editBtn=(a,id,label='Edit')=>btn(label,a,'outline',id)
function adminPage(){
 if(!isStaff())return pack('Staff portal',`<p>Explore the staff tools using sample data only.</p>${me?btn(t('logout'),'logout','under'):link('login','login','btn')}${state.preview?`<div class="info"><p>Demo data in this browser tab only. Reloading resets the simulation. No changes affect the store or other visitors.</p>${btn('Open staff preview','preview')}</div>`:''}`,'narrow')
 let allowed=Object.keys(tabs).slice(0,me.role==='admin'?9:3),tab=allowed.includes(param)?param:'overview',body=''
 const low=items.filter(p=>p.stock<=p.threshold)
 switch(tab){
 case 'overview':{
  let paid=state.metrics.filter(o=>o.paid),lines=paid.flatMap(o=>o.lines),sales=paid.reduce((n,o)=>n+o.net,0),profit=sales-lines.reduce((n,l)=>n+l.qty*l.cost,0)
  let rows=items.map(p=>{let ls=lines.filter(l=>l.id===p.id);return [label(p),p.model,p.views,ls.reduce((n,l)=>n+l.qty,0),money(ls.reduce((n,l)=>n+l.amount,0)),p.stock,editBtn('editp',p.id)]}).sort((a,b)=>b[2]-a[2])
  body=`<div class="stats">${stat('Paid sales',money(sales))}${stat('Gross profit',money(profit))}${stat('Paid orders',paid.length)}${stat('Site loads',state.visits)}${stat('Low stock',low.length)}</div>
  ${low.length?`<p class="info">Replenish · ${low.map(label).join(', ')}</p>`:''}
  <h3>Product traffic & sales</h3><p>Detail views exclude signed-in staff. Sales exclude shipping and unpaid orders.</p>${table(['Product','Model','Views','Units sold','Net sales','In stock',''],rows)}
  <h3>Charity allocations</h3>${table(['Recipient','Allocated on paid orders'],[...new Set([...conf.charities,...paid.map(o=>o.charity).filter(Boolean)])].map(c=>[h(c),money(paid.filter(o=>o.charity===c).reduce((v,o)=>v+o.gift,0))]))}`;break}
 case 'inventory':body=table(['Product','Model','Price','Cost','Margin','Stock','Alert at','Visibility','',''],items.map(p=>[label(p),p.model,money(p.price),money(p.cost),margin(p.price,p.cost),p.stock,p.threshold,p.enabled?'Listed':'Hidden',editBtn('editp',p.id),editBtn('qr',p.id,'QR')]))+`<details><summary>Other supplier listings</summary><p>Held for approval · $5, $10, $15, $30 and $50 USD gift cards, two-year warranty, shipping protection and a seasonal Eid promotion. These do not carry over to Canadian orders.</p></details>`;break
 case 'discounts':body=btn('Create discount','editcode')+table(['Code','Product','Discount','Expiry','Status',''],state.codes.map(c=>[h(c.code),c.product?label(item(c.product)):'All',c.percent+'%',h(c.exp||'—'),c.used?'Used':!c.active?'Paused':c.exp&&Date.parse(c.exp+'T23:59:59Z')<Date.now()?'Expired':'Active',c.owner?'Referral':editBtn('editcode',c.code)]));break
 case 'orders':body=table(['Order','Customer','Total','Payment','Status','Tracking',''],state.orders.map(o=>[o.id,h(o.name),money(o.total),o.paid?'Paid':'Unpaid',o.status,h(o.tracking||'—'),editBtn('fulfil',o.id,'Open')]));break
 case 'users':body=table(['Name','Email','Account','Company','HST','Status',''],state.users.map(u=>[h(u.name),h(u.email),u.role,h(u.company),h(u.hst),u.role==='commercial'?(u.approved?'Approved':'Pending'):'Active',u.role==='commercial'?editBtn('approval',u.id,u.approved?'Suspend':'Approve'):'']));break
 case 'requests':body=table(['Reference','Type','Name','Product','Order','Status',''],state.cases.map(c=>[c.id,c.type,h(c.name),h(c.product),h(c.order),c.status,editBtn('ticket',c.id,'Review')]));break
 case 'reviews':body=table(['Product','Reviewer','Score','Review',''],state.reviews.map(r=>[label(item(r.product)),h(r.author),r.rating,h(r.text),editBtn('removeReview',r.id,'Moderate')]));break
 case 'outbox':body=`<p>Preview messages stay on this computer. A connected delivery service can accept newly queued emails and texts. “Accepted” only records the service response.</p>${btn('Check stock & due reminders','tick')}${table(['Time','Channel','Recipient','Subject','Message','Status'],state.outbox.map(m=>[new Date(m.at).toLocaleString(),m.channel,h(m.to),h(m.subject),h(m.message),m.status]))}`;break
 case 'settings':body=`<div class="medium"><h3>Commercial terms</h3>${form('settings',numeric('min','Minimum order units',conf.min,1)+conf.tiers.map(([q,p],i)=>`<div class="twice">${numeric('q'+i,'Units from',q,1)}${numeric('t'+i,'Discount %',p,1)}</div>`).join('')+`<h3>Store terms</h3>`+numeric('ref','Referral discount %',conf.ref,1)+numeric('returns','Return window in days',conf.returns,1)+cash('threshold','Complimentary shipping from (CAD)',conf.threshold)+cash('shipping','Standard shipping (CAD)',conf.shipping)+numeric('give','Allocation %',conf.give)+area('charities','Charities, one per line',conf.charities.join('\n')),'Save settings')}</div>`
 }
 return `<section class="page admin"><div class="title"><h1>${tabs[tab]}</h1>${btn('Sign out','logout','under')}</div><div class="filters"><div>${allowed.map(k=>link(tabs[k],'admin/'+k,tab===k?'under':'')).join('')}</div></div><p class="mini">${me.role==='admin'?'Administrator':'Sales representative'} · Private review · CAD · Sample terms and inventory</p>${body}</section>`
}
function showProduct(id){
 let p=item(id)
 drawer(p.name,form('product',field('name','Product name','text',p.name)+area('desc','English description',p.desc)+`<div class="twice">${cash('price','Price (CAD)',p.price)}${cash('cost','Unit cost (CAD)',p.cost)}</div>
 ${numeric('margin','Gross margin %',Number.parseFloat(margin(p.price,p.cost)),-99999,'any')}
 <div class="twice">${numeric('stock','Stock',p.stock)}${numeric('threshold','Low stock at',p.threshold)}</div>${check('enabled','List in store',p.enabled)}<small>Set a target margin to calculate retail price, or change cost and price to see the resulting margin.</small>
 ${field('picture','Local cover filename','text',p.picture,'')}${field('video','Local MP4 or WebM filename','text',p.video,'')}<small>Media must already be in the public folder. Leave blank to use the default gallery.</small>`,'Save product',id))
 let f=modal.querySelector('form').elements
 f.margin.max='99.9'
 for(let key of ['price','cost','margin'])f[key].oninput=()=>{
  if(key==='margin'&&+f.cost.value>0&&+f.margin.value<100)f.price.value=(+f.cost.value/(1-f.margin.value/100)).toFixed(2)
  else if(key!=='margin')f.margin.value=Number.parseFloat(margin(+f.price.value,+f.cost.value))||0
 }
}
async function adminAction(a,id){
 if(a==='preview'){await api('preview');go('admin/overview');return}
 if(a==='editp'){showProduct(id);return}
 if(a==='editcode'){
  const c=state.codes.find(c=>c.code===id)||{code:'',percent:10,active:true}
  drawer('Discount',form('coupon',field('code','Code','text',c.code,'required minlength="3" maxlength="28" '+(id?'readonly':''))+numeric('percent','Discount %',c.percent,1)+pick('product',[['','All products'],...items.map(p=>[p.id,p.name])],c.product)+field('exp','Expires at end of day (UTC)','date',c.exp||'','')+check('active','Active',c.active),'Save code'));return
 }
 if(a==='approval'){
  let u=state.users.find(x=>x.id===id);drawer(u.company,`<p>${h(u.email)} · ${h(u.hst)}</p><p>${u.approved?'Remove volume pricing and library access?':'Grant commercial pricing and queue the welcome email?'}</p>${btn(u.approved?'Suspend':'Approve','approve','btn',id)}`);return
 }
 if(a==='fulfil'){
  const o=state.orders.find(x=>x.id===id)
  drawer(o.id,`<p>${h(o.name)} · ${h(o.email)}<br>${h(o.address)}</p>${linesHtml(o.lines)}${summary(o)}<p>${h(o.charity)} ${o.gift?money(o.gift):''}</p>${o.status==='Cancelled'?'Cancelled':form('fulfil',pick('status',['Received','Processing','Shipped','Delivered',...o.paid?[]:['Cancelled']],o.status)+(o.paid?'Paid':check('paid','Mark paid · cannot be reversed',false))+pick('carrier',[['','Select carrier'],'Canada Post','UPS','FedEx','DHL'],o.carrier)+field('tracking','Tracking number','text',o.tracking||'',''),'Update order',id)}`);return
 }
 if(a==='ticket'){
  let c=state.cases.find(x=>x.id===id)
  drawer(c.type+' · '+id,`<p>${[c.name,c.email,c.channel,c.product,c.serial,c.order].filter(Boolean).map(h).join('<br>')}</p><p>${h(c.text)}</p>${form('resolve',pick('status',['In review','Approved',...c.type==='Warranty'?['Registered']:[],'Declined','Completed'],c.status)+area('reply','Customer update',c.reply||'',''),'Update request',id)}`);return
 }
 if(a==='removeReview'){drawer('Moderate review',btn('Remove review','dismiss','btn',id));return}
 if(a==='approve')await api(a,{id,approved:!state.users.find(u=>u.id===id).approved})
 else if(['tick','dismiss'].includes(a))await api(a,{id})
 else return
 await route();toast('Saved')
}
async function adminSubmit(k,d,id){
 if(k==='product'){d.price=cents(d.price);d.cost=cents(d.cost)}
 if(k==='settings'){d.tiers=[0,1,2].map(i=>[d['q'+i],d['t'+i]]);d.shipping=cents(d.shipping);d.threshold=cents(d.threshold)}
 await api(k,{...d,id});await route();toast('Saved')
}

