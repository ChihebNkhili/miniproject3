import { Card, CardContent, CardMedia, Typography, Button, Stack } from "@mui/material";

const PartnerCard = ({ partner }) => (
  <Card>
    <CardMedia component="img" height="120" image={partner.logoUrl} alt={partner.name} sx={{ objectFit: "contain" }} />
    <CardContent>
      <Typography variant="h6">{partner.name}</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        {partner.description}
      </Typography>
      {partner.website && (
        <Stack direction="row">
          <Button size="small" href={partner.website} target="_blank" rel="noreferrer">
            Visit
          </Button>
        </Stack>
      )}
    </CardContent>
  </Card>
);

export default PartnerCard;

