import { Box, Container, Typography } from '@mui/material';

const visualImage = '/original/assets/banners/herobanner.webp';

export default function SplitFormLayout({ eyebrow, title, description, action, children, className = '' }) {
  return <Box component="section" className={`split-form-layout ${className}`}>
    <Box className="split-form-visual" aria-label="GadgetHub electronics">
      <img src={visualImage} alt="A curated collection of everyday electronics" />
      <Box className="split-form-brand">
        <Typography component="strong">GadgetHub</Typography>
        <Typography component="span">Discover Smart. Choose Better.</Typography>
      </Box>
    </Box>
    <Box className="split-form-main">
      <Container maxWidth="md" className="split-form-content">
        {eyebrow && <Typography className="eyebrow eyebrow-dark split-form-eyebrow">{eyebrow}</Typography>}
        <Typography component="h1" variant="h1" className="split-form-title">{title}</Typography>
        {description && <Typography className="split-form-description">{description}</Typography>}
        {action && <Box className="split-form-action">{action}</Box>}
        {children}
      </Container>
    </Box>
  </Box>;
}
