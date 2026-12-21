import { Box, Button, Container, Grid, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import DevicesOtherOutlinedIcon from '@mui/icons-material/DevicesOtherOutlined';
import TuneOutlinedIcon from '@mui/icons-material/TuneOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import { Link } from 'react-router-dom';

const principles = [
  { icon: <DevicesOtherOutlinedIcon/>, title: 'Technology for real life', text: 'Explore devices and accessories for work, study, creativity and everyday routines.' },
  { icon: <TuneOutlinedIcon/>, title: 'A clearer way to browse', text: 'Move through familiar product categories and compare the listing information available.' },
  { icon: <ShoppingBagOutlinedIcon/>, title: 'A thoughtful shopping flow', text: 'Go from discovery to product details, wishlist and cart in one connected experience.' }
];
const shopCategories = [
  ['Smartphones', 'Phones and accessories', 'mobiles'],
  ['Computing', 'Laptops and essentials', 'computers'],
  ['Audio', 'Headphones, earbuds and speakers', 'audio'],
  ['Creator gear', 'Cameras and studio accessories', 'camera-creator-gear']
];

export default function AboutPage() {
  return <Box className="about-page">
    <Box component="section" className="about-hero">
      <Container className="about-hero-layout">
        <Box className="about-hero-copy">
          <Typography className="eyebrow">The GadgetHub point of view</Typography>
          <Typography variant="h1">Technology should feel easier to choose.</Typography>
          <Typography className="about-hero-copy-text">GadgetHub brings gadgets, useful product information and a straightforward way to explore them together.</Typography>
          <Button component={Link} to="/products" variant="contained" endIcon={<ArrowForwardIcon/>}>Explore the catalogue</Button>
          <Typography className="about-demo-note">A frontend shopping demonstration—not a live retailer.</Typography>
        </Box>
        <Box className="about-hero-visual">
          <img src="/original/assets/banners/herobanner.webp" alt="Laptop, smartphone, headphones and smartwatch displayed together"/>
          <Box className="about-image-caption"><span>GADGETHUB</span><strong>Find your kind of tech.</strong></Box>
        </Box>
      </Container>
    </Box>

    <Box component="section" className="about-story-section">
      <Container className="about-story-grid">
        <Box className="about-story-visual"><img src="/original/assets/banners/workspace.webp" alt="Laptop and everyday technology on a workspace"/><span className="about-story-index">01 <i/> DISCOVER WITH PURPOSE</span></Box>
        <Box className="about-story-copy">
          <Typography className="eyebrow eyebrow-dark">Who we are</Typography>
          <Typography variant="h2">A considered space for curious shoppers.</Typography>
          <Typography>GadgetHub is a technology and gadgets shopping experience built for curious, everyday shoppers. We bring product categories and useful shopping information together in one organised place.</Typography>
          <Typography>From work and study essentials to creative gear and connected devices, the experience is designed to help you browse with purpose and find technology that fits your world.</Typography>
          <Button component="a" href="#about-categories" variant="text" endIcon={<ArrowForwardIcon/>}>Browse by category</Button>
        </Box>
      </Container>
    </Box>

    <Box component="section" className="about-mission-section">
      <Container><Box className="about-mission-heading"><Typography className="eyebrow">Our direction</Typography><Typography variant="h2">Make every choice count.</Typography></Box><Grid container spacing={2}><Grid item xs={12} md={6}><Box className="about-direction-card about-direction-primary"><span>OUR MISSION</span><Typography variant="h3">Make discovery easier.</Typography><Typography>Present gadgets through clear information, thoughtful organisation and an accessible shopping interface.</Typography></Box></Grid><Grid item xs={12} md={6}><Box className="about-direction-card"><span>OUR VISION</span><Typography variant="h3">Help people explore with confidence.</Typography><Typography>Create a shopping experience where people can explore technology with more confidence and less friction.</Typography></Box></Grid></Grid></Container>
    </Box>

    <Box component="section" className="about-category-section" id="about-categories">
      <Container><Box className="about-section-intro"><Typography className="eyebrow eyebrow-dark">Explore GadgetHub</Typography><Typography variant="h2">Start with what you’re looking for.</Typography><Typography>Choose a category to see matching products in the catalogue.</Typography></Box><Grid container spacing={2}>{shopCategories.map(([name, description, category]) => <Grid item xs={12} sm={6} md={3} key={category}><Button component={Link} to={`/products?category=${category}`} className="about-category-link" endIcon={<ArrowForwardIcon/>}><Box><strong>{name}</strong><span>{description}</span></Box></Button></Grid>)}</Grid></Container>
    </Box>

    <Box component="section" className="about-principles-section">
      <Container>
        <Box className="about-section-intro"><Typography className="eyebrow eyebrow-dark">What guides us</Typography><Typography variant="h2">Useful by design. Forward by nature.</Typography><Typography>Every part of the experience is shaped around making gadget discovery feel more approachable.</Typography></Box>
        <Grid container spacing={2.5} className="about-principles-grid">{principles.map((item, index) => <Grid item xs={12} md={4} key={item.title}><Box className="about-principle-card"><Box className="about-principle-top"><span>{item.icon}</span><small>0{index + 1}</small></Box><Typography variant="h3">{item.title}</Typography><Typography>{item.text}</Typography></Box></Grid>)}</Grid>
      </Container>
    </Box>

  </Box>;
}
