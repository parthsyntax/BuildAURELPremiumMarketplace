import { useRef, type PointerEvent } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, ArrowRight, Eye, Heart, Plus, Star } from 'lucide-react'
import { categoryName, money, type Product } from '../data'
import { icon, kicker, Photo, title, useStore } from './store'

export function Stars({p}:{p:Product}) {return <span className="inline-flex items-center gap-1 text-sm font-semibold"><Star size={13} className="fill-[#a35c12] text-[#a35c12]"/> {p.rating.toFixed(1)} <span className="font-normal text-muted">({p.reviewCount})</span></span>}
export function Prices({p}:{p:Product}) {return <span className="inline-flex flex-wrap items-baseline gap-x-2"><strong>{money(p.price)}</strong>{p.original>p.price&&<del className="text-sm font-medium text-muted">{money(p.original)}</del>}</span>}
export function ProductCard({p,move=false,feature=false}:{p:Product;move?:boolean;feature?:boolean}) {
  const store=useStore()
  const saved=store.saved.includes(p.id)
  const badge = feature&&p.best ? 'Bestseller' : p.fresh ? 'New' : p.original>p.price ? `−${Math.round(100*(p.original-p.price)/p.original)}%` : ''
  return <article className="group relative min-w-0">
    <div className="relative isolate aspect-[1.18] overflow-hidden rounded-xl bg-soft">
      <Link to={`/product/${p.id}`} className="absolute inset-0 block focus-visible:outline-offset-[-4px]" aria-label={`View ${p.name}`}>
        <Photo src={p.image} alt={p.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105"/>
        {p.image!==p.alt&&<Photo src={p.alt} alt="" className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-500 group-hover:opacity-100"/>}
      </Link>
      {badge&&<span className="pointer-events-none absolute top-2.5 left-2.5 rounded-full bg-white px-2.5 py-1 text-xs font-bold text-night">{badge}</span>}
      <div className="absolute top-1.5 right-1.5 grid gap-1">
        <button aria-label={saved?'Remove from wishlist':'Save to wishlist'} aria-pressed={saved} onClick={()=>store.toggle(p.id)} className={`${icon} bg-white/95 ${saved?'text-brand':''}`}><Heart key={String(saved)} size={17} className={saved?'animate-pop fill-current':''}/></button>
        <button aria-label={`Quick view ${p.name}`} onClick={()=>store.quick(p)} className={`${icon} bg-white/95 pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:focus-visible:opacity-100`}><Eye size={17}/></button>
      </div>
    </div>
    <div className="relative pt-3 pr-10">
      <div className="flex flex-wrap items-center justify-between gap-x-2 text-sm text-muted"><span>{categoryName(p.category)}</span><Stars p={p}/></div>
      <Link to={`/product/${p.id}`} className="mt-0.5 inline-flex min-h-11 items-center text-[15px] leading-snug font-bold hover:text-brand">{p.name}</Link>
      <div className="text-sm"><Prices p={p}/>{move&&<span className="mt-1 block text-muted">{p.available?'In stock':'Out of stock'}</span>}</div>
      <button className={`${icon} absolute right-0 bottom-0 border border-line disabled:opacity-50`} disabled={!p.available} aria-label={`${move?'Move':'Add'} ${p.name} to bag`} onClick={()=>{if(p.variants.length>1)store.quick(p,move);else store.add(p,undefined,1,move)}}><Plus size={18}/></button>
    </div>
  </article>
}

export function SectionHeading({tag,heading,copy,action}:{tag:string;heading:string;copy?:string;action?:React.ReactNode}) {
  return <div className="mb-6 flex flex-wrap items-end justify-between gap-3 sm:mb-7"><div><p className={kicker}>{tag}</p><h2 className={`${title} mt-2`}>{heading}</h2>{copy&&<p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">{copy}</p>}</div>{action}</div>
}
export function TextLink({to,children}:{to:string;children:React.ReactNode}) {return <Link to={to} className="group inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand">{children}<ArrowRight size={16} className="transition group-hover:translate-x-1"/></Link>}
export function ProductRail({tag,heading,items,feature=false}:{tag:string;heading:string;items:Product[];feature?:boolean}) {
  const ref=useRef<HTMLDivElement>(null)
  const drag=useRef<{x:number;left:number;moved:boolean}|null>(null)
  const dir=(n:number)=>ref.current?.scrollBy({left:n*(ref.current.firstElementChild?.clientWidth??300),behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  function move(e:PointerEvent<HTMLDivElement>) {
    const d=drag.current
    if(!d||!e.buttons||!ref.current)return
    if(Math.abs(e.clientX-d.x)>6)d.moved=true
    if(d.moved){ref.current.style.scrollSnapType='none';ref.current.scrollLeft=d.left+d.x-e.clientX}
  }
  return <section><SectionHeading tag={tag} heading={heading} action={<div className="flex gap-2"><button className={`${icon} border border-line`} aria-label={`Previous ${heading}`} onClick={()=>dir(-1)}><ArrowLeft size={17}/></button><button className={`${icon} border border-line`} aria-label={`Next ${heading}`} onClick={()=>dir(1)}><ArrowRight size={17}/></button></div>}/>
    <div ref={ref} className="grid auto-cols-[minmax(155px,74%)] grid-flow-col gap-4 overflow-x-auto pb-4 sm:auto-cols-[calc((100%-2rem)/3)] lg:auto-cols-[calc((100%-3rem)/4)] snap-x snap-mandatory [scrollbar-width:thin] [scrollbar-color:#d7d2ef_transparent]" onDragStart={e=>e.preventDefault()} onPointerDown={e=>{drag.current=e.pointerType==='mouse'&&e.button===0?{x:e.clientX,left:e.currentTarget.scrollLeft,moved:false}:null}} onPointerMove={move} onPointerUp={()=>{if(ref.current)ref.current.style.scrollSnapType=''}} onPointerLeave={()=>{if(ref.current)ref.current.style.scrollSnapType=''}} onClickCapture={e=>{if(drag.current?.moved){e.preventDefault();e.stopPropagation();drag.current=null}}}>
      {items.map(p=><div key={p.id} className="min-w-0 snap-start"><ProductCard p={p} feature={feature}/></div>)}
    </div>
  </section>
}
