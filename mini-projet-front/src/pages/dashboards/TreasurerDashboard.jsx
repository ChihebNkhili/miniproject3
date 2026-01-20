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
  Switch,
  FormControlLabel,
  Alert,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from "@mui/material";
import {
  People,
  AttachMoney,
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
  Payment,
  MonetizationOn,
  Receipt,
  AccountBalanceWallet,
  Savings,
  TrendingFlat,
  Visibility,
  VisibilityOff,
  ReceiptLong,
  Timeline,
  BarChart,
  PieChart,
  AutoGraph,
  MoneyOff,
} from "@mui/icons-material";
import api from "../../services/api";

const StatCard = ({ icon, label, value, gradient, tooltip, subtitle, onClick }) => {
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
              {value}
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

const UserCard = ({ user, onMarkPaid, onMarkUnpaid, onViewDetails, isUpdating }) => {
  const theme = useTheme();
  const isPaid = user.paid;
  
  return (
    <Paper
      sx={{
        borderRadius: 3,
        p: 3,
        height: '100%',
        background: `linear-gradient(135deg, ${alpha(
          isPaid ? theme.palette.success.main : theme.palette.warning.main, 
          0.05
        )} 0%, ${alpha(theme.palette.background.paper, 0.7)} 100%)`,
        border: `1px solid ${alpha(
          isPaid ? theme.palette.success.main : theme.palette.warning.main, 
          0.2
        )}`,
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: `0 12px 24px ${alpha(
            isPaid ? theme.palette.success.main : theme.palette.warning.main, 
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
                  isPaid ? theme.palette.success.main : theme.palette.warning.main, 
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
            label={isPaid ? "PAID" : "UNPAID"}
            size="small"
            color={isPaid ? "success" : "warning"}
            icon={isPaid ? <Payment /> : <MoneyOff />}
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
              Role: <strong style={{ 
                color: user.role === 'admin' ? theme.palette.error.main :
                       user.role === 'moderator' ? theme.palette.warning.main :
                       theme.palette.primary.main
              }}>{user.role}</strong>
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
          
          {user.paidDate && (
            <Stack direction="row" spacing={1} alignItems="center">
              <Receipt sx={{ fontSize: 16, color: 'text.secondary' }} />
              <Typography variant="caption" color="text.secondary">
                Paid on {new Date(user.paidDate).toLocaleDateString()}
              </Typography>
            </Stack>
          )}
        </Stack>
        
        <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
          <Button
            variant="outlined"
            size="small"
            fullWidth
            onClick={() => onViewDetails(user)}
            sx={{ borderRadius: 2 }}
          >
            Details
          </Button>
          
          {isPaid ? (
            <Button
              variant="contained"
              size="small"
              fullWidth
              onClick={() => onMarkUnpaid(user._id)}
              disabled={isUpdating}
              startIcon={<MoneyOff />}
              sx={{ 
                borderRadius: 2,
                background: `linear-gradient(135deg, ${theme.palette.warning.main} 0%, ${theme.palette.warning.dark} 100%)`,
              }}
            >
              Mark Unpaid
            </Button>
          ) : (
            <Button
              variant="contained"
              size="small"
              fullWidth
              onClick={() => onMarkPaid(user._id)}
              disabled={isUpdating}
              startIcon={<Payment />}
              sx={{ 
                borderRadius: 2,
                background: `linear-gradient(135deg, ${theme.palette.success.main} 0%, ${theme.palette.success.dark} 100%)`,
              }}
            >
              Mark Paid
            </Button>
          )}
        </Stack>
      </Stack>
    </Paper>
  );
};

const RevenueChart = ({ data }) => {
  const theme = useTheme();
  
  return (
    <Paper sx={{ 
      p: 3, 
      borderRadius: 3,
      background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.9)} 0%, ${alpha(theme.palette.background.paper, 0.7)} 100%)`,
      backdropFilter: 'blur(10px)',
      border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
      height: '100%',
    }}>
      <Typography variant="h6" fontWeight={700} gutterBottom>
        <BarChart sx={{ verticalAlign: 'middle', mr: 1 }} />
        Revenue Forecast
      </Typography>
      
      <Box sx={{ mt: 3 }}>
        {data.map((item, index) => (
          <Box key={index} sx={{ mb: 2 }}>
            <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
              <Typography variant="body2">
                {item.month}
              </Typography>
              <Typography variant="body2" fontWeight={700}>
                ${item.amount.toLocaleString()}
              </Typography>
            </Stack>
            <LinearProgress 
              variant="determinate" 
              value={item.progress} 
              sx={{ 
                height: 8, 
                borderRadius: 4,
                bgcolor: alpha(theme.palette.primary.main, 0.1),
                '& .MuiLinearProgress-bar': {
                  background: `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                  borderRadius: 4,
                }
              }} 
            />
          </Box>
        ))}
      </Box>
    </Paper>
  );
};

const TreasurerDashboard = () => {
  const theme = useTheme();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [status, setStatus] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("all"); // "all", "paid", "unpaid"
  const [selectedUser, setSelectedUser] = useState(null);
  const [viewDetailsOpen, setViewDetailsOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [paymentAction, setPaymentAction] = useState({ 
    id: null, 
    action: null, // 'markPaid' or 'markUnpaid'
    userName: null 
  });
  const [showRevenue, setShowRevenue] = useState(false);
  const [monthlyRevenue] = useState([
    { month: 'Jan', amount: 4500, progress: 85 },
    { month: 'Feb', amount: 5200, progress: 100 },
    { month: 'Mar', amount: 4800, progress: 90 },
    { month: 'Apr', amount: 3900, progress: 73 },
    { month: 'May', amount: 6200, progress: 100 },
    { month: 'Jun', amount: 5700, progress: 95 },
  ]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  useEffect(() => {
    let filtered = [...users];
    
    if (filter !== "all") {
      filtered = filtered.filter(user => 
        filter === "paid" ? user.paid : !user.paid
      );
    }
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(user =>
        user.firstName?.toLowerCase().includes(query) ||
        user.lastName?.toLowerCase().includes(query) ||
        user.email?.toLowerCase().includes(query) ||
        user.username?.toLowerCase().includes(query) ||
        user.role?.toLowerCase().includes(query)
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

  const handleMarkPaid = async (userId, userName) => {
    // Open confirmation dialog for marking as paid
    setPaymentAction({ 
      id: userId, 
      action: 'markPaid',
      userName 
    });
    setConfirmOpen(true);
  };

  const handleMarkUnpaid = async (userId, userName) => {
    // Open confirmation dialog for marking as unpaid
    setPaymentAction({ 
      id: userId, 
      action: 'markUnpaid',
      userName 
    });
    setConfirmOpen(true);
  };

  const confirmPaymentAction = async () => {
    const { id, action } = paymentAction;
    setUpdatingId(id);
    
    try {
      if (action === 'markPaid') {
        // Use the /paid endpoint
        await api.post(`/users/${id}/grant-paid`);
        
        // Update local state
        setUsers(users.map(user => 
          user._id === id ? { 
            ...user, 
            paid: true,
            paidDate: new Date().toISOString()
          } : user
        ));
        
        setStatus({ 
          type: "success", 
          message: "User marked as PAID successfully!" 
        });
      } else if (action === 'markUnpaid') {
        // Use the new /unpaid endpoint
        await api.post(`/users/${id}/remove-paid`);
        
        // Update local state
        setUsers(users.map(user => 
          user._id === id ? { 
            ...user, 
            paid: false,
            paidDate: null
          } : user
        ));
        
        setStatus({ 
          type: "success", 
          message: "User marked as UNPAID successfully!" 
        });
      }
    } catch (err) {
      console.error("Failed to update payment status:", err);
      setStatus({ 
        type: "error", 
        message: err.response?.data?.message || "Failed to update payment status" 
      });
    } finally {
      setUpdatingId(null);
      setConfirmOpen(false);
      setPaymentAction({ id: null, action: null, userName: null });
    }
  };

  const handleViewDetails = (user) => {
    setSelectedUser(user);
    setViewDetailsOpen(true);
  };

  const calculateFinanceStats = () => {
    if (!users.length) return null;
    
    const totalUsers = users.length;
    const paidUsers = users.filter(u => u.paid).length;
    const unpaidUsers = users.filter(u => !u.paid).length;
    const memberPaid = users.filter(u => u.role === 'member' && u.paid).length;
    const moderatorPaid = users.filter(u => u.role === 'moderator' && u.paid).length;
    const adminPaid = users.filter(u => u.role === 'admin' && u.paid).length;
    
    // Calculate estimated revenue (assuming $50 per paid user)
    const estimatedRevenue = paidUsers * 50;
    
    return {
      totalUsers,
      paidUsers,
      unpaidUsers,
      memberPaid,
      moderatorPaid,
      adminPaid,
      paymentRate: totalUsers > 0 ? Math.round((paidUsers / totalUsers) * 100) : 0,
      estimatedRevenue,
    };
  };

  const financeStats = calculateFinanceStats();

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
          Loading Treasurer Dashboard...
        </Typography>
      </Box>
    );
  }

  if (!stats || !financeStats) {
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
      icon: <AccountBalanceWallet />,
      label: "Total Revenue",
      value: `$${financeStats.estimatedRevenue.toLocaleString()}`,
      subtitle: `From ${financeStats.paidUsers} paid users`,
      gradient: [`${theme.palette.success.main}`, `${theme.palette.success.dark}`],
      tooltip: "Estimated total revenue from paid memberships",
    },
    {
      icon: <Payment />,
      label: "Paid Members",
      value: financeStats.paidUsers,
      subtitle: `${financeStats.paymentRate}% payment rate`,
      gradient: [`${theme.palette.primary.main}`, `${theme.palette.primary.dark}`],
      tooltip: "Users with active paid status",
    },
    {
      icon: <MoneyOff />,
      label: "Unpaid Members",
      value: financeStats.unpaidUsers,
      subtitle: "Require attention",
      gradient: [`${theme.palette.warning.main}`, `${theme.palette.warning.dark}`],
      tooltip: "Users pending payment",
    },
    {
      icon: <Savings />,
      label: "Payment Targets",
      value: `${Math.round(financeStats.paymentRate)}%`,
      subtitle: `Goal: ${Math.min(financeStats.paymentRate + 20, 100)}%`,
      gradient: [`${theme.palette.info.main}`, `${theme.palette.info.dark}`],
      tooltip: "Current payment rate vs target",
    },
  ];

  const paidUsersByRole = [
    { role: 'Members', paid: financeStats.memberPaid, total: users.filter(u => u.role === 'member').length },
    { role: 'Moderators', paid: financeStats.moderatorPaid, total: users.filter(u => u.role === 'moderator').length },
    { role: 'Admins', paid: financeStats.adminPaid, total: users.filter(u => u.role === 'admin').length },
  ];

  const recentPaidUsers = users
    .filter(u => u.paid)
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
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
                  TREASURER DASHBOARD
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
                  Payment Management
                </Typography>
                <Typography variant="h6" sx={{ 
                  fontWeight: 400,
                  color: 'text.secondary',
                  maxWidth: 600,
                }}>
                  Manage payment status, track revenue, and ensure financial compliance across all user roles.
                </Typography>
              </Box>
              
              <Stack direction="row" spacing={2}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={showRevenue}
                      onChange={(e) => setShowRevenue(e.target.checked)}
                      color="primary"
                    />
                  }
                  label="Revenue View"
                />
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

        {/* Financial Overview */}
        <Typography variant="h5" fontWeight={900} sx={{ mb: 3 }}>
          Financial Overview
        </Typography>
        <Grid container spacing={3} sx={{ mb: 6 }}>
          {statCards.map((card, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <StatCard {...card} />
            </Grid>
          ))}
        </Grid>

        {/* Revenue Forecast & Quick Stats */}
        {showRevenue && (
          <Grid container spacing={4} sx={{ mb: 6 }}>
            <Grid item xs={12} md={8}>
              <RevenueChart data={monthlyRevenue} />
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
                  <PieChart sx={{ verticalAlign: 'middle', mr: 1 }} />
                  Payment Distribution
                </Typography>
                
                <Stack spacing={2} sx={{ mt: 3 }}>
                  {paidUsersByRole.map((item, index) => {
                    const percentage = item.total > 0 ? Math.round((item.paid / item.total) * 100) : 0;
                    return (
                      <Box key={index}>
                        <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                          <Typography variant="body2">
                            {item.role}
                          </Typography>
                          <Typography variant="body2" fontWeight={700}>
                            {item.paid}/{item.total} ({percentage}%)
                          </Typography>
                        </Stack>
                        <LinearProgress 
                          variant="determinate" 
                          value={percentage} 
                          sx={{ 
                            height: 6, 
                            borderRadius: 3,
                            bgcolor: alpha(
                              index === 0 ? theme.palette.primary.main :
                              index === 1 ? theme.palette.secondary.main :
                              theme.palette.success.main, 0.1
                            ),
                            '& .MuiLinearProgress-bar': {
                              bgcolor: 
                                index === 0 ? theme.palette.primary.main :
                                index === 1 ? theme.palette.secondary.main :
                                theme.palette.success.main,
                              borderRadius: 3,
                            }
                          }} 
                        />
                      </Box>
                    );
                  })}
                </Stack>
              </Paper>
            </Grid>
          </Grid>
        )}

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
                placeholder="Search by name, email, or role..."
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
                <FilterList /> Filter by Payment Status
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
                <ToggleButton value="paid" sx={{ borderRadius: 2 }}>
                  Paid ({financeStats.paidUsers})
                </ToggleButton>
                <ToggleButton value="unpaid" sx={{ borderRadius: 2 }}>
                  Unpaid ({financeStats.unpaidUsers})
                </ToggleButton>
              </ToggleButtonGroup>
            </Grid>
          </Grid>
        </Paper>

        {/* Payment Management Section */}
        <Box sx={{ mb: 6 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
            <Typography variant="h5" fontWeight={900}>
              <Badge badgeContent={financeStats.unpaidUsers} color="warning" sx={{ mr: 2 }}>
                <MonetizationOn />
              </Badge>
              Payment Management
            </Typography>
            <Stack direction="row" spacing={1}>
              <Button
                variant="outlined"
                startIcon={<Download />}
                onClick={() => {
                  // Export functionality would go here
                  setStatus({ type: "info", message: "Export feature coming soon!" });
                }}
                sx={{ borderRadius: 2 }}
              >
                Export Data
              </Button>
              <Button
                variant="contained"
                startIcon={<ReceiptLong />}
                onClick={() => {
                  // Generate report functionality
                  setStatus({ type: "info", message: "Report generation feature coming soon!" });
                }}
                sx={{
                  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                  borderRadius: 2,
                }}
              >
                Generate Report
              </Button>
            </Stack>
          </Stack>
          
          {filteredUsers.length === 0 ? (
            <Paper sx={{ 
              p: 8, 
              textAlign: 'center',
              borderRadius: 3,
              bgcolor: alpha(theme.palette.background.default, 0.5),
            }}>
              <People sx={{ fontSize: 60, color: "action.disabled", mb: 2 }} />
              <Typography variant="h6" color="text.secondary" gutterBottom>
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
                    onMarkPaid={() => handleMarkPaid(user._id, `${user.firstName} ${user.lastName}`)}
                    onMarkUnpaid={() => handleMarkUnpaid(user._id, `${user.firstName} ${user.lastName}`)}
                    onViewDetails={handleViewDetails}
                    isUpdating={updatingId === user._id}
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
                Recent Payment Activity
              </Typography>
              
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ 
                      bgcolor: alpha(theme.palette.primary.main, 0.05),
                      '& th': { fontWeight: 700, fontSize: '0.875rem' }
                    }}>
                      <TableCell>User</TableCell>
                      <TableCell>Role</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Last Updated</TableCell>
                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {recentPaidUsers.map((user) => (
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
                            label={user.role}
                            size="small"
                            color={
                              user.role === 'admin' ? 'error' :
                              user.role === 'moderator' ? 'warning' : 'primary'
                            }
                            variant="outlined"
                          />
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={user.paid ? "PAID" : "UNPAID"}
                            size="small"
                            color={user.paid ? "success" : "warning"}
                            variant="outlined"
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {new Date(user.updatedAt).toLocaleDateString()}
                          </Typography>
                        </TableCell>
                        <TableCell align="right">
                          {user.paid ? (
                            <Button
                              size="small"
                              variant="outlined"
                              color="warning"
                              onClick={() => handleMarkUnpaid(user._id, `${user.firstName} ${user.lastName}`)}
                              disabled={updatingId === user._id}
                              startIcon={<MoneyOff />}
                              sx={{ borderRadius: 1 }}
                            >
                              Mark Unpaid
                            </Button>
                          ) : (
                            <Button
                              size="small"
                              variant="contained"
                              color="success"
                              onClick={() => handleMarkPaid(user._id, `${user.firstName} ${user.lastName}`)}
                              disabled={updatingId === user._id}
                              startIcon={<Payment />}
                              sx={{ borderRadius: 1 }}
                            >
                              Mark Paid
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
                Financial Insights
              </Typography>
              
              <Stack spacing={2} sx={{ mt: 3 }}>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Payment Completion Rate
                  </Typography>
                  <Typography variant="h3" fontWeight={900} sx={{ 
                    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}>
                    {financeStats.paymentRate}%
                  </Typography>
                </Box>
                
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Estimated Monthly Revenue
                  </Typography>
                  <Typography variant="h4" fontWeight={900} color="success.main">
                    ${Math.round(financeStats.estimatedRevenue / 12).toLocaleString()}
                  </Typography>
                </Box>
                
                <Divider sx={{ my: 2 }} />
                
                <Stack spacing={1}>
                  <Typography variant="caption" color="text.secondary">
                    Quick Stats
                  </Typography>
                  <Box>
                    <Typography variant="body2">
                      <strong>Total Members:</strong> {financeStats.totalUsers}
                    </Typography>
                    <Typography variant="body2">
                      <strong>Paid Members:</strong> {financeStats.paidUsers}
                    </Typography>
                    <Typography variant="body2">
                      <strong>Unpaid Members:</strong> {financeStats.unpaidUsers}
                    </Typography>
                  </Box>
                </Stack>
                
                <Divider sx={{ my: 2 }} />
                
                <Button
                  variant="contained"
                  fullWidth
                  startIcon={<AutoGraph />}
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
                Payment Details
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
                        label={selectedUser.paid ? "PAID" : "UNPAID"}
                        size="small"
                        color={selectedUser.paid ? "success" : "warning"}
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
                      Last Updated
                    </Typography>
                    <Typography variant="body1" fontWeight={600}>
                      {new Date(selectedUser.updatedAt).toLocaleDateString()}
                    </Typography>
                  </Grid>
                  {selectedUser.paidDate && (
                    <Grid item xs={12}>
                      <Paper sx={{ 
                        p: 2, 
                        borderRadius: 2,
                        bgcolor: alpha(theme.palette.success.main, 0.05),
                        border: `1px solid ${alpha(theme.palette.success.main, 0.1)}`,
                      }}>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Receipt sx={{ color: theme.palette.success.main }} />
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              Payment Date
                            </Typography>
                            <Typography variant="body1" fontWeight={600}>
                              {new Date(selectedUser.paidDate).toLocaleDateString()}
                            </Typography>
                          </Box>
                        </Stack>
                      </Paper>
                    </Grid>
                  )}
                </Grid>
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
                {selectedUser.paid ? (
                  <Button
                    variant="contained"
                    color="warning"
                    onClick={() => {
                      setViewDetailsOpen(false);
                      handleMarkUnpaid(selectedUser._id, `${selectedUser.firstName} ${selectedUser.lastName}`);
                    }}
                    disabled={updatingId === selectedUser._id}
                    startIcon={<MoneyOff />}
                    sx={{ 
                      borderRadius: 2,
                      background: `linear-gradient(135deg, ${theme.palette.warning.main} 0%, ${theme.palette.warning.dark} 100%)`,
                    }}
                  >
                    {updatingId === selectedUser._id ? 'Updating...' : 'Mark Unpaid'}
                  </Button>
                ) : (
                  <Button
                    variant="contained"
                    color="success"
                    onClick={() => {
                      setViewDetailsOpen(false);
                      handleMarkPaid(selectedUser._id, `${selectedUser.firstName} ${selectedUser.lastName}`);
                    }}
                    disabled={updatingId === selectedUser._id}
                    startIcon={<Payment />}
                    sx={{ 
                      borderRadius: 2,
                      background: `linear-gradient(135deg, ${theme.palette.success.main} 0%, ${theme.palette.success.dark} 100%)`,
                    }}
                  >
                    {updatingId === selectedUser._id ? 'Updating...' : 'Mark Paid'}
                  </Button>
                )}
              </Stack>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Confirmation Dialog */}
      <Dialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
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
        <DialogTitle>
          <Typography variant="h6" fontWeight={900} color="warning">
            Confirm Payment Action
          </Typography>
        </DialogTitle>
        <DialogContent dividers>
          <Stack spacing={3}>
            <Alert 
              severity={paymentAction.action === 'markPaid' ? "success" : "warning"} 
              sx={{ borderRadius: 2 }}
            >
              <Typography variant="subtitle2" fontWeight={700}>
                {paymentAction.action === 'markPaid' 
                  ? "Mark User as PAID" 
                  : "Mark User as UNPAID"}
              </Typography>
              <Typography variant="body2">
                Are you sure you want to {paymentAction.action === 'markPaid' ? 'mark' : 'remove'} payment status for user:
              </Typography>
              <Typography variant="body1" fontWeight={600} sx={{ mt: 1 }}>
                {paymentAction.userName}
              </Typography>
            </Alert>
            
            <Box sx={{ 
              p: 2, 
              borderRadius: 2,
              bgcolor: paymentAction.action === 'markPaid' 
                ? alpha(theme.palette.success.main, 0.05)
                : alpha(theme.palette.warning.main, 0.05),
              border: `1px solid ${paymentAction.action === 'markPaid' 
                ? alpha(theme.palette.success.main, 0.2)
                : alpha(theme.palette.warning.main, 0.2)}`,
            }}>
              <Typography variant="body2" color="text.secondary">
                Action Summary:
              </Typography>
              <Typography variant="body1" fontWeight={600}>
                {paymentAction.action === 'markPaid' 
                  ? "Mark as PAID - User will have full access to paid features"
                  : "Mark as UNPAID - User will lose access to paid features"}
              </Typography>
            </Box>
            
            <Typography variant="caption" color="text.secondary">
              <strong>Note:</strong> This action will update the payment status immediately. 
              {paymentAction.action === 'markUnpaid' && " The user will be notified of the status change."}
            </Typography>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 2 }}>
          <Stack direction="row" spacing={2} width="100%" justifyContent="flex-end">
            <Button
              variant="outlined"
              onClick={() => setConfirmOpen(false)}
              disabled={updatingId === paymentAction.id}
              sx={{ borderRadius: 2 }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              color={paymentAction.action === 'markPaid' ? "success" : "warning"}
              onClick={confirmPaymentAction}
              disabled={updatingId === paymentAction.id}
              startIcon={paymentAction.action === 'markPaid' ? <Payment /> : <MoneyOff />}
              sx={{ 
                borderRadius: 2,
                background: `linear-gradient(135deg, ${
                  paymentAction.action === 'markPaid' 
                    ? theme.palette.success.main 
                    : theme.palette.warning.main
                } 0%, ${
                  paymentAction.action === 'markPaid' 
                    ? theme.palette.success.dark 
                    : theme.palette.warning.dark
                } 100%)`,
              }}
            >
              {updatingId === paymentAction.id 
                ? 'Processing...' 
                : `Confirm ${paymentAction.action === 'markPaid' ? 'Paid' : 'Unpaid'}`}
            </Button>
          </Stack>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default TreasurerDashboard;