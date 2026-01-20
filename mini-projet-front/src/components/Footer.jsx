import {
  Box,
  Container,
  Grid,
  Typography,
  Stack,
  IconButton,
  Link as MuiLink,
  Divider,
  alpha,
  Button,
  TextField,
  useTheme,
} from "@mui/material";
import {
  School,
  Email,
  Phone,
  LocationOn,
  Facebook,
  Instagram,
  Twitter,
  LinkedIn,
  YouTube,
  Send,
  ArrowRight,
} from "@mui/icons-material";
import { Link } from "react-router-dom";

const Footer = () => {
  const theme = useTheme();

  const quickLinks = [
    { label: "Events Calendar", path: "/events" },
    { label: "Our Partners", path: "/partners" },
    { label: "Join Our Team", path: "/register" },
    { label: "Campus Location", path: "/location" },
    { label: "Member Resources", path: "/resources" },
  ];

  const studentResources = [
    { label: "Project Guidelines", path: "/projects" },
    { label: "Mentorship Program", path: "/mentorship" },
    { label: "Workshop Materials", path: "/materials" },
    { label: "Leadership Opportunities", path: "/leadership" },
    { label: "Alumni Network", path: "/alumni" },
  ];

  const socialLinks = [
    { icon: <Facebook />, label: "Facebook", color: "#1877F2", url: "https://facebook.com/uniclub" },
    { icon: <Instagram />, label: "Instagram", color: "#E4405F", url: "https://instagram.com/uniclub" },
    { icon: <Twitter />, label: "Twitter", color: "#1DA1F2", url: "https://twitter.com/uniclub" },
    { icon: <LinkedIn />, label: "LinkedIn", color: "#0A66C2", url: "https://linkedin.com/company/uniclub" },
    { icon: <YouTube />, label: "YouTube", color: "#FF0000", url: "https://youtube.com/uniclub" },
  ];

  const contactInfo = [
    { icon: <Email />, text: "club@university.edu", link: "mailto:club@university.edu" },
    { icon: <Phone />, text: "+1 (555) 123-4567", link: "tel:+15551234567" },
    { icon: <LocationOn />, text: "Student Center, Room 205\nUniversity Campus", link: "/location" },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "grey.900",
        color: "white",
        mt: 'auto',
        pt: 8,
        pb: 4,
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
        }
      }}
    >
      {/* Decorative Elements */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          right: 0,
          width: 300,
          height: 300,
          pointerEvents: 'none',
          background: `radial-gradient(circle, ${alpha(theme.palette.primary.main, 0.1)} 0%, transparent 70%)`,
          transform: 'translate(30%, 30%)',
        }}
      />

      
      <Container maxWidth="lg">
        <Grid container spacing={6}>
          {/* Brand & Description */}
          <Grid item xs={12} md={4}>
            <Stack spacing={3}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <School sx={{ fontSize: 40, color: theme.palette.primary.light }} />
                <Box>
                  <Typography variant="h4" fontWeight={800} color="primary.light">
                    UniClub
                  </Typography>
                  <Typography variant="caption" color="grey.400" sx={{ letterSpacing: 2 }}>
                    University Student Club
                  </Typography>
                </Box>
              </Stack>
              
              <Typography variant="body1" color="grey.300" sx={{ lineHeight: 1.7 }}>
                Empowering students through collaboration, innovation, and real-world experience. 
                Join our community of makers, thinkers, and future leaders.
              </Typography>
              
              {/* Social Media */}
              <Stack spacing={2}>
                <Typography variant="subtitle2" fontWeight={600} color="grey.200">
                  Connect With Us
                </Typography>
                <Stack direction="row" spacing={1}>
                  {socialLinks.map((social, index) => (
                    <IconButton
                      key={index}
                      component="a"
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        bgcolor: alpha(social.color, 0.1),
                        color: 'white',
                        '&:hover': {
                          bgcolor: social.color,
                          transform: 'translateY(-3px)',
                        },
                        transition: 'all 0.2s',
                      }}
                      aria-label={social.label}
                    >
                      {social.icon}
                    </IconButton>
                  ))}
                </Stack>
              </Stack>
            </Stack>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={6} md={4}>
            <Stack spacing={3}>
              <Typography variant="h6" fontWeight={700} color="primary.light">
                Quick Links
              </Typography>
              <Stack spacing={1.5}>
                {quickLinks.map((link) => (
                  <MuiLink
                    key={link.path}
                    component={Link}
                    to={link.path}
                    sx={{
                      color: 'grey.300',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      py: 0.5,
                      '&:hover': {
                        color: 'primary.light',
                        transform: 'translateX(4px)',
                      },
                      transition: 'all 0.2s',
                    }}
                  >
                    <ArrowRight fontSize="small" />
                    <Typography variant="body2">
                      {link.label}
                    </Typography>
                  </MuiLink>
                ))}
              </Stack>
            </Stack>
          </Grid>

          {/* Student Resources */}
          <Grid item xs={12} sm={6} md={4}>
            <Stack spacing={3}>
              <Typography variant="h6" fontWeight={700} color="primary.light">
                Student Resources
              </Typography>
              <Stack spacing={1.5}>
                {studentResources.map((link) => (
                  <MuiLink
                    key={link.path}
                    component={Link}
                    to={link.path}
                    sx={{
                      color: 'grey.300',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      py: 0.5,
                      '&:hover': {
                        color: 'primary.light',
                        transform: 'translateX(4px)',
                      },
                      transition: 'all 0.2s',
                    }}
                  >
                    <ArrowRight fontSize="small" />
                    <Typography variant="body2">
                      {link.label}
                    </Typography>
                  </MuiLink>
                ))}
              </Stack>
            </Stack>
          </Grid>
        </Grid>

        {/* Contact Information */}
        <Box sx={{ mt: 6, mb: 4 }}>
          <Grid container spacing={4}>
            <Grid item xs={12} md={8}>
              <Typography variant="h6" fontWeight={700} color="primary.light" gutterBottom>
                Get In Touch
              </Typography>
              <Grid container spacing={3}>
                {contactInfo.map((contact, index) => (
                  <Grid item xs={12} sm={4} key={index}>
                    <Stack direction="row" spacing={2} alignItems="flex-start">
                      <Box sx={{ 
                        color: 'primary.light',
                        mt: 0.5,
                      }}>
                        {contact.icon}
                      </Box>
                      <MuiLink
                        href={contact.link}
                        sx={{
                          color: 'grey.300',
                          textDecoration: 'none',
                          '&:hover': {
                            color: 'primary.light',
                          },
                          whiteSpace: 'pre-line',
                        }}
                      >
                        <Typography variant="body2">
                          {contact.text}
                        </Typography>
                      </MuiLink>
                    </Stack>
                  </Grid>
                ))}
              </Grid>
            </Grid>
            
            {/* Newsletter Signup */}
            <Grid item xs={12} md={4}>
              <Typography variant="h6" fontWeight={700} color="primary.light" gutterBottom>
                Stay Updated
              </Typography>
              <Typography variant="body2" color="grey.300" gutterBottom>
                Subscribe to our newsletter for event updates and announcements.
              </Typography>
              <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                <TextField
                  placeholder="Your email"
                  size="small"
                  variant="outlined"
                  sx={{
                    flex: 1,
                    '& .MuiOutlinedInput-root': {
                      bgcolor: 'grey.800',
                      color: 'white',
                      '& fieldset': {
                        borderColor: 'grey.700',
                      },
                      '&:hover fieldset': {
                        borderColor: 'primary.main',
                      },
                    },
                  }}
                />
                <Button
                  variant="contained"
                  startIcon={<Send />}
                  sx={{
                    bgcolor: 'primary.main',
                    '&:hover': {
                      bgcolor: 'primary.dark',
                      transform: 'translateY(-2px)',
                    },
                    transition: 'all 0.2s',
                  }}
                >
                  Subscribe
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </Box>

        <Divider sx={{ my: 4, borderColor: 'grey.800' }} />

        {/* Bottom Bar */}
        <Box sx={{ 
          display: 'flex', 
          flexDirection: { xs: 'column', md: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', md: 'center' },
          gap: 2,
        }}>
          {/* Copyright & University Affiliation */}
          <Box>
            <Typography variant="body2" color="grey.400">
              © {currentYear} UniClub • University Student Club
            </Typography>
            <Typography variant="caption" color="grey.500" sx={{ display: 'block', mt: 0.5 }}>
              Affiliated with University Student Activities Office
            </Typography>
          </Box>
          
          {/* Legal Links */}
          <Stack direction="row" spacing={3} flexWrap="wrap">
            <MuiLink
              component={Link}
              to="/privacypolicy"
              sx={{
                color: 'grey.400',
                textDecoration: 'none',
                fontSize: '0.875rem',
                '&:hover': {
                  color: 'primary.light',
                },
              }}
            >
              Privacy Policy
            </MuiLink>
            <MuiLink
              component={Link}
              to="/termsofuse"
              sx={{
                color: 'grey.400',
                textDecoration: 'none',
                fontSize: '0.875rem',
                '&:hover': {
                  color: 'primary.light',
                },
              }}
            >
              Terms of Use
            </MuiLink>
            <MuiLink
              component={Link}
              to="/accessibility"
              sx={{
                color: 'grey.400',
                textDecoration: 'none',
                fontSize: '0.875rem',
                '&:hover': {
                  color: 'primary.light',
                },
              }}
            >
              Accessibility
            </MuiLink>
            <MuiLink
              component={Link}
              to="/faq"
              sx={{
                cursor: "pointer",
                color: "grey.400",
                textDecoration: "none",
                fontSize: "0.875rem",
                '&:hover': {
                  color: 'primary.light',
                },
              }}
            >
              FAQ
            </MuiLink>
          </Stack>
        </Box>

        {/* University Partnership Note */}
        <Box
          sx={{
            mt: 4,
            pt: 3,
            borderTop: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
            textAlign: 'center',
          }}
        >
          <Typography variant="caption" color="grey.500">
            This student club is officially recognized and supported by the University Student Government. 
            All events comply with university policies and guidelines.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;