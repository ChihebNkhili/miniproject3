import { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Typography,
  Alert,
  Card,
  CardContent,
  Avatar,
  Button,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  useTheme,
  Chip,
  Paper,
  alpha,
  LinearProgress,
  IconButton,
  Tooltip,
  ToggleButtonGroup,
  ToggleButton,
  Container,
  Badge,
  Snackbar,
} from "@mui/material";
import {
  Event as EventIcon,
  LocationOn,
  People,
  CalendarToday,
  AccessTime,
  Whatshot,
  FilterList,
  ArrowForward,
  Share,
  BookmarkBorder,
  Bookmark,
  CheckCircle,
} from "@mui/icons-material";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const EventsPage = () => {
  const theme = useTheme();
  const { isAuthenticated, user } = useAuth();
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [error, setError] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("upcoming");
  const [bookmarkedEvents, setBookmarkedEvents] = useState(new Set());
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const { data } = await api.get("/events");
        setEvents(data);
        setFilteredEvents(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load events");
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  useEffect(() => {
    let filtered = [...events];

    // Filter by pole
    if (filter !== "all") {
      filtered = filtered.filter(event => event.pole === filter);
    }

    // Sort events
    if (sortBy === "upcoming") {
      filtered = filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (sortBy === "popular") {
      filtered = filtered.sort((a, b) => (b.attendees?.length || 0) - (a.attendees?.length || 0));
    }

    setFilteredEvents(filtered);
  }, [events, filter, sortBy]);

  const handleRegister = async (event) => {
  try {
    setError(null);
    const { data } = await api.post(`/events/${event._id}/register`);
    setEvents((prev) =>
      prev.map((item) => (item._id === data._id ? data : item))
    );
    setSelectedEvent(data);
    
    // Show success message
    setSuccessMessage(`Successfully registered for "${event.title}"!`);
    setRegistrationSuccess(true);
    
  } catch (err) {
    setError(err.response?.data?.message || "Unable to register");
  }
};

  const getPoleColor = (pole) => {
    const colors = {
      pole1: theme.palette.primary.main,
      pole2: theme.palette.secondary.main,
      pole3: theme.palette.success.main,
      pole4: theme.palette.warning.main,
      pole5: theme.palette.info.main,
    };
    return colors[pole] || theme.palette.grey[500];
  };

  const isEventUpcoming = (eventDate) => {
    return new Date(eventDate) > new Date();
  };

  const isUserRegistered = (event) => {
    if (!user || !event.attendees) return false;
    return event.attendees.some(attendee => attendee._id === user._id);
  };

  const handleBookmark = (eventId) => {
    const newBookmarks = new Set(bookmarkedEvents);
    if (newBookmarks.has(eventId)) {
      newBookmarks.delete(eventId);
    } else {
      newBookmarks.add(eventId);
    }
    setBookmarkedEvents(newBookmarks);
  };

  const poles = ["all", "pole1", "pole2", "pole3", "pole4", "pole5"];

  if (loading) {
    return (
      <Box sx={{ width: '100%', py: 10 }}>
        <LinearProgress />
        <Typography align="center" sx={{ mt: 2 }}>
          Loading events...
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ 
      minHeight: '100vh',
      background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.03)} 0%, ${alpha(theme.palette.secondary.main, 0.02)} 100%)`,
      pb: 8,
    }}>
      {/* Enhanced Header */}
      <Box sx={{ 
        py: 8,
        background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 100%)`,
        borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
        position: 'relative',
        overflow: 'hidden',
      }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="overline" color="primary.main" fontWeight={800} sx={{ letterSpacing: 2 }}>
              UNICLUB EVENTS
            </Typography>
            <Typography variant="h1" sx={{ 
              fontWeight: 900,
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              lineHeight: 1.1,
              background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 2,
            }}>
              Discover & Participate
            </Typography>
            <Typography variant="h5" sx={{ 
              fontWeight: 400,
              color: 'text.secondary',
              maxWidth: 800,
              mx: 'auto',
              mb: 4,
            }}>
              Find events from all poles and join the ones that spark your interest. Learn, network, and grow.
            </Typography>

            {/* Stats */}
            <Stack direction="row" spacing={4} justifyContent="center" flexWrap="wrap" gap={3}>
              {[
                { value: events.length, label: 'Total Events', icon: <EventIcon /> },
                { value: events.filter(e => isEventUpcoming(e.date)).length, label: 'Upcoming', icon: <CalendarToday /> },
                { value: events.reduce((acc, e) => acc + (e.attendees?.length || 0), 0), label: 'Total Participants', icon: <People /> },
                { value: events.filter(e => e.capacity && e.attendees?.length >= e.capacity * 0.8).length, label: 'Popular Events', icon: <Whatshot /> },
              ].map((stat, index) => (
                <Box key={index} sx={{ textAlign: 'center' }}>
                  <Typography variant="h2" fontWeight={900} sx={{ 
                    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}>
                    {stat.value}
                  </Typography>
                  <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                    <Box sx={{ color: 'primary.main' }}>{stat.icon}</Box>
                    <Typography variant="body2" color="text.secondary">
                      {stat.label}
                    </Typography>
                  </Stack>
                </Box>
              ))}
            </Stack>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ mt: 4 }}>
        {error && (
          <Alert 
            severity="error" 
            sx={{ mb: 3, borderRadius: 2 }}
            onClose={() => setError(null)}
          >
            {error}
          </Alert>
        )}

        {/* Filter & Sort Bar */}
        <Paper sx={{ 
          p: 3, 
          mb: 4,
          borderRadius: 3,
          background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.9)} 0%, ${alpha(theme.palette.background.paper, 0.7)} 100%)`,
          backdropFilter: 'blur(10px)',
          border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
        }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h6" fontWeight={700} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <FilterList /> Filter Events
              </Typography>
              <ToggleButtonGroup
                value={filter}
                exclusive
                onChange={(e, value) => value && setFilter(value)}
                size="small"
                sx={{ flexWrap: 'wrap', gap: 1 }}
              >
                {poles.map((pole) => (
                  <ToggleButton key={pole} value={pole} sx={{ borderRadius: 2 }}>
                    {pole === 'all' ? 'All Poles' : pole.toUpperCase()}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" fontWeight={700} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <EventIcon /> Sort By
              </Typography>
              <ToggleButtonGroup
                value={sortBy}
                exclusive
                onChange={(e, value) => value && setSortBy(value)}
                size="small"
                sx={{ flexWrap: 'wrap', gap: 1 }}
              >
                <ToggleButton value="upcoming" sx={{ borderRadius: 2 }}>
                  <CalendarToday sx={{ mr: 1, fontSize: 16 }} />
                  Upcoming
                </ToggleButton>
                <ToggleButton value="popular" sx={{ borderRadius: 2 }}>
                  <Whatshot sx={{ mr: 1, fontSize: 16 }} />
                  Popular
                </ToggleButton>
              </ToggleButtonGroup>
            </Grid>
          </Grid>

          {/* Active Filters */}
          {(filter !== "all" || sortBy !== "upcoming") && (
            <Box sx={{ mt: 2, pt: 2, borderTop: `1px solid ${alpha(theme.palette.divider, 0.1)}` }}>
              <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                {filter !== "all" && (
                  <Chip
                    label={`Pole: ${filter.toUpperCase()}`}
                    onDelete={() => setFilter("all")}
                    size="small"
                    color="primary"
                  />
                )}
                {sortBy !== "upcoming" && (
                  <Chip
                    label={`Sorted by: ${sortBy === 'popular' ? 'Popularity' : 'Upcoming'}`}
                    onDelete={() => setSortBy("upcoming")}
                    size="small"
                    color="secondary"
                  />
                )}
                <Button
                  size="small"
                  onClick={() => {
                    setFilter("all");
                    setSortBy("upcoming");
                  }}
                  sx={{ ml: 'auto' }}
                >
                  Clear All
                </Button>
              </Stack>
            </Box>
          )}
        </Paper>

        {/* Events Grid */}
        <Typography variant="h5" fontWeight={900} sx={{ mb: 3 }}>
          {filteredEvents.length} Event{filteredEvents.length !== 1 ? 's' : ''} Available
        </Typography>

        {filteredEvents.length === 0 ? (
          <Paper sx={{ 
            p: 8, 
            textAlign: 'center',
            borderRadius: 3,
            background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.9)} 0%, ${alpha(theme.palette.background.paper, 0.7)} 100%)`,
            backdropFilter: 'blur(10px)',
            border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
          }}>
            <EventIcon sx={{ fontSize: 60, color: "action.disabled", mb: 2 }} />
            <Typography variant="h5" color="text.secondary" gutterBottom>
              No events found
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
              Try changing your filters or check back later for new events.
            </Typography>
          </Paper>
        ) : (
          <Grid container spacing={3}>
            {filteredEvents.map((event) => {
              const isUpcoming = isEventUpcoming(event.date);
              const isRegistered = isUserRegistered(event);
              const isBookmarked = bookmarkedEvents.has(event._id);
              const attendance = event.attendees?.length || 0;
              const capacity = event.capacity || 0;
              const attendancePercentage = capacity > 0 ? (attendance / capacity) * 100 : 0;

              return (
                <Grid item xs={12} md={6} lg={4} key={event._id}>
                  <Card
                    sx={{
                      borderRadius: 3,
                      overflow: 'hidden',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                      position: 'relative',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: `0 20px 40px ${alpha(theme.palette.primary.main, 0.15)}`,
                        '& .event-image': {
                          transform: 'scale(1.05)',
                        },
                      },
                    }}
                    onClick={() => setSelectedEvent(event)}
                  >
                    {/* Event Image */}
                    <Box
                      className="event-image"
                      sx={{
                        height: 200,
                        background: event.image 
                          ? `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${event.image})`
                          : `linear-gradient(135deg, ${getPoleColor(event.pole)} 0%, ${alpha(getPoleColor(event.pole), 0.7)} 100%)`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        transition: 'transform 0.3s ease',
                        position: 'relative',
                      }}
                    >
                      {/* Bookmark Button */}
                      <IconButton
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBookmark(event._id);
                        }}
                        sx={{
                          position: 'absolute',
                          top: 12,
                          right: 12,
                          bgcolor: 'rgba(255,255,255,0.9)',
                          '&:hover': { bgcolor: 'white' }
                        }}
                      >
                        {isBookmarked ? (
                          <Bookmark color="primary" />
                        ) : (
                          <BookmarkBorder />
                        )}
                      </IconButton>

                      {/* Pole Badge */}
                      <Chip
                        label={event.pole ? event.pole.toUpperCase() : 'ALL'}
                        sx={{
                          position: 'absolute',
                          top: 12,
                          left: 12,
                          bgcolor: getPoleColor(event.pole),
                          color: 'white',
                          fontWeight: 700,
                        }}
                        size="small"
                      />

                      {/* Status Badge */}
                      <Chip
                        label={isUpcoming ? 'UPCOMING' : 'PAST'}
                        sx={{
                          position: 'absolute',
                          bottom: 12,
                          right: 12,
                          bgcolor: isUpcoming ? 'success.main' : 'grey.500',
                          color: 'white',
                          fontWeight: 700,
                        }}
                        size="small"
                      />
                    </Box>

                    <CardContent>
                      <Stack spacing={2}>
                        {/* Title & Actions */}
                        <Box>
                          <Typography variant="h6" fontWeight={900} gutterBottom sx={{ 
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                          }}>
                            {event.title}
                          </Typography>
                          
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Chip
                              icon={<CalendarToday sx={{ fontSize: 14 }} />}
                              label={new Date(event.date).toLocaleDateString()}
                              size="small"
                              variant="outlined"
                            />
                            <Chip
                              icon={<AccessTime sx={{ fontSize: 14 }} />}
                              label={new Date(event.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              size="small"
                              variant="outlined"
                            />
                          </Stack>
                        </Box>

                        {/* Location */}
                        <Stack direction="row" spacing={1} alignItems="center">
                          <LocationOn sx={{ color: 'text.secondary', fontSize: 20 }} />
                          <Typography variant="body2" color="text.secondary">
                            {event.location}
                          </Typography>
                        </Stack>

                        {/* Description */}
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                            lineHeight: 1.5,
                          }}
                        >
                          {event.description}
                        </Typography>

                        {/* Attendance Progress */}
                        <Box>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                            <Typography variant="caption" color="text.secondary">
                              <People sx={{ verticalAlign: 'middle', fontSize: 14, mr: 0.5 }} />
                              {attendance} / {capacity || '∞'} registered
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {Math.round(attendancePercentage)}%
                            </Typography>
                          </Stack>
                          <LinearProgress 
                            variant="determinate" 
                            value={Math.min(attendancePercentage, 100)} 
                            sx={{ 
                              height: 6, 
                              borderRadius: 3,
                              bgcolor: alpha(theme.palette.primary.main, 0.1),
                            }} 
                          />
                        </Box>

                        {/* Action Buttons */}
                        <Stack direction="row" spacing={1}>
                          <Button
                            variant="contained"
                            fullWidth
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedEvent(event);
                            }}
                            sx={{ borderRadius: 2 }}
                          >
                            View Details
                          </Button>
                          {isUpcoming && isAuthenticated && !isRegistered && (
                            <Button
                              variant="outlined"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRegister(event);
                              }}
                              sx={{ borderRadius: 2 }}
                            >
                              Register
                            </Button>
                          )}
                          {isRegistered && (
                            <Button
                              variant="contained"
                              color="success"
                              startIcon={<CheckCircle />}
                              sx={{ borderRadius: 2 }}
                              disabled
                            >
                              Registered
                            </Button>
                          )}
                        </Stack>
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        )}
      </Container>

      {/* Enhanced Event Details Dialog */}
      <Dialog
        open={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: { 
            borderRadius: 4,
            background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.95)} 0%, ${alpha(theme.palette.background.paper, 0.98)} 100%)`,
            backdropFilter: 'blur(20px)',
            border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
            boxShadow: `0 25px 50px -12px ${alpha(theme.palette.primary.main, 0.25)}`,
          }
        }}
      >
        {selectedEvent && (
          <>
            {/* Dialog Banner */}
            <Box
              sx={{
                height: 200,
                background: selectedEvent.image 
                  ? `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${selectedEvent.image})`
                  : `linear-gradient(135deg, ${getPoleColor(selectedEvent.pole)} 0%, ${alpha(getPoleColor(selectedEvent.pole), 0.7)} 100%)`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                position: 'relative',
              }}
            >
              <Chip
                label={selectedEvent.pole ? selectedEvent.pole.toUpperCase() : 'ALL POLES'}
                sx={{
                  position: 'absolute',
                  top: 20,
                  left: 20,
                  bgcolor: getPoleColor(selectedEvent.pole),
                  color: 'white',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  py: 1,
                }}
              />
            </Box>

            <DialogTitle sx={{ pb: 2 }}>
              <Stack spacing={2}>
                <Typography variant="h4" fontWeight={900}>
                  {selectedEvent.title}
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap" gap={2}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <CalendarToday color="primary" />
                    <Typography variant="body1" fontWeight={600}>
                      {new Date(selectedEvent.date).toLocaleDateString()}
                    </Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <AccessTime color="primary" />
                    <Typography variant="body1" fontWeight={600}>
                      {new Date(selectedEvent.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <LocationOn color="primary" />
                    <Typography variant="body1" fontWeight={600}>
                      {selectedEvent.location}
                    </Typography>
                  </Stack>
                </Stack>
              </Stack>
            </DialogTitle>

            <DialogContent dividers>
              <Stack spacing={4}>
                {/* Description */}
                <Box>
                  <Typography variant="h6" fontWeight={700} gutterBottom>
                    About This Event
                  </Typography>
                  <Typography variant="body1" sx={{ lineHeight: 1.8, whiteSpace: 'pre-line' }}>
                    {selectedEvent.description}
                  </Typography>
                </Box>

                {/* Stats */}
                <Grid container spacing={3}>
                  <Grid item xs={6} md={3}>
                    <Paper sx={{ 
                      p: 2, 
                      textAlign: 'center',
                      borderRadius: 2,
                      bgcolor: alpha(theme.palette.primary.main, 0.05),
                      border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                    }}>
                      <Typography variant="h4" fontWeight={900} color="primary">
                        {selectedEvent.attendees?.length || 0}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Registered
                      </Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={6} md={3}>
                    <Paper sx={{ 
                      p: 2, 
                      textAlign: 'center',
                      borderRadius: 2,
                      bgcolor: alpha(theme.palette.secondary.main, 0.05),
                      border: `1px solid ${alpha(theme.palette.secondary.main, 0.1)}`,
                    }}>
                      <Typography variant="h4" fontWeight={900} color="secondary">
                        {selectedEvent.capacity || '∞'}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Capacity
                      </Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={6} md={3}>
                    <Paper sx={{ 
                      p: 2, 
                      textAlign: 'center',
                      borderRadius: 2,
                      bgcolor: alpha(theme.palette.success.main, 0.05),
                      border: `1px solid ${alpha(theme.palette.success.main, 0.1)}`,
                    }}>
                      <Typography variant="h4" fontWeight={900} color="success.main">
                        {selectedEvent.tags?.length || 0}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Tags
                      </Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={6} md={3}>
                    <Paper sx={{ 
                      p: 2, 
                      textAlign: 'center',
                      borderRadius: 2,
                      bgcolor: alpha(theme.palette.warning.main, 0.05),
                      border: `1px solid ${alpha(theme.palette.warning.main, 0.1)}`,
                    }}>
                      <Typography variant="body1" fontWeight={900} color="warning.main">
                        {isEventUpcoming(selectedEvent.date) ? 'UPCOMING' : 'PAST'}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Status
                      </Typography>
                    </Paper>
                  </Grid>
                </Grid>

                {/* Tags */}
                {selectedEvent.tags && selectedEvent.tags.length > 0 && (
                  <Box>
                    <Typography variant="h6" fontWeight={700} gutterBottom>
                      Tags
                    </Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                      {selectedEvent.tags.map((tag, index) => (
                        <Chip
                          key={index}
                          label={tag}
                          size="small"
                          variant="outlined"
                          sx={{ fontWeight: 500 }}
                        />
                      ))}
                    </Stack>
                  </Box>
                )}
              </Stack>
            </DialogContent>

            <DialogActions sx={{ p: 3, pt: 2 }}>
              <Stack direction="row" spacing={2} width="100%" justifyContent="space-between" alignItems="center">
                <Button
                  variant="outlined"
                  startIcon={<Share />}
                  sx={{ borderRadius: 2 }}
                >
                  Share Event
                </Button>
                <Stack direction="row" spacing={1}>
                  <Button
                    variant="outlined"
                    onClick={() => setSelectedEvent(null)}
                    sx={{ borderRadius: 2 }}
                  >
                    Close
                  </Button>
                  {isAuthenticated && isEventUpcoming(selectedEvent.date) && !isUserRegistered(selectedEvent) && (
                    <Button
                      variant="contained"
                      onClick={() => handleRegister(selectedEvent)}
                      sx={{ 
                        borderRadius: 2,
                        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                      }}
                    >
                      Register Now
                    </Button>
                  )}
                  {isUserRegistered(selectedEvent) && (
                    <Button
                      variant="contained"
                      color="success"
                      startIcon={<CheckCircle />}
                      sx={{ borderRadius: 2 }}
                      disabled
                    >
                      Already Registered
                    </Button>
                  )}
                </Stack>
              </Stack>
            </DialogActions>
          </>
        )}
      </Dialog>
      <Snackbar
  open={registrationSuccess}
  autoHideDuration={4000}
  onClose={() => setRegistrationSuccess(false)}
  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
>
  <Alert 
    onClose={() => setRegistrationSuccess(false)} 
    severity="success"
    variant="filled"
    sx={{ 
      width: '100%',
      borderRadius: 2,
      boxShadow: `0 4px 20px ${alpha(theme.palette.success.main, 0.3)}`
    }}
  >
    <Stack direction="row" spacing={1} alignItems="center">
      <CheckCircle sx={{ fontSize: 20 }} />
      <Typography variant="body1" fontWeight={500}>
        {successMessage}
      </Typography>
    </Stack>
  </Alert>
</Snackbar>
    </Box>
  );
};

export default EventsPage;