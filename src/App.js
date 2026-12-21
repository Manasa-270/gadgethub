import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProductsPage from './pages/ProductsPage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import ContentPage from './pages/ContentPage';
import FormPage from './pages/FormPage';
import ContactPage from './pages/ContactPage';
import CheckoutPage from './pages/CheckoutPage';
import ComparePage from './pages/ComparePage';
import NotFoundPage from './pages/NotFoundPage';
import { products, researchedProductIds } from './data/products';
import { useState } from 'react';
import { Snackbar, Alert } from '@mui/material';

const researchedIds = new Set(researchedProductIds);
const researchedProductsById = new Map(products.filter(product => researchedIds.has(product.id)).map(product => [product.id, product]));
const refreshResearchedItem = item => {
 const current = researchedProductsById.get(item.id);
 return current ? {...item,...current} : item;
};

function loadDemoOrders(){
 try{
  const saved=JSON.parse(localStorage.getItem('gadgethubOrdersReact')||'[]');
  const safe=saved.map(order=>({...order,details:{payment:order.details?.payment||'demo'}}));
  if(JSON.stringify(saved)!==JSON.stringify(safe))localStorage.setItem('gadgethubOrdersReact',JSON.stringify(safe));
  return safe;
 }catch{return []}
}

export default function App(){
 const [cart,setCart]=useState(()=>{try{const saved=JSON.parse(localStorage.getItem('gadgethubCartReact')||'[]');return saved.map(item=>({...refreshResearchedItem(item),quantity:item.quantity||1}));}catch{return []}});
 const [wishlist,setWishlist]=useState(()=>{try{return JSON.parse(localStorage.getItem('gadgethubWishlistReact')||'[]').map(refreshResearchedItem)}catch{return []}});
 const [compare,setCompare]=useState(()=>{try{const saved=JSON.parse(localStorage.getItem('gadgethubCompareReact')||'[]');return Array.isArray(saved)?saved.slice(0,3).map(refreshResearchedItem):[]}catch{return []}});
 const [orders,setOrders]=useState(loadDemoOrders);
 const [notice,setNotice]=useState('');
 const saveCart=(next)=>{setCart(next);localStorage.setItem('gadgethubCartReact',JSON.stringify(next));};
 const addToCart=(product,quantity=1)=>{const found=cart.find(item=>item.id===product.id);saveCart(found?cart.map(item=>item.id===product.id?{...refreshResearchedItem(item),...product,quantity:item.quantity+quantity}:item):[...cart,{...product,quantity}]);setNotice(`${product.name} added to cart`);};
 const updateQuantity=(id,quantity)=>saveCart(quantity<1?cart.filter(item=>item.id!==id):cart.map(item=>item.id===id?{...item,quantity}:item));
 const clearCart=()=>saveCart([]);
 const toggleWishlist=(product)=>{const next=wishlist.some(item=>item.id===product.id)?wishlist.filter(item=>item.id!==product.id):[...wishlist,product];setWishlist(next);localStorage.setItem('gadgethubWishlistReact',JSON.stringify(next));setNotice(`${product.name} ${next.some(item=>item.id===product.id)?'saved to':'removed from'} wishlist`);};
 const toggleCompare=(product)=>{const exists=compare.some(item=>item.id===product.id);if(!exists&&compare.length>=3){setNotice('Compare up to 3 products at a time');return;}const next=exists?compare.filter(item=>item.id!==product.id):[...compare,product];setCompare(next);localStorage.setItem('gadgethubCompareReact',JSON.stringify(next));setNotice(`${product.name} ${exists?'removed from':'added to'} comparison`);};
 const completeOrder=({payment})=>{const hasUnknownPrice=cart.some(item=>!Number.isFinite(item.price));const order={id:`GH-${Date.now().toString().slice(-8)}`,createdAt:new Date().toISOString(),status:'Demo order confirmed',items:cart.map(({id,name,price,quantity})=>({id,name,price,quantity})),details:{payment},total:hasUnknownPrice?null:cart.reduce((s,item)=>s+item.price*item.quantity,0)+99};const next=[...orders,order];setOrders(next);localStorage.setItem('gadgethubOrdersReact',JSON.stringify(next));clearCart();return order;};
 return <><Routes><Route element={<Layout cartCount={cart.reduce((n,x)=>n+x.quantity,0)} wishlistCount={wishlist.length} compareCount={compare.length}/> }>
  <Route path="/" element={<HomePage addToCart={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist} compare={compare} toggleCompare={toggleCompare}/>}/>
  <Route path="/about" element={<AboutPage/>}/>
  <Route path="/products" element={<ProductsPage addToCart={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist} compare={compare} toggleCompare={toggleCompare}/>}/>
  <Route path="/product/:id" element={<ProductPage addToCart={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist} compare={compare} toggleCompare={toggleCompare}/>}/>
  <Route path="/compare" element={<ComparePage products={compare} onRemove={toggleCompare} onClear={()=>{setCompare([]);localStorage.removeItem('gadgethubCompareReact')}}/>}/>
  <Route path="/cart" element={<CartPage cart={cart} updateQuantity={updateQuantity} clearCart={clearCart}/>}/>
  <Route path="/checkout" element={<CheckoutPage cart={cart} onSubmit={completeOrder}/>}/>
  <Route path="/contact" element={<ContactPage/>}/>
  <Route path="/login" element={<FormPage auth="login" title="Welcome Back" description="Frontend-only sign-in demonstration. Credentials are not checked, transmitted or saved." fields={['Email address','Password']}/>}/>
  <Route path="/signup" element={<FormPage auth="signup" title="Create Your Account" description="Create a temporary demo session. No real account is created and passwords are never saved." fields={['Full name','Email address','Mobile number','Password','Confirm password']}/>}/>
  <Route path="/forgot-password" element={<FormPage auth="forgot" title="Reset Your Password" description="Password recovery is a visual demonstration. No email will be sent." fields={['Email address']}/>}/>
  <Route path="/faq" element={<ContentPage title="Frequently Asked Questions" description="Answers to common GadgetHub demonstration questions." sections={[["Is GadgetHub a live shopping website?","No. GadgetHub is an educational frontend prototype demonstrating the structure of an electronics shopping website."],["Can I place a real order?","No real orders or payments are processed."],["Are the product prices real?","Product names, details and prices are illustrative demonstration content."]]}/>}/>
  <Route path="/terms" element={<ContentPage title="Terms & Conditions" description="These terms describe use of the GadgetHub frontend demonstration. GadgetHub is a portfolio/demo interface, not a live store." sections={[["1. Demonstration only","GadgetHub is provided to demonstrate an electronics-shopping experience. It is not a live retailer and does not accept real orders."],["2. Products and prices","Product names, descriptions, specifications, stock indicators, ratings, prices and promotions are sample content. They may be incomplete or inaccurate and are not offers to sell goods."],["3. Accounts and forms","Login, signup, password recovery and contact forms are demonstrations. They do not create verified accounts, send email, or contact a support team. Do not enter real credentials or sensitive personal information."],["4. Cart and checkout","Cart totals and checkout are simulations. No payment is submitted, no delivery is arranged, and no purchase contract is created. Card and UPI fields accept demo input only."],["5. Demo orders and browser storage","A demo checkout stores a simulated order summary in this browser, including a reference, selected products, quantities, total, date and payment type. Cart, wishlist and demo order data can be removed by clearing this site's browser storage."],["6. Availability, warranty and returns","Any availability, warranty, delivery or return information is illustrative. Refer to a real seller and manufacturer for applicable terms before making a purchase."],["7. Acceptable use","Use the demonstration lawfully. Do not attempt to disrupt the site or misuse its content or functionality."],["8. Intellectual property and updates","GadgetHub branding, interface and included project assets are demonstration materials. These terms may be revised as the prototype changes."],["9. Contact","The Contact Us page is a local form demonstration; submissions are not transmitted. These terms are informational and are not legal advice."]]}/>}/>
  <Route path="/privacy" element={<ContentPage title="Privacy Policy" description="This policy explains what the GadgetHub frontend demo stores in this browser and what it does not collect or transmit." sections={[["1. No backend or transmission","GadgetHub is a frontend-only demonstration. It has no application server or customer database. Form entries are handled in the page for validation/demo feedback and are not sent to a business or third party."],["2. Information you should not enter","Do not use real passwords, payment card numbers, CVV codes, UPI credentials, or sensitive personal information. Login, signup, recovery and contact forms do not provide real authentication, email delivery or support."],["3. Browser storage","This browser's LocalStorage is used to remember the demo cart, wishlist and simulated order history. A saved demo order contains an order reference, date, product names/IDs, quantities, total and payment method label only. Checkout address, contact fields, UPI ID, card number, expiry and CVV are not included in the saved order."],["4. Purpose and retention","LocalStorage data is used only to keep the demo shopping experience between page visits. It remains in this browser until you clear the site's storage or browser data. You can clear cart and wishlist within the demo where those controls are provided."],["5. Cookies and analytics","The GadgetHub application does not intentionally set analytics or advertising cookies. Your browser, development environment or hosting provider may have its own technical logs outside this frontend's control."],["6. Product links and assets","Product content and images are included for demonstration. Following a link away from GadgetHub is subject to the destination site's own privacy practices."],["7. Policy changes","This policy describes the current frontend demo behavior and should be reviewed if the project is connected to a backend or prepared for commercial use."]]}/>}/>
  <Route path="/orders" element={<ContentPage title="Demo Order History" orders={orders} paragraphs={orders.length?[]:['Completed demo orders would appear here. No real orders or payments are processed.']}/>}/>
  <Route path="/wishlist" element={<ProductsPage title="Your Wishlist" productsOverride={wishlist} addToCart={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist} compare={compare} toggleCompare={toggleCompare}/>}/>
  <Route path="*" element={<NotFoundPage/>}/>
 </Route></Routes><Snackbar open={!!notice} autoHideDuration={2500} onClose={()=>setNotice('')}><Alert severity="success" onClose={()=>setNotice('')}>{notice}</Alert></Snackbar></>;
}
