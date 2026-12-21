import { Box, Button, Container, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

const formatPrice = value => Number.isFinite(value) ? `\u20B9${value.toLocaleString('en-IN')}` : 'Price unavailable';
const priceWarning = product => {
  if (product.priceStatus === 'research-snapshot') {
    return product.priceResearchDate
      ? `Dated research snapshot (${product.priceResearchDate}); not a guaranteed current price.`
      : 'Dated research snapshot; not a guaranteed current price.';
  }
  if (product.priceStatus === 'unverified' || product.dataStatus?.fieldsToVerify?.includes('price')) {
    return 'Price unverified; confirm current pricing.';
  }
  return '';
};

export default function ComparePage({ products, onRemove, onClear }) {
  if (!products.length) return <Container className="compare-page section">
    <Typography className="eyebrow">Choose with confidence</Typography>
    <Typography variant="h1">Compare your shortlist</Typography>
    <Box className="compare-empty"><span aria-hidden="true">{'\u21C4'}</span><Typography variant="h2">Your comparison is ready when you are.</Typography><Typography>Save up to three products from the catalogue and see their key details together.</Typography><Button component={Link} to="/products" variant="contained">Explore products</Button></Box>
  </Container>;

  const rows = [['Price', product => `${formatPrice(product.price)}${priceWarning(product) ? ` — ${priceWarning(product)}` : ''}`], ['Brand', product => product.brand || ''], ['Category', product => `${product.categoryLabel} \u00B7 ${product.subcategory}`], ['Model', product => product.model || ''], ['Manufacturer identifier', product => product.manufacturerModelIdentifier || product.manufacturerSku || ''], ['Description', product => product.description], ['Specifications', product => Object.entries(product.specifications || {}).map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : value}`).join(' \u00B7 ')], ['Compatibility', product => Object.entries(product.compatibility || {}).map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : value}`).join(' \u00B7 ')]];
  return <Container className="compare-page section">
    <Box className="compare-heading"><Box><Typography className="eyebrow">Your decision, made clearer</Typography><Typography variant="h1">Compare your shortlist</Typography><Typography>Side-by-side details for your saved picks. Add or remove products any time.</Typography></Box><Button onClick={onClear} color="inherit">Clear shortlist</Button></Box>
    <Box className="compare-table-wrap"><table className="compare-table"><thead><tr><th scope="col">At a glance</th>{products.map(product => <th scope="col" key={product.id}><img src={product.image} alt=""/><Typography variant="h3">{product.name}</Typography><Button component={Link} to={`/product/${product.id}`} size="small">View details</Button><Button onClick={() => onRemove(product)} size="small" color="error">Remove</Button></th>)}</tr></thead><tbody>{rows.map(([label, value]) => <tr key={label}><th scope="row">{label}</th>{products.map(product => <td key={product.id}>{value(product)}</td>)}</tr>)}<tr><th scope="row">Next step</th>{products.map(product => <td key={product.id}><Button component={Link} to={`/product/${product.id}`} variant="contained" size="small">Learn more</Button></td>)}</tr></tbody></table></Box>
  </Container>;
}

