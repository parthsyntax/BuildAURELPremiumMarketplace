import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { ArrowRight, Check, LockKeyhole, Trash2 } from 'lucide-react'
import { money, products } from '../data'
import { ProductCard } from './cards'
import { Quantity } from './Catalog'
import { Crumbs, Empty, icon, input, outline, Photo, primary, title, useStore, wrap, type CartLine } from './store'

export function Wishlist() {
  const {saved}=useStore()
  const items=products.filter(p=>saved.includes(p.id))
  return <div className={`${wrap} pt-5 pb-16`}><Crumbs items={[{label:'Wishlist'}]}/><h1 className={title}>Your Wishlist.</h1><p className="mt-3 mb-7 text-sm text-muted">{items.length} saved {items.length===1?'find':'finds'} · Saved in this browser</p>{items.length?<div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">{items.map(p=><ProductCard key={p.id} p={p} move/>)}</div>:<Empty heading="Save something you love" copy="Tap the heart on any product to find it here later."/>}</div>
}
export function breakdown(lines:CartLine[],promo:boolean,delivery='standard') {
  const subtotal=lines.reduce((n,l)=>n+(products.find(p=>p.id===l.id)?.price??0)*l.qty,0)
  const discount=promo?Math.round(subtotal*.1):0
  const shipping=subtotal?(delivery==='express'?149:subtotal>999?0:79):0
  return {subtotal,discount,shipping,total:subtotal-discount+shipping}
}
function Totals({values}:{values:ReturnType<typeof breakdown>}) {
  return <dl className="mt-4 space-y-3 text-sm"><div className="flex justify-between gap-4"><dt>Subtotal</dt><dd>{money(values.subtotal)}</dd></div><div className="flex justify-between gap-4"><dt>Discount</dt><dd>{values.discount?`−${money(values.discount)}`:money(0)}</dd></div><div className="flex justify-between gap-4"><dt>Shipping estimate</dt><dd>{values.shipping?money(values.shipping):'Free'}</dd></div><div className="flex justify-between gap-4 text-muted"><dt>Tax</dt><dd>Included in prices</dd></div><div className="flex justify-between gap-4 border-t border-line pt-3 text-lg font-extrabold"><dt>Total</dt><dd>{money(values.total)}</dd></div></dl>
}
function LineItems({lines,editable=false}:{lines:CartLine[];editable?:boolean}) {
  const store=useStore()
  return <ul className="divide-y divide-line">{lines.map(l=>{
    const p=products.find(x=>x.id===l.id)
    if(!p)return null
    return <li key={`${l.id}:${l.variant}`} className="flex flex-wrap items-center gap-3 py-4 sm:gap-4"><Link to={`/product/${p.id}`} aria-label={p.name} className="shrink-0"><Photo src={p.image} alt="" className="size-18 rounded-lg object-cover sm:size-22"/></Link><div className="min-w-[112px] flex-1"><Link className="inline-flex min-h-11 items-center text-sm leading-snug font-bold hover:text-brand sm:text-base" to={`/product/${p.id}`}>{p.name}</Link><p className="text-sm text-muted">{l.variant} · {money(p.price)} each{editable?'':` · Qty ${l.qty}`}</p></div>
    <div className="ml-auto flex items-center gap-2">{editable&&<Quantity qty={l.qty} change={n=>store.change(l.id,l.variant,n)} label={`Quantity for ${p.name}, ${l.variant}`}/>}<strong className="text-sm">{money(p.price*l.qty)}</strong>{editable&&<button className={icon} aria-label={`Remove ${p.name}`} onClick={()=>store.change(l.id,l.variant,0)}><Trash2 size={17}/></button>}</div></li>
  })}</ul>
}
export function Cart() {
  const {cart,promo,setPromo}=useStore()
  const [code,setCode]=useState('')
  const [feedback,setFeedback]=useState('')
  return <div className={`${wrap} pt-5 pb-16`}><Crumbs items={[{label:'Shopping bag'}]}/><h1 className={`${title} mb-7`}>Your Shopping Bag.</h1>
    {cart.length?<div className="grid items-start gap-6 lg:grid-cols-[1.7fr_1fr] lg:gap-10"><div><LineItems lines={cart} editable/><Link className={`${outline} mt-4`} to="/shop">Continue shopping</Link></div><aside className="rounded-2xl border border-line bg-soft p-5 sm:p-7"><h2 className="text-xl font-extrabold">Order summary</h2><Totals values={breakdown(cart,promo)}/>
      <form className="mt-5" onSubmit={e=>{e.preventDefault();if(code.trim().toUpperCase()==='AUREL10'){setPromo(true);setFeedback('10% discount applied.')}else setFeedback('That code doesn’t match. Try AUREL10.')}}><label className="mb-2 block text-sm font-semibold" htmlFor="promo">Promo code</label><div className="flex gap-2"><input id="promo" placeholder="Try AUREL10" className={input} value={code} onChange={e=>{setCode(e.target.value);setFeedback('')}}/><button className={outline}>Apply</button></div><p className="mt-2 text-sm text-muted" role="status">{feedback|| (promo?'AUREL10 applied.':'')}</p></form>
      {promo&&<button className={`${outline} mt-2`} onClick={()=>{setPromo(false);setFeedback('Discount removed.')}}>Remove discount</button>}
      <Link className={`${primary} mt-5 w-full`} to="/checkout">Go to Checkout <ArrowRight size={17}/></Link>
    </aside></div>:<Empty heading="Your bag is empty" copy="Explore the Aurel edit and add something you’ll love."/>}
  </div>
}

const steps=['Contact','Shipping','Delivery','Payment','Review']
export function Field({label,name,type='text',value,set,pattern,autoComplete,minLength,required=true}:{label:string;name:string;type?:string;value:string;set:(v:string)=>void;pattern?:string;autoComplete?:string;minLength?:number;required?:boolean}) {
  const [error,setError]=useState('')
  return <label className="block text-sm font-semibold">{label}<input className={`${input} mt-1.5 ${error?'border-red-700':''}`} name={name} type={type} value={value} pattern={pattern} required={required} autoComplete={autoComplete} minLength={minLength} aria-invalid={!!error} aria-describedby={error?`${name}-error`:undefined} onInvalid={e=>setError(e.currentTarget.validationMessage)} onChange={e=>{set(e.target.value);setError('')}}/>{error&&<span id={`${name}-error`} className="mt-1 block text-sm font-normal text-red-700">{error}</span>}</label>
}
export function Checkout() {
  const {cart,promo,place}=useStore()
  const navigate=useNavigate()
  const [step,setStep]=useState(0)
  const [info,setInfo]=useState({email:'',name:'',street:'',city:'',pin:''})
  const [delivery,setDelivery]=useState('standard')
  const [confirmed,setConfirmed]=useState(false)
  const vals=breakdown(cart,promo,delivery)
  const field=(name:keyof typeof info,label:string,options:{type?:string;pattern?:string;autoComplete?:string}={})=><Field name={name} label={label} value={info[name]} set={v=>setInfo({...info,[name]:v})} {...options}/>
  function submit(e:FormEvent) {e.preventDefault();if(step<4)setStep(step+1);else if(confirmed){const id=place(vals.total);navigate(`/orders/${id}`,{state:{placed:true}})}}
  return <div className={`${wrap} pt-5 pb-16`}><Crumbs items={[{label:'Shopping bag',to:'/cart'},{label:'Checkout'}]}/><h1 className={title}>Checkout.</h1><p className="mt-3 mb-6 flex items-center gap-2 text-sm text-muted"><LockKeyhole size={16}/> Demo checkout · use sample information only. No payment or shipping.</p>
    {!cart.length?<Empty heading="Nothing to check out yet" copy="Add a product before starting checkout."/>:<div className="grid items-start gap-6 lg:grid-cols-[1.45fr_1fr]">
      <section className="rounded-2xl border border-line p-4 sm:p-7"><ol className="mb-6 flex flex-wrap gap-1 border-b border-line pb-3 sm:gap-3">{steps.map((label,i)=><li key={label}><button type="button" disabled={i>step} aria-current={i===step?'step':undefined} onClick={()=>setStep(i)} className={`min-h-11 rounded-lg px-2 text-sm font-semibold ${step===i?'bg-lavender text-brand':'text-muted'}`}>{i<step?<Check size={14} className="inline"/>:i+1} {label}</button></li>)}</ol>
      <form onSubmit={submit}><h2 className="mb-5 text-2xl font-extrabold">{['Contact information','Shipping address','Delivery method','Payment method','Review your demo order'][step]}</h2>
        <div key={step} className="grid animate-enter gap-4">
          {step===0&&field('email','Email address',{type:'email',autoComplete:'off'})}
          {step===1&&<>{field('name','Full name')}{field('street','Street address')}{field('city','City')}{field('pin','6-digit PIN code',{pattern:'[0-9]{6}'})}</>}
          {step===2&&[['standard','Standard · 3–5 business days',vals.subtotal>999?'Free':money(79)],['express','Express · 1–2 business days',money(149)]].map(([v,label,price])=><label className="flex min-h-14 items-center gap-3 rounded-lg border border-line p-3 text-sm" key={v}><input type="radio" name="delivery" className="size-4 accent-brand" checked={delivery===v} onChange={()=>setDelivery(v)}/><span className="flex-1">{label}</span><strong>{price}</strong></label>)}
          {step===3&&<label className="flex items-start gap-3 rounded-lg border border-line p-4 text-sm"><input className="mt-0.5 size-4 accent-brand" type="radio" name="payment" defaultChecked/><span><strong>Demo payment</strong><br/>No payment details are collected and no charge will be made.</span></label>}
          {step===4&&<><p className="break-words text-sm text-muted">{info.email}<br/>{info.name} · {info.street}, {info.city} {info.pin}<br/>{delivery==='express'?'Express delivery':'Standard delivery'}</p><label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" required className="size-4 accent-brand" checked={confirmed} onChange={e=>setConfirmed(e.target.checked)}/> I understand this is a demo and no items will ship.</label></>}
        </div><div className="mt-6 flex flex-wrap gap-2">{step>0&&<button type="button" className={outline} onClick={()=>setStep(step-1)}>Back</button>}<button className={primary}>{step===4?'Place Demo Order':'Continue'} <ArrowRight size={16}/></button></div></form></section>
      <aside className="rounded-2xl border border-line bg-soft p-5"><h2 className="text-xl font-extrabold">Order summary</h2><LineItems lines={cart}/><Totals values={vals}/></aside>
    </div>}
  </div>
}
export function Orders() {
  const {orders}=useStore()
  const {id}=useParams()
  const order=orders.find(o=>o.id===id)
  return <div className={`${wrap} pt-5 pb-16`}><Crumbs items={[{label:'Account',to:'/account'},{label:'Order history',to:id?'/orders':undefined},...(id?[{label:id}]:[])]}/>
    <h1 className={`${title} mb-3`}>{id?'Order Details.':'Order History.'}</h1><p className="mb-6 text-sm text-muted">Demo orders are saved in this browser only. No payments are processed.</p>
    {id?(order?<section className="max-w-3xl rounded-2xl border border-line p-5 sm:p-7"><div role="status" className="mb-4 rounded-lg bg-lavender p-3 text-sm font-semibold text-night">Demo order recorded · {order.id}</div><p className="text-sm text-muted">{new Date(order.date).toLocaleDateString()}</p><LineItems lines={order.lines}/><p className="border-t border-line pt-3 font-bold">Total: {money(order.total)}</p><Link className={`${outline} mt-5`} to="/orders">Back to order history</Link></section>:<Empty heading="Order not found" copy="This order may have been placed in a different browser." to="/orders" label="View order history"/>):
      orders.length?<ul className="grid max-w-3xl gap-3">{orders.map(o=><li key={o.id}><Link to={`/orders/${o.id}`} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line p-4 text-sm hover:border-brand"><span><strong>{o.id}</strong><br/>{new Date(o.date).toLocaleDateString()}</span><span>{money(o.total)}</span><ArrowRight size={16}/></Link></li>)}</ul>:<Empty heading="No orders yet" copy="Orders placed through demo checkout will appear here."/>}
  </div>
}
