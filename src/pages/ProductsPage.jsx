import { useMemo, useState } from 'react';
import { Box, Button, Container, FormControlLabel, Grid, MenuItem, Radio, RadioGroup, TextField, Typography } from '@mui/material';
import { useSearchParams } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const categories = [
  ['mobiles', 'Mobiles'], ['computers', 'Computers'], ['tablets', 'Tablets'],
  ['audio', 'Audio'], ['power-charging', 'Power & Charging'],
  ['wearables', 'Wearables'], ['gaming', 'Gaming'],
  ['camera-creator-gear', 'Camera & Creator Gear'], ['accessories', 'Accessories']
];
const prices = [
  ['all', 'Any price'], ['under5', 'Under ₹5,000'], ['5-25', '₹5,000–₹25,000'],
  ['25-60', '₹25,000–₹60,000'], ['above60', 'Above ₹60,000']
];

export default function ProductsPage({ addToCart, wishlist = [], toggleWishlist, compare = [], toggleCompare, title = 'Explore the GadgetHub Catalogue', productsOverride }) {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') || '';
  const brand = params.get('brand') || '';
  // URL is the single source of truth for category. This keeps selected UI state
  // synchronized with category links, browser navigation, and both reset actions.
  const requestedCategory = params.get('category') || 'all';
  const category = requestedCategory === 'all' || categories.some(([value]) => value === requestedCategory) ? requestedCategory : 'all';
  const [purpose, setPurpose] = useState(() => ['all', 'work', 'everyday', 'entertainment'].includes(params.get('purpose') || '') ? (params.get('purpose') || 'all') : 'all');
  const [price, setPrice] = useState(() => ['all', 'under5', '5-25', '25-60', 'above60'].includes(params.get('price') || '') ? (params.get('price') || 'all') : 'all');
  const [sort, setSort] = useState('rec');
  const catalogue = productsOverride || products;

  const filtered = useMemo(() => {
    const priceMatch = product => ({
      all: true,
      under5: Number.isFinite(product.price) && product.price < 5000,
      '5-25': Number.isFinite(product.price) && product.price >= 5000 && product.price <= 25000,
      '25-60': Number.isFinite(product.price) && product.price > 25000 && product.price <= 60000,
      above60: Number.isFinite(product.price) && product.price > 60000
    }[price]);
    const search = query.trim().toLowerCase();
    const result = catalogue.filter(product =>
      (category === 'all' || product.category === category) &&
      (!brand || product.brand === brand) &&
      (purpose === 'all' || product.purpose === purpose) &&
      priceMatch(product) &&
      (!search || [product.name, product.categoryLabel, product.category, product.brand].some(value => value?.toLowerCase().includes(search)))
    );
    if (sort === 'low') result.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
    if (sort === 'high') result.sort((a, b) => (b.price ?? -Infinity) - (a.price ?? -Infinity));
    return result;
  }, [catalogue, category, brand, purpose, price, sort, query]);

  const changeCategory = value => {
    const next = new URLSearchParams(params);
    if (value === 'all') next.delete('category');
    else next.set('category', value);
    setParams(next);
  };

  const resetFilters = clearSearch => {
    setPurpose('all');
    setPrice('all');
    setSort('rec');
    const next = clearSearch ? new URLSearchParams() : new URLSearchParams(params);
    next.delete('category');
    next.delete('brand');
    if (clearSearch) next.delete('q');
    setParams(next);
  };

  const activeFilterCount = [category !== 'all', Boolean(brand), purpose !== 'all', price !== 'all', sort !== 'rec'].filter(Boolean).length;

  return <Box className="page-products">
    <Box className="page-intro"><Container>
      <Typography className="breadcrumbs">Home / Products</Typography>
      <Typography variant="h1">{title}</Typography>
      <Typography>Browse technology for work, study, entertainment and everyday life.</Typography>
    </Container></Box>
    <Box className="catalog-category-nav"><Container>
      <Typography className="catalog-category-label">Shop by category</Typography>
      <Box className="catalog-category-tabs" role="group" aria-label="Product categories">
        <Button aria-pressed={category === 'all'} variant={category === 'all' ? 'contained' : 'outlined'} onClick={() => changeCategory('all')}>All products</Button>
        {categories.map(([value, label]) => <Button key={value} aria-pressed={category === value} variant={category === value ? 'contained' : 'outlined'} onClick={() => changeCategory(value)}>{label}</Button>)}
      </Box>
    </Container></Box>
    <Box className="content-section"><Container><Box className="filter-layout">
      <Box className="filter-panel">
        <Typography variant="h3">Filter Products</Typography>
        <Typography fontWeight={700} mt={2}>Purpose</Typography>
        <RadioGroup value={purpose} onChange={event => setPurpose(event.target.value)} aria-label="Filter by purpose">
          {['all', 'work', 'everyday', 'entertainment'].map(value => <FormControlLabel key={value} value={value} control={<Radio/>} label={value === 'all' ? 'Any purpose' : value[0].toUpperCase() + value.slice(1)}/>)}
        </RadioGroup>
        <Typography fontWeight={700} mt={2}>Price</Typography>
        <RadioGroup value={price} onChange={event => setPrice(event.target.value)} aria-label="Filter by price">
          {prices.map(([value, label]) => <FormControlLabel key={value} value={value} control={<Radio/>} label={label}/>)}
        </RadioGroup>
        <Box className="filter-actions">
          <Button variant="outlined" onClick={() => resetFilters(false)} disabled={!activeFilterCount}>Clear filters</Button>
          <Button onClick={() => resetFilters(true)} disabled={!activeFilterCount && !query}>Clear all</Button>
        </Box>
      </Box>
      <Box>
        <Box className="toolbar">
          <Box>
            <Typography>{filtered.length} matching products</Typography>
            <Typography className="active-filter-summary">{[brand && `Brand: ${brand}`, query && `Search: “${query}”`, activeFilterCount > (brand ? 1 : 0) ? `${activeFilterCount - (brand ? 1 : 0)} other filters` : ''].filter(Boolean).join(' · ') || 'All products'}</Typography>
          </Box>
          <TextField select size="small" label="Sort" value={sort} onChange={event => setSort(event.target.value)}>
            <MenuItem value="rec">Recommended</MenuItem><MenuItem value="low">Price: low to high</MenuItem><MenuItem value="high">Price: high to low</MenuItem>
          </TextField>
        </Box>
        <Grid container spacing={3}>{filtered.map(product => <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}><ProductCard product={product} onAdd={addToCart} onWishlist={toggleWishlist} wishlisted={wishlist.some(item => item.id === product.id)} onCompare={toggleCompare} compared={compare.some(item => item.id === product.id)}/></Grid>)}</Grid>
        {!filtered.length && <Box className="empty-state">No products match “{query || 'those filters'}”. Try another search or clear your filters.</Box>}
      </Box>
    </Box></Container></Box>
  </Box>;
}
