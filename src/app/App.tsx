import { MotionConfig } from 'motion/react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { Catalog, Collections, ProductPage } from './Catalog'
import { Home } from './Home'
import { About, Account, CategoryIndex, Contact, Help, NotFound, Privacy, Terms } from './Info'
import { Layout } from './Layout'
import { Cart, Checkout, Orders, Wishlist } from './Shopping'

const router=createBrowserRouter([{path:'/',Component:Layout,children:[
  {index:true,Component:Home},
  {path:'shop',Component:Catalog},
  {path:'categories',Component:CategoryIndex},
  {path:'category/:id',Component:Catalog},
  {path:'collections',Component:Collections},
  {path:'product/:id',Component:ProductPage},
  {path:'search',Component:Catalog},
  {path:'wishlist',Component:Wishlist},
  {path:'cart',Component:Cart},
  {path:'checkout',Component:Checkout},
  {path:'account',Component:Account},
  {path:'orders',Component:Orders},
  {path:'orders/:id',Component:Orders},
  {path:'about',Component:About},
  {path:'contact',Component:Contact},
  {path:'help',Component:Help},
  {path:'privacy',Component:Privacy},
  {path:'terms',Component:Terms},
  {path:'*',Component:NotFound},
]}])

export default function App() {return <MotionConfig reducedMotion="user"><RouterProvider router={router}/></MotionConfig>}
