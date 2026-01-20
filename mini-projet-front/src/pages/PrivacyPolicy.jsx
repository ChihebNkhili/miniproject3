// src/pages/PrivacyPolicy.jsx
import { Box, Container, Typography, Stack, Divider, Link as MuiLink, List, ListItemButton } from "@mui/material";

export default function PrivacyPolicy() {
  const year = new Date().getFullYear();
  return (
    <Box sx={{ minHeight: "100vh", background: "linear-gradient(135deg,#0f172a,#0b1220)", py: { xs: 6, md: 12 } }}>
      <Container maxWidth="md">
        <Box sx={{ background: "#fff", borderRadius: 3, p: { xs: 3, md: 6 }, boxShadow: "0 30px 80px rgba(2,6,23,0.6)" }}>
          <Stack spacing={2}>
            <Typography variant="h4" sx={{ fontWeight: 800 }}>Privacy Policy</Typography>
            <Typography color="text.secondary">Last updated: {year}</Typography>

            <Divider sx={{ my: 2 }} />

            <Stack direction={{ xs: "column", md: "row" }} spacing={4}>
              <Box sx={{ minWidth: 220 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>On this page</Typography>
                <List>
                  <ListItemButton component="a" href="#what-we-collect" sx={{ py: 0.5 }}>What we collect</ListItemButton>
                  <ListItemButton component="a" href="#how-we-use" sx={{ py: 0.5 }}>How we use data</ListItemButton>
                  <ListItemButton component="a" href="#third-parties" sx={{ py: 0.5 }}>Third parties</ListItemButton>
                  <ListItemButton component="a" href="#security" sx={{ py: 0.5 }}>Security</ListItemButton>
                  <ListItemButton component="a" href="#your-rights" sx={{ py: 0.5 }}>Your rights</ListItemButton>
                  <ListItemButton component="a" href="#retention" sx={{ py: 0.5 }}>Retention</ListItemButton>
                  <ListItemButton component="a" href="#contact" sx={{ py: 0.5 }}>Contact</ListItemButton>
                </List>
              </Box>

              <Box sx={{ flex: 1 }}>
                <Typography id="what-we-collect" variant="h6" sx={{ fontWeight: 700, mt: 0 }}>
                  What we collect
                </Typography>
                <Typography sx={{ color: "text.secondary", mb: 2, lineHeight: 1.7 }}>
                  We collect information necessary to operate and secure UniClub: account information (name, email, role, university affiliation), profile content you submit, usage and analytics data (pages, actions, timestamps), and technical data (IP address, device, browser).
                </Typography>

                <Typography id="how-we-use" variant="h6" sx={{ fontWeight: 700, mt: 2 }}>
                  How we use data
                </Typography>
                <Typography sx={{ color: "text.secondary", mb: 2, lineHeight: 1.7 }}>
                  We use data to provide core features, verify roles, prevent abuse, maintain security, perform analytics, and send essential notifications. We never sell personal data. Aggregated analytics may be used to improve the service.
                </Typography>

                <Typography id="third-parties" variant="h6" sx={{ fontWeight: 700, mt: 2 }}>
                  Third-party services
                </Typography>
                <Typography sx={{ color: "text.secondary", mb: 2, lineHeight: 1.7 }}>
                  We work with trusted service providers (hosting, email providers, analytics) who access only the data required to perform their function. We require vendors to follow strict security and confidentiality obligations.
                </Typography>

                <Typography id="security" variant="h6" sx={{ fontWeight: 700, mt: 2 }}>
                  Security
                </Typography>
                <Typography sx={{ color: "text.secondary", mb: 2, lineHeight: 1.7 }}>
                  We protect your data using industry best practices: encrypted connections (TLS), hashed passwords, access controls, regular monitoring, and patching. While we take security seriously, no system is impenetrable — report suspected breaches to the contact below immediately.
                </Typography>

                <Typography id="your-rights" variant="h6" sx={{ fontWeight: 700, mt: 2 }}>
                  Your rights
                </Typography>
                <Typography sx={{ color: "text.secondary", mb: 2, lineHeight: 1.7 }}>
                  You can access, correct, export, or request deletion of your personal data. If you wish to exercise your rights or limit processing, contact us. We will respond within applicable statutory timeframes.
                </Typography>

                <Typography id="retention" variant="h6" sx={{ fontWeight: 700, mt: 2 }}>
                  Data retention
                </Typography>
                <Typography sx={{ color: "text.secondary", mb: 2, lineHeight: 1.7 }}>
                  We retain data to support your account, fulfill legal obligations, and resolve disputes. When data is no longer required we delete or anonymize it.
                </Typography>

                <Typography id="children" variant="h6" sx={{ fontWeight: 700, mt: 2 }}>
                  Children
                </Typography>
                <Typography sx={{ color: "text.secondary", mb: 2, lineHeight: 1.7 }}>
                  UniClub is intended for university students and authorized staff. We do not knowingly collect personal data from children under applicable minimum age laws. If you believe we have data of a minor, contact us to remove it.
                </Typography>

                <Typography id="contact" variant="h6" sx={{ fontWeight: 700, mt: 2 }}>
                  Contact
                </Typography>
                <Typography sx={{ color: "text.secondary", mb: 2, lineHeight: 1.7 }}>
                  For privacy questions or requests, email <MuiLink href="mailto:privacy@uniclub.app">privacy@uniclub.app</MuiLink> or submit a request through your account settings. We take complaints seriously and will investigate promptly.
                </Typography>

                <Divider sx={{ my: 3 }} />

                <Typography variant="subtitle2" sx={{ color: "text.secondary" }}>
                  Governing law: These policies are governed by the laws of the jurisdiction in which UniClub operates. This document is for informational purposes and not legal advice.
                </Typography>
              </Box>
            </Stack>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
