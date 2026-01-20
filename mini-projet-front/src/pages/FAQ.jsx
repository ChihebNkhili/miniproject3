// src/pages/FAQ.jsx
import { Box, Container, Typography, Stack, Divider, Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export default function FAQ() {
  const faqs = [
    { q: "What is UniClub?", a: "UniClub is a platform for managing university clubs: members, events, documents, and collaboration tools for student organizations and their leadership." },
    { q: "Who can sign up?", a: "Students, faculty advisors, and authorized staff. Some elevated roles require admin verification." },
    { q: "Why is my account pending approval?", a: "Certain roles (club officers, organizers) require approval to reduce fraud. Admins manually verify eligibility." },
    { q: "How do I reset my password?", a: "Use the 'Forgot password' link on the sign-in page. Follow the emailed instructions to reset." },
    { q: "Can I export member lists?", a: "Officers can export member lists in CSV from the club admin panel, subject to university data policies." },
    { q: "How do I create an event?", a: "Only users with Administrator or Moderator roles are authorized to create, edit, publish, or cancel events. Standard users and members do not have permission to create events." },
    { q: "Is UniClub free?", a: "UniClub is currently provided free of charge. Administrators and Moderators may introduce fees after a clearly announced payment deadline. Continued use of paid features after the deadline constitutes acceptance of the applicable fees." },
    { q: "How is my data protected?", a: "We use TLS for transit, hashed passwords, role-based access controls, and periodic security reviews. Report concerns to club@university.edu." },
    { q: "How do I delete my account?", a: "Users cannot directly delete their accounts. Account deletion requests must be submitted to an Administrator. Administrators review and process deletion requests in accordance with data retention and institutional policies." },
    { q: "Who do I contact for support?", a: "Email club@university.edu for help or open a ticket via the support link in your account menu." }
  ];
  return (
    <Box sx={{ minHeight: "100vh", background: "linear-gradient(135deg,#021b79,#0575e6)", py: { xs: 6, md: 12 } }}>
      <Container maxWidth="md">
        <Box sx={{ background: "#fff", borderRadius: 3, p: { xs: 3, md: 6 }, boxShadow: "0 30px 80px rgba(2,6,23,0.35)" }}>
          <Stack spacing={2}>
            <Typography variant="h4" sx={{ fontWeight: 800 }}>Frequently asked questions</Typography>
            <Typography color="text.secondary">Clear answers for common questions about accounts, events, and data.</Typography>

            <Divider sx={{ my: 2 }} />

            <Stack spacing={1}>
              {faqs.map((f, i) => (
                <Accordion key={i} disableGutters>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls={`faq-${i}-content`} id={`faq-${i}-header`}>
                    <Typography sx={{ fontWeight: 700 }}>{f.q}</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography sx={{ color: "text.secondary", lineHeight: 1.7 }}>{f.a}</Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Stack>

            <Divider sx={{ my: 2 }} />

            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              Still need help? Email <a href="mailto:club@university.edu">club@university.edu</a> or use the in-app support widget.
            </Typography>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
