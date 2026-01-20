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
} from "@mui/material";
import {
  People,
  Event,
  Shield,
  GroupWork,
  TrendingUp,
  Download,
  Refresh,
  AdminPanelSettings,
  SupervisorAccount,
  ArrowUpward,
  CheckCircle,
} from "@mui/icons-material";
import api from "../../services/api";

const StatCard = ({ icon, label, value, gradient, tooltip }) => {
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
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: `0 12px 24px ${alpha(theme.palette.primary.main, 0.2)}`,
        },
      }}
    >
      {tooltip && (
        <Tooltip title={tooltip}>
          <IconButton
            size="small"
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              color: 'rgba(255,255,255,0.8)',
              '&:hover': { color: 'white' }
            }}
          >
            <TrendingUp fontSize="small" />
          </IconButton>
        </Tooltip>
      )}
      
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
          </Stack>
          
          <Box>
            <Typography variant="h3" fontWeight={900} sx={{ lineHeight: 1 }}>
              {value.toLocaleString()}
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

const PoleCard = ({ pole, data, index }) => {
  const theme = useTheme();
  const gradients = [
    [`${theme.palette.primary.main}`, `${theme.palette.primary.dark}`],
    [`${theme.palette.secondary.main}`, `${theme.palette.secondary.dark}`],
    [`${theme.palette.success.main}`, `${theme.palette.success.dark}`],
    [`${theme.palette.warning.main}`, `${theme.palette.warning.dark}`],
    [`${theme.palette.info.main}`, `${theme.palette.info.dark}`],
    [`${theme.palette.error.main}`, `${theme.palette.error.dark}`],
  ];
  
  const gradient = gradients[index % gradients.length];
  const memberPercentage = data.members > 0 ? Math.min((data.members / 100) * 100, 100) : 0;
  const eventPercentage = data.events > 0 ? Math.min((data.events / 50) * 100, 100) : 0;

  return (
    <Paper
      sx={{
        borderRadius: 3,
        p: 3,
        height: '100%',
        background: `linear-gradient(135deg, ${alpha(gradient[0], 0.1)} 0%, ${alpha(gradient[1], 0.05)} 100%)`,
        border: `1px solid ${alpha(gradient[0], 0.2)}`,
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: `0 12px 24px ${alpha(gradient[0], 0.15)}`,
        },
      }}
    >
      <Stack spacing={3}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Chip
            label={pole.toUpperCase()}
            sx={{
              bgcolor: `${alpha(gradient[0], 0.2)}`,
              color: gradient[0],
              fontWeight: 800,
              fontSize: '0.8rem',
            }}
          />
        </Stack>
        
        <Stack spacing={2}>
          {/* Members */}
          <Box>
            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Members
              </Typography>
              <Typography variant="body2" fontWeight={700} color={gradient[0]}>
                {data.members}
              </Typography>
            </Stack>
            <LinearProgress 
              variant="determinate" 
              value={memberPercentage} 
              sx={{ 
                height: 8, 
                borderRadius: 4,
                bgcolor: alpha(gradient[0], 0.1),
                '& .MuiLinearProgress-bar': {
                  bgcolor: gradient[0],
                  borderRadius: 4,
                }
              }} 
            />
          </Box>
          
          {/* Events */}
          <Box>
            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Events
              </Typography>
              <Typography variant="body2" fontWeight={700} color={gradient[1]}>
                {data.events}
              </Typography>
            </Stack>
            <LinearProgress 
              variant="determinate" 
              value={eventPercentage} 
              sx={{ 
                height: 8, 
                borderRadius: 4,
                bgcolor: alpha(gradient[1], 0.1),
                '& .MuiLinearProgress-bar': {
                  bgcolor: gradient[1],
                  borderRadius: 4,
                }
              }} 
            />
          </Box>
        </Stack>
        
        <Stack direction="row" spacing={2} justifyContent="space-between">
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="caption" color="text.secondary" display="block">
              Activity
            </Typography>
            <Typography variant="body1" fontWeight={800} color="primary.main">
              {data.events > 0 ? 'High' : 'Low'}
            </Typography>
          </Box>
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="caption" color="text.secondary" display="block">
              Ratio
            </Typography>
            <Typography variant="body1" fontWeight={800} color="warning.main">
              1:{Math.round(data.events > 0 ? data.members / data.events : 0)}
            </Typography>
          </Box>
        </Stack>
      </Stack>
    </Paper>
  );
};

const AdminDashboard = () => {
  const theme = useTheme();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/users/stats");
      setStats(data);
    } catch (err) {
      console.error("Failed to load dashboard data:", err);
    } finally {
      setLoading(false);
    }
  };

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
          Loading dashboard data...
        </Typography>
      </Box>
    );
  }

  if (!stats) {
    return (
      <Box sx={{ textAlign: 'center', py: 10 }}>
        <Typography variant="h6" color="text.secondary">
          Failed to load dashboard data
        </Typography>
        <Button 
          variant="outlined" 
          sx={{ mt: 2 }}
          onClick={fetchDashboardData}
        >
          Retry
        </Button>
      </Box>
    );
  }

  const {
    totalUsers,
    totalEvents,
    byRole,
    byPole,
  } = stats;

  const statCards = [
    {
      icon: <People />,
      label: "Total Members",
      value: totalUsers,
      gradient: [`${theme.palette.primary.main}`, `${theme.palette.primary.dark}`],
      tooltip: "Total registered members in the system",
    },
    {
      icon: <Event />,
      label: "Total Events",
      value: totalEvents,
      gradient: [`${theme.palette.secondary.main}`, `${theme.palette.secondary.dark}`],
      tooltip: "All events created across all poles",
    },
    {
      icon: <AdminPanelSettings />,
      label: "Administrators",
      value: byRole.admin,
      gradient: [`${theme.palette.error.main}`, `${theme.palette.error.dark}`],
      tooltip: "Users with administrative privileges",
    },
    {
      icon: <SupervisorAccount />,
      label: "Moderators",
      value: byRole.moderator,
      gradient: [`${theme.palette.success.main}`, `${theme.palette.success.dark}`],
      tooltip: "Users with moderation capabilities",
    },
  ];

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
                  ADMIN DASHBOARD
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
                  System Overview
                </Typography>
                <Typography variant="h6" sx={{ 
                  fontWeight: 400,
                  color: 'text.secondary',
                  maxWidth: 600,
                }}>
                  Real-time insights and analytics for effective community management.
                </Typography>
              </Box>
              
              <Stack direction="row" spacing={2}>
                <Tooltip title="Refresh Data">
                  <IconButton 
                    onClick={fetchDashboardData}
                    sx={{ 
                      bgcolor: 'white',
                      boxShadow: theme.shadows[2],
                      '&:hover': { bgcolor: 'grey.50' }
                    }}
                  >
                    <Refresh />
                  </IconButton>
                </Tooltip>
              </Stack>
            </Stack>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ mt: 4 }}>
        {/* Key Statistics */}
        <Typography variant="h5" fontWeight={900} sx={{ mb: 3 }}>
          Key Statistics
        </Typography>
        <Grid container spacing={3} sx={{ mb: 6 }}>
          {statCards.map((card, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <StatCard {...card} />
            </Grid>
          ))}
        </Grid>

        {/* Pole Breakdown */}
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
          <Typography variant="h5" fontWeight={900}>
            Members by Pole
          </Typography>
          <Chip 
            label="All Active" 
            color="success" 
            size="small"
            icon={<CheckCircle />}
          />
        </Stack>

        {Object.keys(byPole).length === 0 ? (
          <Paper sx={{ 
            p: 8, 
            textAlign: 'center',
            borderRadius: 3,
            background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.9)} 0%, ${alpha(theme.palette.background.paper, 0.7)} 100%)`,
            border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
          }}>
            <GroupWork sx={{ fontSize: 60, color: "action.disabled", mb: 2 }} />
            <Typography variant="h5" color="text.secondary" gutterBottom>
              No pole data available
            </Typography>
            <Typography color="text.secondary">
              Pole statistics will appear here once members and events are added.
            </Typography>
          </Paper>
        ) : (
          <Grid container spacing={3}>
            {Object.entries(byPole).map(([pole, data], index) => (
              <Grid item xs={12} sm={6} md={4} key={pole}>
                <PoleCard pole={pole} data={data} index={index} />
              </Grid>
            ))}
          </Grid>
        )}

        {/* Role Distribution */}
        <Grid container spacing={4} sx={{ mt: 2 }}>
          <Grid item xs={12} md={8}>
            <Paper sx={{ 
              p: 3, 
              borderRadius: 3,
              background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.9)} 0%, ${alpha(theme.palette.background.paper, 0.7)} 100%)`,
              backdropFilter: 'blur(10px)',
              border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
              height: '100%',
            }}>
              <Typography variant="h6" fontWeight={700} gutterBottom>
                <Shield sx={{ verticalAlign: 'middle', mr: 1 }} />
                Role Distribution
              </Typography>
              
              <Stack spacing={2} sx={{ mt: 3 }}>
                {Object.entries(byRole).map(([role, count]) => (
                  <Box key={role}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                        {role}
                      </Typography>
                      <Typography variant="body2" fontWeight={700}>
                        {count} ({Math.round((count / totalUsers) * 100)}%)
                      </Typography>
                    </Stack>
                    <LinearProgress 
                      variant="determinate" 
                      value={(count / totalUsers) * 100} 
                      sx={{ 
                        height: 8, 
                        borderRadius: 4,
                      }} 
                    />
                  </Box>
                ))}
              </Stack>
              
              <Divider sx={{ my: 3 }} />
              
              <Typography variant="body2" color="text.secondary">
                <strong>Note:</strong> User roles determine permissions and access levels within the system.
              </Typography>
            </Paper>
          </Grid>
          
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
                <TrendingUp sx={{ verticalAlign: 'middle', mr: 1 }} />
                System Summary
              </Typography>
              
              <Stack spacing={2} sx={{ mt: 3 }}>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Total Members
                  </Typography>
                  <Typography variant="h5" fontWeight={900}>
                    {totalUsers}
                  </Typography>
                </Box>
                
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Total Events
                  </Typography>
                  <Typography variant="h5" fontWeight={900}>
                    {totalEvents}
                  </Typography>
                </Box>
                
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Active Poles
                  </Typography>
                  <Typography variant="h5" fontWeight={900}>
                    {Object.keys(byPole).length}
                  </Typography>
                </Box>
                
                <Divider sx={{ my: 2 }} />
                
                <Button
                  variant="contained"
                  fullWidth
                  startIcon={<ArrowUpward />}
                  onClick={fetchDashboardData}
                  sx={{ 
                    justifyContent: 'flex-start', 
                    borderRadius: 2,
                    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                  }}
                >
                  Refresh Data
                </Button>
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default AdminDashboard;