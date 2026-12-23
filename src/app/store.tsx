import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowRight, X } from 'lucide-react'
import { Link } from 'react-router'
import { type Product } from '../data'

export const wrap = 'mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[5.25%]'
export const icon = 'inline-flex size-11 shrink-0 items-center justify-center rounded-full transition hover:bg-lavender hover:text-brand active:scale-95'
export const button = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg px-5 py-2.5 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:hover:translate-y-0'
export const primary = `${button} bg-brand text-white hover:bg-[#4339d1]`
export const outline = `${button} border border-line bg-white text-ink hover:border-brand hover:text-brand`
export const input = 'min-h-12 w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-brand'
export const kicker = 'text-xs font-bold uppercase tracking-[.19em] text-brand'
export const title = 'font-display text-[clamp(2rem,4vw,3.1rem)] leading-[1.08] font-extrabold tracking-[-.055em]'

export function useStored<T>(key:string, seed:T) {
  const [value,set] = useState<T>(() => { try { const raw = localStorage.getItem(`aurel:${key}`); return raw ? JSON.parse(raw) as T : seed } catch { return seed } })
  useEffect(()=>{ try { localStorage.setItem(`aurel:${key}`,JSON.stringify(value)) } catch { /* browsing storage is optional */ } },[key,value])
  return [value,set] as const
}
export type CartLine = {id:string; variant:string; qty:number}
export type DemoOrder = {id:string; date:string; lines:CartLine[]; total:number}
type Store = {
  saved:string[]; cart:CartLine[]; orders:DemoOrder[]; promo:boolean; setPromo:(state:boolean)=>void;
  notify:(message:string)=>void; toggle:(id:string)=>void; quick:(p:Product,move?:boolean)=>void;
  add:(p:Product,v?:string,qty?:number,move?:boolean)=>void; change:(id:string,v:string,qty:number)=>void; place:(total:number)=>string
}
const Context = createContext<Store|null>(null)
export function useStore() { return useContext(Context)! }
export function StoreProvider({ children, onQuick }:{children:ReactNode;onQuick:(p:Product,move?:boolean)=>void}) {
  const [saved,setSaved]=useStored<string[]>('wishlist',[])
  const [cart,setCart]=useStored<CartLine[]>('cart',[])
  const [orders,setOrders]=useStored<DemoOrder[]>('demo-orders',[])
  const [promo,setPromo]=useStored('promo',false)
  const [message,setMessage]=useState('')
  const timer=useRef<ReturnType<typeof setTimeout>|null>(null)
  useEffect(()=>()=>{if(timer.current) clearTimeout(timer.current)},[])
  function notify(next:string) {
    setMessage(next)
    if(timer.current) clearTimeout(timer.current)
    timer.current=setTimeout(()=>setMessage(''),3600)
  }
  return <Context.Provider value={{
    saved,cart,orders,promo,setPromo,notify,quick:onQuick,
    toggle(id) { setSaved(saved.includes(id) ? saved.filter(x=>x!==id) : [...saved,id]); notify(saved.includes(id) ? 'Removed from your wishlist' : 'Saved to your wishlist') },
    add(p,variant=p.variants[0],qty=1,move=false) {
      if(!p.available) return
      setCart(prev=>prev.some(l=>l.id===p.id&&l.variant===variant) ? prev.map(l=>l.id===p.id&&l.variant===variant ? {...l,qty:Math.min(99,l.qty+qty)} : l) : [...prev,{id:p.id,variant,qty}])
      if(move)setSaved(prev=>prev.filter(id=>id!==p.id))
      notify(move?'Moved from wishlist to your bag':'Added to your shopping bag')
    },
    change(id,variant,qty) { setCart(prev=>prev.flatMap(l=>l.id===id&&l.variant===variant ? qty>0 ? [{...l,qty:Math.min(99,qty)}] : [] : [l])); if(!qty) notify('Item removed from your bag') },
    place(total) { const id=`DEMO-${Date.now().toString(36).toUpperCase()}`; setOrders(prev=>[{id,date:new Date().toISOString(),lines:cart,total},...prev]); setCart([]); setPromo(false); return id },
  }}>
    {children}
    <div role="status" aria-live="polite" className="pointer-events-none fixed right-4 bottom-4 z-[80] sm:right-8 sm:bottom-8">
      {message && <div className="pointer-events-auto flex animate-enter items-center gap-3 rounded-xl bg-night pl-4 text-sm font-semibold text-white shadow-lg">{message}<button className={`${icon} hover:bg-white/15 hover:text-white`} onClick={()=>setMessage('')} aria-label="Dismiss notification"><X size={17}/></button></div>}
    </div>
  </Context.Provider>
}

export function Photo({src,alt,className='',eager=false}:{src:string;alt:string;className?:string;eager?:boolean}) {
  const [failed,setFailed]=useState('')
  return failed===src ? <span role="img" aria-label={alt || 'Image unavailable'} className={`${className} grid place-items-center bg-lavender px-3 text-center text-xs text-night`}>Image unavailable</span> :
    <img src={src} alt={alt} loading={eager ? 'eager':'lazy'} className={className} onError={()=>setFailed(src)}/>
}
export function Modal({label,close,children,wide=false,drawer=false}:{label:string;close:()=>void;children:ReactNode;wide?:boolean;drawer?:boolean}) {
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>{
    const el=ref.current!
    const last=document.activeElement as HTMLElement|null
    el.showModal()
    const overflow=document.body.style.overflow
    document.body.style.overflow='hidden'
    return ()=>{el.close();document.body.style.overflow=overflow;last?.focus()}
  },[])
  return <dialog ref={ref} aria-label={label} onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===e.currentTarget) close()}}
    className={`fixed max-h-none bg-transparent p-0 text-ink ${drawer?'inset-y-0 right-0 left-auto m-0 h-dvh w-full max-w-md':'inset-0 m-auto w-[calc(100%-24px)] sm:w-[calc(100%-48px)] '+(wide?'max-w-4xl':'max-w-xl')}`}>
    <div className={`${drawer?'min-h-full':'max-h-[90dvh] rounded-2xl'} animate-enter overflow-auto bg-white p-5 sm:p-7`}>
      <div className="mb-3 flex items-center justify-between gap-4"><h2 className="text-xl font-extrabold">{label}</h2><button className={icon} aria-label={`Close ${label}`} onClick={close}><X size={21}/></button></div>
      {children}
    </div>
  </dialog>
}
export function Empty({heading,copy,to='/shop',label='Discover products'}:{heading:string;copy:string;to?:string;label?:string}) {
  return <div className="rounded-2xl border border-line bg-soft px-6 py-16 text-center">
    <div aria-hidden className="mx-auto mb-5 grid size-14 place-items-center rounded-full bg-lavender text-3xl text-brand">✧</div>
    <h2 className="text-2xl font-extrabold">{heading}</h2><p className="mx-auto mt-2 mb-6 max-w-md text-sm text-muted">{copy}</p>
    <Link className={primary} to={to}>{label}<ArrowRight size={16}/></Link>
  </div>
}
export function Crumbs({items=[]}:{items?:{label:string;to?:string}[]}) {
  return <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-x-2 text-sm text-muted"><Link className="inline-flex min-h-11 items-center hover:text-brand" to="/">Home</Link>{items.map(x=><span key={x.label} className="inline-flex items-center gap-2"><span aria-hidden>/</span>{x.to?<Link className="inline-flex min-h-11 items-center hover:text-brand" to={x.to}>{x.label}</Link>:<span aria-current="page" className="font-semibold text-ink">{x.label}</span>}</span>)}</nav>
}
