import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BadgeCheck, Headphones, Mail, RotateCcw, ShieldCheck, Sparkles, Star, Truck } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { asset, categories, collections, products } from '../data'
import { ProductCard, ProductRail, SectionHeading, TextLink } from './cards'
import { icon, input, kicker, outline, Photo, primary, title, wrap } from './store'

const slides=[
  {tag:'THE AUREL EDIT  /  01', first:'Discover More.', second:'Experience Better.', copy:'Thoughtfully selected products for the way you live, work and explore.', image:asset('hero'), imageLabel:'Studio Wireless Headphones', imageSub:'THE SOUND EDIT', target:'/product/studio-headphones', bg:'#f6f4ff'},
  {tag:'THE AUREL EDIT  /  02', first:'Make Room.', second:'Live Beautifully.', copy:'Considered objects and quiet comforts to make your space feel more like you.', image:asset('edit1'), imageLabel:'Everyday Comfort', imageSub:'THE HOME EDIT', target:'/category/home-living', bg:'#f8f3ea'},
  {tag:'THE AUREL EDIT  /  03', first:'Pack Light.', second:'Go Further.', copy:'Find dependable favourites for the commute, the weekend and wherever comes next.', image:asset('edit3'), imageLabel:'The Travel Edit', imageSub:'THE TRAVEL EDIT', target:'/collections?edit=3', bg:'#f0f3ed'},
]
const benefits=[
  {Icon:ShieldCheck,name:'Secure Payments',copy:'Shop with confidence'},
  {Icon:Truck,name:'Fast Delivery',copy:'Straight to your doorstep'},
  {Icon:RotateCcw,name:'Easy Returns',copy:'Hassle-free returns'},
  {Icon:BadgeCheck,name:'Verified Products',copy:'Quality you can trust'},
  {Icon:Headphones,name:'Dedicated Support',copy:'Here when you need us'},
]
const reviews=[
  {name:'Mira S.',text:'The headphones have just the right amount of detail, and I can comfortably wear them through an afternoon of work.',item:'Studio Wireless Headphones'},
  {name:'Dev A.',text:'The lamp makes my desk feel a little warmer without taking up much space. It’s the first thing I switch on after work.',item:'Luma Ambient Table Lamp'},
  {name:'Anika R.',text:'I take the Terrain bottle on my morning walks. The size fits my tote, and the green looks even better in daylight.',item:'Terrain Insulated Bottle'},
]
const sectionSpace='py-12 sm:py-16 lg:py-[76px]'

export function Home() {
  const [index,setIndex]=useState(0)
  const slide=slides[index]
  const [review,setReview]=useState(0)
  const reduced=useReducedMotion()
  return <>
    <section aria-label="The Aurel Edit" style={{backgroundColor:slide.bg}} className="overflow-hidden transition-colors duration-500">
      <div className={`${wrap} relative grid gap-7 pt-8 pb-6 sm:pt-11 sm:pb-8 lg:grid-cols-[.93fr_1.07fr] lg:items-center lg:gap-8 lg:pt-[32px] lg:pb-[32px]`}>
        <div key={slide.tag} className="max-w-[600px] lg:py-9">
          <div className="mb-5 inline-flex animate-enter items-center gap-2 rounded-full border border-[#ded9fa] bg-white/60 px-3 py-1.5 text-xs font-bold tracking-[.13em] text-[#5146bc] sm:mb-6"><Sparkles size={14}/> {slide.tag}</div>
          <h1 className="font-display text-[clamp(2.45rem,6.5vw,5.2rem)] leading-[1.025] font-extrabold tracking-[-.072em] text-[#1d1927] lg:text-[clamp(3rem,5.5vw,5.2rem)]">
            <span className="block">{slide.first.split(' ').map((word,i)=><span key={word} className="inline-block animate-enter" style={{animationDelay:`${i*65}ms`}}>{word}{i===0&&'\u00a0'}</span>)}</span>
            <span className="block text-[#5e51da]">{slide.second.split(' ').map((word,i)=><span key={word} className="inline-block animate-enter" style={{animationDelay:`${110+i*65}ms`}}>{word}{i===0&&'\u00a0'}</span>)}</span>
          </h1>
          <p className="mt-5 max-w-sm animate-enter text-base leading-[1.65] text-[#585467] [animation-delay:200ms] sm:text-[17px]">{slide.copy}</p>
          <div className="mt-6 flex animate-enter flex-wrap items-center gap-2.5 [animation-delay:260ms] sm:mt-7 sm:gap-3">
            <Link className={`${primary} group`} to="/collections">Explore Collection <ArrowRight size={17} className="transition group-hover:translate-x-1"/></Link>
            <a className={`${outline} border-[#ded9ed] bg-white/65`} href="#categories">Discover More <ArrowDown size={16}/></a>
          </div>
        </div>
        <div className="relative">
          <div key={slide.image} className="relative isolate aspect-[1.42] animate-reveal overflow-hidden rounded-[20px] bg-[#d7d0ef] sm:aspect-[1.55] lg:h-[clamp(375px,30.5vw,442px)] lg:w-full">
            <Photo src={slide.image} alt={slide.imageLabel} eager className="absolute inset-0 h-full w-full object-cover"/>
            <span className="absolute top-4 left-4 rounded-full border border-white/65 bg-white/75 px-3 py-1.5 text-xs font-bold tracking-wider text-night backdrop-blur-sm sm:top-5 sm:left-5">{slide.imageSub}</span>
            <Link to={slide.target} className="group absolute right-3 bottom-3 inline-flex min-h-11 max-w-[calc(100%-24px)] items-center gap-2 rounded-lg bg-white/95 px-3 text-sm font-bold text-night hover:text-brand sm:right-5 sm:bottom-5 sm:px-4">{slide.imageLabel}<ArrowUpRight size={16} className="shrink-0 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"/></Link>
          </div>
        </div>
        <div className="-mt-4 flex items-center gap-0.5 lg:absolute lg:bottom-[20px] lg:left-[calc(5.25%-9px)] lg:mt-0" aria-label="Featured slides">
          {slides.map((s,i)=><button key={s.tag} aria-label={`Show slide ${i+1}: ${s.first}`} aria-pressed={i===index} onClick={()=>setIndex(i)} className="flex h-11 min-w-11 items-center justify-center rounded-full"><span className={`h-1.5 rounded-full transition-all ${i===index?'w-7 bg-brand':'w-2 bg-[#aca6bc] hover:bg-brand'}`}/></button>)}
          <span className="ml-2 text-xs font-semibold tracking-widest text-muted">0{index+1} / 0{slides.length}</span>
        </div>
      </div>
    </section>
    <section aria-label="The Aurel promise" className="border-b border-line">
      <div className={`${wrap} grid grid-cols-2 gap-x-4 gap-y-5 py-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:py-0`}>
        {benefits.map(({Icon,name,copy},i)=><div key={name} style={{animationDelay:`${80+i*55}ms`}} className={`group flex animate-enter items-center gap-2.5 lg:min-h-[91px] lg:gap-3 lg:px-4 xl:px-5 ${i!==0?'lg:border-l lg:border-line':'lg:pl-0'}`}>
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-lavender text-brand sm:size-10"><Icon size={19} className="transition group-hover:-translate-y-0.5"/></span>
          <div><p className="text-sm leading-tight font-bold">{name}</p><p className="mt-1 text-sm leading-snug text-muted">{copy}</p></div>
        </div>)}
      </div>
    </section>
    <section id="categories" className={`${wrap} py-12 sm:py-14 lg:pt-[53px] lg:pb-[76px]`}>
      <SectionHeading tag="Find your favourites" heading="Explore Every Possibility." copy="Everything you love, all in one place." action={<TextLink to="/categories">View all categories</TextLink>}/>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
        {categories.map((cat,i)=><Link key={cat.id} to={`/category/${cat.id}`} className={`group relative isolate flex min-h-[170px] flex-col justify-end overflow-hidden rounded-xl bg-soft transition duration-300 hover:-translate-y-1 sm:min-h-[210px] ${i>3?'lg:min-h-[190px]':'lg:min-h-[235px]'}`}>
          <Photo src={cat.image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-700 group-hover:scale-105"/>
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#161221]/85 via-[#161221]/28 to-transparent"/>
          <div className="flex items-end justify-between gap-1.5 p-3 text-white sm:gap-2 sm:p-4"><div><h3 className="text-base leading-tight font-extrabold sm:text-xl">{cat.name}</h3><p className="mt-1 text-sm leading-snug">{cat.description}</p></div><span className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-night transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:size-8"><ArrowUpRight size={16}/></span></div>
        </Link>)}
      </div>
    </section>
    <div className="bg-soft"><div className={`${wrap} ${sectionSpace}`}><ProductRail tag="Most wanted" heading="Trending Right Now." items={products.slice(0,7)}/></div></div>
    <section className={`${wrap} ${sectionSpace}`}>
      <div className="relative isolate grid overflow-hidden rounded-[22px] bg-[#eeeaff] md:grid-cols-2">
        <div className="flex flex-col items-start justify-center px-6 py-10 sm:px-11 sm:py-14"><p className={kicker}>The Aurel offers edit</p><h2 className={`${title} mt-3`}>Good Things.<br/>Better Prices.</h2><p className="mt-4 max-w-sm text-base leading-relaxed text-muted">Find a better price on some of our favourite everyday upgrades.</p><Link to="/shop?view=offers" className={`${primary} mt-6`}>Explore Offers <ArrowRight size={17}/></Link></div>
        <Photo src={asset('edit2')} alt="Speaker and headphones in a lavender studio" className="h-full min-h-[210px] w-full object-cover md:max-h-[400px]"/>
      </div>
    </section>
    <section className={`${wrap} pb-14 sm:pb-20`}>
      <SectionHeading tag="Just in" heading="Fresh Finds. Just Arrived." copy="Meet the newest additions to the Aurel edit." action={<TextLink to="/shop?view=new">View all arrivals</TextLink>}/>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{products.filter(p=>p.fresh).map((p,i)=><motion.div key={p.id} initial={false} whileInView={reduced?undefined:{y:[8,0]}} viewport={{once:true}} transition={{duration:.45,delay:i*.055}}><ProductCard p={p}/></motion.div>)}</div>
    </section>
    <section className="bg-soft"><div className={`${wrap} ${sectionSpace}`}><SectionHeading tag="The curated edit" heading="Better Together." copy="Collections for the things you do every day." action={<TextLink to="/collections">Explore all collections</TextLink>}/><CollectionGrid/></div></section>
    <div className={`${wrap} ${sectionSpace}`}><ProductRail tag="Worth coming back for" heading="Customer Favourites." items={products.filter(p=>p.best)} feature/></div>
    <section className="bg-night text-white"><div className={`${wrap} grid items-center gap-7 py-12 md:grid-cols-2 md:gap-12 md:py-16`}><Photo src={asset('edit5')} alt="Person in linen arranging hand-finished stoneware" className="aspect-[1.5] w-full rounded-2xl object-cover"/><div><p className={`${kicker} text-[#d0cbff]`}>The Aurel philosophy</p><h2 className={`${title} mt-3`}>Shopping Should Feel Extraordinary.</h2><p className="mt-4 max-w-md text-base leading-relaxed text-[#e5e0ef]">We look for products that do their job beautifully. Then we bring them together in one place, so it’s easier to find the things you’ll use and love for a long time.</p><Link className={`${outline} mt-6`} to="/about">Our story <ArrowUpRight size={16}/></Link></div></div></section>
    <section className={`${wrap} ${sectionSpace}`}><SectionHeading tag="Community notes · Sample reviews" heading="Good Things Get Shared."/>
      <div className="rounded-2xl border border-line bg-soft p-6 sm:p-9"><div className="flex flex-wrap items-center justify-between gap-3"><div aria-label="5 out of 5 stars" className="flex gap-1 text-[#a35c12]">{Array.from({length:5},(_,i)=><Star key={i} size={17} fill="currentColor"/>)}</div><div className="flex gap-2"><button className={`${icon} border border-line bg-white`} aria-label="Previous sample review" onClick={()=>setReview((review+reviews.length-1)%reviews.length)}><ArrowLeft size={16}/></button><button className={`${icon} border border-line bg-white`} aria-label="Next sample review" onClick={()=>setReview((review+1)%reviews.length)}><ArrowRight size={16}/></button></div></div>
      <div key={review} className="animate-enter" aria-live="polite"><blockquote className="mt-3 max-w-3xl font-display text-xl leading-relaxed font-bold sm:text-2xl">“{reviews[review].text}”</blockquote><p className="mt-5 text-sm font-bold">{reviews[review].name} <span className="font-normal text-muted">· {reviews[review].item}</span></p></div></div>
    </section>
    <Newsletter/>
  </>
}

export function CollectionGrid() {
  return <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">{collections.map((c,i)=><Link to={`/collections?edit=${i}`} key={c.name} className={`group relative isolate flex min-h-56 items-end overflow-hidden rounded-xl text-white ${i===0?'lg:col-span-2':''}`}>
    <Photo src={c.image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-700 group-hover:scale-105"/>
    <span className="absolute inset-0 -z-10 bg-gradient-to-t from-[#17121e]/90 via-[#17121e]/35 to-transparent"/>
    <span className="flex w-full items-end justify-between gap-3 p-5"><span><strong className="block font-display text-2xl font-extrabold">{c.name}</strong><span className="mt-1 block text-sm">{c.copy}</span></span><ArrowUpRight size={20} className="shrink-0 transition group-hover:-translate-y-1 group-hover:translate-x-1"/></span>
  </Link>)}</div>
}

function Newsletter() {
  const [email,setEmail]=useState('')
  const [status,setStatus]=useState('')
  function submit(e:FormEvent){e.preventDefault();setStatus(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())?'Preview signup received. No email was sent or saved.':'Enter a valid email address to continue.')}
  return <section className="border-t border-[#e6e0ff] bg-[#f2efff]"><div className={`${wrap} grid items-center gap-6 py-10 md:grid-cols-2 md:py-14`}><div><span className="mb-3 inline-grid size-11 place-items-center rounded-full bg-white text-brand"><Mail size={20}/></span><h2 className="font-display text-3xl font-extrabold tracking-tight">Stay Ahead of the Discoveries.</h2><p className="mt-2 text-sm text-muted">Get the latest collections, exclusive offers and curated inspiration.</p></div><form noValidate onSubmit={submit}><label className="sr-only" htmlFor="newsletter-email">Email address</label><div className="flex flex-wrap gap-2 sm:flex-nowrap"><input id="newsletter-email" type="email" autoComplete="email" value={email} onChange={e=>{setEmail(e.target.value);setStatus('')}} className={input} placeholder="Your email address" aria-describedby="newsletter-status" aria-invalid={status.startsWith('Enter')}/><button className={`${primary} shrink-0`}>Subscribe <ArrowRight size={16}/></button></div><p id="newsletter-status" role="status" className={`mt-2 text-sm ${status.startsWith('Enter')?'text-red-700':status?'text-success':'text-muted'}`}>{status||'Demo signup · no emails are sent.'}</p></form></div></section>
}
