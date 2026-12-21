import { Box, Container, Typography, Grid, Link as MuiLink } from '@mui/material';
import { Link } from 'react-router-dom';

const Col = ({ title, items }) => <Box className="footer-column"><Typography component="h3">{title}</Typography>{items.map(([label, to]) => <MuiLink component={Link} to={to} key={label}>{label}</MuiLink>)}</Box>;

export default function Footer() {
  return <Box component="footer" className="footer"><Container maxWidth="lg"><Grid container spacing={4} className="footer-grid">
    <Grid item xs={12} md={5} className="footer-brand"><Box component={Link} to="/" className="brand footer-logo"><strong>GadgetHub</strong></Box><Typography>Discover Smart. Choose Better. Thoughtfully presented technology, useful product information and gadgets for everyday life.</Typography></Grid>
    <Grid item xs={6} md={2}><Col title="Explore" items={[["Home", "/"], ["All Products", "/products"], ["Categories", "/#categories"], ["Compare picks", "/compare"], ["Shopping Cart", "/cart"]]} /></Grid>
    <Grid item xs={6} md={2}><Col title="GadgetHub" items={[["About Us", "/about"], ["Contact Us", "/contact"], ["FAQ", "/faq"]]} /></Grid>
    <Grid item xs={6} md={3}><Col title="Information" items={[["Terms & Conditions", "/terms"], ["Privacy Policy", "/privacy"], ["My Account", "/login"]]} /></Grid>
  </Grid><Box className="footer-bottom"><span>© 2026 GadgetHub.</span><span>Discover Smart. Choose Better.</span></Box></Container></Box>;
}
