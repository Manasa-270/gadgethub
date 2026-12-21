import { useMemo, useState } from 'react';
import { AppBar, Badge, Box, Button, Divider, Drawer, IconButton, List, ListItemButton, ListItemText, Menu, MenuItem, Paper, TextField, Toolbar, Typography } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { Link, useNavigate } from 'react-router-dom';
import { products } from '../data/products';

const categoryLabels = { mobiles: 'Mobiles', computers: 'Computers', tablets: 'Tablets', audio: 'Audio', 'power-charging': 'Power & Charging', wearables: 'Wearables', gaming: 'Gaming', 'camera-creator-gear': 'Camera & Creator Gear', accessories: 'Accessories' };
const categoryOptions = [...new Set(products.map(product => product.category))].map(value => ({ value, label: categoryLabels[value] || value }));

export default function Navbar({ cartCount = 0, wishlistCount = 0 }) {
  const [open, setOpen] = useState(false);
  const [categoryAnchor, setCategoryAnchor] = useState(null);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const suggestions = useMemo(() => {
    const value = query.trim().toLowerCase();
    return value ? products.filter(product => [product.name, product.categoryLabel, product.category, product.brand]
      .some(field => field?.toLowerCase().includes(value))).slice(0, 5) : [];
  }, [query]);

  const submitSearch = event => {
    event.preventDefault();
    const value = query.trim();
    if (!value) return;
    setQuery(value);
    setOpen(false);
    navigate(`/products?q=${encodeURIComponent(value)}`);
  };
  const goToCategory = category => {
    setCategoryAnchor(null);
    setOpen(false);
    navigate(`/products?category=${encodeURIComponent(category)}`);
  };
  const searchField = mobile => <Box component="form" onSubmit={submitSearch} className={`header-search ${mobile ? 'header-search-mobile' : ''}`} role="search">
    <TextField fullWidth size="small" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search products, brands and more" inputProps={{ 'aria-label': 'Search products' }}/>
    {query && <IconButton type="button" className="search-clear" onClick={() => setQuery('')} aria-label="Clear search"><ClearIcon fontSize="small"/></IconButton>}
    <IconButton type="submit" className="search-submit" aria-label="Search"><SearchIcon/></IconButton>
    {!!suggestions.length && <Paper className="search-suggestions" role="listbox" aria-label="Product suggestions">
      {suggestions.map(product => <ListItemButton key={product.id} role="option" onClick={() => { setQuery(product.name); setOpen(false); navigate(`/products?q=${encodeURIComponent(product.name)}`); }}>
        <img src={product.image} alt=""/><Box><Typography className="suggestion-name">{product.name}</Typography><Typography variant="caption">{product.brand} · {product.categoryLabel}</Typography>{product.priceStatus === 'research-snapshot' && <Typography variant="caption" className="price-reference-note">Reference as of {product.priceResearchDate}; not live</Typography>}</Box><Typography className="suggestion-price">{Number.isFinite(product.price) ? `\u20B9${product.price.toLocaleString('en-IN')}` : 'Price unavailable'}</Typography>
      </ListItemButton>)}
      <Divider/><ListItemButton className="suggestion-all" onClick={submitSearch}><ListItemText primary={`See all results for “${query.trim()}”`}/></ListItemButton>
    </Paper>}
  </Box>;

  return <>
    <AppBar position="sticky" elevation={0} className="site-header">
      <Box className="header-container">
        <Toolbar className="nav-toolbar">
          <Box component={Link} to="/" className="brand" aria-label="GadgetHub home"><span className="brand-mark">GH</span><Box><Typography className="brand-name">GadgetHub</Typography><Typography className="brand-tag">Shop Smart. Choose Right.</Typography></Box></Box>
          {searchField(false)}
          <Box className="header-tools">
            <Button component={Link} to="/login" className="account-link">Account</Button>
            <IconButton component={Link} to="/wishlist" aria-label={`Wishlist${wishlistCount ? `, ${wishlistCount} saved` : ''}`}><Badge badgeContent={wishlistCount} color="secondary" max={99}><FavoriteBorderIcon/></Badge></IconButton>
            <IconButton component={Link} to="/cart" aria-label={`Cart${cartCount ? `, ${cartCount} items` : ''}`}><Badge badgeContent={cartCount} color="secondary" max={99}><ShoppingCartOutlinedIcon/></Badge></IconButton>
            <IconButton className="mobile-menu-action" onClick={() => setOpen(true)} aria-label="Open navigation"><MenuIcon/></IconButton>
          </Box>
        </Toolbar>
        <Box className="mobile-search-row">{searchField(true)}</Box>
        <Box component="nav" className="desktop-nav" aria-label="Main navigation">
          <Button component={Link} to="/" className="nav-link">Home</Button>
          <Button className="nav-link" aria-haspopup="menu" aria-expanded={Boolean(categoryAnchor)} endIcon={<KeyboardArrowDownIcon/>} onClick={event => setCategoryAnchor(event.currentTarget)}>Products</Button>
          <Menu anchorEl={categoryAnchor} open={Boolean(categoryAnchor)} onClose={() => setCategoryAnchor(null)} MenuListProps={{ 'aria-label': 'Product categories' }} className="category-menu">
            <MenuItem onClick={() => { setCategoryAnchor(null); navigate('/products'); }}>All products</MenuItem>
            <Divider/>
            {categoryOptions.map(category => <MenuItem key={category.value} onClick={() => goToCategory(category.value)}>{category.label}</MenuItem>)}
          </Menu>
          <Button component={Link} to="/about" className="nav-link">About GadgetHub</Button>
          <Button component={Link} to="/contact" className="nav-link">Contact</Button>
        </Box>
      </Box>
    </AppBar>
    <Drawer anchor="right" open={open} onClose={() => setOpen(false)} className="mobile-drawer">
      <Box className="drawer-content">
        <Box className="drawer-top"><Box component={Link} to="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark">GH</span><Typography className="brand-name">GadgetHub</Typography></Box><IconButton onClick={() => setOpen(false)} aria-label="Close navigation"><ClearIcon/></IconButton></Box>
        <Box className="drawer-search-row">{searchField(true)}</Box>
        <List className="drawer-main-links"><ListItemButton component={Link} to="/" onClick={() => setOpen(false)}><ListItemText primary="Home"/></ListItemButton><ListItemButton component={Link} to="/products" onClick={() => setOpen(false)}><ListItemText primary="All products"/></ListItemButton></List>
        <Typography className="drawer-label">Shop by category</Typography>
        <List className="drawer-category-links">{categoryOptions.map(category => <ListItemButton key={category.value} onClick={() => goToCategory(category.value)}><ListItemText primary={category.label}/></ListItemButton>)}</List>
        <Divider/>
        <List><ListItemButton component={Link} to="/about" onClick={() => setOpen(false)}><ListItemText primary="About GadgetHub"/></ListItemButton><ListItemButton component={Link} to="/contact" onClick={() => setOpen(false)}><ListItemText primary="Contact & support"/></ListItemButton><ListItemButton component={Link} to="/login" onClick={() => setOpen(false)}><ListItemText primary="Account / Login"/></ListItemButton><ListItemButton component={Link} to="/wishlist" onClick={() => setOpen(false)}><ListItemText primary={`Wishlist${wishlistCount ? ` (${wishlistCount})` : ''}`}/></ListItemButton><ListItemButton component={Link} to="/cart" onClick={() => setOpen(false)}><ListItemText primary={`Cart${cartCount ? ` (${cartCount})` : ''}`}/></ListItemButton></List>
      </Box>
    </Drawer>
  </>;
}
