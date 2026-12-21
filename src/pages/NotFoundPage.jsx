import { Button, Container, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return <Container className="section not-found-page">
    <Typography className="eyebrow">GadgetHub</Typography>
    <Typography variant="h1">Page not found</Typography>
    <Typography>The page you’re looking for may have moved or may not exist.</Typography>
    <Button component={Link} to="/products" variant="contained" sx={{ mt: 3 }}>Explore the catalogue</Button>
  </Container>;
}
