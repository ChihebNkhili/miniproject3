import { useEffect, useState } from "react";
import {
  Box,
  Container,
  Grid,
  Stack,
  Typography,
  Card,
  CardContent,
  Avatar,
  useTheme,
  LinearProgress,
  Paper,
  alpha,
  IconButton,
  Tooltip,
  Chip,
  Button,
  Divider,
  Badge,
  Tab,
  Tabs,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText,
  TextField,
  Alert,
} from "@mui/material";
import {
  People,
  Event,
  Star,
  Business,
  TrendingUp,
  CalendarToday,
  LocationOn,
  AccessTime,
  Forum,
  ThumbUp,
  Comment,
  BookmarkBorder,
  Bookmark,
  History,
  EmojiEvents,
  Share,
  ArrowForward,
  HowToReg,
  VerifiedUser,
  Rocket,
  School,
  Group,
  Diversity3,
  PersonAdd,
  Dashboard,
  Timeline,
  Insights,
  GroupAdd,
  PendingActions,
  CheckCircle,
  Clear,
  AddBusiness,
} from "@mui/icons-material";
import { Link } from "react-router-dom";
import api from "../../services/api";

// Component: StatCard
const StatCard = ({ icon, label, value, gradient, change, onClick }) => {
  const theme = useTheme();
  
  return (
    <Card
      sx={{
        borderRadius: 3,
        height: '100%',
        transition: 'all 0.3s ease',
        border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
        background: `linear-gradient(135deg, ${gradient[0]} 0%, ${gradient[1]} 100%)`,
        color: 'white',
        position: 'relative',
        overflow: 'hidden',
        cursor: onClick ? 'pointer' : 'default',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: `0 12px 24px ${alpha(theme.palette.primary.main, 0.2)}`,
        },
      }}
      onClick={onClick}
    >
      <CardContent>
        <Stack spacing={2}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Avatar 
              sx={{ 
                bgcolor: 'rgba(255,255,255,0.2)',
                width: 48,
                height: 48,
              }}
            >
              {icon}
            </Avatar>
            {change && (
              <Chip
                label={`${change > 0 ? '+' : ''}${change}%`}
                size="small"
                sx={{
                  bgcolor: change > 0 ? 'rgba(76, 175, 80, 0.2)' : 'rgba(244, 67, 54, 0.2)',
                  color: change > 0 ? '#4CAF50' : '#F44336',
                  fontWeight: 700,
                }}
              />
            )}
          </Stack>
          
          <Box>
            <Typography variant="h3" fontWeight={900} sx={{ lineHeight: 1 }}>
              {value}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
              {label}
            </Typography>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
};

// Component: EventCard
const EventCard = ({ event, isRegistered }) => {
  const theme = useTheme();
  const isUpcoming = new Date(event.date) > new Date();
  
  return (
    <Paper
      sx={{
        borderRadius: 3,
        p: 3,
        height: '100%',
        background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.05)} 0%, ${alpha(theme.palette.background.paper, 0.7)} 100%)`,
        border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: `0 12px 24px ${alpha(theme.palette.primary.main, 0.15)}`,
        },
      }}
    >
      <Stack spacing={2}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
          <Chip
            label={event.pole ? event.pole.toUpperCase() : 'ALL POLES'}
            size="small"
            sx={{
              bgcolor: alpha(theme.palette.primary.main, 0.1),
              color: theme.palette.primary.main,
              fontWeight: 700,
            }}
          />
          <Chip
            label={isUpcoming ? 'UPCOMING' : 'PAST'}
            size="small"
            color={isUpcoming ? 'success' : 'default'}
            variant="outlined"
          />
        </Stack>
        
        <Box>
          <Typography variant="h6" fontWeight={900} sx={{ 
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            mb: 1,
          }}>
            {event.title}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            lineHeight: 1.4,
          }}>
            {event.description}
          </Typography>
        </Box>
        
        <Stack spacing={1}>
          <Stack direction="row" spacing={1} alignItems="center">
            <CalendarToday sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography variant="body2">
              {new Date(event.date).toLocaleDateString()}
            </Typography>
          </Stack>
          
          <Stack direction="row" spacing={1} alignItems="center">
            <AccessTime sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography variant="body2">
              {new Date(event.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Typography>
          </Stack>
          
          <Stack direction="row" spacing={1} alignItems="center">
            <LocationOn sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography variant="body2">
              {event.location}
            </Typography>
          </Stack>
        </Stack>
        
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="caption" color="text.secondary">
            <People sx={{ verticalAlign: 'middle', fontSize: 14, mr: 0.5 }} />
            {event.attendees?.length || 0} / {event.capacity || '∞'} attending
          </Typography>
          
          {isRegistered && (
            <Chip
              label="Registered"
              size="small"
              color="success"
              icon={<VerifiedUser />}
            />
          )}
        </Stack>
        
        <Button
          component={Link}
          to={`/events/${event._id}`}
          variant="outlined"
          fullWidth
          endIcon={<ArrowForward />}
          sx={{ borderRadius: 2 }}
        >
          View Details
        </Button>
      </Stack>
    </Paper>
  );
};

// Component: PoleCard
const PoleCard = ({ 
  pole, 
  isMember, 
  userPoles, 
  joinRequests, 
  onJoin, 
  onCancelRequest 
}) => {
  const theme = useTheme();
  const isUserInPole = userPoles.some(userPole => userPole._id === pole._id);
  const hasPendingRequest = joinRequests.some(
    request => request.pole._id === pole._id && request.status === "pending"
  );

  return (
    <Paper
      sx={{
        borderRadius: 3,
        p: 3,
        height: '100%',
        background: `linear-gradient(135deg, ${alpha(
          isMember || isUserInPole ? theme.palette.primary.main : 
          hasPendingRequest ? theme.palette.warning.main :
          theme.palette.secondary.main, 
          0.05
        )} 0%, ${alpha(theme.palette.background.paper, 0.7)} 100%)`,
        border: `1px solid ${alpha(
          isMember || isUserInPole ? theme.palette.primary.main : 
          hasPendingRequest ? theme.palette.warning.main :
          theme.palette.secondary.main, 
          0.2
        )}`,
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: `0 12px 24px ${alpha(
            isMember || isUserInPole ? theme.palette.primary.main : 
            hasPendingRequest ? theme.palette.warning.main :
            theme.palette.secondary.main, 
            0.15
          )}`,
        },
      }}
    >
      <Stack spacing={2}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
          <Avatar
            sx={{
              bgcolor: alpha(theme.palette.primary.main, 0.1),
              color: theme.palette.primary.main,
              width: 50,
              height: 50,
            }}
          >
            <Business />
          </Avatar>
          <Stack alignItems="flex-end">
            <Chip
              label={
                isMember || isUserInPole ? "MEMBER" :
                hasPendingRequest ? "PENDING" : "AVAILABLE"
              }
              size="small"
              color={
                isMember || isUserInPole ? "primary" :
                hasPendingRequest ? "warning" : "secondary"
              }
              icon={hasPendingRequest ? <PendingActions /> : <Business />}
            />
            <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
              {pole.members?.length || 0} members
            </Typography>
          </Stack>
        </Stack>
        
        <Box>
          <Typography variant="h6" fontWeight={900}>
            {pole.name}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {pole.description || "No description available"}
          </Typography>
        </Box>
        
        {pole.leader && (
          <Stack direction="row" spacing={1} alignItems="center">
            <Avatar 
              src={pole.leader.profileImage} 
              sx={{ width: 32, height: 32 }}
            />
            <Box>
              <Typography variant="body2" fontWeight={600}>
                {pole.leader.firstName} {pole.leader.lastName}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Pole Leader
              </Typography>
            </Box>
          </Stack>
        )}
        
        {isMember || isUserInPole ? (
          <Button
            variant="outlined"
            fullWidth
            disabled
            startIcon={<CheckCircle />}
            sx={{ borderRadius: 2 }}
          >
            Already a Member
          </Button>
        ) : hasPendingRequest ? (
          <Button
            variant="outlined"
            color="warning"
            fullWidth
            startIcon={<PendingActions />}
            onClick={() => {
              const request = joinRequests.find(r => r.pole._id === pole._id);
              if (request) onCancelRequest(request._id);
            }}
            sx={{ borderRadius: 2 }}
          >
            Cancel Request
          </Button>
        ) : (
          <Button
            variant="contained"
            fullWidth
            startIcon={<GroupAdd />}
            onClick={() => onJoin(pole)}
            sx={{ 
              borderRadius: 2,
              background: `linear-gradient(135deg, ${theme.palette.secondary.main} 0%, ${theme.palette.secondary.dark} 100%)`,
            }}
          >
            Request to Join
          </Button>
        )}
      </Stack>
    </Paper>
  );
};

// Component: TopicCard
const TopicCard = ({ topic }) => {
  const theme = useTheme();
  
  return (
    <Paper
      sx={{
        borderRadius: 3,
        p: 2,
        height: '100%',
        background: `linear-gradient(135deg, ${alpha(theme.palette.secondary.main, 0.05)} 0%, ${alpha(theme.palette.background.paper, 0.7)} 100%)`,
        border: `1px solid ${alpha(theme.palette.secondary.main, 0.1)}`,
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: `0 8px 16px ${alpha(theme.palette.secondary.main, 0.1)}`,
        },
      }}
    >
      <Stack spacing={1.5}>
        <Typography variant="subtitle1" fontWeight={700} sx={{
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {topic.title}
        </Typography>
        
        <Stack direction="row" spacing={2} alignItems="center">
          <Stack direction="row" spacing={1} alignItems="center">
            <Comment sx={{ fontSize: 14, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">
              {topic.repliesCount || 0}
            </Typography>
          </Stack>
          
          <Stack direction="row" spacing={1} alignItems="center">
            <ThumbUp sx={{ fontSize: 14, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">
              {topic.likesCount || 0}
            </Typography>
          </Stack>
        </Stack>
        
        <Typography variant="caption" color="text.secondary" sx={{
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {topic.content}
        </Typography>
        
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="caption" color="text.secondary">
            {new Date(topic.createdAt).toLocaleDateString()}
          </Typography>
          <IconButton size="small">
            <BookmarkBorder fontSize="small" />
          </IconButton>
        </Stack>
      </Stack>
    </Paper>
  );
};

// Component: ActivityItem
const ActivityItem = ({ activity }) => {
  const theme = useTheme();
  
  const getIcon = () => {
    if (activity.title?.includes('Registered')) return <HowToReg />;
    if (activity.title?.includes('Event')) return <Event />;
    return <History />;
  };

  return (
    <Stack direction="row" spacing={2} alignItems="flex-start">
      <Avatar
        sx={{
          width: 40,
          height: 40,
          bgcolor: alpha(theme.palette.primary.main, 0.1),
          color: theme.palette.primary.main,
        }}
      >
        {getIcon()}
      </Avatar>
      <Box sx={{ flex: 1 }}>
        <Typography variant="body2" fontWeight={600}>
          {activity.title}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {activity.location && `at ${activity.location} • `}
          {new Date(activity.date).toLocaleDateString()}
        </Typography>
      </Box>
    </Stack>
  );
};

// Main Component: MemberDashboard
const MemberDashboard = () => {
  const theme = useTheme();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [events, setEvents] = useState([]);
  const [userEvents, setUserEvents] = useState([]);
  const [activity, setActivity] = useState([]);
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tabValue, setTabValue] = useState(0);
  
  // State for pole management
  const [poles, setPoles] = useState([]);
  const [joinRequests, setJoinRequests] = useState([]);
  const [selectedPole, setSelectedPole] = useState(null);
  const [joinDialogOpen, setJoinDialogOpen] = useState(false);
  const [joinMessage, setJoinMessage] = useState("");
  const [joinStatus, setJoinStatus] = useState(null);
  const [userPoles, setUserPoles] = useState([]);

  useEffect(() => {
    fetchDashboardData();
    fetchPoles();
    fetchJoinRequests();
  }, []);

  const fetchPoles = async () => {
  try {
    const polesRes = await api.get("/poles"); // This should now work
    setPoles(polesRes.data);
    
    // Also fetch user's specific poles
    const userPolesRes = await api.get("/poles/user/my-poles");
    setUserPoles(userPolesRes.data || []);
    
  } catch (error) {
    console.error("Failed to fetch poles:", error);
  }
};

  const fetchJoinRequests = async () => {
    try {
      const requestsRes = await api.get("/my-join-requests"); // This should now work
      setJoinRequests(requestsRes.data);
    } catch (error) {
      console.error("Failed to fetch join requests:", error);
    }
  };

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [userRes, eventsRes, activityRes, topicsRes] = await Promise.all([
        api.get("/users/me"),
        api.get("/events"),
        api.get("/users/me/activity"),
        api.get("/users/me/topics")
      ]);

      setUser(userRes.data);
      setEvents(eventsRes.data);
      setActivity(activityRes.data);
      setTopics(topicsRes.data);

      // Calculate user's registered events
      const userRegisteredEvents = eventsRes.data.filter(event => 
        event.attendees?.some(attendee => attendee._id === userRes.data._id)
      );
      setUserEvents(userRegisteredEvents);

      // Calculate stats - update to include pole stats
      const userStats = {
        eventsAttended: userRegisteredEvents.length,
        topicsCreated: topicsRes.data.length,
        upcomingEvents: eventsRes.data.filter(e => 
          new Date(e.date) > new Date() && 
          e.attendees?.some(a => a._id === userRes.data._id)
        ).length,
        totalLikes: topicsRes.data.reduce((acc, topic) => acc + (topic.likesCount || 0), 0),
        engagementScore: Math.min(userRegisteredEvents.length * 10 + topicsRes.data.length * 5, 100),
        streak: Math.floor(Math.random() * 30) + 1,
        polesCount: userRes.data.poles?.length || 0,
        pendingRequests: joinRequests.filter(r => r.status === "pending").length,
      };
      setStats(userStats);

    } catch (err) {
      console.error("Failed to load dashboard data:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleJoinPole = (pole) => {
    setSelectedPole(pole);
    setJoinMessage("");
    setJoinDialogOpen(true);
  };

  const submitJoinRequest = async () => {
    try {
    setJoinStatus({ type: "loading", message: "Submitting request..." });
    
    const response = await api.post(`/poles/${selectedPole._id}/join-request`, { // This should now work
      message: joinMessage
    });

    setJoinStatus({ 
      type: "success", 
      message: "Join request submitted! The pole leader and HR will review your request." 
    });
      
      setJoinDialogOpen(false);
      setSelectedPole(null);
      setJoinMessage("");
      
      // Refresh data
      fetchJoinRequests();
      fetchDashboardData();
      
      // Show success message for a few seconds
      setTimeout(() => setJoinStatus(null), 3000);
      
    } catch (error) {
      console.error("Failed to submit join request:", error);
      setJoinStatus({ 
        type: "error", 
        message: error.response?.data?.message || "Failed to submit join request" 
      });
    }
  };

  const handleCancelRequest = async (requestId) => {
    if (window.confirm("Are you sure you want to cancel this join request?")) {
      try {
        await api.delete(`/join-requests/${requestId}`);
        
        // Update local state
        setJoinRequests(joinRequests.filter(request => request._id !== requestId));
        
        // Update stats
        if (stats) {
          setStats({
            ...stats,
            pendingRequests: stats.pendingRequests - 1
          });
        }
        
      } catch (error) {
        console.error("Failed to cancel request:", error);
        alert("Failed to cancel request");
      }
    }
  };

  const upcomingEvents = events
    .filter(e => new Date(e.date) > new Date())
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3);

  const recentActivity = activity.slice(0, 5);

  if (loading) {
    return (
      <Box sx={{ 
        width: '100%', 
        py: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <LinearProgress sx={{ width: '100%', maxWidth: 400 }} />
        <Typography align="center" sx={{ mt: 2 }}>
          Loading your dashboard...
        </Typography>
      </Box>
    );
  }

  const statCards = [
    {
      icon: <Event />,
      label: "Events Attended",
      value: stats?.eventsAttended || 0,
      gradient: [`${theme.palette.primary.main}`, `${theme.palette.primary.dark}`],
      change: 12,
      onClick: () => setTabValue(1),
    },
    {
      icon: <Forum />,
      label: "Topics Created",
      value: stats?.topicsCreated || 0,
      gradient: [`${theme.palette.secondary.main}`, `${theme.palette.secondary.dark}`],
      change: 8,
      onClick: () => setTabValue(2),
    },
    {
      icon: <CalendarToday />,
      label: "Upcoming Events",
      value: stats?.upcomingEvents || 0,
      gradient: [`${theme.palette.success.main}`, `${theme.palette.success.dark}`],
      change: 5,
      onClick: () => setTabValue(1),
    },
    {
      icon: <EmojiEvents />,
      label: "Engagement Score",
      value: `${stats?.engagementScore || 0}%`,
      gradient: [`${theme.palette.warning.main}`, `${theme.palette.warning.dark}`],
      change: 15,
    },
  ];

  const renderPolesTab = () => (
    <Box sx={{ p: 3 }}>
      <Stack spacing={4}>
        
        {/* Status messages */}
        {joinStatus && (
          <Alert 
            severity={joinStatus.type === "success" ? "success" : 
                     joinStatus.type === "error" ? "error" : "info"}
            onClose={() => setJoinStatus(null)}
          >
            {joinStatus.message}
          </Alert>
        )}
        
        {/* My Poles Section */}
        {userPoles.length > 0 && (
          <Box>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
              <Typography variant="h6" fontWeight={700}>
                <Business sx={{ mr: 1, verticalAlign: 'middle' }} />
                My Poles ({userPoles.length})
              </Typography>
              <Chip 
                label={`${stats?.polesCount || 0} joined`}
                color="primary"
                variant="outlined"
              />
            </Stack>
            
            <Grid container spacing={3}>
              {userPoles.map((pole) => (
                <Grid item xs={12} sm={6} md={4} key={pole._id}>
                  <PoleCard 
                    pole={pole} 
                    isMember={true}
                    userPoles={userPoles}
                    joinRequests={joinRequests}
                    onCancelRequest={handleCancelRequest}
                  />
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
        
        {/* Available Poles Section */}
        <Box>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
            <Typography variant="h6" fontWeight={700}>
              <AddBusiness sx={{ mr: 1, verticalAlign: 'middle' }} />
              Available Poles ({poles.filter(p => !userPoles.some(up => up._id === p._id)).length})
            </Typography>
            {joinRequests.filter(r => r.status === "pending").length > 0 && (
              <Chip 
                label={`${joinRequests.filter(r => r.status === "pending").length} pending`}
                color="warning"
                icon={<PendingActions />}
              />
            )}
          </Stack>
          
          {poles.filter(p => !userPoles.some(up => up._id === p._id)).length === 0 ? (
            <Paper sx={{ 
              p: 6, 
              textAlign: 'center',
              borderRadius: 3,
              bgcolor: alpha(theme.palette.background.default, 0.5),
            }}>
              <Business sx={{ fontSize: 60, color: "action.disabled", mb: 2 }} />
              <Typography variant="h6" color="text.secondary" gutterBottom>
                No available poles
              </Typography>
              <Typography color="text.secondary">
                You are already a member of all available poles.
              </Typography>
            </Paper>
          ) : (
            <Grid container spacing={3}>
              {poles
                .filter(pole => !userPoles.some(userPole => userPole._id === pole._id))
                .map((pole) => (
                  <Grid item xs={12} sm={6} md={4} key={pole._id}>
                    <PoleCard 
                      pole={pole} 
                      isMember={false}
                      userPoles={userPoles}
                      joinRequests={joinRequests}
                      onJoin={handleJoinPole}
                      onCancelRequest={handleCancelRequest}
                    />
                  </Grid>
                ))}
            </Grid>
          )}
        </Box>
        
        {/* Pending Requests Section */}
        {joinRequests.filter(r => r.status === "pending").length > 0 && (
          <Box>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              <PendingActions sx={{ mr: 1, verticalAlign: 'middle' }} />
              Pending Join Requests ({joinRequests.filter(r => r.status === "pending").length})
            </Typography>
            
            <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Pole</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Requested</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {joinRequests
                    .filter(request => request.status === "pending")
                    .map((request) => (
                      <TableRow key={request._id}>
                        <TableCell>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Business sx={{ color: 'text.secondary' }} />
                            <Box>
                              <Typography variant="body2" fontWeight={600}>
                                {request.pole.name}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {request.pole.description?.substring(0, 50)}...
                              </Typography>
                            </Box>
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label="PENDING"
                            size="small"
                            color="warning"
                            icon={<PendingActions />}
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {new Date(request.createdAt).toLocaleDateString()}
                          </Typography>
                        </TableCell>
                        <TableCell align="right">
                          <Button
                            size="small"
                            variant="outlined"
                            color="error"
                            onClick={() => handleCancelRequest(request._id)}
                            startIcon={<Clear />}
                          >
                            Cancel
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        )}
      </Stack>
    </Box>
  );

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
          <Stack spacing={3}>
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
              <Box>
                <Typography variant="overline" fontWeight={800} color="primary.main" sx={{ letterSpacing: 2 }}>
                  MEMBER DASHBOARD
                </Typography>
                <Typography variant="h1" sx={{ 
                  fontWeight: 900,
                  fontSize: { xs: '2.5rem', md: '3rem' },
                  lineHeight: 1.1,
                  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  mb: 1,
                }}>
                  Welcome back, {user?.firstName}!
                </Typography>
                <Typography variant="h6" sx={{ 
                  fontWeight: 400,
                  color: 'text.secondary',
                  maxWidth: 600,
                }}>
                  Track your activity, discover events, and engage with our community.
                </Typography>
              </Box>
              
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar 
                  src={user?.profileImage} 
                  sx={{ 
                    width: 80, 
                    height: 80,
                    border: `3px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                  }}
                >
                  {user?.firstName?.[0]}{user?.lastName?.[0]}
                </Avatar>
                <Box>
                  <Typography variant="h6" fontWeight={900}>
                    {user?.firstName} {user?.lastName}
                  </Typography>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Chip
                      label={user?.role}
                      size="small"
                      sx={{
                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                        color: theme.palette.primary.main,
                        fontWeight: 600,
                        textTransform: 'capitalize',
                      }}
                    />
                    {user?.approved && (
                      <Chip
                        label="Verified"
                        size="small"
                        color="success"
                        icon={<VerifiedUser />}
                      />
                    )}
                  </Stack>
                </Box>
              </Stack>
            </Stack>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ mt: 4 }}>
        {/* Quick Stats */}
        <Typography variant="h5" fontWeight={900} sx={{ mb: 3 }}>
          Your Quick Stats
        </Typography>
        <Grid container spacing={3} sx={{ mb: 6 }}>
          {statCards.map((card, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <StatCard {...card} />
            </Grid>
          ))}
        </Grid>

        {/* Main Content Tabs */}
        <Paper sx={{ 
          borderRadius: 3,
          overflow: 'hidden',
          border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
          mb: 4,
        }}>
          <Tabs
            value={tabValue}
            onChange={(e, newValue) => setTabValue(newValue)}
            sx={{
              borderBottom: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
              bgcolor: 'background.paper',
              px: 2,
              '& .MuiTab-root': {
                fontWeight: 600,
                py: 2,
                minHeight: 'auto',
              },
            }}
          >
            <Tab icon={<Dashboard />} label="Overview" />
            <Tab icon={<Event />} label="My Events" />
            <Tab icon={<Forum />} label="My Topics" />
            <Tab icon={<Business />} label="Poles" />
            <Tab icon={<Timeline />} label="Activity" />
          </Tabs>

          {/* Overview Tab */}
          {tabValue === 0 && (
            <Box sx={{ p: 3 }}>
              <Grid container spacing={4}>
                {/* Upcoming Events */}
                <Grid item xs={12} md={8}>
                  <Stack spacing={3}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="h6" fontWeight={700}>
                        <CalendarToday sx={{ verticalAlign: 'middle', mr: 1 }} />
                        Upcoming Events
                      </Typography>
                      <Button
                        component={Link}
                        to="/events"
                        variant="outlined"
                        size="small"
                        endIcon={<ArrowForward />}
                      >
                        View All
                      </Button>
                    </Stack>
                    
                    {upcomingEvents.length === 0 ? (
                      <Paper sx={{ 
                        p: 4, 
                        textAlign: 'center',
                        borderRadius: 3,
                        bgcolor: alpha(theme.palette.background.default, 0.5),
                      }}>
                        <Event sx={{ fontSize: 60, color: "action.disabled", mb: 2 }} />
                        <Typography variant="h6" color="text.secondary" gutterBottom>
                          No upcoming events
                        </Typography>
                        <Typography color="text.secondary" sx={{ mb: 3 }}>
                          Check out the events page to find something exciting!
                        </Typography>
                        <Button
                          component={Link}
                          to="/events"
                          variant="contained"
                          sx={{
                            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                          }}
                        >
                          Browse Events
                        </Button>
                      </Paper>
                    ) : (
                      <Grid container spacing={3}>
                        {upcomingEvents.map((event) => (
                          <Grid item xs={12} md={6} key={event._id}>
                            <EventCard 
                              event={event} 
                              isRegistered={event.attendees?.some(a => a._id === user?._id)}
                            />
                          </Grid>
                        ))}
                      </Grid>
                    )}
                  </Stack>
                </Grid>

                {/* Recent Activity */}
                <Grid item xs={12} md={4}>
                  <Paper sx={{ 
                    p: 3, 
                    borderRadius: 3,
                    background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.9)} 0%, ${alpha(theme.palette.background.paper, 0.7)} 100%)`,
                    backdropFilter: 'blur(10px)',
                    border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
                    height: '100%',
                  }}>
                    <Typography variant="h6" fontWeight={700} gutterBottom>
                      <History sx={{ verticalAlign: 'middle', mr: 1 }} />
                      Recent Activity
                    </Typography>
                    
                    <Stack spacing={2} sx={{ mt: 3 }}>
                      {recentActivity.length === 0 ? (
                        <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
                          No recent activity
                        </Typography>
                      ) : (
                        recentActivity.map((activity, index) => (
                          <ActivityItem key={index} activity={activity} />
                        ))
                      )}
                    </Stack>
                    
                    <Divider sx={{ my: 3 }} />
                    
                    <Button
                      component={Link}
                      to="/profile"
                      variant="outlined"
                      fullWidth
                      sx={{ borderRadius: 2 }}
                    >
                      View Full Profile
                    </Button>
                  </Paper>
                </Grid>
              </Grid>
            </Box>
          )}

          {/* My Events Tab */}
          {tabValue === 1 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" fontWeight={700}>
                    <Event sx={{ verticalAlign: 'middle', mr: 1 }} />
                    My Events ({userEvents.length})
                  </Typography>
                  <Button
                    component={Link}
                    to="/events"
                    variant="contained"
                    startIcon={<PersonAdd />}
                    sx={{
                      background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                    }}
                  >
                    Find New Events
                  </Button>
                </Stack>
                
                {userEvents.length === 0 ? (
                  <Paper sx={{ 
                    p: 8, 
                    textAlign: 'center',
                    borderRadius: 3,
                    bgcolor: alpha(theme.palette.background.default, 0.5),
                  }}>
                    <Event sx={{ fontSize: 60, color: "action.disabled", mb: 2 }} />
                    <Typography variant="h6" color="text.secondary" gutterBottom>
                      No events yet
                    </Typography>
                    <Typography color="text.secondary" sx={{ mb: 3 }}>
                      Join your first event to start your journey!
                    </Typography>
                    <Button
                      component={Link}
                      to="/events"
                      variant="contained"
                      sx={{
                        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                      }}
                    >
                      Browse Events
                    </Button>
                  </Paper>
                ) : (
                  <Grid container spacing={3}>
                    {userEvents.map((event) => (
                      <Grid item xs={12} md={6} lg={4} key={event._id}>
                        <EventCard event={event} isRegistered={true} />
                      </Grid>
                    ))}
                  </Grid>
                )}
              </Stack>
            </Box>
          )}

          {/* My Topics Tab */}
          {tabValue === 2 && (
            <Box sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" fontWeight={700}>
                    <Forum sx={{ verticalAlign: 'middle', mr: 1 }} />
                    My Topics ({topics.length})
                  </Typography>
                  <Button
                    variant="contained"
                    startIcon={<Comment />}
                    sx={{
                      background: `linear-gradient(135deg, ${theme.palette.secondary.main} 0%, ${theme.palette.secondary.dark} 100%)`,
                    }}
                  >
                    New Topic
                  </Button>
                </Stack>
                
                {topics.length === 0 ? (
                  <Paper sx={{ 
                    p: 8, 
                    textAlign: 'center',
                    borderRadius: 3,
                    bgcolor: alpha(theme.palette.background.default, 0.5),
                  }}>
                    <Forum sx={{ fontSize: 60, color: "action.disabled", mb: 2 }} />
                    <Typography variant="h6" color="text.secondary" gutterBottom>
                      No topics yet
                    </Typography>
                    <Typography color="text.secondary" sx={{ mb: 3 }}>
                      Start a discussion to share your thoughts with the community!
                    </Typography>
                  </Paper>
                ) : (
                  <Grid container spacing={2}>
                    {topics.slice(0, 6).map((topic) => (
                      <Grid item xs={12} sm={6} md={4} key={topic._id}>
                        <TopicCard topic={topic} />
                      </Grid>
                    ))}
                  </Grid>
                )}
              </Stack>
            </Box>
          )}

          {/* Poles Tab */}
          {tabValue === 3 && renderPolesTab()}

          {/* Activity Tab */}
          {tabValue === 4 && (
            <Box sx={{ p: 3 }}>
              <Paper sx={{ 
                p: 3, 
                borderRadius: 3,
                background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.9)} 0%, ${alpha(theme.palette.background.paper, 0.7)} 100%)`,
                backdropFilter: 'blur(10px)',
                border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
              }}>
                <Typography variant="h6" fontWeight={700} gutterBottom>
                  <Timeline sx={{ verticalAlign: 'middle', mr: 1 }} />
                  Activity Timeline
                </Typography>
                
                <Stack spacing={3} sx={{ mt: 3 }}>
                  {activity.length === 0 ? (
                    <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
                      No activity recorded yet
                    </Typography>
                  ) : (
                    activity.map((item, index) => (
                      <Paper
                        key={index}
                        sx={{
                          p: 2,
                          borderRadius: 2,
                          bgcolor: alpha(theme.palette.primary.main, 0.03),
                          borderLeft: `4px solid ${theme.palette.primary.main}`,
                        }}
                      >
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Avatar sx={{ 
                            width: 40, 
                            height: 40,
                            bgcolor: alpha(theme.palette.primary.main, 0.1),
                            color: theme.palette.primary.main,
                          }}>
                            <Event />
                          </Avatar>
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="body2" fontWeight={600}>
                              {item.title}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {new Date(item.date).toLocaleString()}
                            </Typography>
                          </Box>
                        </Stack>
                      </Paper>
                    ))
                  )}
                </Stack>
              </Paper>
            </Box>
          )}
        </Paper>

        {/* Community Engagement */}
        <Paper sx={{ 
          p: 3, 
          borderRadius: 3,
          background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.05)} 0%, ${alpha(theme.palette.secondary.main, 0.03)} 100%)`,
          border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
        }}>
          <Stack spacing={3}>
            <Typography variant="h6" fontWeight={700}>
              <Diversity3 sx={{ verticalAlign: 'middle', mr: 1 }} />
              Community Engagement
            </Typography>
            
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Paper sx={{ 
                  p: 3, 
                  borderRadius: 3,
                  bgcolor: alpha(theme.palette.background.paper, 0.9),
                  border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                }}>
                  <Stack spacing={2}>
                    <Typography variant="subtitle1" fontWeight={700}>
                      Your Engagement Progress
                    </Typography>
                    <Box>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                        <Typography variant="body2" color="text.secondary">
                          Engagement Level
                        </Typography>
                        <Typography variant="body2" fontWeight={700}>
                          {stats?.engagementScore || 0}%
                        </Typography>
                      </Stack>
                      <LinearProgress 
                        variant="determinate" 
                        value={stats?.engagementScore || 0} 
                        sx={{ 
                          height: 10, 
                          borderRadius: 5,
                          bgcolor: alpha(theme.palette.primary.main, 0.1),
                          '& .MuiLinearProgress-bar': {
                            bgcolor: theme.palette.primary.main,
                            borderRadius: 5,
                          }
                        }} 
                      />
                    </Box>
                    
                    <Stack direction="row" spacing={2} justifyContent="space-between">
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="caption" color="text.secondary" display="block">
                          Events
                        </Typography>
                        <Typography variant="h6" fontWeight={900}>
                          {stats?.eventsAttended || 0}
                        </Typography>
                      </Box>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="caption" color="text.secondary" display="block">
                          Topics
                        </Typography>
                        <Typography variant="h6" fontWeight={900}>
                          {stats?.topicsCreated || 0}
                        </Typography>
                      </Box>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="caption" color="text.secondary" display="block">
                          Streak
                        </Typography>
                        <Typography variant="h6" fontWeight={900}>
                          {stats?.streak || 0}d
                        </Typography>
                      </Box>
                    </Stack>
                  </Stack>
                </Paper>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Paper sx={{ 
                  p: 3, 
                  borderRadius: 3,
                  bgcolor: alpha(theme.palette.background.paper, 0.9),
                  border: `1px solid ${alpha(theme.palette.secondary.main, 0.1)}`,
                }}>
                  <Stack spacing={2}>
                    <Typography variant="subtitle1" fontWeight={700}>
                      Quick Actions
                    </Typography>
                    <Stack spacing={1.5}>
                      <Button
                        component={Link}
                        to="/events"
                        variant="outlined"
                        fullWidth
                        startIcon={<Event />}
                        sx={{ justifyContent: 'flex-start', borderRadius: 2 }}
                      >
                        Browse Upcoming Events
                      </Button>
                      <Button
                        component={Link}
                        to="/partners"
                        variant="outlined"
                        fullWidth
                        startIcon={<Group />}
                        sx={{ justifyContent: 'flex-start', borderRadius: 2 }}
                      >
                        Explore Our Partners
                      </Button>
                    </Stack>
                  </Stack>
                </Paper>
              </Grid>
            </Grid>
          </Stack>
        </Paper>
      </Container>

      {/* Join Request Dialog */}
      <Dialog
        open={joinDialogOpen}
        onClose={() => setJoinDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Typography variant="h6" fontWeight={900}>
            <GroupAdd sx={{ mr: 1, verticalAlign: 'middle' }} />
            Request to Join {selectedPole?.name}
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Stack spacing={3} sx={{ mt: 2 }}>
            <DialogContentText>
              Your request will be sent to the pole leader and human resources for approval.
              You can add an optional message explaining why you want to join this pole.
            </DialogContentText>
            
            <TextField
              label="Optional Message"
              multiline
              rows={4}
              value={joinMessage}
              onChange={(e) => setJoinMessage(e.target.value)}
              placeholder="Tell the pole leader and HR why you want to join this pole..."
              fullWidth
            />
            
            {selectedPole && selectedPole.leader && (
              <Alert severity="info">
                <Typography variant="body2">
                  <strong>Pole Leader:</strong> {selectedPole.leader.firstName} {selectedPole.leader.lastName}
                </Typography>
                <Typography variant="caption">
                  Your request will be reviewed by the pole leader and HR team.
                </Typography>
              </Alert>
            )}
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 2 }}>
          <Button
            variant="outlined"
            onClick={() => setJoinDialogOpen(false)}
            sx={{ borderRadius: 2 }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={submitJoinRequest}
            disabled={joinStatus?.type === "loading"}
            startIcon={<GroupAdd />}
            sx={{ 
              borderRadius: 2,
              background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
            }}
          >
            {joinStatus?.type === "loading" ? "Submitting..." : "Submit Request"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MemberDashboard;