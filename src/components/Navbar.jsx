import { useState } from 'react';
import { AppBar, Badge, Box, Button, Divider, Drawer, IconButton, List, ListItemButton, ListItemText, Menu, MenuItem, TextField, Toolbar, Typography } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { products } from '../data/products';

const categoryLabels = { mobiles: 'Mobiles', computers: 'Computers', tablets: 'Tablets', audio: 'Audio', 'power-charging': 'Power & Charging', wearables: 'Wearables', gaming: 'Gaming', 'camera-creator-gear': 'Camera & Creator Gear', accessories: 'Accessories' };
const categoryOptions = [...new Set(products.map(product => product.category))].map(value => ({ value, label: categoryLabels[value] || value }));
const homeSections = [['categories', 'Explore categories'], ['shop-by', 'Shop by budget or purpose'], ['setup-finder', 'Build your setup'], ['featured-picks', 'Featured picks'], ['new-arrivals', 'Computing & creator gear'], ['everyday-essentials', 'Everyday essentials'], ['brands', 'Explore by brand']];
export default function Navbar({ cartCount = 0, wishlistCount = 0, compareCount = 0 }) {
  const [open, setOpen] = useState(false);
  const [categoryAnchor, setCategoryAnchor] = useState(null);
  const [exploreAnchor, setExploreAnchor] = useState(null);
  const [accountAnchor, setAccountAnchor] = useState(null);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const submitSearch = event => {
    event.preventDefault();
    const value = query.trim();
    if (!value) return;
    setOpen(false);
    navigate(`/products?q=${encodeURIComponent(value)}`);
  };
  const goToCategory = category => {
    setCategoryAnchor(null);
    setOpen(false);
    navigate(`/products?category=${encodeURIComponent(category)}`);
  };
  const searchField = mobile => <Box component="form" onSubmit={submitSearch} className={`header-search ${mobile ? 'header-search-mobile' : ''}`} role="search">
    <TextField fullWidth size="small" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search products and categories" inputProps={{ 'aria-label': 'Search products' }} />
    {query && <IconButton type="button" className="search-clear" onClick={() => setQuery('')} aria-label="Clear search"><ClearIcon fontSize="small" /></IconButton>}
    <IconButton type="submit" className="search-submit" aria-label="Search"><SearchIcon /></IconButton>
  </Box>;

  return <>
    <AppBar position="sticky" elevation={0} className="site-header">
      <Box className="header-container">
        <Toolbar className="nav-toolbar">
          <Box component={Link} to="/" className="brand" aria-label="GadgetHub home"><Box><Typography className="brand-name">GadgetHub</Typography><Typography className="brand-tag">Discover Smart. Choose Better.</Typography></Box></Box>
          {searchField(false)}
          <Box className="header-tools">
            <IconButton onClick={event => setAccountAnchor(event.currentTarget)} aria-label="Open account menu"><AccountCircleOutlinedIcon /></IconButton>
            <IconButton component={Link} to="/wishlist" aria-label={`Wishlist${wishlistCount ? `, ${wishlistCount} saved` : ''}`}><Badge badgeContent={wishlistCount} color="secondary" max={99}><FavoriteBorderIcon /></Badge></IconButton>
            <IconButton component={Link} to="/compare" aria-label={`Compare${compareCount ? `, ${compareCount} products` : ''}`}><Badge badgeContent={compareCount} color="secondary" max={99}><CompareArrowsIcon /></Badge></IconButton>
            <IconButton component={Link} to="/cart" aria-label={`Cart${cartCount ? `, ${cartCount} items` : ''}`}><Badge badgeContent={cartCount} color="secondary" max={99}><ShoppingCartOutlinedIcon /></Badge></IconButton>
            <IconButton className="mobile-menu-action" onClick={() => setOpen(true)} aria-label="Open navigation"><MenuIcon /></IconButton>
          </Box>
        </Toolbar>
        <Menu anchorEl={accountAnchor} open={Boolean(accountAnchor)} onClose={() => setAccountAnchor(null)} className="account-menu">
          <MenuItem component={Link} to="/login" onClick={() => setAccountAnchor(null)}>Login</MenuItem>
          <MenuItem component={Link} to="/signup" onClick={() => setAccountAnchor(null)}>Create an account</MenuItem>
          <Divider />
          <MenuItem component={Link} to="/orders" onClick={() => setAccountAnchor(null)}>Order history</MenuItem>
        </Menu>
        <Box className="mobile-search-row">{searchField(true)}</Box>
        <Box component="nav" className="desktop-nav" aria-label="Main navigation">
          <Button component={Link} to="/" className={`nav-link${pathname === '/' ? ' is-active' : ''}`}>Home</Button>
          <Button component={Link} to="/products" className={`nav-link${pathname.startsWith('/products') || pathname.startsWith('/product/') ? ' is-active' : ''}`}>Shop</Button>
          <Button className={`nav-link${Boolean(categoryAnchor) ? ' is-active' : ''}`} aria-haspopup="menu" aria-expanded={Boolean(categoryAnchor)} endIcon={<KeyboardArrowDownIcon />} onClick={event => setCategoryAnchor(event.currentTarget)}>Categories</Button>
          <Menu anchorEl={categoryAnchor} open={Boolean(categoryAnchor)} onClose={() => setCategoryAnchor(null)} MenuListProps={{ 'aria-label': 'Product categories' }} className="category-menu">
            <MenuItem onClick={() => goToCategory('all')}>All categories</MenuItem><Divider />
            {categoryOptions.map(category => <MenuItem key={category.value} onClick={() => goToCategory(category.value)}>{category.label}</MenuItem>)}
          </Menu>
          <Button className={`nav-link${Boolean(exploreAnchor) ? ' is-active' : ''}`} aria-haspopup="menu" aria-expanded={Boolean(exploreAnchor)} endIcon={<KeyboardArrowDownIcon />} onClick={event => setExploreAnchor(event.currentTarget)}>Explore</Button>
          <Menu anchorEl={exploreAnchor} open={Boolean(exploreAnchor)} onClose={() => setExploreAnchor(null)} MenuListProps={{ 'aria-label': 'Explore homepage sections' }} className="category-menu">
            {homeSections.map(([id, label]) => <MenuItem key={id} component={Link} to={`/#${id}`} onClick={() => setExploreAnchor(null)}>{label}</MenuItem>)}
          </Menu>
          <Button component={Link} to="/compare" className={`nav-link${pathname === '/compare' ? ' is-active' : ''}`}>Smart Compare</Button>
          <Button component={Link} to="/about" className={`nav-link${pathname === '/about' ? ' is-active' : ''}`}>About Us</Button>
          <Button component={Link} to="/contact" className={`nav-link${pathname === '/contact' ? ' is-active' : ''}`}>Contact Us</Button>
        </Box>
      </Box>
    </AppBar>
    <Drawer anchor="right" open={open} onClose={() => setOpen(false)} className="mobile-drawer">
      <Box className="drawer-content">
        <Box className="drawer-top"><Box component={Link} to="/" className="brand" onClick={() => setOpen(false)}><Typography className="brand-name">GadgetHub</Typography></Box><IconButton onClick={() => setOpen(false)} aria-label="Close navigation"><ClearIcon /></IconButton></Box>
        <Box className="drawer-search-row">{searchField(true)}</Box>
        <List className="drawer-main-links"><ListItemButton component={Link} to="/" onClick={() => setOpen(false)}><ListItemText primary="Home" /></ListItemButton><ListItemButton component={Link} to="/products" onClick={() => setOpen(false)}><ListItemText primary="Shop all products" /></ListItemButton><ListItemButton component={Link} to="/compare" onClick={() => setOpen(false)}><ListItemText primary={`Smart Compare${compareCount ? ` (${compareCount})` : ''}`} /></ListItemButton></List>
        <Typography className="drawer-label">Explore homepage</Typography>
        <List className="drawer-category-links">{homeSections.map(([id, label]) => <ListItemButton component={Link} to={`/#${id}`} key={id} onClick={() => setOpen(false)}><ListItemText primary={label} /></ListItemButton>)}</List>
        <Typography className="drawer-label">Shop by category</Typography>
        <List className="drawer-category-links">{categoryOptions.map(category => <ListItemButton key={category.value} onClick={() => goToCategory(category.value)}><ListItemText primary={category.label} /></ListItemButton>)}</List>
        <Divider />
        <List><ListItemButton component={Link} to="/about" onClick={() => setOpen(false)}><ListItemText primary="About Us" /></ListItemButton><ListItemButton component={Link} to="/contact" onClick={() => setOpen(false)}><ListItemText primary="Contact Us" /></ListItemButton><ListItemButton component={Link} to="/login" onClick={() => setOpen(false)}><ListItemText primary="Login" /></ListItemButton><ListItemButton component={Link} to="/signup" onClick={() => setOpen(false)}><ListItemText primary="Sign up" /></ListItemButton><ListItemButton component={Link} to="/wishlist" onClick={() => setOpen(false)}><ListItemText primary={`Wishlist${wishlistCount ? ` (${wishlistCount})` : ''}`} /></ListItemButton><ListItemButton component={Link} to="/cart" onClick={() => setOpen(false)}><ListItemText primary={`Cart${cartCount ? ` (${cartCount})` : ''}`} /></ListItemButton></List>
      </Box>
    </Drawer>
  </>;
}
