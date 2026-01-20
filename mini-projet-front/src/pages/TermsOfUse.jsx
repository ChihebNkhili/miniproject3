// src/pages/TermsOfUse.jsx
import { Box, Container, Typography, Stack, Divider, List, ListItemButton, Link as MuiLink } from "@mui/material";

export default function TermsOfUse() {
  const year = new Date().getFullYear();
  return (
    <Box sx={{ minHeight: "100vh", background: "linear-gradient(135deg,#1e293b,#0f1724)", py: { xs: 6, md: 12 } }}>
      <Container maxWidth="md">
        <Box sx={{ background: "#fff", borderRadius: 3, p: { xs: 3, md: 6 }, boxShadow: "0 30px 80px rgba(2,6,23,0.6)" }}>
          <Stack spacing={2}>
            <Typography variant="h4" sx={{ fontWeight: 800 }}>Terms of Use</Typography>
            <Typography color="text.secondary">Last updated: {year}</Typography>

            <Divider sx={{ my: 2 }} />

            <Stack spacing={2}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>Agreement to Terms</Typography>
              <Typography sx={{ color: "text.secondary", lineHeight: 1.7 }}>
                By using UniClub you agree to these Terms. If you do not agree, do not use the platform.
              </Typography>

              <Typography variant="h6" sx={{ fontWeight: 700, mt: 1 }}>Eligibility</Typography>
              <Typography sx={{ color: "text.secondary", lineHeight: 1.7 }}>
                You must be a student, staff, faculty member, or otherwise authorized by your institution to register an account. Providing false information or impersonating others is prohibited.
              </Typography>

              <Typography variant="h6" sx={{ fontWeight: 700, mt: 1 }}>Account responsibilities</Typography>
              <Typography sx={{ color: "text.secondary", lineHeight: 1.7 }}>
                Keep credentials secure. All activity under your account is your responsibility. Report unauthorized access immediately.
              </Typography>

              <Typography variant="h6" sx={{ fontWeight: 700, mt: 1 }}>Acceptable use & Content</Typography>
              <Typography sx={{ color: "text.secondary", lineHeight: 1.7 }}>
                Do not post illegal, discriminatory, harassing, or infringing material. Respect other users. UniClub may remove content that violates policy and may suspend accounts for abuse.
              </Typography>

              <Typography variant="h6" sx={{ fontWeight: 700, mt: 1 }}>Intellectual property</Typography>
              <Typography sx={{ color: "text.secondary", lineHeight: 1.7 }}>
                You retain ownership of content you upload. You grant UniClub a license to display and distribute content within the platform and for operational purposes.
              </Typography>

              <Typography variant="h6" sx={{ fontWeight: 700, mt: 1 }}>Limitation of liability</Typography>
              <Typography sx={{ color: "text.secondary", lineHeight: 1.7 }}>
                UniClub is provided "as is". We are not liable for indirect damages, lost data, or service interruptions except where required by law. Use the platform at your own risk.
              </Typography>

              <Typography variant="h6" sx={{ fontWeight: 700, mt: 1 }}>Indemnification</Typography>
              <Typography sx={{ color: "text.secondary", lineHeight: 1.7 }}>
                You agree to indemnify UniClub from claims arising out of your misuse of the service or breach of these Terms.
              </Typography>

              <Typography variant="h6" sx={{ fontWeight: 700, mt: 1 }}>Termination & Suspension</Typography>
              <Typography sx={{ color: "text.secondary", lineHeight: 1.7 }}>
                UniClub may suspend or terminate accounts that violate policies or present security risks. We may delete content or close accounts at our discretion in accordance with applicable law.
              </Typography>

              <Typography variant="h6" sx={{ fontWeight: 700, mt: 1 }}>Changes to Terms</Typography>
              <Typography sx={{ color: "text.secondary", lineHeight: 1.7 }}>
                We may update terms. Material changes will be communicated. Continued use after notice constitutes acceptance.
              </Typography>

              <Typography variant="h6" sx={{ fontWeight: 700, mt: 1 }}>Governing law & Dispute Resolution</Typography>
              <Typography sx={{ color: "text.secondary", lineHeight: 1.7 }}>
                These Terms are governed by the laws of the jurisdiction where UniClub operates. Disputes will be resolved in local courts unless otherwise required by law.
              </Typography>

              <Divider sx={{ my: 2 }} />

              <Typography sx={{ color: "text.secondary" }}>
                Questions about these Terms: <MuiLink href="mailto:club@university.edu">club@university.edu</MuiLink>
              </Typography>
            </Stack>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
