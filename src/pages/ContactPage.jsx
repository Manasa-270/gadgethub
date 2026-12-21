import { useState } from 'react';
import { Alert, Box, Button, Container, FormControl, FormHelperText, InputLabel, MenuItem, Select, TextField, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import HeadsetMicOutlinedIcon from '@mui/icons-material/HeadsetMicOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import ReplayOutlinedIcon from '@mui/icons-material/ReplayOutlined';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import CreditCardOutlinedIcon from '@mui/icons-material/CreditCardOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import { Link } from 'react-router-dom';
import './ContactPage.css';

const enquiryTypes = ['Product Enquiry', 'Order Status', 'Payment Assistance', 'Shipping & Delivery', 'Return / Replacement', 'Warranty Support', 'Technical Assistance', 'General Enquiry'];
const rules = {
  name: /^[\p{L}\p{M}][\p{L}\p{M} .'-]{1,79}$/u,
  email: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
  phone: /^(?:\+91[ -]?)?[6-9]\d{9}$/,
  order: /^GH-\d{8}$/i,
  message: /^[\s\S]{10,1000}$/
};
const contactCards = [
  { title: 'Customer Support', copy: 'For shopping assistance and general enquiries.', icon: HeadsetMicOutlinedIcon, link: '#enquiry' },
  { title: 'Order Assistance', copy: 'For order status and delivery-related questions.', icon: Inventory2OutlinedIcon, link: '/orders' },
  { title: 'Warranty & Returns', copy: 'For product warranty, replacement and return enquiries.', icon: ReplayOutlinedIcon, link: '/faq' },
  { title: 'Email Support', copy: 'For written enquiries and customer assistance.', icon: MailOutlineIcon, link: '#enquiry' }
];
const helpItems = [
  ['Product Information', 'Explore gadgets and compare features.', ShoppingBagOutlinedIcon, '/products'],
  ['Order Status', 'Review your locally saved demo orders.', Inventory2OutlinedIcon, '/orders'],
  ['Payment Assistance', 'Find answers about demo checkout.', CreditCardOutlinedIcon, '/faq'],
  ['Shipping & Delivery', 'Browse common delivery questions.', LocalShippingOutlinedIcon, '/faq'],
  ['Returns & Replacements', 'See answers about demo returns.', ReplayOutlinedIcon, '/faq'],
  ['Warranty Support', 'Browse warranty-related FAQs.', VerifiedOutlinedIcon, '/faq'],
  ['Technical Assistance', 'Find help with product questions.', BuildOutlinedIcon, '/faq'],
  ['General Enquiries', 'Read common GadgetHub questions.', HelpOutlineIcon, '/faq']
];
const fieldRules = {
  name: ['Use 2–80 letters, spaces, apostrophes or hyphens.', rules.name],
  email: ['Enter a valid email address.', rules.email],
  phone: ['Enter a valid 10-digit Indian mobile number, optionally prefixed with +91.', rules.phone],
  orderId: ['Use the demo order format GH-12345678.', rules.order],
  message: ['Write a message between 10 and 1,000 characters.', rules.message]
};
const initialValues = { name: '', email: '', phone: '', type: '', orderId: '', message: '' };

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
  const validate = (nextValues) => {
    const nextErrors = {};
    ['name', 'email', 'phone', 'orderId', 'message'].forEach((field) => {
      const error = validateField(field, nextValues[field]);
      if (error) nextErrors[field] = error;
    });
    if (!nextValues.type) nextErrors.type = 'Choose an enquiry type.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };
  const update = (field) => (event) => {
    const value = event.target.value;
    setValues((current) => ({ ...current, [field]: value }));
    if (attempted) setErrors((current) => ({ ...current, [field]: validateField(field, value) }));
    setSubmitted(false);
  };
  const submit = (event) => {
    event.preventDefault();
    setAttempted(true);
    if (!validate(values)) { setSubmitted(false); return; }
    setSubmitted(true);
  };

  return <Box className="contact-page">
    <Box component="section" className="contact-hero">
      <Container maxWidth="lg">
        <Typography className="contact-eyebrow">Get in Touch</Typography>
        <Typography component="h1">We're Here to Help</Typography>
        <Typography className="contact-lede">Have a question about a gadget, an order, delivery, warranty or returns? We're happy to help you make the right choice.</Typography>
      </Container>
    </Box>

    <Box component="section" className="contact-support-section">
      <Container maxWidth="lg">
        <Box className="contact-section-heading"><Box><Typography className="contact-eyebrow">A little guidance goes a long way</Typography><Typography component="h2">How can we support you?</Typography></Box><Typography>Choose the best place to start. You can also send us a message below.</Typography></Box>
        <Box className="contact-info-grid">{contactCards.map(({ title, copy, icon: Icon, link }) => <Box component={link.startsWith('/') ? Link : 'a'} to={link.startsWith('/') ? link : undefined} href={link.startsWith('#') ? link : undefined} className="contact-info-card" key={title}>
          <Box className="contact-icon"><Icon aria-hidden="true" /></Box><Typography component="h3">{title}</Typography><Typography>{copy}</Typography><span className="contact-card-arrow" aria-hidden="true"><ArrowForwardIcon fontSize="small" /></span>
        </Box>)}</Box>
      </Container>
    </Box>

    <Box component="section" className="contact-enquiry-section" id="enquiry">
      <Container maxWidth="lg">
        <Box className="contact-enquiry-layout">
          <Box className="contact-visual">
            <img src="/original/assets/banners/creator-studio.webp" alt="A thoughtfully arranged GadgetHub technology workspace" />
            <Box className="contact-visual-caption"><Typography className="contact-eyebrow">Your next great setup</Typography><Typography component="h2">Good choices start with good answers.</Typography><Typography>Tell us what you’re looking for, and use this demo form to organise your question.</Typography></Box>
          </Box>
          <Box className="contact-form-panel">
            <Typography className="contact-eyebrow">Send us an enquiry</Typography><Typography component="h2">How can we help?</Typography><Typography className="contact-form-intro">Share a few details and we’ll help you find the right direction.</Typography>
            <Alert severity="info" className="contact-demo-note">Demo form only. Your details stay on this page and are not sent or stored.</Alert>
            {submitted && <Alert severity="success" role="status" className="contact-feedback">Thank you for contacting GadgetHub! Your enquiry has been recorded in this demo.</Alert>}
            <Box component="form" onSubmit={submit} noValidate className="contact-form">
              <TextField label="Full Name" name="name" autoComplete="name" value={values.name} onChange={update('name')} onBlur={() => setErrors((current) => ({ ...current, name: validateField('name', values.name) }))} error={!!errors.name} helperText={errors.name || ' '} required fullWidth inputProps={{ 'aria-describedby': 'contact-name-error' }} />
              <TextField label="Email Address" name="email" type="email" autoComplete="email" value={values.email} onChange={update('email')} onBlur={() => setErrors((current) => ({ ...current, email: validateField('email', values.email) }))} error={!!errors.email} helperText={errors.email || ' '} required fullWidth />
              <TextField label="Contact Number" name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={update('phone')} onBlur={() => setErrors((current) => ({ ...current, phone: validateField('phone', values.phone) }))} error={!!errors.phone} helperText={errors.phone || ' '} required fullWidth />
              <FormControl fullWidth required error={!!errors.type}>
                <InputLabel id="enquiry-type-label">Enquiry Type</InputLabel><Select labelId="enquiry-type-label" id="enquiry-type" name="type" label="Enquiry Type" value={values.type} onChange={update('type')} onBlur={() => setErrors((current) => ({ ...current, type: values.type ? '' : 'Choose an enquiry type.' }))} aria-describedby="enquiry-type-error">
                  {enquiryTypes.map((type) => <MenuItem value={type} key={type}>{type}</MenuItem>)}
                </Select>{errors.type && <FormHelperText id="enquiry-type-error">{errors.type}</FormHelperText>}
              </FormControl>
              <TextField label="Order ID (optional)" name="orderId" value={values.orderId} onChange={update('orderId')} onBlur={() => setErrors((current) => ({ ...current, orderId: validateField('orderId', values.orderId) }))} error={!!errors.orderId} helperText={errors.orderId || 'For demo orders, use GH- followed by 8 digits.'} fullWidth />
              <TextField label="Message" name="message" multiline minRows={4} value={values.message} onChange={update('message')} onBlur={() => setErrors((current) => ({ ...current, message: validateField('message', values.message) }))} error={!!errors.message} helperText={errors.message || '10–1,000 characters'} required fullWidth />
              <Button type="submit" variant="contained" size="large" endIcon={<ArrowForwardIcon />}>Submit Enquiry</Button>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>

    <Box component="section" className="contact-help-section">
      <Container maxWidth="lg">
        <Box className="contact-section-heading"><Box><Typography className="contact-eyebrow">Find your answer</Typography><Typography component="h2">How can we help you?</Typography></Box><Typography>Quick links for the things shoppers ask about most.</Typography></Box>
        <Box className="contact-help-grid">{helpItems.map(([title, copy, Icon, to]) => <Box component={Link} to={to} className="contact-help-card" key={title}><Icon aria-hidden="true"/><Box><Typography component="h3">{title}</Typography><Typography>{copy}</Typography></Box><ArrowForwardIcon className="contact-help-arrow" fontSize="small"/></Box>)}</Box>
      </Container>
    </Box>

    <Box component="section" className="contact-more-section">
      <Container maxWidth="lg" className="contact-more-inner"><Box><Typography className="contact-eyebrow">Good to know</Typography><Typography component="h2">Need more information?</Typography><Typography>Explore the information currently available on GadgetHub.</Typography></Box><Box className="contact-more-links"><Button component={Link} to="/faq">Frequently Asked Questions <ArrowForwardIcon /></Button><Button component={Link} to="/privacy">Privacy Policy <ArrowForwardIcon /></Button><Button component={Link} to="/terms">Terms & Conditions <ArrowForwardIcon /></Button></Box></Container>
    </Box>

    <Box component="section" className="contact-cta-section"><Container maxWidth="lg"><Box className="contact-cta"><Box><Typography className="contact-eyebrow">Shop Smart. Choose Right.</Typography><Typography component="h2">Explore GadgetHub</Typography><Typography>Discover gadgets, compare products and find the right technology for your needs.</Typography></Box><Button component={Link} to="/products" variant="contained" size="large" endIcon={<ArrowForwardIcon />}>Explore Products</Button></Box></Container></Box>
  </Box>;
}
