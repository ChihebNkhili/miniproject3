import { Card, CardContent, CardActions, Typography, Chip, Stack, Button } from "@mui/material";
import dayjs from "dayjs";

const EventCard = ({ event, onRegister, disableAction }) => (
  <Card>
    <CardContent>
      <Typography variant="overline" color="text.secondary">
        {dayjs(event.date).format("MMM D, YYYY • HH:mm")}
      </Typography>
      <Typography variant="h5" sx={{ mt: 1, mb: 1 }}>
        {event.title}
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        {event.description}
      </Typography>
      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
        {event.tags?.map((tag) => (
          <Chip key={tag} label={tag} size="small" color="primary" variant="outlined" />
        ))}
      </Stack>
      <Typography variant="body2" sx={{ mt: 2 }}>
        Capacity: {event.attendees?.length || 0}/{event.capacity}
      </Typography>
    </CardContent>
    {onRegister && (
      <CardActions>
        <Button variant="contained" onClick={() => onRegister(event)} disabled={disableAction}>
          Register
        </Button>
      </CardActions>
    )}
  </Card>
);

export default EventCard;

