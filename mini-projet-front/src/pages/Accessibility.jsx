// src/pages/Accessibility.jsx
import { Box, Container, Typography, Stack, Divider, Button, Link as MuiLink } from "@mui/material";

export default function Accessibility() {
  const year = new Date().getFullYear();
  return (
    <Box sx={{ minHeight: "100vh", background: "linear-gradient(135deg,#073b4c,#118ab2)", py: { xs: 6, md: 12 } }}>
      <Container maxWidth="md">
        <Box sx={{ background: "#fff", borderRadius: 3, p: { xs: 3, md: 6 }, boxShadow: "0 30px 80px rgba(2,6,23,0.35)" }}>
          <Stack spacing={2}>
            <Typography variant="h4" sx={{ fontWeight: 800 }}>Accessibility</Typography>
            <Typography color="text.secondary">Last reviewed: {year}</Typography>

            <Divider sx={{ my: 2 }} />

            <Typography variant="h6" sx={{ fontWeight: 700 }}>Our commitment</Typography>
            <Typography sx={{ color: "text.secondary", lineHeight: 1.7 }}>
              UniClub is committed to making the platform usable for everyone, including people with disabilities. We design and test features for keyboard navigation, screen reader support, and readable contrast.
            </Typography>

            <Typography variant="h6" sx={{ fontWeight: 700, mt: 1 }}>Standards & practices</Typography>
            <Typography sx={{ color: "text.secondary", lineHeight: 1.7 }}>
              We aim to conform to WCAG 2.1 AA standards where feasible. New features are evaluated for accessibility before release; we prioritize semantic HTML, ARIA roles when needed, focus management, and consistent keyboard order.
            </Typography>

            <Typography variant="h6" sx={{ fontWeight: 700, mt: 1 }}>What we provide</Typography>
            <Stack spacing={1} sx={{ color: "text.secondary" }}>
              <Typography>Keyboard-friendly navigation and focus outlines</Typography>
              <Typography>Screen-reader-friendly labels and document landmarks</Typography>
              <Typography>High contrast and scalable typography</Typography>
              <Typography>Accessible forms with clear validation and error messages</Typography>
            </Stack>

            <Typography variant="h6" sx={{ fontWeight: 700, mt: 1 }}>Known limitations</Typography>
            <Typography sx={{ color: "text.secondary", lineHeight: 1.7 }}>
              Some third-party embeds or legacy content may not fully meet WCAG AA. We track these issues and patch them as a priority.
            </Typography>

            <Typography variant="h6" sx={{ fontWeight: 700, mt: 1 }}>Requesting help or reporting issues</Typography>
            <Typography sx={{ color: "text.secondary", lineHeight: 1.7 }}>
              If you experience accessibility problems, email <MuiLink href="mailto:club@university.edu">club@university.edu</MuiLink> with a description, device, browser, and steps to reproduce. For urgent accessibility needs we will prioritize response.
            </Typography>

            <Box sx={{ mt: 2 }}>
              <Button variant="contained" href="mailto:club@university.edu">Report an accessibility issue</Button>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Typography variant="caption" color="text.secondary">
              This statement is subject to updates as we improve the platform. We welcome feedback and partnership with accessibility-focused student groups.
            </Typography>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
