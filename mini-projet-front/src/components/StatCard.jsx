import { Card, CardContent, Typography } from "@mui/material";

const StatCard = ({ label, value, accent }) => (
  <Card sx={{ borderTop: `4px solid ${accent}` }}>
    <CardContent>
      <Typography variant="overline" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="h4" sx={{ mt: 1 }}>
        {value}
      </Typography>
    </CardContent>
  </Card>
);

export default StatCard;

