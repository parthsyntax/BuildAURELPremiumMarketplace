export const asset = (name: string) => `/aurel/${name}.webp`
export const money = (price: number) => `₹${price.toLocaleString('en-IN')}`

export const categories = [
  ['Electronics', 'electronics', 'Smarter tech, better days.'],
  ['Fashion', 'fashion', 'Style that moves with you.'],
  ['Home & Living', 'home-living', 'Make room for better living.'],
  ['Beauty', 'beauty', 'Rituals worth slowing down for.'],
  ['Accessories', 'accessories', 'The details make it.'],
  ['Sports & Fitness', 'sports-fitness', 'Find your next gear.'],
  ['Lifestyle', 'lifestyle', 'Little upgrades, every day.'],
  ['Books & Stationery', 'books-stationery', 'Space for your best ideas.'],
].map(([name,id,description], i) => ({name,id,description,image:asset(`cat${i}`)}))

export const collections = [
  {name:'Work Essentials', copy:'Small upgrades for more focused days.', cats:['electronics','books-stationery'], image:asset('edit0')},
  {name:'Everyday Comfort', copy:'Easy pieces to make yourself at home.', cats:['home-living','fashion'], image:asset('edit1')},
  {name:'Smart Living', copy:'Thoughtful tech that fits right in.', cats:['electronics','accessories'], image:asset('edit2')},
  {name:'The Travel Edit', copy:'Pack well and go a little further.', cats:['fashion','accessories','lifestyle'], image:asset('edit3')},
  {name:'Minimal Lifestyle', copy:'Less clutter, more of what matters.', cats:['beauty','home-living','lifestyle'], image:asset('edit4')},
]

export type Product = {
  id:string; name:string; category:string; brand:string; price:number; original:number; rating:number; reviewCount:number;
  image:string; alt:string; color:string; variants:string[]; description:string; fresh?:boolean; best?:boolean; available:boolean
}
const make = (id:string,name:string,cat:number,brand:string,price:number,original:number,rating:number,reviewCount:number,img:string,color:string,description:string,opts:{alt?:string;variants?:string[];fresh?:boolean;best?:boolean;available?:boolean}={}):Product => ({
  id,name,category:categories[cat].id,brand,price,original,rating,reviewCount,image:asset(img),alt:asset(opts.alt ?? img),color,variants:opts.variants ?? [color],description,fresh:opts.fresh,best:opts.best,available:opts.available ?? true
})
export const products = [
  make('studio-headphones','Studio Wireless Headphones',0,'Forma Audio',6499,7999,4.9,128,'prod0','Lavender','Rich, balanced sound in a lightweight over-ear design. Cushioned ear cups and a foldable frame make these headphones a daily companion.',{alt:'hero',variants:['Lavender','Charcoal'],best:true}),
  make('stride-sneaker','Stride Everyday Sneakers',1,'Fieldwork',3499,4499,4.8,96,'prod1','Sage','A breathable everyday sneaker with a cushioned sole and a fresh, pared-back profile.',{alt:'cat1',variants:['UK 5','UK 6','UK 7','UK 8','UK 9','UK 10'],best:true}),
  make('luma-lamp','Luma Ambient Table Lamp',2,'Still House',2899,3299,4.8,72,'prod2','Sand','A softly glowing decorative lamp with a curved shade and a compact base for shelves, desks and nightstands.',{best:true}),
  make('axis-watch','Axis Active Smartwatch',0,'Forma Audio',5499,6999,4.7,109,'prod3','Charcoal','An understated smartwatch with everyday activity tracking, a clear round display and a comfortable woven strap.',{best:true}),
  make('daylight-tote','Daylight Canvas Tote',4,'Fieldwork',1499,1499,4.6,34,'prod4','Cream','A roomy canvas carryall for the market, the office and everything in between.',{fresh:true}),
  make('terrain-bottle','Terrain Insulated Bottle',6,'Fieldwork',1199,1499,4.9,53,'prod5','Forest','A double-wall insulated bottle that goes from morning commute to weekend walks.',{alt:'cat6',fresh:true,best:true}),
  make('daily-ritual','Daily Ritual Skincare Duo',3,'Morrow',2199,2499,4.8,48,'prod6','Rose','A simple two-piece set for a more considered daily skincare routine.',{alt:'cat3',fresh:true}),
  make('gallery-frame','Gallery Oak Frame',2,'Still House',1599,1599,4.6,21,'prod7','Sand','A light oak frame with an understated silhouette, ready for your favourite small print.',{fresh:true}),
  make('frame-camera','Frame Compact Camera',0,'Forma Audio',18999,21999,4.8,38,'cat0','Silver','A compact digital camera with tactile controls and a lightweight body for everyday photographs.'),
  make('haven-chair','Haven Bouclé Lounge Chair',2,'Still House',16999,18999,4.9,24,'cat2','Cream','Softly textured upholstery and a sculptural shape for your favourite reading corner.'),
  make('linea-bag','Linea Crossbody Bag',4,'Fieldwork',2799,3199,4.7,59,'cat4','Charcoal','A structured crossbody with an adjustable strap and a clean, compact silhouette.'),
  make('grounded-kit','Grounded Movement Set',5,'Fieldwork',3299,3799,4.7,32,'cat5','Forest','A home movement kit with a compact kettlebell and a roll-up exercise mat.'),
  make('folio-notebook','Folio Notebook Set',7,'Morrow',799,999,4.8,41,'cat7','Sand','Three hardcover notebooks in muted tones for planning, writing and sketching.'),
]
export const categoryName = (id:string) => categories.find(c=>c.id===id)?.name ?? 'All products'
export const popular = ['Headphones','Sneakers','Skincare','Home & Living']
export const matches = (p:Product,q:string) => q.toLowerCase().trim().split(/\s+/).every(t=>`${p.name} ${p.brand} ${categoryName(p.category)} ${p.description} ${p.color}`.toLowerCase().includes(t))
