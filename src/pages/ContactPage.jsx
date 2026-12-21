import { useState } from 'react';
import { Alert, Box, Button, Container, FormControl, FormHelperText, InputLabel, MenuItem, Select, TextField, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import HeadsetMicOutlinedIcon from '@mui/icons-material/HeadsetMicOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import ScheduleOutlinedIcon from '@mui/icons-material/ScheduleOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import ReplayOutlinedIcon from '@mui/icons-material/ReplayOutlined';
import { Link } from 'react-router-dom';
import './ContactPage.css';

const enquiryTypes = ['Product Enquiry', 'Order Status', 'Payment Assistance', 'Shipping & Delivery', 'Return / Replacement', 'Warranty Support', 'Technical Assistance', 'General Enquiry'];
const rules = {
  name: /^[\p{L}\p{M}][\p{L}\p{M} .'-]{1,79}$/u,
  email: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
  phone: /^(?:\+91[ -]?)?[6-9]\d{9}$/,
  orderId: /^GH-\d{8}$/i,
  message: /^[\s\S]{10,1000}$/
};
const fieldRules = {
  name: ['Use 2–80 letters, spaces, apostrophes or hyphens.', rules.name],
  email: ['Enter a valid email address.', rules.email],
  phone: ['Enter a valid 10-digit Indian mobile number, optionally prefixed with +91.', rules.phone],
  orderId: ['Use the order format GH-12345678.', rules.orderId],
  message: ['Write a message between 10 and 1,000 characters.', rules.message]
};
const initialValues = { name: '', email: '', phone: '', type: '', orderId: '', message: '' };
const quickLinks = [
  { title: 'Browse products', text: 'Find the right tech for you.', to: '/products', icon: ShoppingBagOutlinedIcon },
  { title: 'Track a demo order', text: 'View orders saved in this browser.', to: '/orders', icon: Inventory2OutlinedIcon },
  { title: 'Delivery questions', text: 'See common shopping answers.', to: '/faq', icon: LocalShippingOutlinedIcon },
  { title: 'Returns & warranty', text: 'Read the demo support information.', to: '/faq', icon: ReplayOutlinedIcon }
];

export default function ContactPage() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [attempted, setAttempted] = useState(false);

  const validateField = (field, value) => {
    if (!value.trim() && field !== 'orderId') return 'This field is required.';
    if (!value.trim()) return '';
    return fieldRules[field] && !fieldRules[field][1].test(value.trim()) ? fieldRules[field][0] : '';
  };
  const validate = nextValues => {
    const nextErrors = {};
    ['name', 'email', 'phone', 'orderId', 'message'].forEach(field => {
      const errorMessage = validateField(field, nextValues[field]);
      if (errorMessage) nextErrors[field] = errorMessage;
    });
    if (!nextValues.type) nextErrors.type = 'Choose an enquiry type.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };
  const update = field => event => {
    const value = event.target.value;
    setValues(current => ({ ...current, [field]: value }));
    if (attempted) setErrors(current => ({ ...current, [field]: validateField(field, value) }));
    setSubmitted(false);
  };
  const submit = event => {
    event.preventDefault();
    setAttempted(true);
    if (!validate(values)) { setSubmitted(false); return; }
    setSubmitted(true);
  };

  return <Box className="contact-page">
    <Box component="section" className="contact-hero">
      <Container maxWidth="lg" className="contact-hero-inner">
        <Box className="contact-hero-copy">
          <Box className="contact-kicker"><span /> GADGETHUB SUPPORT</Box>
          <Typography component="h1">Questions? We’re<br className="contact-title-break" /> all ears.</Typography>
          <Typography className="contact-lede">From choosing your next gadget to checking an order, find the right help right here.</Typography>
          <Button component="a" href="#contact-form" variant="contained" endIcon={<ArrowForwardIcon />}>Send us a message</Button>
        </Box>
        <Box className="contact-hero-art" aria-hidden="true">
          <Box className="contact-orbit orbit-one" /><Box className="contact-orbit orbit-two" />
          <Box className="contact-headset"><HeadsetMicOutlinedIcon /></Box>
          <Box className="contact-art-note"><span>GOOD TECH.</span><strong>REAL ANSWERS.</strong></Box>
          <Box className="contact-art-spark spark-one">✳</Box><Box className="contact-art-spark spark-two">✦</Box>
        </Box>
        <Box className="contact-hero-foot"><span>Need a hand? You’re in the right place.</span><span>Scroll to explore <span aria-hidden="true">↓</span></span></Box>
      </Container>
    </Box>

    <Box component="section" className="contact-main" id="contact-form">
      <Container maxWidth="lg">
        <Box className="contact-section-title"><Box><Typography className="contact-eyebrow">LET’S SORT IT OUT</Typography><Typography component="h2">How can we help?</Typography></Box><Typography>Pick a topic, tell us a little more, and we’ll point you in the right direction.</Typography></Box>
        <Box className="contact-layout">
          <Box className="contact-form-panel">
            <Box className="contact-form-heading"><Box><Typography component="h3">Send an enquiry</Typography><Typography>Fields marked * are required.</Typography></Box><Box className="contact-form-icon"><MailOutlineIcon /></Box></Box>
            <Alert severity="info" className="contact-demo-note">This is a frontend demo. Nothing you enter is sent or stored.</Alert>
            {submitted && <Alert severity="success" role="status" className="contact-feedback">Thanks for reaching out! Your enquiry passed validation in this demo.</Alert>}
            <Box component="form" onSubmit={submit} noValidate className="contact-form">
              <TextField label="Full name" name="name" autoComplete="name" value={values.name} onChange={update('name')} onBlur={() => setErrors(current => ({ ...current, name: validateField('name', values.name) }))} error={!!errors.name} helperText={errors.name || ' '} required fullWidth />
              <TextField label="Email address" name="email" type="email" autoComplete="email" value={values.email} onChange={update('email')} onBlur={() => setErrors(current => ({ ...current, email: validateField('email', values.email) }))} error={!!errors.email} helperText={errors.email || ' '} required fullWidth />
              <TextField label="Mobile number" name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={update('phone')} onBlur={() => setErrors(current => ({ ...current, phone: validateField('phone', values.phone) }))} error={!!errors.phone} helperText={errors.phone || ' '} required fullWidth />
              <FormControl fullWidth required error={!!errors.type}>
                <InputLabel id="enquiry-type-label">What’s this about?</InputLabel>
                <Select labelId="enquiry-type-label" id="enquiry-type" name="type" label="What’s this about?" value={values.type} onChange={update('type')} onBlur={() => setErrors(current => ({ ...current, type: values.type ? '' : 'Choose an enquiry type.' }))} aria-describedby="enquiry-type-error">
                  {enquiryTypes.map(type => <MenuItem value={type} key={type}>{type}</MenuItem>)}
                </Select>
                {errors.type && <FormHelperText id="enquiry-type-error">{errors.type}</FormHelperText>}
              </FormControl>
              <TextField label="Order ID (optional)" name="orderId" value={values.orderId} onChange={update('orderId')} onBlur={() => setErrors(current => ({ ...current, orderId: validateField('orderId', values.orderId) }))} error={!!errors.orderId} helperText={errors.orderId || 'Order format: GH-12345678'} fullWidth />
              <TextField label="Your message" name="message" multiline minRows={4} value={values.message} onChange={update('message')} onBlur={() => setErrors(current => ({ ...current, message: validateField('message', values.message) }))} error={!!errors.message} helperText={errors.message || '10–1,000 characters'} required fullWidth />
              <Box className="contact-submit-row"><Button type="submit" variant="contained" size="large" endIcon={<ArrowForwardIcon />}>Submit enquiry</Button><Typography>Your information stays in this page.</Typography></Box>
            </Box>
          </Box>

          <Box className="contact-side-panel">
            <Box className="contact-side-intro"><Typography className="contact-eyebrow">HERE WHEN YOU NEED US</Typography><Typography component="h3">A little help,<br />a lot less hassle.</Typography><Typography>Choose a starting point or use the enquiry form. We’ve made it easy to find your way around.</Typography></Box>
            <Box className="contact-support-details">
              <Box><span className="contact-detail-icon"><MailOutlineIcon /></span><Box><Typography component="h4">Email support</Typography><Typography>Use the enquiry form and select your topic.</Typography></Box></Box>
              <Box><span className="contact-detail-icon"><ScheduleOutlinedIcon /></span><Box><Typography component="h4">Support hours</Typography><Typography>Monday–Saturday · 10:00 am–6:00 pm</Typography></Box></Box>
            </Box>
            <Box className="contact-side-note"><HeadsetMicOutlinedIcon /><Typography><strong>Just browsing?</strong> Our product pages and FAQs may have the answer already.</Typography></Box>
            <Button component={Link} to="/faq" className="contact-faq-link" endIcon={<ArrowForwardIcon />}>Visit frequently asked questions</Button>
          </Box>
        </Box>
      </Container>
    </Box>

    <Box component="section" className="contact-shortcuts"><Container maxWidth="lg">
      <Box className="contact-shortcuts-heading"><Typography className="contact-eyebrow">QUICK SHORTCUTS</Typography><Typography component="h2">Maybe you’re looking for…</Typography></Box>
      <Box className="contact-shortcut-grid">{quickLinks.map(({ title, text, to, icon: Icon }) => <Box component={Link} to={to} className="contact-shortcut" key={title}><span><Icon /></span><Box><Typography component="h3">{title}</Typography><Typography>{text}</Typography></Box><ArrowForwardIcon className="contact-shortcut-arrow" /></Box>)}</Box>
    </Container></Box>

    <Box component="section" className="contact-bottom-cta"><Container maxWidth="lg"><Box><Typography component="h2">Ready to find your next favourite?</Typography><Typography>Explore thoughtful tech picks, all in one place.</Typography></Box><Button component={Link} to="/products" variant="contained" endIcon={<ArrowForwardIcon />}>Explore products</Button></Container></Box>
  </Box>;
}
