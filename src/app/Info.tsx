import { useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Mail } from 'lucide-react'
import { asset, categories } from '../data'
import { Field } from './Shopping'
import { Crumbs, Empty, input, kicker, outline, Photo, primary, title, wrap } from './store'

function InfoPage({name,heading,copy,children}:{name:string;heading:string;copy?:string;children:ReactNode}) {
  return <div className={`${wrap} pt-5 pb-16`}><Crumbs items={[{label:name}]}/><h1 className={title}>{heading}</h1>{copy&&<p className="mt-3 mb-6 max-w-2xl text-base leading-relaxed text-muted">{copy}</p>}{children}</div>
}
export function CategoryIndex() {
  return <InfoPage name="Categories" heading="Shop by Category." copy="Everything you love, all in one place."><div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">{categories.map(c=><Link key={c.id} to={`/category/${c.id}`} className="group overflow-hidden rounded-xl border border-line hover:border-brand"><Photo src={c.image} alt="" className="aspect-[1.3] w-full object-cover transition duration-300 group-hover:scale-[1.03]"/><div className="p-3"><h2 className="font-extrabold">{c.name}</h2><p className="mt-1 text-sm text-muted">{c.description}</p></div></Link>)}</div></InfoPage>
}
export function About() {
  return <InfoPage name="About" heading="About Aurel."><div className="mt-7 grid items-center gap-7 rounded-2xl bg-soft p-4 sm:p-7 md:grid-cols-2"><Photo src={asset('edit5')} alt="Hands arranging stoneware in a sunlit studio" eager className="aspect-[1.35] w-full rounded-xl object-cover"/><div><p className={kicker}>Considered by design</p><h2 className={`${title} mt-2`}>Shopping Should Feel Extraordinary.</h2><p className="mt-4 max-w-xl text-base leading-relaxed text-muted">Aurel brings together the useful, the beautiful and the unexpectedly delightful. We start with a simple question: does this make an everyday moment better?</p><p className="mt-3 max-w-xl text-base leading-relaxed text-muted">From the first cup of coffee to the last song of the day, our edits make it easier to find what fits your life.</p><Link className={`${primary} mt-5`} to="/collections">Explore our edits <ArrowRight size={16}/></Link></div></div></InfoPage>
}
const faqs=[
  ['shipping','How much does shipping cost?','In the demo, standard delivery is free on orders above ₹999 and ₹79 otherwise. Express delivery is ₹149. The checkout estimates 3–5 business days for standard and 1–2 for express. No items are shipped.'],
  ['returns','What is the return policy?','The Aurel demo illustrates a 14-day return window for unused products in their original packaging. There are no real purchases or returns in this preview.'],
  ['payment','Will I be charged at checkout?','No. The checkout does not ask for a card or process payments. You can place a demo order and review it in Order History.'],
  ['saved','Where are my bag and wishlist saved?','They are saved in the local storage for this browser, along with demo orders and recent searches. They are not synced to a server.'],
  ['promo','Is there a promo code I can try?','Enter AUREL10 in your shopping bag to try a 10% discount on product prices.'],
]
export function Help() {
  return <InfoPage name="Help & FAQ" heading="How Can We Help?" copy="Find answers about the storefront preview, shopping bag and demo checkout."><div className="max-w-3xl">{faqs.map(([id,q,a])=><details id={id} key={id} open={location.hash===`#${id}`||undefined} className="border-b border-line"><summary className="cursor-pointer py-4 font-semibold">{q}</summary><p className="pb-4 text-sm leading-relaxed text-muted">{a}</p></details>)}</div><Link className={`${outline} mt-6`} to="/contact"><Mail size={17}/> Contact Aurel</Link></InfoPage>
}
export function Contact() {
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [message,setMessage]=useState('')
  const [status,setStatus]=useState('')
  return <InfoPage name="Contact" heading="Get in Touch." copy="Try the contact form with sample information. This preview does not send or store messages."><form className="grid max-w-xl gap-4 rounded-2xl border border-line p-5 sm:p-7" onSubmit={e=>{e.preventDefault();setStatus('Your sample message passed validation. Nothing was sent.')}}><Field label="Name" name="contact-name" value={name} set={setName}/><Field label="Email address" name="contact-email" type="email" value={email} set={setEmail}/><label className="text-sm font-semibold">Message<textarea className={`${input} mt-2 min-h-28`} required minLength={10} value={message} onChange={e=>{setMessage(e.target.value);setStatus('')}}/></label><button className={`${primary} w-fit`}>Preview submission <ArrowRight size={16}/></button>{status&&<p className="text-sm text-success" role="status">{status}</p>}</form></InfoPage>
}
const views=['Sign in','Register','Recover password','Profile','Saved addresses','Settings']
export function Account() {
  const [mode,setMode]=useState('Sign in')
  const [status,setStatus]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [name,setName]=useState('')
  const [draft,setDraft]=useState('')
  const [address,setAddress]=useState('')
  const [prefs,setPrefs]=useState(false)
  function select(next:string){setMode(next);setStatus('');setPassword('')}
  function submit(e:FormEvent){e.preventDefault();setPassword('');if(mode==='Saved addresses')setAddress(draft.trim());setStatus(mode==='Recover password'?'Recovery form validated. No email was sent.':mode==='Sign in'||mode==='Register'?'Preview form validated. No real account or session was created.':'Sample settings updated for this visit.')}
  const auth=views.slice(0,3).includes(mode)
  return <InfoPage name="Account" heading="Your Aurel Account." copy="Explore a preview of the account experience. No real authentication is enabled; use sample information only."><div className="grid max-w-4xl items-start gap-6 sm:grid-cols-[170px_1fr]"><nav aria-label="Account options" className="grid grid-cols-2 gap-1 sm:grid-cols-1">{views.map(v=><button key={v} aria-pressed={mode===v} onClick={()=>select(v)} className={`min-h-11 rounded-lg px-3 text-left text-sm font-semibold hover:bg-lavender ${mode===v?'bg-lavender text-brand':'text-muted'}`}>{v}</button>)}<Link className="flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold hover:bg-lavender" to="/orders">Order history</Link><Link className="flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold hover:bg-lavender" to="/wishlist">Wishlist</Link></nav><form key={mode} onSubmit={submit} className="grid animate-enter gap-4 rounded-2xl border border-line p-5 sm:p-7"><h2 className="text-2xl font-extrabold">{mode}</h2>
    {(mode==='Profile'||mode==='Register')&&<Field label="Name" name="account-name" value={name} set={setName}/>}
    {(auth||mode==='Profile')&&<Field label="Sample email address" name="account-email" type="email" value={email} set={setEmail} autoComplete="off"/>}
    {auth&&mode!=='Recover password'&&<Field label="Sample password (at least 8 characters)" name="account-password" type="password" value={password} set={setPassword} minLength={8} autoComplete="new-password"/>}
    {mode==='Saved addresses'&&<>{address&&<p className="break-words rounded-lg bg-soft p-3 text-sm">{address} <button className={`${outline} ml-2`} type="button" onClick={()=>{setAddress('');setDraft('');setStatus('Sample address removed.')}}>Remove</button></p>}<Field label="Sample address" name="saved-address" value={draft} set={setDraft}/></>}
    {mode==='Settings'&&<label className="flex min-h-11 items-center gap-3 text-sm"><input className="size-4 accent-brand" type="checkbox" checked={prefs} onChange={e=>setPrefs(e.target.checked)}/> Preview product update preference</label>}
    <button className={`${primary} w-fit`}>{auth?'Preview '+mode.toLowerCase():'Save preview changes'}<ArrowRight size={16}/></button>{status&&<p className="text-sm text-success" role="status">{status}</p>}</form></div></InfoPage>
}
export function Privacy() {
  return <InfoPage name="Privacy" heading="Preview Privacy." copy="The Aurel storefront is a prototype and does not send form submissions to a server."><p className="max-w-2xl text-base leading-relaxed text-muted">Your wishlist, shopping bag, promo selection, recent searches and demo order summaries are stored in this browser. No contact details or payment information are included in saved orders. To remove this information, clear this site’s browser data.</p></InfoPage>
}
export function Terms() {
  return <InfoPage name="Terms" heading="Preview Terms." copy="Aurel is a demonstration storefront. Product imagery, prices, availability and reviews illustrate the user experience."><p className="max-w-2xl text-base leading-relaxed text-muted">Demo orders are not purchases and do not trigger charges, shipments or returns. Use sample information in all forms.</p></InfoPage>
}
export function NotFound() {return <div className={`${wrap} py-14`}><Empty heading="This page isn’t here" copy="Head back to the storefront to continue exploring." to="/" label="Back to home"/></div>}
