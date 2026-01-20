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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  InputAdornment,
  Badge,
  ToggleButtonGroup,
  ToggleButton,
} from "@mui/material";
import {
  People,
  PersonAdd,
  CheckCircle,
  Cancel,
  PendingActions,
  TrendingUp,
  Download,
  Refresh,
  SupervisorAccount,
  ArrowUpward,
  Search,
  FilterList,
  Email,
  Phone,
  CalendarToday,
  HowToReg,
  VerifiedUser,
  HourglassEmpty,
  AccountCircle,
  GroupAdd,
  Diversity3,
  Psychology,
  WorkHistory,
} from "@mui/icons-material";
import api from "../../services/api";

const StatCard = ({ icon, label, value, gradient, tooltip, subtitle }) => {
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
            {subtitle && (
              <Typography variant="caption" sx={{ opacity: 0.8, display: 'block', mt: 1 }}>
                {subtitle}
              </Typography>
            )}
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
};

const UserCard = ({ user, onApprove, onViewDetails, isApproving }) => {
  const theme = useTheme();
  const isPending = !user.approved;
  
  return (
    <Paper
      sx={{
        borderRadius: 3,
        p: 3,
        height: '100%',
        background: `linear-gradient(135deg, ${alpha(
          isPending ? theme.palette.warning.main : theme.palette.success.main, 
          0.05
        )} 0%, ${alpha(theme.palette.background.paper, 0.7)} 100%)`,
        border: `1px solid ${alpha(
          isPending ? theme.palette.warning.main : theme.palette.success.main, 
          0.2
        )}`,
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: `0 12px 24px ${alpha(
            isPending ? theme.palette.warning.main : theme.palette.success.main, 
            0.15
          )}`,
        },
      }}
    >
      <Stack spacing={2}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar 
              src={user.profileImage} 
              sx={{ 
                width: 60, 
                height: 60,
                border: `3px solid ${alpha(
                  isPending ? theme.palette.warning.main : theme.palette.success.main, 
                  0.3
                )}`,
              }}
            >
              {user.firstName?.[0]}{user.lastName?.[0]}
            </Avatar>
            <Box>
              <Typography variant="h6" fontWeight={900}>
                {user.firstName} {user.lastName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {user.email}
              </Typography>
            </Box>
          </Stack>
          <Chip
            label={isPending ? "PENDING" : "APPROVED"}
            size="small"
            color={isPending ? "warning" : "success"}
            icon={isPending ? <HourglassEmpty /> : <VerifiedUser />}
          />
        </Stack>
        
        <Divider />
        
        <Stack spacing={1}>
          <Stack direction="row" spacing={1} alignItems="center">
            <AccountCircle sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography variant="body2">
              @{user.username || 'no-username'}
            </Typography>
          </Stack>
          
          <Stack direction="row" spacing={1} alignItems="center">
            <Psychology sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography variant="body2">
              Role: <strong>{user.role}</strong>
            </Typography>
          </Stack>
          
          {user.phone && (
            <Stack direction="row" spacing={1} alignItems="center">
              <Phone sx={{ fontSize: 16, color: 'text.secondary' }} />
              <Typography variant="body2">
                {user.phone}
              </Typography>
            </Stack>
          )}
          
          <Stack direction="row" spacing={1} alignItems="center">
            <CalendarToday sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">
              Joined {new Date(user.createdAt).toLocaleDateString()}
            </Typography>
          </Stack>
        </Stack>
        
        <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
          <Button
            variant="outlined"
            size="small"
            fullWidth
            onClick={() => onViewDetails(user)}
            sx={{ borderRadius: 2 }}
          >
            View Details
          </Button>
          
          {isPending && (
            <Button
              variant="contained"
              size="small"
              fullWidth
              onClick={() => onApprove(user._id)}
              disabled={isApproving}
              startIcon={<CheckCircle />}
              sx={{ 
                borderRadius: 2,
                background: `linear-gradient(135deg, ${theme.palette.success.main} 0%, ${theme.palette.success.dark} 100%)`,
              }}
            >
              Approve
            </Button>
          )}
        </Stack>
      </Stack>
    </Paper>
  );
};

const HRDashboard = () => {
  const theme = useTheme();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [approvingId, setApprovingId] = useState(null);
  const [status, setStatus] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("all"); // "all", "pending", "approved"
  const [selectedUser, setSelectedUser] = useState(null);
  const [viewDetailsOpen, setViewDetailsOpen] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  useEffect(() => {
    let filtered = [...users];
    
    if (filter !== "all") {
      filtered = filtered.filter(user => 
        filter === "pending" ? !user.approved : user.approved
      );
    }
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(user =>
        user.firstName?.toLowerCase().includes(query) ||
        user.lastName?.toLowerCase().includes(query) ||
        user.email?.toLowerCase().includes(query) ||
        user.username?.toLowerCase().includes(query)
      );
    }
    
    setFilteredUsers(filtered);
  }, [users, filter, searchQuery]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, usersRes] = await Promise.all([
        api.get("/users/stats"),
        api.get("/users")
      ]);

      setStats(statsRes.data);
      setUsers(usersRes.data);
    } catch (err) {
      console.error("Failed to load dashboard data:", err);
      setStatus({ type: "error", message: "Failed to load dashboard data" });
    } finally {
      setLoading(false);
    }
  };

  const handleApproveUser = async (userId) => {
    setApprovingId(userId);
    try {
      await api.patch(`/users/${userId}/approve`);
      
      // Update local state
      setUsers(users.map(user => 
        user._id === userId ? { ...user, approved: true } : user
      ));
      
      setStatus({ type: "success", message: "User approved successfully!" });
    } catch (err) {
      console.error("Failed to approve user:", err);
      setStatus({ type: "error", message: "Failed to approve user" });
    } finally {
      setApprovingId(null);
    }
  };

  const handleViewDetails = (user) => {
    setSelectedUser(user);
    setViewDetailsOpen(true);
  };

  const calculateHRStats = () => {
    if (!users.length) return null;
    
    const totalUsers = users.length;
    const pendingUsers = users.filter(u => !u.approved).length;
    const approvedUsers = users.filter(u => u.approved).length;
    const memberUsers = users.filter(u => u.role === 'member').length;
    const moderatorUsers = users.filter(u => u.role === 'moderator').length;
    const adminUsers = users.filter(u => u.role === 'admin').length;
    
    return {
      totalUsers,
      pendingUsers,
      approvedUsers,
      memberUsers,
      moderatorUsers,
      adminUsers,
      approvalRate: totalUsers > 0 ? Math.round((approvedUsers / totalUsers) * 100) : 0,
    };
  };

  const hrStats = calculateHRStats();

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
          Loading HR Dashboard...
        </Typography>
      </Box>
    );
  }

  if (!stats || !hrStats) {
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

  const statCards = [
    {
      icon: <People />,
      label: "Total Members",
      value: hrStats.totalUsers,
      subtitle: `${hrStats.approvedUsers} approved`,
      gradient: [`${theme.palette.primary.main}`, `${theme.palette.primary.dark}`],
      tooltip: "Total registered members in the system",
    },
    {
      icon: <PendingActions />,
      label: "Pending Approvals",
      value: hrStats.pendingUsers,
      subtitle: "Awaiting review",
      gradient: [`${theme.palette.warning.main}`, `${theme.palette.warning.dark}`],
      tooltip: "Users waiting for approval",
    },
    {
      icon: <HowToReg />,
      label: "Approved Members",
      value: hrStats.approvedUsers,
      subtitle: `${hrStats.approvalRate}% approval rate`,
      gradient: [`${theme.palette.success.main}`, `${theme.palette.success.dark}`],
      tooltip: "Users who have been approved",
    },
    {
      icon: <Diversity3 />,
      label: "Active Roles",
      value: hrStats.moderatorUsers + hrStats.adminUsers,
      subtitle: `${hrStats.moderatorUsers} moderators, ${hrStats.adminUsers} admins`,
      gradient: [`${theme.palette.info.main}`, `${theme.palette.info.dark}`],
      tooltip: "Users with special roles and permissions",
    },
  ];

  const pendingUsers = users.filter(u => !u.approved);
  const recentUsers = [...users]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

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
                  HUMAN RESOURCES DASHBOARD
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
                  Member Management
                </Typography>
                <Typography variant="h6" sx={{ 
                  fontWeight: 400,
                  color: 'text.secondary',
                  maxWidth: 600,
                }}>
                  Manage user approvals, monitor member activity, and oversee community growth.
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
        {status && (
          <Paper sx={{ 
            p: 2, 
            mb: 3,
            borderRadius: 2,
            bgcolor: status.type === 'success' ? 
              alpha(theme.palette.success.main, 0.1) : 
              alpha(theme.palette.error.main, 0.1),
            border: `1px solid ${status.type === 'success' ? 
              alpha(theme.palette.success.main, 0.2) : 
              alpha(theme.palette.error.main, 0.2)}`,
          }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="body2" color={status.type === 'success' ? 'success.main' : 'error.main'}>
                {status.message}
              </Typography>
              <IconButton size="small" onClick={() => setStatus(null)}>
                <Cancel fontSize="small" />
              </IconButton>
            </Stack>
          </Paper>
        )}

        {/* Key Statistics */}
        <Typography variant="h5" fontWeight={900} sx={{ mb: 3 }}>
          HR Overview
        </Typography>
        <Grid container spacing={3} sx={{ mb: 6 }}>
          {statCards.map((card, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <StatCard {...card} />
            </Grid>
          ))}
        </Grid>

        {/* Quick Actions & Search */}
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
                <Search /> Search Members
              </Typography>
              <TextField
                placeholder="Search by name, email, or username..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                fullWidth
                size="small"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                }}
                sx={{ maxWidth: 400 }}
              />
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Typography variant="h6" fontWeight={700} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <FilterList /> Filter Status
              </Typography>
              <ToggleButtonGroup
                value={filter}
                exclusive
                onChange={(e, value) => value && setFilter(value)}
                size="small"
                sx={{ flexWrap: 'wrap', gap: 1 }}
              >
                <ToggleButton value="all" sx={{ borderRadius: 2 }}>
                  All Users ({users.length})
                </ToggleButton>
                <ToggleButton value="pending" sx={{ borderRadius: 2 }}>
                  Pending ({hrStats.pendingUsers})
                </ToggleButton>
                <ToggleButton value="approved" sx={{ borderRadius: 2 }}>
                  Approved ({hrStats.approvedUsers})
                </ToggleButton>
              </ToggleButtonGroup>
            </Grid>
          </Grid>
        </Paper>

        {/* Pending Approvals Section */}
        {pendingUsers.length > 0 && (
          <Box sx={{ mb: 6 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
              <Typography variant="h5" fontWeight={900}>
                <Badge badgeContent={pendingUsers.length} color="warning" sx={{ mr: 2 }}>
                  <PendingActions />
                </Badge>
                Pending Approvals
              </Typography>
              <Chip 
                label="Action Required" 
                color="warning" 
                size="small"
                icon={<HourglassEmpty />}
              />
            </Stack>
            
            <Grid container spacing={3}>
              {pendingUsers.slice(0, 4).map((user) => (
                <Grid item xs={12} sm={6} md={3} key={user._id}>
                  <UserCard 
                    user={user} 
                    onApprove={handleApproveUser}
                    onViewDetails={handleViewDetails}
                    isApproving={approvingId === user._id}
                  />
                </Grid>
              ))}
            </Grid>
            
            {pendingUsers.length > 4 && (
              <Box sx={{ textAlign: 'center', mt: 3 }}>
                <Button
                  variant="outlined"
                  startIcon={<ArrowUpward />}
                  onClick={() => setFilter('pending')}
                  sx={{ borderRadius: 2 }}
                >
                  View All {pendingUsers.length} Pending Users
                </Button>
              </Box>
            )}
          </Box>
        )}

        {/* All Members Grid */}
        <Box sx={{ mb: 6 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
            <Typography variant="h5" fontWeight={900}>
              <GroupAdd sx={{ mr: 2, verticalAlign: 'middle' }} />
              All Members ({filteredUsers.length})
            </Typography>
            <Button
              variant="contained"
              startIcon={<Download />}
              sx={{
                background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                borderRadius: 2,
              }}
            >
              Export List
            </Button>
          </Stack>
          
          {filteredUsers.length === 0 ? (
            <Paper sx={{ 
              p: 8, 
              textAlign: 'center',
              borderRadius: 3,
              background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.9)} 0%, ${alpha(theme.palette.background.paper, 0.7)} 100%)`,
              border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
            }}>
              <People sx={{ fontSize: 60, color: "action.disabled", mb: 2 }} />
              <Typography variant="h5" color="text.secondary" gutterBottom>
                No users found
              </Typography>
              <Typography color="text.secondary">
                {searchQuery ? 'Try a different search term' : 'No users match the selected filter'}
              </Typography>
            </Paper>
          ) : (
            <Grid container spacing={3}>
              {filteredUsers.slice(0, 8).map((user) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={user._id}>
                  <UserCard 
                    user={user} 
                    onApprove={handleApproveUser}
                    onViewDetails={handleViewDetails}
                    isApproving={approvingId === user._id}
                  />
                </Grid>
              ))}
            </Grid>
          )}
        </Box>

        {/* Recent Activity & Stats */}
        <Grid container spacing={4}>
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
                <WorkHistory sx={{ verticalAlign: 'middle', mr: 1 }} />
                Recent Registrations
              </Typography>
              
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ 
                      bgcolor: alpha(theme.palette.primary.main, 0.05),
                      '& th': { fontWeight: 700, fontSize: '0.875rem' }
                    }}>
                      <TableCell>User</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Role</TableCell>
                      <TableCell>Join Date</TableCell>
                      <TableCell align="right">Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {recentUsers.map((user) => (
                      <TableRow key={user._id} hover>
                        <TableCell>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Avatar src={user.profileImage} sx={{ width: 32, height: 32 }} />
                            <Box>
                              <Typography variant="body2" fontWeight={600}>
                                {user.firstName} {user.lastName}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {user.email}
                              </Typography>
                            </Box>
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={user.approved ? "Approved" : "Pending"}
                            size="small"
                            color={user.approved ? "success" : "warning"}
                            variant="outlined"
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>
                            {user.role}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {new Date(user.createdAt).toLocaleDateString()}
                          </Typography>
                        </TableCell>
                        <TableCell align="right">
                          {!user.approved && (
                            <Button
                              size="small"
                              variant="contained"
                              onClick={() => handleApproveUser(user._id)}
                              disabled={approvingId === user._id}
                              sx={{ 
                                borderRadius: 1,
                                background: `linear-gradient(135deg, ${theme.palette.success.main} 0%, ${theme.palette.success.dark} 100%)`,
                              }}
                            >
                              {approvingId === user._id ? 'Approving...' : 'Approve'}
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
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
                Approval Statistics
              </Typography>
              
              <Stack spacing={2} sx={{ mt: 3 }}>
                <Box>
                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                    <Typography variant="body2" color="text.secondary">
                      Approval Rate
                    </Typography>
                    <Typography variant="body2" fontWeight={700}>
                      {hrStats.approvalRate}%
                    </Typography>
                  </Stack>
                  <LinearProgress 
                    variant="determinate" 
                    value={hrStats.approvalRate} 
                    sx={{ 
                      height: 8, 
                      borderRadius: 4,
                      bgcolor: alpha(theme.palette.success.main, 0.1),
                      '& .MuiLinearProgress-bar': {
                        bgcolor: theme.palette.success.main,
                        borderRadius: 4,
                      }
                    }} 
                  />
                </Box>
                
                <Box>
                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                    <Typography variant="body2" color="text.secondary">
                      Pending Ratio
                    </Typography>
                    <Typography variant="body2" fontWeight={700}>
                      {Math.round((hrStats.pendingUsers / hrStats.totalUsers) * 100)}%
                    </Typography>
                  </Stack>
                  <LinearProgress 
                    variant="determinate" 
                    value={(hrStats.pendingUsers / hrStats.totalUsers) * 100} 
                    sx={{ 
                      height: 8, 
                      borderRadius: 4,
                      bgcolor: alpha(theme.palette.warning.main, 0.1),
                      '& .MuiLinearProgress-bar': {
                        bgcolor: theme.palette.warning.main,
                        borderRadius: 4,
                      }
                    }} 
                  />
                </Box>
                
                <Divider sx={{ my: 2 }} />
                
                <Stack spacing={1}>
                  <Typography variant="caption" color="text.secondary">
                    Quick Stats
                  </Typography>
                  <Box>
                    <Typography variant="body2">
                      <strong>Members:</strong> {hrStats.memberUsers}
                    </Typography>
                    <Typography variant="body2">
                      <strong>Moderators:</strong> {hrStats.moderatorUsers}
                    </Typography>
                    <Typography variant="body2">
                      <strong>Admins:</strong> {hrStats.adminUsers}
                    </Typography>
                  </Box>
                </Stack>
                
                <Divider sx={{ my: 2 }} />
                
                <Button
                  variant="contained"
                  fullWidth
                  startIcon={<Refresh />}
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

      {/* User Details Dialog */}
      <Dialog
        open={viewDetailsOpen}
        onClose={() => setViewDetailsOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: { 
            borderRadius: 4,
            background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.95)} 0%, ${alpha(theme.palette.background.paper, 0.98)} 100%)`,
            backdropFilter: 'blur(20px)',
            border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
          }
        }}
      >
        {selectedUser && (
          <>
            <DialogTitle>
              <Typography variant="h6" fontWeight={900}>
                User Details
              </Typography>
            </DialogTitle>
            <DialogContent dividers>
              <Stack spacing={3}>
                <Stack direction="row" spacing={3} alignItems="center">
                  <Avatar 
                    src={selectedUser.profileImage} 
                    sx={{ width: 80, height: 80 }}
                  />
                  <Box>
                    <Typography variant="h5" fontWeight={900}>
                      {selectedUser.firstName} {selectedUser.lastName}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      @{selectedUser.username}
                    </Typography>
                    <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                      <Chip
                        label={selectedUser.role}
                        size="small"
                        color={selectedUser.role === 'admin' ? 'error' : 
                               selectedUser.role === 'moderator' ? 'warning' : 'primary'}
                      />
                      <Chip
                        label={selectedUser.approved ? "Approved" : "Pending"}
                        size="small"
                        color={selectedUser.approved ? "success" : "warning"}
                      />
                    </Stack>
                  </Box>
                </Stack>
                
                <Divider />
                
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">
                      Email
                    </Typography>
                    <Typography variant="body1" fontWeight={600}>
                      {selectedUser.email}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">
                      Phone
                    </Typography>
                    <Typography variant="body1" fontWeight={600}>
                      {selectedUser.phone || 'Not provided'}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">
                      Join Date
                    </Typography>
                    <Typography variant="body1" fontWeight={600}>
                      {new Date(selectedUser.createdAt).toLocaleDateString()}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">
                      Status
                    </Typography>
                    <Typography variant="body1" fontWeight={600}>
                      {selectedUser.status || 'Active'}
                    </Typography>
                  </Grid>
                </Grid>
                
                {selectedUser.about && (
                  <Box>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      About
                    </Typography>
                    <Typography variant="body1">
                      {selectedUser.about}
                    </Typography>
                  </Box>
                )}
              </Stack>
            </DialogContent>
            <DialogActions sx={{ p: 3, pt: 2 }}>
              <Stack direction="row" spacing={2} width="100%" justifyContent="flex-end">
                <Button
                  variant="outlined"
                  onClick={() => setViewDetailsOpen(false)}
                  sx={{ borderRadius: 2 }}
                >
                  Close
                </Button>
                {!selectedUser.approved && (
                  <Button
                    variant="contained"
                    onClick={() => {
                      handleApproveUser(selectedUser._id);
                      setViewDetailsOpen(false);
                    }}
                    disabled={approvingId === selectedUser._id}
                    startIcon={<CheckCircle />}
                    sx={{ 
                      borderRadius: 2,
                      background: `linear-gradient(135deg, ${theme.palette.success.main} 0%, ${theme.palette.success.dark} 100%)`,
                    }}
                  >
                    {approvingId === selectedUser._id ? 'Approving...' : 'Approve User'}
                  </Button>
                )}
              </Stack>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default HRDashboard;