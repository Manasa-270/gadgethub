import { useState } from 'react';
import { Container, Box, Typography, Button, Grid } from '@mui/material';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const sets = [
  ['Featured Picks', 'Explore picks across the GadgetHub catalogue.', ['everyday-smartphone', 'performance-laptop', 'wireless-headphones', 'smartwatch'], 'featured-picks'],
  ['Computing & Creator Gear', 'Tools for work, study and making.', ['action-camera', 'portable-tablet', 'camera-tripod', 'laptop-stand'], 'new-arrivals'],
  ['Everyday Essentials', 'Useful accessories and devices for daily setups.', ['earbuds', 'portable-power-bank', 'compact-keyboard', 'ring-light'], 'everyday-essentials'],
  ["Creator's Studio", 'Cameras, support gear and lighting for a creative setup.', ['mirrorless-camera', 'camera-microphone', 'wireless-microphone', 'studio-light-kit'], 'creator-gear'],
  ['More to Explore', 'A few more products from different categories.', ['everyday-tech-hub', 'usb-charger', 'wireless-mouse', 'gaming-controller'], 'more-to-explore']
];

const cats = [
  ['smartphone.webp', 'Smartphones', 'Phones and accessories', 'mobiles'],
  ['laptop.webp', 'Laptops', 'Study, work and gaming', 'computers'],
  ['headphones.webp', 'Audio', 'Earbuds and headphones', 'audio'],
  ['smartwatch.webp', 'Wearables', 'Watches and fitness bands', 'wearables'],
  ['gaming.webp', 'Gaming', 'Gear for play', 'gaming'],
  ['tablet.webp', 'Tablets', 'Portable productivity', 'tablets'],
  ['camera.webp', 'Cameras', 'Capture every moment', 'camera-creator-gear'],
  ['usb-hub.webp', 'Accessories & Smart Gadgets', 'Useful everyday tech', 'accessories']
];
const brandHighlights = [...new Set(products.map(product => product.brand))].slice(0, 6);

export default function HomePage({ addToCart, wishlist, toggleWishlist, compare = [], toggleCompare }) {
  const [slide, setSlide] = useState(0);
  const slides = [
    ['herobanner.webp', 'Technology for every day', 'Find the right tech for what’s next.', 'Explore a considered mix of everyday electronics, creator gear and useful accessories.', 'Shop Now', '/products'],
    ['workspace.webp', 'Work, study and create', 'Build a setup that works for you.', 'Browse computing essentials and desk accessories in one easy-to-explore catalogue.', 'Explore Computing', '/products?category=computers'],
    ['creator-studio.webp', 'For makers and creators', 'Explore the creator’s toolkit.', 'Find cameras, microphones, tripods and lighting accessories in the creator gear collection.', 'Shop Creator Gear', '/products?category=camera-creator-gear']
  ];

  return <Box className="page-home">
    <Box className="hero-slider" component="section" aria-label="Featured technology collections"><Box className="hero-slide" aria-roledescription="slide" aria-label={slides[slide][1]} style={{ backgroundImage: `linear-gradient(90deg,rgba(16,29,53,.92),rgba(16,29,53,.3)),url('/original/assets/banners/${slides[slide][0]}')` }}><Container className="hero-grid"><Box className="hero-copy" aria-live="polite"><Typography className="eyebrow">{slides[slide][1]}</Typography><Typography variant="h1">{slides[slide][2]}</Typography><Typography>{slides[slide][3]}</Typography><Box className="hero-actions"><Button component={Link} to={slides[slide][5]} variant="contained">{slides[slide][4]} →</Button><Button component={Link} to="/#categories" className="hero-secondary">Browse Categories ↓</Button></Box></Box></Container></Box><Box className="hero-controls"><Button aria-label="Previous featured collection" onClick={() => setSlide((slide + 2) % 3)}>‹</Button><Box aria-label="Choose a featured collection">{[0, 1, 2].map(i => <Button key={i} aria-label={`Show collection ${i + 1}: ${slides[i][1]}`} aria-pressed={i === slide} onClick={() => setSlide(i)} className={i === slide ? 'selected' : ''}>●</Button>)}</Box><Button aria-label="Next featured collection" onClick={() => setSlide((slide + 1) % 3)}>›</Button></Box></Box>
    <Box className="benefits-strip"><Container className="benefits-strip-grid">{[['01', 'Browse by purpose', 'Explore devices for work, study, creativity and everyday use.'], ['02', 'Compare your options', 'Build a shortlist to review products side by side.'], ['03', 'Save for later', 'Keep favourite products together in your wishlist.'], ['04', 'A clear demo checkout', 'Preview the shopping flow without processing payment.']].map(x => <Box component="article" key={x[1]}><span>{x[0]}</span><Box><Typography component="h2">{x[1]}</Typography><Typography>{x[2]}</Typography></Box></Box>)}</Container></Box>
    <Box className="section" id="categories"><Container><Box className="section-heading"><Box><Typography variant="h2">Explore Categories</Typography><Typography>Find the technology that fits your everyday needs.</Typography></Box></Box><Grid container spacing={2}>{cats.map(c => <Grid item xs={6} sm={4} md={3} key={c[1]}><Box component={Link} to={`/products?category=${c[3]}`} className="category-card"><img src={`/original/assets/products/${c[0]}`} alt={c[1]} /><Box><strong>{c[1]}</strong><small>{c[2]}</small></Box></Box></Grid>)}</Grid></Container></Box>
    <Box className="setup-finder-section" id="setup-finder"><Container className="setup-finder"><Box className="setup-finder-icon" aria-hidden="true">✦</Box><Box className="setup-finder-copy"><Typography className="eyebrow">A GadgetHub original</Typography><Typography variant="h2">Build your setup, one smart pick at a time.</Typography><Typography>Tell us what you’re shopping for, then shortlist up to three options side-by-side. A calmer way to choose your next upgrade.</Typography></Box><Button component={Link} to="/products" variant="contained">Find your gear <span aria-hidden="true">→</span></Button></Container></Box>
    {sets.slice(0, 3).map(([title, desc, ids, id], n) => <Box className={`section ${n % 2 ? '' : 'section-soft'}`} id={id} key={id}>{n === 0 && <span id="deals" className="anchor-alias" aria-hidden="true"/>}<Container><Box className="section-heading"><Box><Typography variant="h2">{title}</Typography><Typography>{desc}</Typography></Box><Button component={Link} to="/products">View all products →</Button></Box><Grid container spacing={3}>{ids.map(productId => { const p = products.find(x => x.id === productId); return <Grid item xs={12} sm={6} md={3} key={productId}><ProductCard product={p} onAdd={addToCart} onWishlist={toggleWishlist} wishlisted={wishlist.some(x => x.id === productId)} onCompare={toggleCompare} compared={compare.some(x => x.id === productId)} /></Grid>; })}</Grid></Container></Box>)}
    <Box className="section home-brands" id="brands"><Container><Box className="section-heading"><Box><Typography className="eyebrow eyebrow-dark">Find your favourites</Typography><Typography variant="h2">Explore by Brand</Typography><Typography>Browse the brands represented in our catalogue.</Typography></Box></Box><Box className="brand-showcase-grid">{brandHighlights.map(brand => <Link key={brand} to={`/products?brand=${encodeURIComponent(brand)}`} className="brand-showcase-card"><span className="brand-showcase-name">{brand}</span><span className="brand-showcase-cta">Explore products <span aria-hidden="true">→</span></span></Link>)}</Box></Container></Box>
    <Box className="section"><Container><Box className="promo-band"><Box><Typography className="eyebrow">Choose with confidence</Typography><Typography variant="h2">Explore with the details that matter to you.</Typography><Typography>Browse by product type, compare the available details and build a shortlist for your next setup.</Typography></Box><Button component={Link} to="/products?category=camera-creator-gear" variant="contained">Explore Creator Gear</Button></Box></Container></Box>
  </Box>;
}
