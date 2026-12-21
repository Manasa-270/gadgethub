import { useState } from 'react';
import { Container, Typography, TextField, Button, Box, Alert, RadioGroup, FormControlLabel, Radio, Divider } from '@mui/material';
/* eslint-disable no-useless-escape */

const patterns = {
  name: /^[\p{L}\p{M}][\p{L}\p{M} .'\u2019-]{1,79}$/u,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  phone: /^\+?[0-9][0-9\s-]{9,15}$/,
  address: /^[\p{L}\p{N}][\p{L}\p{N}\s,.'#\/-]{5,120}$/u,
  pin: /^[1-9][0-9]{5}$/,
  upi: /^[\w.-]{2,}@[\w]{2,}$/i,
  card: /^[0-9]{16}$/,
  expiry: /^(0[1-9]|1[0-2])\/[0-9]{2}$/,
  cvv: /^[0-9]{3,4}$/
};
const fieldRules = {
  firstName: ['name', 'Enter a valid first name.'], lastName: ['name', 'Enter a valid last name.'],
  email: ['email', 'Enter a valid email address.'], phone: ['phone', 'Enter a valid mobile number.'],
  address: ['address', 'Enter a valid delivery address.'], city: ['name', 'Enter a valid city.'],
  state: ['name', 'Enter a valid state.'], pin: ['pin', 'Enter a valid 6-digit PIN code.'],
  upi: ['upi', 'Enter a demo UPI ID such as demo@gadgethub.'], card: ['card', 'Enter a 16-digit demo card number.'],
  expiry: ['expiry', 'Use MM/YY format.'], cvv: ['cvv', 'Enter a 3 or 4-digit demo CVV.']
};

export default function CheckoutPage({ cart, onSubmit }) {
  const [data, setData] = useState({});
  const [errors, setErrors] = useState({});
  const [payment, setPayment] = useState('upi');
  const [sent, setSent] = useState(false);
  const hasUnknownPrice = cart.some(item => !Number.isFinite(item.price));
  const hasSnapshotPrice = cart.some(item => item.priceStatus === 'research-snapshot');
  const subtotal = hasUnknownPrice ? null : cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = cart.length ? 99 : 0;
  const change = event => {
    const { name, value } = event.target;
    setData(current => ({ ...current, [name]: value }));
    setErrors(current => ({ ...current, [name]: '' }));
  };
  const validate = () => {
    const next = {};
    ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'state', 'pin'].forEach(key => {
      const [rule, message] = fieldRules[key];
      if (!data[key]?.trim()) next[key] = 'This field is required.';
      else if (!patterns[rule].test(data[key].trim())) next[key] = message;
    });
    if (payment === 'upi' && !patterns.upi.test(data.upi || '')) next.upi = fieldRules.upi[1];
    if (payment === 'card') {
      if (!patterns.card.test((data.card || '').replace(/\s/g, ''))) next.card = fieldRules.card[1];
      if (!patterns.expiry.test(data.expiry || '')) next.expiry = fieldRules.expiry[1];
      if (!patterns.cvv.test(data.cvv || '')) next.cvv = fieldRules.cvv[1];
    }
    setErrors(next);
    return !Object.keys(next).length;
  };
  const submit = event => {
    event.preventDefault();
    if (!cart.length) { setErrors({ cart: 'Your cart is empty. Add products before checking out.' }); return; }
    if (validate()) { onSubmit({ payment }); setData({}); setSent(true); }
  };
  if (!cart.length && !sent) return <Container className="section"><Alert severity="warning">Your cart is empty. Add products before continuing to checkout.</Alert></Container>;

  return <Container className="section checkout-page">
    <Typography variant="h1">Checkout</Typography>
    <Typography className="checkout-note">Complete this frontend-only demo checkout. No real payment or delivery will occur.{hasSnapshotPrice ? ' Research snapshot prices are dated references, not live quotes.' : ''}{hasUnknownPrice ? ' One or more product prices are not verified, so the order total is unavailable.' : ''}</Typography>
    {sent && <Alert severity="success" sx={{ mb: 3 }}>Demo order confirmed and saved to Order History.</Alert>}
    {errors.cart && <Alert severity="error" sx={{ mb: 3 }}>{errors.cart}</Alert>}
    <Box className="checkout-layout">
      <Box component="form" onSubmit={submit} className="checkout-form" noValidate>
        <Typography variant="h2">Delivery details</Typography>
        <Box className="checkout-fields">{[['firstName', 'First name'], ['lastName', 'Last name'], ['email', 'Email address'], ['phone', 'Mobile number'], ['address', 'House number and street'], ['city', 'City'], ['state', 'State'], ['pin', 'PIN code']].map(([name, label]) => <TextField key={name} name={name} label={label} value={data[name] || ''} onChange={change} error={!!errors[name]} helperText={errors[name]} required fullWidth className={name === 'address' ? 'wide-field' : ''} />)}</Box>
        <Typography variant="h2" sx={{ mt: 4 }}>Demo payment method</Typography>
        <RadioGroup value={payment} onChange={event => setPayment(event.target.value)} row><FormControlLabel value="upi" control={<Radio />} label="UPI" /><FormControlLabel value="card" control={<Radio />} label="Debit/Credit Card" /><FormControlLabel value="cod" control={<Radio />} label="Cash on Delivery" /></RadioGroup>
        {payment === 'upi' && <TextField name="upi" label="Demo UPI ID" value={data.upi || ''} onChange={change} error={!!errors.upi} helperText={errors.upi || 'Example: demo@gadgethub'} required fullWidth />}
        {payment === 'card' && <Box className="checkout-fields card-fields"><TextField name="card" label="Demo card number" value={data.card || ''} onChange={change} error={!!errors.card} helperText={errors.card} inputProps={{ maxLength: 16 }} required /><TextField name="expiry" label="Expiry (MM/YY)" value={data.expiry || ''} onChange={change} error={!!errors.expiry} helperText={errors.expiry} required /><TextField name="cvv" label="CVV" value={data.cvv || ''} onChange={change} error={!!errors.cvv} helperText={errors.cvv} inputProps={{ maxLength: 4 }} required /></Box>}
        <Button type="submit" variant="contained" size="large" disabled={sent}>Confirm Demo Order</Button>
      </Box>
      <Box className="checkout-summary">
        <Typography variant="h2">Order summary</Typography>
        {cart.map(item => <Box className="summary-line" key={item.id}><span>{item.name} × {item.quantity}</span><strong>{Number.isFinite(item.price) ? `\u20B9${(item.price * item.quantity).toLocaleString('en-IN')}` : 'Price unavailable'}</strong></Box>)}
        <Divider />
        <Box className="summary-line"><span>Subtotal</span><strong>{subtotal === null ? 'Unavailable' : `\u20B9${subtotal.toLocaleString('en-IN')}`}</strong></Box>
        <Box className="summary-line"><span>Demo delivery</span><strong>{delivery ? `\u20B9${delivery}` : '—'}</strong></Box>
        <Box className="summary-line summary-total"><span>Total</span><strong>{subtotal === null ? 'Unavailable' : `\u20B9${(subtotal + delivery).toLocaleString('en-IN')}`}</strong></Box>
        {hasUnknownPrice && <Typography variant="caption" className="price-reference-note">A total cannot be calculated until every item has a verified price.</Typography>}
        {hasSnapshotPrice && <Typography variant="caption" className="price-reference-note">Research snapshot prices above are not live quotes.</Typography>}
      </Box>
    </Box>
  </Container>;
}
