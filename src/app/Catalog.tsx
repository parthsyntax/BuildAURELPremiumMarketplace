import { useState } from 'react'
import { ArrowRight, Check, Minus, Plus, ShieldCheck, SlidersHorizontal, Truck, ZoomIn, Heart } from 'lucide-react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router'
import { categories, categoryName, collections, matches, money, products, type Product } from '../data'
import { CollectionGrid } from './Home'
import { Prices, ProductCard, ProductRail, Stars } from './cards'
import { Crumbs, Empty, icon, input, kicker, Modal, outline, Photo, primary, title, useStore, wrap } from './store'

type Filters = {cats:string[]; brands:string[]; colors:string[]; max:string; rating:string; stock:boolean; discount:boolean}
const emptyFilters:Filters={cats:[],brands:[],colors:[],max:'',rating:'',stock:false,discount:false}
const brands=[...new Set(products.map(p=>p.brand))].sort()
const colors=[...new Set(products.map(p=>p.color))].sort()
const sortOptions=[['recommended','Recommended'],['new','Newest'],['low','Price: Low to High'],['high','Price: High to Low'],['rating','Top Rated']]

export function Collections() {
  const [params]=useSearchParams()
  const idx=params.get('edit')
  if(idx!==null&&collections[Number(idx)]) return <Listing key={idx} />
  return <div className={`${wrap} pb-16 pt-5`}><Crumbs items={[{label:'Collections'}]}/><p className={kicker}>The curated edit</p><h1 className={`${title} my-3`}>Curated Collections.</h1><p className="mb-8 text-muted">Find a fresh perspective on the things you do every day.</p><CollectionGrid/></div>
}
export function Catalog() {
  const {id}=useParams()
  const [params]=useSearchParams()
  return <Listing key={`${id??''}/${params.get('q')??''}/${params.get('view')??''}`}/>
}
function Listing() {
  const {id}=useParams()
  const [params,setParams]=useSearchParams()
  const isSearch=params.has('q')
  const q=params.get('q')??''
  const edit=params.has('edit')?collections[Number(params.get('edit'))]:undefined
  const category=categories.find(c=>c.id===id)
  const view=params.get('view')
  const name=category?.name??edit?.name??(isSearch?'Search results':view==='new'?'New Arrivals':view==='offers'?'Offers':'Shop All')
  const intro=category?.description??edit?.copy??(isSearch?(q?`Results for “${q}”`:'Explore the whole Aurel catalog.'):view==='new'?'The latest additions to the Aurel edit.':view==='offers'?'Better prices on some of our favourite finds.':'Considered finds for the way you live, work and explore.')
  const [query,setQuery]=useState(q)
  const [f,setF]=useState<Filters>(emptyFilters)
  const [sort,setSort]=useState('recommended')
  const [drawer,setDrawer]=useState(false)
  const active=f.cats.length+f.colors.length+f.brands.length+Number(!!f.max)+Number(!!f.rating)+Number(f.stock)+Number(f.discount)
  const catalog=products.filter(p=>(!category||p.category===category.id)&&(!edit||edit.cats.includes(p.category))&&(!q||matches(p,q))&&(view!=='new'||p.fresh)&&(view!=='offers'||p.original>p.price))
  const items=catalog.filter(p=>(!f.cats.length||f.cats.includes(p.category))&&(!f.brands.length||f.brands.includes(p.brand))&&(!f.colors.length||f.colors.includes(p.color))&&(!f.max||p.price<=Number(f.max))&&(!f.rating||p.rating>=Number(f.rating))&&(!f.stock||p.available)&&(!f.discount||p.price<p.original))
  if(sort==='low')items.sort((a,b)=>a.price-b.price)
  if(sort==='high')items.sort((a,b)=>b.price-a.price)
  if(sort==='rating')items.sort((a,b)=>b.rating-a.rating)
  if(sort==='new')items.sort((a,b)=>Number(!!b.fresh)-Number(!!a.fresh))
  function toggle(field:'cats'|'brands'|'colors',value:string) { setF(prev=>({...prev,[field]:prev[field].includes(value)?prev[field].filter(x=>x!==value):[...prev[field],value]})) }
  const img=category?.image??edit?.image
  const filters=<div className="space-y-4">
    {([[ 'cats','Category',categories.map(c=>[c.id,c.name]) ],['brands','Brand',brands.map(v=>[v,v])],['colors','Colour',colors.map(v=>[v,v])]] as const).map(([field,label,options])=> <details key={field} open={field==='cats'} className="border-b border-line pb-2"><summary className="min-h-11 cursor-pointer py-3 text-sm font-bold">{label}</summary>{options.map(([value,text])=><label key={value} className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" className="size-4 accent-brand" checked={f[field].includes(value)} onChange={()=>toggle(field,value)}/>{text}</label>)}</details>)}
    <label className="block text-sm font-bold">Maximum price (₹)<input className={`${input} mt-2`} type="number" placeholder="Any price" min={0} value={f.max} onChange={e=>setF({...f,max:e.target.value})}/></label>
    <label className="block text-sm font-bold">Minimum rating<select className={`${input} mt-2`} value={f.rating} onChange={e=>setF({...f,rating:e.target.value})}><option value="">Any rating</option><option value="4.5">4.5 and above</option><option value="4.8">4.8 and above</option><option value="4.9">4.9 and above</option></select></label>
    <label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" className="size-4 accent-brand" checked={f.stock} onChange={e=>setF({...f,stock:e.target.checked})}/> In stock only</label>
    <label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" className="size-4 accent-brand" checked={f.discount} onChange={e=>setF({...f,discount:e.target.checked})}/> On sale</label>
    {active>0&&<button className={outline} onClick={()=>setF(emptyFilters)}>Clear filters</button>}
  </div>
  if(id&&!category)return <div className={`${wrap} py-14`}><Empty heading="Category not found" copy="Explore the rest of the Aurel catalog."/></div>
  return <div className={`${wrap} pt-5 pb-16`}>
    <Crumbs items={[...(category?[{label:'Shop',to:'/shop'}]:[]),{label:name}]}/>
    <div className="relative isolate mb-7 grid min-h-44 overflow-hidden rounded-2xl bg-lavender md:grid-cols-[1.35fr_1fr]"><div className="p-6 sm:p-10"><p className={kicker}>Explore Aurel</p><h1 className={`${title} mt-2`}>{name}</h1><p className="mt-3 break-words text-base text-muted">{intro}</p></div>{img&&<Photo src={img} alt="" eager className="max-h-52 min-h-36 w-full object-cover md:h-full"/>}</div>
    {isSearch&&<form className="mb-6 flex max-w-xl gap-2" onSubmit={e=>{e.preventDefault();setParams({q:query.trim()})}}><input aria-label="Search products" value={query} className={input} onChange={e=>setQuery(e.target.value)} placeholder="Search the catalog"/><button className={primary}>Search</button></form>}
    <div className="grid gap-6 lg:grid-cols-[205px_minmax(0,1fr)]">
      <aside className="hidden lg:block"><h2 className="mb-3 text-xl font-extrabold">Filters {active>0&&`(${active})`}</h2>{filters}</aside>
      <div>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4"><p className="text-sm text-muted" role="status">{items.length} {items.length===1?'product':'products'}{active>0&&` of ${catalog.length}`}</p><div className="flex flex-wrap gap-2"><button className={`${outline} lg:hidden`} onClick={()=>setDrawer(true)}><SlidersHorizontal size={16}/> Filters {active>0&&`(${active})`}</button><select aria-label="Sort products" className={`${input} w-auto max-w-full`} value={sort} onChange={e=>setSort(e.target.value)}>{sortOptions.map(([v,t])=><option key={v} value={v}>{t}</option>)}</select></div></div>
        {items.length?<div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 lg:grid-cols-3 xl:grid-cols-4">{items.map(p=><div key={p.id} className="animate-enter"><ProductCard p={p}/></div>)}</div>:
          <div><Empty heading="No products match" copy="Try a different search or broaden your filters." label="See all products"/>{active>0&&<button className={`${outline} mt-3`} onClick={()=>setF(emptyFilters)}>Reset filters</button>}</div>}
      </div>
    </div>
    {drawer&&<Modal label="Product filters" drawer close={()=>setDrawer(false)}>{filters}<button className={`${primary} mt-4 w-full`} onClick={()=>setDrawer(false)}>Show {items.length} {items.length===1?'product':'products'}</button></Modal>}
  </div>
}

export function Quantity({qty,change,label='Quantity'}:{qty:number;change:(n:number)=>void;label?:string}) {
  return <div role="group" aria-label={label} className="inline-flex items-center rounded-lg border border-line bg-white"><button className={`${icon} rounded-lg disabled:opacity-45`} disabled={qty<=1} aria-label={`Decrease ${label.toLowerCase()}`} onClick={()=>change(qty-1)}><Minus size={16}/></button><output className="min-w-7 text-center text-sm font-bold" aria-live="polite">{qty}</output><button className={`${icon} rounded-lg disabled:opacity-45`} disabled={qty>=99} aria-label={`Increase ${label.toLowerCase()}`} onClick={()=>change(qty+1)}><Plus size={16}/></button></div>
}
export function ProductPanel({p,quick=false,move=false,close}:{p:Product;quick?:boolean;move?:boolean;close?:()=>void}) {
  const store=useStore()
  const navigate=useNavigate()
  const [variant,setVariant]=useState(p.variants[0])
  const [qty,setQty]=useState(1)
  const [image,setImage]=useState(p.image)
  const [zoom,setZoom]=useState(false)
  const gallery=[...new Set([p.image,p.alt])]
  const saved=store.saved.includes(p.id)
  function buy(){store.add(p,variant,qty);close?.();navigate('/checkout')}
  return <div className="grid items-start gap-5 md:grid-cols-2 md:gap-8">
    <div>
      <button className="group relative block aspect-[1.16] w-full overflow-hidden rounded-2xl bg-soft" onClick={()=>setZoom(!zoom)} aria-pressed={zoom} aria-label={zoom?'Zoom out':'Zoom in on product image'}>
        <Photo key={image} src={image} alt={p.name} eager className={`h-full w-full object-cover transition-transform duration-500 ${zoom?'scale-[1.65]':'scale-100'}`}/>
        <span className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-full bg-white"><ZoomIn size={19}/></span>
      </button>
      {gallery.length>1&&<div className="mt-3 flex gap-2" aria-label="Product image options">{gallery.map((src,i)=><button key={src} aria-label={`Show product image ${i+1}`} aria-pressed={image===src} onClick={()=>{setImage(src);setZoom(false)}} className={`overflow-hidden rounded-lg border-2 p-0.5 transition ${image===src?'border-brand':'border-line'}`}><Photo src={src} alt="" className="size-14 rounded-md object-cover sm:size-16"/></button>)}</div>}
    </div>
    <div className="min-w-0">
      <Link to={`/category/${p.category}`} onClick={close} className={`${kicker} inline-flex min-h-11 items-center`}>{categoryName(p.category)} · {p.brand}</Link>
      {quick?<h3 className="font-display text-2xl font-extrabold tracking-tight">{p.name}</h3>:<h1 className={`${title} break-words`}>{p.name}</h1>}
      <div className="mt-3"><Stars p={p}/> <span className="text-sm text-muted">· Sample ratings</span></div>
      <div className="mt-4 flex flex-wrap items-center gap-3 text-xl"><Prices p={p}/>{p.original>p.price&&<span className="rounded-full bg-lavender px-2.5 py-1 text-xs font-bold text-brand">Save {money(p.original-p.price)}</span>}</div>
      <p className="mt-4 text-sm leading-[1.65] text-muted sm:text-base">{p.description}</p>
      <fieldset className="mt-5"><legend className="mb-2 text-sm font-bold">{p.category==='fashion'?'Size':'Colour'}: {variant}</legend><div className="flex flex-wrap gap-2">{p.variants.map(v=><button key={v} aria-pressed={v===variant} onClick={()=>setVariant(v)} className={`${outline} ${v===variant?'border-brand bg-lavender text-brand':''}`}>{v===variant&&<Check size={15}/>} {v}</button>)}</div></fieldset>
      <p className="mt-4 text-sm font-semibold text-success">{p.available?'● In stock':'Out of stock'}</p>
      <div className="mt-4 flex flex-wrap items-center gap-2"><Quantity qty={qty} change={setQty}/><button disabled={!p.available} className={`${primary} flex-1`} onClick={()=>{store.add(p,variant,qty,move);close?.()}}>{move?'Move to Bag':'Add to Bag'}</button><button className={`${icon} border border-line ${saved?'text-brand':''}`} aria-label={saved?'Remove from wishlist':'Save to wishlist'} aria-pressed={saved} onClick={()=>store.toggle(p.id)}><Heart size={19} fill={saved?'currentColor':'none'}/></button></div>
      {quick?<Link to={`/product/${p.id}`} onClick={close} className={`${outline} mt-2 w-full`}>View product details <ArrowRight size={16}/></Link>:<button disabled={!p.available} className={`${outline} mt-2 w-full`} onClick={buy}>Buy Now <ArrowRight size={16}/></button>}
      <div className="mt-5 grid gap-2 border-t border-line pt-4 text-sm text-muted"><span className="flex items-center gap-2"><Truck size={17} className="text-brand"/> Standard delivery is free on orders above ₹999</span><span className="flex items-center gap-2"><ShieldCheck size={17} className="text-brand"/> 14-day demo return window</span></div>
    </div>
    {!quick&&<div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-line bg-white px-4 py-2 shadow-[0_-6px_24px_#17191c12] md:hidden"><Prices p={p}/><button className={primary} disabled={!p.available} onClick={()=>store.add(p,variant,qty)}>Add to Bag</button></div>}
  </div>
}
export function ProductPage() {
  const {id}=useParams()
  const p=products.find(x=>x.id===id)
  if(!p)return <div className={`${wrap} py-14`}><Empty heading="Product not found" copy="This product may no longer be in the catalog."/></div>
  const related=[...products.filter(x=>x.id!==id&&x.category===p.category),...products.filter(x=>x.category!==p.category)].slice(0,6)
  const details=[['Product description',p.description],['Specifications',`Brand: ${p.brand}. Category: ${categoryName(p.category)}. Available options: ${p.variants.join(', ')}.`],['Shipping information','Standard delivery is estimated at 3–5 business days. Express delivery is estimated at 1–2 business days. No items ship from this demo.'],['Return policy','The demo storefront models a 14-day return window for unused items in their original packaging.'],['Customer reviews',`Sample rating: ${p.rating.toFixed(1)} out of 5 across ${p.reviewCount} illustrative ratings. These are not verified customer reviews.`]]
  return <div className={`${wrap} pt-5 pb-20`}><Crumbs items={[{label:categoryName(p.category),to:`/category/${p.category}`},{label:p.name}]}/><ProductPanel key={p.id} p={p}/><section className="my-12 max-w-3xl" aria-label="More product information">{details.map(([label,text])=><details key={label} className="border-b border-line"><summary className="cursor-pointer py-4 text-base font-bold">{label}</summary><p className="pb-4 text-sm leading-relaxed text-muted">{text}</p></details>)}</section><ProductRail tag="The Aurel edit" heading="You May Also Like." items={related}/></div>
}
