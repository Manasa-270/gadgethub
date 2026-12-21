import { useState } from 'react';
import { Alert, Button, Checkbox, CircularProgress, FormControlLabel, IconButton, InputAdornment, Stack, TextField, Typography } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom';
import SplitFormLayout from '../components/SplitFormLayout';

const authConfig = {
  login: { eyebrow: 'Welcome back', heading: 'Sign in to your GadgetHub account', submit: 'Sign in', success: 'Demo sign-in complete. Credentials were not checked or saved.' },
  signup: { eyebrow: 'Join GadgetHub', heading: 'Create an account for smarter discovery', submit: 'Create account', success: 'Demo account created for this session. No password or personal details were saved.' },
  forgot: { eyebrow: 'Account recovery', heading: 'Reset your password', submit: 'Send reset link', success: 'Demo recovery request complete. No email was sent or address saved.' }
};
const rules = {
  name: /^[\p{L}\p{M}][\p{L}\p{M} .'\u2019-]{1,79}$/u,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  phone: /^\+?[0-9][0-9\s-]{9,15}$/,
  password: /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[^A-Za-z0-9\s])\S{8,128}$/,
  address: /^[\p{L}\p{N}][\p{L}\p{N}\s,.'#/-]{5,120}$/u,
  pin: /^[1-9][0-9]{5}$/,
  short: /^[\p{L}\p{M}][\p{L}\p{M} .'-]{1,49}$/u,
  message: /^[\s\S]{10,1000}$/
};

function fieldRule(label) {
  const value = label.toLowerCase();
  if (value.includes('email')) return ['email', rules.email, 'Enter a valid email address.'];
  if (value.includes('password')) return ['password', rules.password, 'Use 8+ characters with uppercase, lowercase, a number and a special character.'];
  if (value.includes('mobile') || value.includes('phone')) return ['phone', rules.phone, 'Enter a valid phone number.'];
  if (value.includes('pin')) return ['pin', rules.pin, 'Enter a valid 6-digit PIN code.'];
  if (value.includes('address') || value.includes('street')) return ['address', rules.address, 'Enter a valid address.'];
  if (value.includes('message')) return ['message', rules.message, 'Enter a message between 10 and 1,000 characters.'];
  if (value.includes('name')) return ['name', rules.name, 'Use 2–80 letters, spaces, apostrophes or hyphens.'];
  if (value.includes('city') || value.includes('state') || value.includes('subject')) return ['short', rules.short, 'Use valid letters and spaces only.'];
  return ['short', rules.short, 'Enter a valid value.'];
}

function AuthLinks({ auth }) {
  return <Stack className="auth-links">
    {auth === 'login' ? <>
      <Typography>New to GadgetHub? <Link to="/signup">Create an account</Link></Typography>
      <Typography><Link to="/forgot-password">Forgot your password?</Link></Typography>
    </> : auth === 'signup' ? <Typography>Already have an account? <Link to="/login">Sign in</Link></Typography> : <Typography>Remembered your password? <Link to="/login">Back to sign in</Link></Typography>}
  </Stack>;
}

export default function FormPage({ title, description, fields, onSubmit, cart = [], links = [], auth }) {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const config = auth && authConfig[auth];

  const validate = data => {
    const next = {};
    fields.forEach(field => {
      const value = (data[field.toLowerCase().replaceAll(' ', '-')] || '').trim();
      const [, pattern, message] = fieldRule(field);
      if (!value) next[field] = 'This field is required.';
      else if (!pattern.test(value)) next[field] = message;
    });
    if (auth === 'signup' && data.password !== data['confirm-password']) next['Confirm password'] = 'Passwords do not match.';
    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = event => {
    event.preventDefault();
    setError('');
    const data = Object.fromEntries([...new FormData(event.currentTarget)].map(([key, value]) => [key, typeof value === 'string' ? value.trim() : value]));
    if (!validate(data)) return;
    if (onSubmit && cart.length === 0) { setError('Your cart is empty. Add products before continuing to checkout.'); return; }
    setLoading(true);
    setTimeout(() => {
      const result = onSubmit?.(data);
      setLoading(false);
      setSent(true);
      if (result) setTimeout(() => navigate('/orders'), 350);
    }, 450);
  };

  const form = <Stack component="form" spacing={2} onSubmit={submit} noValidate className="shared-auth-form">
    {fields.map(field => {
      const password = /password/i.test(field);
      const [key, , message] = fieldRule(field);
      return <TextField key={field} name={field.toLowerCase().replaceAll(' ', '-')} label={field} type={password ? (showPassword ? 'text' : 'password') : /email/i.test(field) ? 'email' : /number|pin|mobile/i.test(field) ? 'tel' : 'text'} required fullWidth error={!!fieldErrors[field]} helperText={fieldErrors[field] || undefined} onBlur={event => {
        const value = event.target.value.trim();
        if (!value) setFieldErrors(current => ({ ...current, [field]: 'This field is required.' }));
        else if (!rules[key].test(value)) setFieldErrors(current => ({ ...current, [field]: message }));
      }} autoComplete={auth === 'login' ? (password ? 'current-password' : 'username') : password ? 'new-password' : undefined} InputProps={password ? { endAdornment: <InputAdornment position="end"><IconButton onClick={() => setShowPassword(current => !current)} edge="end" aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <VisibilityOff /> : <Visibility />}</IconButton></InputAdornment> } : undefined} />;
    })}
    {auth === 'login' && <FormControlLabel control={<Checkbox size="small" />} label="Remember me for this demo session" />}
    <Button type="submit" variant="contained" size="large" disabled={loading}>{loading ? <><CircularProgress size={20} color="inherit" sx={{ mr: 1 }} />Processing…</> : config?.submit || (onSubmit ? 'Confirm Demo Order' : 'Submit Demo Form')}</Button>
    {links.map(([label, to]) => <Button key={label} component={Link} to={to}>{label}</Button>)}
    {sent && <Alert severity="success">{config?.success || 'Demo form submitted locally. No information was transmitted.'}</Alert>}
  </Stack>;

  return <SplitFormLayout className="auth-split-form" eyebrow={config?.eyebrow || title} title={config?.heading || title} description={description}>
    {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
    {form}
    {auth && <AuthLinks auth={auth} />}
    <Button component={Link} to="/" className="auth-home-link">Return to GadgetHub</Button>
  </SplitFormLayout>;
}
