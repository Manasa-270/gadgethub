import { Card, CardContent, CardMedia, Typography, Button, Stack, Chip, IconButton, Tooltip, Box } from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { Link } from 'react-router-dom';

export default function ProductCard({ product, onAdd, onWishlist, wishlisted = false, onCompare, compared = false }) {
  const hasPrice = Number.isFinite(product.price);
  return <Card className="product-card">
    <Box className="card-image-wrap"><CardMedia component="img" image={product.image} alt={`Illustrative ${product.categoryLabel.toLowerCase()}`} loading="lazy"/>
      {onWishlist && <Tooltip title={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}><IconButton className="wishlist-button" onClick={() => onWishlist(product)} aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}>{wishlisted ? <FavoriteIcon color="error"/> : <FavoriteBorderIcon/>}</IconButton></Tooltip>}
    </Box>
    <CardContent>
      <Stack direction="row" spacing={.75} useFlexGap flexWrap="wrap" className="product-card-tags"><Chip size="small" label={product.categoryLabel} className="product-chip"/>{product.brand && <Chip size="small" variant="outlined" label={product.brand} className="product-brand-chip"/>}</Stack>
      <Typography variant="h6" className="product-name">{product.name}</Typography>
      <Typography color="text.secondary" variant="body2" className="product-description">{product.description}</Typography>
      <Typography className="price">{hasPrice ? `\u20B9${product.price.toLocaleString('en-IN')}` : 'Price unavailable'}</Typography>
      {product.priceStatus === 'research-snapshot' && <Typography variant="caption" className="price-reference-note">Price reference as of {product.priceResearchDate}; not a live quote.</Typography>}
      {!hasPrice && <Typography variant="caption" className="price-reference-note">Current price not verified.</Typography>}
      <Stack direction="row" spacing={1}><Button fullWidth variant="contained" onClick={() => onAdd(product)}>Add to Cart</Button><Button component={Link} to={`/product/${product.id}`} variant="outlined">View</Button></Stack>
      {onCompare && <Button className="compare-card-action" fullWidth onClick={() => onCompare(product)} aria-pressed={compared}>{compared ? '✓ Added to compare' : '⇄ Compare options'}</Button>}
    </CardContent>
  </Card>;
}
