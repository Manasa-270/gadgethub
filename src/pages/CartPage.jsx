import { Box, Button, Container, IconButton, Stack, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { Link } from 'react-router-dom';

export default function CartPage({ cart, updateQuantity, clearCart }) {
  const hasUnknownPrice = cart.some(item => !Number.isFinite(item.price));
  const subtotal = hasUnknownPrice ? null : cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = cart.length ? 99 : 0;
  return <Box className="cart-page page-content">
    <Box className="page-intro"><Container><Typography className="eyebrow eyebrow-dark">Your selection</Typography><Typography variant="h1">Shopping cart</Typography><Typography>Review your picks and adjust quantities before the demo checkout.</Typography></Container></Box>
    <Container className="content-section cart-layout">
      <Box className="cart-items-panel">
        <Box className="cart-panel-heading"><Typography variant="h2">Your items <span>({cart.reduce((sum, item) => sum + item.quantity, 0)})</span></Typography>{cart.length > 0 && <Button onClick={clearCart} color="inherit">Clear cart</Button>}</Box>
        {cart.length ? cart.map(item => <Box className="cart-row" key={item.id}>
          <img src={item.image} alt={item.name}/>
          <Box className="cart-item-copy"><Typography component={Link} to={`/product/${item.id}`} className="cart-item-name">{item.name}</Typography><Typography>{item.categoryLabel} \u00B7 {item.brand}</Typography><strong>{Number.isFinite(item.price) ? `\u20B9${item.price.toLocaleString('en-IN')}` : 'Price unavailable'}</strong>{item.priceStatus === 'research-snapshot' && <Typography variant="caption" className="price-reference-note">Price reference as of {item.priceResearchDate}; not a live quote.</Typography>}{!Number.isFinite(item.price) && <Typography variant="caption" className="price-reference-note">Current price not verified.</Typography>}</Box>
          <Stack className="cart-item-controls" direction="row" alignItems="center"><IconButton size="small" onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label={`Decrease ${item.name} quantity`}><RemoveIcon/></IconButton><span aria-label={`Quantity ${item.quantity}`}>{item.quantity}</span><IconButton size="small" onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label={`Increase ${item.name} quantity`}><AddIcon/></IconButton></Stack>
          <IconButton className="cart-remove" onClick={() => updateQuantity(item.id, 0)} aria-label={`Remove ${item.name} from cart`}><DeleteOutlineIcon/></IconButton>
        </Box>) : <Box className="cart-empty"><Typography variant="h2">Your cart is ready for a good pick.</Typography><Typography>Explore the catalogue and add something that fits your setup.</Typography><Button component={Link} to="/products" variant="contained">Explore products</Button></Box>}
      </Box>
      <Box className="cart-summary-panel"><Typography variant="h2">Order summary</Typography><Box className="summary-line"><span>Subtotal</span><strong>{subtotal === null ? 'Unavailable' : `\u20B9${subtotal.toLocaleString('en-IN')}`}</strong></Box><Box className="summary-line"><span>Demo delivery</span><strong>{delivery ? `\u20B9${delivery}` : '—'}</strong></Box><Box className="summary-line summary-total"><span>Total</span><strong>{subtotal === null ? 'Unavailable' : `\u20B9${(subtotal + delivery).toLocaleString('en-IN')}`}</strong></Box>{hasUnknownPrice && <Typography variant="caption" className="price-reference-note">A total cannot be calculated until every item has a verified price.</Typography>}{cart.some(item => item.priceStatus === 'research-snapshot') && <Typography variant="caption" className="price-reference-note">Some prices are dated references, not live quotes.</Typography>}<Typography className="cart-demo-note">Checkout is a local demonstration. No payment or delivery is processed.</Typography><Button component={Link} to="/checkout" variant="contained" size="large" fullWidth disabled={!cart.length}>Continue to checkout</Button><Button component={Link} to="/products" variant="text" fullWidth>Continue shopping</Button></Box>
    </Container>
  </Box>;
}
