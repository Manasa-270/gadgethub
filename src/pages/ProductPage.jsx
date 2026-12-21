import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Typography, Button, Stack, Box, Grid, TextField } from '@mui/material';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';

export default function ProductPage({ addToCart, wishlist = [], toggleWishlist, compare = [], toggleCompare }) {
  const { id } = useParams();
  const product = products.find(item => item.id === id);
  const [quantity, setQuantity] = useState(1);

  if (!product) return <Container className="section"><Typography variant="h2">Product not found</Typography><Button component={Link} to="/products">Back to Products</Button></Container>;

  const saved = wishlist.some(item => item.id === product.id);
  const related = products.filter(item => item.category === product.category && item.id !== product.id).slice(0, 4);
  const specifications = Object.entries(product.specifications || {});
  const hasPrice = Number.isFinite(product.price);
  const compatibility = product.compatibility;
  const compatibilityRows = compatibility ? Object.entries(compatibility).map(([key, value]) => [
    key.replace(/([A-Z])/g, ' $1').replace(/^./, character => character.toUpperCase()),
    Array.isArray(value) ? value.join(', ') : value
  ]).filter(([, value]) => value) : [];

  return <Container className="section">
    <Box className="product-detail">
      <Box className="detail-gallery"><img className="detail-image" src={product.image} alt={`Illustrative ${product.categoryLabel.toLowerCase()}`}/></Box>
      <Box className="detail-info">
        <Typography className="eyebrow">{product.categoryLabel}{product.brand ? ` · ${product.brand}` : ''}</Typography>
        <Typography variant="h1">{product.name}</Typography>
        <Typography>{product.description}</Typography>
        <Typography className="detail-price">{hasPrice ? `\u20B9${product.price.toLocaleString('en-IN')}` : 'Price unavailable'}</Typography>
        {product.priceStatus === 'research-snapshot' && <Typography variant="caption" className="price-reference-note">{product.priceNote}</Typography>}
        {!hasPrice && <Typography variant="caption" className="price-reference-note">Current price not verified.</Typography>}
        {(specifications.length > 0 || product.model || product.manufacturerModelIdentifier || product.manufacturerSku || product.brand) && <Box className="detail-specifications">
          <Typography component="h2">Product details</Typography>
          <dl>
            {product.brand && <><dt>Brand</dt><dd>{product.brand}</dd></>}
            {product.model && <><dt>Model</dt><dd>{product.model}</dd></>}
            {product.manufacturerModelIdentifier && <><dt>Model identifier</dt><dd>{product.manufacturerModelIdentifier}</dd></>}
            {product.manufacturerSku && <><dt>Manufacturer SKU</dt><dd>{product.manufacturerSku}</dd></>}
            <dt>Category</dt><dd>{product.categoryLabel} · {product.subcategory}</dd>
            {specifications.map(([label, value]) => <Box component="div" key={label} className="specification-row"><dt>{label}</dt><dd>{Array.isArray(value) ? value.join(', ') : String(value)}</dd></Box>)}
          </dl>
        </Box>}
        {compatibilityRows.length > 0 && <Box className="detail-specifications">
          <Typography component="h2">Power &amp; compatibility</Typography>
          <dl>{compatibilityRows.map(([label, value]) => <Box component="div" key={label} className="specification-row"><dt>{label}</dt><dd>{value}</dd></Box>)}</dl>
        </Box>}
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} className="detail-actions">
          <TextField type="number" label="Quantity" value={quantity} onChange={event => setQuantity(Math.max(1, Number(event.target.value) || 1))} inputProps={{ min: 1 }} sx={{ width: 110 }}/>
          <Button variant="contained" onClick={() => addToCart(product, quantity)}>Add to Cart</Button>
          <Button variant="outlined" onClick={() => toggleWishlist(product)} startIcon={saved ? <FavoriteIcon color="error"/> : <FavoriteBorderIcon/>}>{saved ? 'Saved' : 'Add to Wishlist'}</Button>
          <Button variant="outlined" onClick={() => toggleCompare(product)}>{compare.some(item => item.id === product.id) ? '✓ In comparison' : '⇄ Compare'}</Button>
        </Stack>
      </Box>
    </Box>
    {related.length > 0 && <Box className="related-products"><Typography variant="h2">Related products</Typography><Grid container spacing={3}>{related.map(item => <Grid item xs={12} sm={6} md={3} key={item.id}><ProductCard product={item} onAdd={addToCart} onWishlist={toggleWishlist} wishlisted={wishlist.some(savedItem => savedItem.id === item.id)} onCompare={toggleCompare} compared={compare.some(savedItem => savedItem.id === item.id)}/></Grid>)}</Grid></Box>}
  </Container>;
}
