import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowRight, ArrowUpRight, Camera, ChevronDown, CreditCard, Heart, Menu, Search, ShoppingBag, Sparkles, UserRound, X } from 'lucide-react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router'
import { asset, categories, matches, money, popular, products, type Product } from '../data'
import { ProductPanel } from './Catalog'
import { icon, input, kicker, Modal, Photo, primary, StoreProvider, useStore, useStored, wrap } from './store'

const navItems=[['Home','/'],['Shop','/shop'],['Categories','/#categories'],['Collections','/collections'],['New Arrivals','/shop?view=new'],['Offers','/shop?view=offers']]
const footerGroups=[
  {label:'Shop', links:[['Shop All','/shop'],['New Arrivals','/shop?view=new'],['Collections','/collections'],['Offers','/shop?view=offers']]},
  {label:'Customer Care',links:[['Help & FAQ','/help'],['Contact Us','/contact'],['Order History','/orders'],['Shipping & Returns','/help#shipping']]},
  {label:'Company',links:[['About Aurel','/about'],['Privacy Policy','/privacy'],['Terms & Conditions','/terms']]},
]

export function Wordmark() {
  return <Link to="/" aria-label="AUREL home" className="inline-flex min-h-11 w-fit items-center gap-[3px] text-[25px] leading-none font-extrabold tracking-[.105em] [font-family:var(--font-display)]">
    <svg aria-hidden="true" viewBox="0 0 24 26" className="h-[23px] w-[22px] shrink-0" fill="currentColor"><path d="M.7 23 10.4 2.1h3.2L23.3 23h-4.4l-2.2-5.2H7.3L5.1 23H.7ZM8.7 14.3h6.6L12 6.5l-3.3 7.8Z"/><path d="m17.4 18-6.2 2.2.9-2.8 4.4-1.5z" fill="#635bff"/></svg>UREL<span aria-hidden className="mb-3 ml-[-3px] text-[14px] tracking-normal text-brand">✦</span>
  </Link>
}

function Header() {
  const [announcement,setAnnouncement]=useState(true)
  const [menu,setMenu]=useState('')
  const [search,setSearch]=useState(false)
  const [mobile,setMobile]=useState(false)
  const [scrolled,setScrolled]=useState(false)
  const location=useLocation()
  const headerRef=useRef<HTMLElement>(null)
  const menuRef=useRef<HTMLButtonElement|null>(null)
  const {cart,saved}=useStore()
  const count=cart.reduce((s,l)=>s+l.qty,0)
  useEffect(()=>{setMenu('');setSearch(false);setMobile(false)},[location.key])
  useEffect(()=>{
    const scroll=()=>setScrolled(window.scrollY>16)
    scroll()
    window.addEventListener('scroll',scroll,{passive:true})
    function keys(e:KeyboardEvent) {
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setMenu('');setSearch(v=>!v)}
      if(e.key==='Escape'&&menu){setMenu('');menuRef.current?.focus()}
    }
    function outside(e:PointerEvent){if(!headerRef.current?.contains(e.target as Node))setMenu('')}
    window.addEventListener('keydown',keys);document.addEventListener('pointerdown',outside)
    return ()=>{window.removeEventListener('scroll',scroll);window.removeEventListener('keydown',keys);document.removeEventListener('pointerdown',outside)}
  },[menu])
  const activeShop=location.pathname==='/shop'&&!location.search||location.pathname.startsWith('/category/')
  return <>
    {announcement&&<div className="relative bg-night text-white"><div className={`${wrap} flex min-h-9 items-center justify-center pr-12`}><Link to="/shop?view=offers" className="group inline-flex min-h-9 items-center gap-1.5 py-1 text-center text-xs font-medium sm:text-sm"><Sparkles size={13} className="hidden shrink-0 text-[#c4baff] sm:block"/> Free shipping on orders above ₹999. <span className="hidden font-semibold text-[#ddd7ff] sm:inline">Shop the edit</span><ArrowRight size={14} className="shrink-0 text-[#ddd7ff] transition group-hover:translate-x-1"/></Link></div><button aria-label="Dismiss announcement" onClick={()=>setAnnouncement(false)} className="absolute inset-y-0 right-3 inline-flex w-11 items-center justify-center text-white/90 hover:text-white sm:right-5"><X size={15}/></button></div>}
    <header ref={headerRef} className={`sticky top-0 z-40 border-b border-line transition-colors ${scrolled?'bg-white/95 backdrop-blur-lg':'bg-white'}`}>
      <div className={`${wrap} flex items-center justify-between gap-1 transition-[min-height] duration-300 sm:gap-3 ${scrolled?'min-h-[61px]':'min-h-[68px] lg:min-h-[74px]'}`}>
        <div className="flex items-center gap-1 sm:gap-3"><button className={`${icon} -ml-2 lg:hidden`} aria-label="Open navigation" onClick={()=>setMobile(true)}><Menu size={22}/></button><Wordmark/></div>
        <nav aria-label="Main navigation" className="hidden items-center gap-4 lg:flex xl:gap-7">
          {navItems.map(([label,to])=>{
            const hasMenu=label==='Shop'||label==='Categories'
            const active=label==='Home'?location.pathname==='/'&&!location.hash:label==='Shop'?activeShop:label==='Categories'?location.hash==='#categories':`${location.pathname}${location.search}`===to||label==='Collections'&&location.pathname==='/collections'
            const style=`group relative inline-flex min-h-11 items-center gap-1 whitespace-nowrap text-sm font-semibold transition hover:text-brand after:absolute after:right-0 after:bottom-1 after:left-0 after:h-0.5 after:origin-left after:rounded-full after:bg-brand after:transition-transform ${active?'text-brand after:scale-x-100':'text-[#35323d] after:scale-x-0 hover:after:scale-x-100'}`
            return hasMenu?<button key={label} className={style} onClick={e=>{menuRef.current=e.currentTarget;setMenu(menu===label?'':label)}} aria-expanded={menu===label} aria-controls={menu===label?'mega-menu':undefined}>{label}<ChevronDown size={13} className={`transition ${menu===label?'rotate-180':''}`}/></button>:<Link key={label} to={to} className={style} aria-current={active?'page':undefined}>{label}</Link>
          })}
        </nav>
        <div className="flex items-center gap-0.5 sm:gap-1">
          <button className={icon} aria-label="Search products" onClick={()=>{setMenu('');setSearch(true)}}><Search size={20} strokeWidth={1.8}/></button>
          <Link to="/account" className={`${icon} hidden sm:inline-flex`} aria-label="Account"><UserRound size={20} strokeWidth={1.8}/></Link>
          <Link to="/wishlist" className={`${icon} relative hidden sm:inline-flex`} aria-label={`Wishlist, ${saved.length} saved`}><Heart size={20} strokeWidth={1.8}/></Link>
          <Link to="/cart" className={`${icon} relative`} aria-label={`Shopping bag, ${count} items`}><ShoppingBag size={20} strokeWidth={1.8}/><span key={count} className="absolute -top-0.5 -right-0.5 grid min-h-[19px] min-w-[19px] animate-pop place-items-center rounded-full border border-white bg-brand px-0.5 text-xs leading-none font-bold text-white">{count}</span></Link>
        </div>
      </div>
      {menu&&<div id="mega-menu" className="absolute inset-x-0 top-full border-b border-line bg-white shadow-[0_15px_28px_#21163712]">
        <div className={`${wrap} grid animate-enter grid-cols-[1fr_1fr_.85fr] gap-7 py-7`}>
          <div><p className={`${kicker} mb-2`}>Shop by category</p><div className="grid grid-cols-2 gap-x-2">{categories.map((c,i)=><Link to={`/category/${c.id}`} key={c.id} onClick={()=>setMenu('')} className="flex min-h-11 animate-enter items-center rounded-md px-2 text-sm font-semibold hover:bg-lavender hover:text-brand" style={{animationDelay:`${i*25}ms`}}>{c.name}</Link>)}</div></div>
          <div className="animate-enter [animation-delay:75ms]"><p className={`${kicker} mb-2`}>Featured edits</p>{[['Audio & listening','/search?q=headphones'],['Work Essentials','/collections?edit=0'],['New Arrivals','/shop?view=new'],['View the full catalog','/shop']].map(([l,to])=><Link key={l} to={to} onClick={()=>setMenu('')} className="flex min-h-11 items-center gap-2 rounded-md px-2 text-sm font-semibold hover:bg-lavender hover:text-brand">{l}<ArrowUpRight size={14}/></Link>)}</div>
          <Link onClick={()=>setMenu('')} to="/shop?view=offers" className="group relative isolate flex min-h-40 animate-enter items-end overflow-hidden rounded-xl p-4 text-white [animation-delay:140ms]"><Photo src={asset('edit2')} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover"/><span className="absolute inset-0 -z-10 bg-gradient-to-t from-night to-transparent"/><span className="flex items-center gap-2 text-sm font-bold">Explore the offers edit <ArrowUpRight size={16}/></span></Link>
        </div>
      </div>}
    </header>
    {search&&<SearchModal close={()=>setSearch(false)}/>}
    {mobile&&<Modal label="Browse Aurel" close={()=>setMobile(false)} drawer><nav aria-label="Mobile navigation" className="grid divide-y divide-line">{[...navItems,['Wishlist','/wishlist'],['Account','/account'],['Help & FAQ','/help']].map(([name,to])=><Link key={name} to={to} onClick={()=>setMobile(false)} className="flex min-h-12 items-center justify-between text-sm font-bold hover:text-brand">{name}<ArrowRight size={16}/></Link>)}</nav><div className="mt-6"><p className={`${kicker} mb-2`}>Shop by category</p>{categories.map(c=><Link key={c.id} to={`/category/${c.id}`} onClick={()=>setMobile(false)} className="flex min-h-11 items-center text-sm font-semibold hover:text-brand">{c.name}</Link>)}</div></Modal>}
  </>
}

type Suggestion={label:string;to:string;p?:Product}
function SearchModal({close}:{close:()=>void}) {
  const [q,setQ]=useState('')
  const [active,setActive]=useState(-1)
  const [recent,setRecent]=useStored<string[]>('recent-searches',[])
  const navigate=useNavigate()
  const value=q.trim()
  const productItems=products.filter(p=>!value||matches(p,value)).slice(0,value?5:3).map(p=>({label:p.name,to:`/product/${p.id}`,p}))
  const categoryItems=value?categories.filter(c=>c.name.toLowerCase().includes(value.toLowerCase())).slice(0,3).map(c=>({label:c.name,to:`/category/${c.id}`})):[]
  const termItems=[...new Set([...recent,...popular])].slice(0,7).map(label=>({label,to:`/search?q=${encodeURIComponent(label)}`}))
  const groups=value?[['Matching categories',categoryItems],['Products',productItems]] as const:[['Recent & popular searches',termItems],['Trending products',productItems]] as const
  const choices:Suggestion[]=groups.flatMap(([,items])=>items)
  function go(to:string,term=value){if(term)setRecent([term,...recent.filter(r=>r.toLowerCase()!==term.toLowerCase())].slice(0,5));close();navigate(to)}
  function submit(e:FormEvent){e.preventDefault();const choice=choices[active];if(choice)go(choice.to,choice.to.startsWith('/search')?choice.label:value);else go(`/search?q=${encodeURIComponent(value)}`)}
  return <Modal label="Search Aurel" close={close} wide><form onSubmit={submit} className="flex flex-wrap gap-2 sm:flex-nowrap">
    <div className="relative flex-1"><Search aria-hidden size={20} className="absolute top-3.5 left-3 text-muted"/><input autoFocus role="combobox" aria-label="Search products" aria-expanded={choices.length>0} aria-controls="search-suggestions" aria-activedescendant={active>=0?`search-option-${active}`:undefined} autoComplete="off" value={q} onChange={e=>{setQ(e.target.value);setActive(-1)}} onKeyDown={e=>{if(choices.length&&(e.key==='ArrowDown'||e.key==='ArrowUp')){e.preventDefault();const next=e.key==='ArrowDown'?(active+1)%choices.length:active<0?choices.length-1:(active-1+choices.length)%choices.length;setActive(next);document.getElementById(`search-option-${next}`)?.scrollIntoView({block:'nearest'})}}} className={`${input} pr-12 pl-10`} placeholder="Search products, brands and categories"/>{q&&<button type="button" className={`${icon} absolute top-0.5 right-0.5`} aria-label="Clear search" onClick={e=>{const field=e.currentTarget.previousElementSibling as HTMLInputElement;setQ('');setActive(-1);field.focus()}}><X size={17}/></button>}</div>
    <button className={primary}>Search <ArrowRight size={16}/></button>
  </form>
  <div id="search-suggestions" role="listbox" aria-label="Search suggestions">{groups.map(([label,items])=>items.length>0&&<div key={label} role="group" aria-label={label} className="mt-5"><h3 className={`${kicker} mb-1`}>{label}</h3>{items.map((item:Suggestion)=>{const i=choices.indexOf(item);return <button type="button" key={item.to} tabIndex={-1} id={`search-option-${i}`} role="option" aria-selected={active===i} onClick={()=>go(item.to,item.to.startsWith('/search')?item.label:value)} className={`flex min-h-11 w-full items-center gap-3 rounded-lg p-2 text-left text-sm font-semibold hover:bg-lavender ${active===i?'bg-lavender text-brand':''}`}>{item.p?<Photo src={item.p.image} alt="" className="size-10 rounded-md object-cover"/>:<Search size={15} className="text-muted"/>}<span className="flex-1">{item.label}</span>{item.p&&<span className="text-muted">{money(item.p.price)}</span>}<ArrowUpRight size={15}/></button>})}</div>)}</div>
  {value&&!choices.length&&<p className="mt-5 text-sm text-muted" role="status">No matching suggestions. Try another product name or category.</p>}
  </Modal>
}

function Footer() {
  return <footer className="border-t border-line bg-[#faf9fc]"><div className={`${wrap} py-10 sm:py-12`}>
    <div className="grid grid-cols-2 gap-6 md:grid-cols-[1.35fr_1fr_1fr_1fr]"><div className="col-span-2 md:col-span-1"><Wordmark/><p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">A more considered way to shop the things you live, work and explore with.</p><Link to="/collections" className={`${icon} mt-2`} aria-label="Explore the Aurel lookbook"><Camera size={19}/></Link></div>{footerGroups.map(g=><div key={g.label}><h2 className="mb-2 text-sm font-extrabold">{g.label}</h2><ul>{g.links.map(([l,to])=><li key={l}><Link className="inline-flex min-h-11 items-center text-sm text-muted hover:text-brand" to={to}>{l}</Link></li>)}</ul></div>)}</div>
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 text-sm text-muted"><p>© {new Date().getFullYear()} Aurel. Storefront preview.</p><span className="flex items-center gap-2"><CreditCard size={17}/> Demo checkout · no payment collection</span></div>
  </div></footer>
}
export function Layout() {
  const [quick,setQuick]=useState<{product:Product;move?:boolean}|null>(null)
  const location=useLocation()
  const main=useRef<HTMLElement>(null)
  const previous=useRef('')
  useEffect(()=>{
    const hash=location.hash
    if(hash){requestAnimationFrame(()=>document.getElementById(hash.slice(1))?.scrollIntoView());return}
    if(previous.current&&previous.current!==location.key){window.scrollTo(0,0);main.current?.focus({preventScroll:true})}
    previous.current=location.key
  },[location.key,location.hash])
  return <StoreProvider onQuick={(product,move)=>setQuick({product,move})}>
    <a href="#main" className="sr-only z-[100] rounded-md bg-white p-3 text-brand focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Skip to content</a>
    <Header/><main id="main" tabIndex={-1} ref={main} className="min-h-[55vh] focus:outline-none"><Outlet/></main><Footer/>
    {quick&&<Modal label="Quick view" close={()=>setQuick(null)} wide><ProductPanel p={quick.product} move={quick.move} quick close={()=>setQuick(null)}/></Modal>}
  </StoreProvider>
}
