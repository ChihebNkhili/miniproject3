import { useEffect, useState } from "react";
import {
  Box,
  Container,
  Grid,
  Stack,
  Typography,
  Button,
  Card,
  CardContent,
  Avatar,
  IconButton,
  Chip,
  Dialog,
  DialogTitle,
  Checkbox,
  ListItemText,
  DialogContent,
  DialogActions,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Alert,
  Divider,
  useTheme,
  Tab,
  Tabs,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  LinearProgress,
  alpha,
  TextField,
  InputAdornment,
  CircularProgress,
  Switch,
  FormControlLabel,
} from "@mui/material";
import {
  People,
  Event,
  Handshake,
  AdminPanelSettings,
  SupervisorAccount,
  Delete,
  CheckCircle,
  TrendingUp,
  Business,
  Category,
  Star,
  StarBorder,
  Search,
  FilterList,
  Refresh,
  Download,
  Email,
  LinkedIn,
  Language,
  Upgrade,
  PersonRemove,
  Shield,
  GroupWork,
  ArrowUpward,
  Warning,
  ThumbUp,
  Payment,
  BusinessCenter,
  School,
  AttachMoney,
  Badge,
  PersonAdd,
  PersonOff,
} from "@mui/icons-material";
import api from "../services/api";

function TabPanel(props) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`admin-tabpanel-${index}`}
      aria-labelledby={`admin-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
}

const StatCard = ({ icon, value, label, color, subtitle, tooltip }) => {
  const theme = useTheme();
  
  return (
    <Card
      sx={{
        borderRadius: 3,
        height: '100%',
        transition: 'all 0.3s ease',
        border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
        background: `linear-gradient(135deg, ${color[0]} 0%, ${color[1]} 100%)`,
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

const PoleCard = ({ pole, index }) => {
  const theme = useTheme();
  const gradients = [
    [`${theme.palette.primary.main}`, `${theme.palette.primary.dark}`],
    [`${theme.palette.secondary.main}`, `${theme.palette.secondary.dark}`],
    [`${theme.palette.success.main}`, `${theme.palette.success.dark}`],
    [`${theme.palette.warning.main}`, `${theme.palette.warning.dark}`],
    [`${theme.palette.info.main}`, `${theme.palette.info.dark}`],
  ];
  
  const gradient = gradients[index % gradients.length];
  const memberPercentage = pole.members?.length > 0 ? Math.min((pole.members.length / 50) * 100, 100) : 0;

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
            label={pole.name.toUpperCase()}
            sx={{
              bgcolor: `${alpha(gradient[0], 0.2)}`,
              color: gradient[0],
              fontWeight: 800,
              fontSize: '0.8rem',
            }}
          />
          <Chip
            label={pole.active ? 'Active' : 'Inactive'}
            size="small"
            color={pole.active ? 'success' : 'error'}
            variant="outlined"
          />
        </Stack>
        
        {pole.description && (
          <Typography variant="body2" color="text.secondary">
            {pole.description}
          </Typography>
        )}
        
        <Stack spacing={2}>
          {/* Members */}
          <Box>
            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Members
              </Typography>
              <Typography variant="body2" fontWeight={700} color={gradient[0]}>
                {pole.members?.length || 0}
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
          
          {/* Leader Info */}
          <Box>
            <Typography variant="caption" color="text.secondary" display="block">
              Pole Leader
            </Typography>
            {pole.leader ? (
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5 }}>
                <Avatar 
                  src={pole.leader.profileImage} 
                  sx={{ width: 32, height: 32 }}
                />
                <Box>
                  <Typography variant="body2" fontWeight={600}>
                    {pole.leader.firstName} {pole.leader.lastName}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {pole.leader.email}
                  </Typography>
                </Box>
              </Stack>
            ) : (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                No leader assigned
              </Typography>
            )}
          </Box>
        </Stack>
        
        <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
          <Typography variant="caption" color="text.secondary">
            Created: {new Date(pole.createdAt).toLocaleDateString()}
          </Typography>
          <Chip
            icon={pole.leader ? <SupervisorAccount /> : <Warning />}
            label={pole.leader ? "Has Leader" : "Needs Leader"}
            size="small"
            color={pole.leader ? "success" : "warning"}
            variant="outlined"
          />
        </Stack>
      </Stack>
    </Paper>
  );
};

const AdminPanel = () => {
  const theme = useTheme();
  const [users, setUsers] = useState([]);
  const [poles, setPoles] = useState([]);
  const [partners, setPartners] = useState([]);
  const [events, setEvents] = useState([]);
  const [dashboardStats, setDashboardStats] = useState(null);
  const [promoteDialogOpen, setPromoteDialogOpen] = useState(false);
  const [assignLeaderDialogOpen, setAssignLeaderDialogOpen] = useState(false);
  const [createPoleDialogOpen, setCreatePoleDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [roleDialogOpen, setRoleDialogOpen] = useState(false);
  const [approveDialogOpen, setApproveDialogOpen] = useState(false);
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedPole, setSelectedPole] = useState(null);
  const [availableLeaders, setAvailableLeaders] = useState([]);
  const [selectedRole, setSelectedRole] = useState("");
  const [status, setStatus] = useState(null);
  const [tabValue, setTabValue] = useState(0);
  const [loading, setLoading] = useState({
    dashboard: true,
    users: true,
    poles: true,
    partners: true,
    events: true,
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [actionLoading, setActionLoading] = useState(false);
  const [newPole, setNewPole] = useState({ name: "", description: "" });
  const [selectedLeader, setSelectedLeader] = useState("");
  const [addEventDialogOpen, setAddEventDialogOpen] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    tags: [],
    poles: [],
    capacity: 0,
    image: "",
    status: "upcoming",
  });
  const [addPartnerDialogOpen, setAddPartnerDialogOpen] = useState(false);
  const [newPartner, setNewPartner] = useState({
    name: "",
    description: "",
    logoUrl: "",
    website: "",
    contactEmail: "",
    industry: "General",
    type: "Strategic",
    featured: false,
    bannerUrl: "",
    socialLinks: {
      linkedin: "",
      twitter: "",
      facebook: ""
    }
  });

  const PARTNER_TYPES = ["Strategic", "Media", "Sponsor"];
  const GLOBAL_ROLES = ["admin", "human_resources", "treasurer", "general_secretary"];
  const ALL_ROLES = ["admin", "moderator", "member", "treasurer", "human resources", "general secretary"];

  // Consistent dialog styling function
  const getDialogStyle = (color = theme.palette.primary.main) => ({
    borderRadius: 4,
    background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.95)} 0%, ${alpha(theme.palette.background.paper, 0.98)} 100%)`,
    backdropFilter: 'blur(20px)',
    border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
    boxShadow: `0 25px 50px -12px ${alpha(color, 0.15)}`,
    maxHeight: '90vh',
  });

  const fetchData = async () => {
    try {
      setLoading({ 
        dashboard: true, 
        users: true, 
        poles: true,
        partners: true, 
        events: true 
      });
      
      const [usersRes, polesRes, partnersRes, eventsRes] = await Promise.all([
        api.get("/users"),
        api.get("/poles"),
        api.get("/partners"),
        api.get("/events")
      ]);

      setUsers(usersRes.data);
      setPoles(polesRes.data);
      setPartners(partnersRes.data);
      setEvents(eventsRes.data);

      // Calculate dashboard stats
      const adminCount = usersRes.data.filter(u => u.role === 'admin').length;
      const moderatorCount = usersRes.data.filter(u => u.role === 'moderator').length;
      const memberCount = usersRes.data.filter(u => u.role === 'member').length;
      const hrCount = usersRes.data.filter(u => u.role === 'human resources').length;
      const treasurerCount = usersRes.data.filter(u => u.role === 'treasurer').length;
      const secretaryCount = usersRes.data.filter(u => u.role === 'general secretary').length;
      
      const approvedUsers = usersRes.data.filter(u => u.approved).length;
      const paidUsers = usersRes.data.filter(u => u.paid).length;
      const verifiedUsers = usersRes.data.filter(u => u.verified).length;
      const upcomingEvents = eventsRes.data.filter(e => new Date(e.date) > new Date()).length;
      const featuredPartners = partnersRes.data.filter(p => p.featured).length;

      // Calculate pole stats
      const poleStats = {};
      polesRes.data.forEach(pole => {
        poleStats[pole.name] = {
          members: pole.members?.length || 0,
          events: eventsRes.data.filter(e => e.poles?.includes(pole._id)).length,
          leader: pole.leader ? `${pole.leader.firstName} ${pole.leader.lastName}` : null,
          totalMembers: pole.members?.length || 0
        };
      });

      setDashboardStats({
        totalUsers: usersRes.data.length,
        totalEvents: eventsRes.data.length,
        totalPoles: polesRes.data.length,
        totalPartners: partnersRes.data.length,
        approvedUsers,
        paidUsers,
        verifiedUsers,
        upcomingEvents,
        featuredPartners,
        byRole: { 
          admin: adminCount, 
          moderator: moderatorCount, 
          member: memberCount,
          human_resources: hrCount,
          treasurer: treasurerCount,
          general_secretary: secretaryCount
        },
        byPole: poleStats
      });

    } catch (error) {
      console.error("Error fetching data:", error);
      setStatus({ type: "error", message: "Failed to load data" });
    } finally {
      setLoading({ 
        dashboard: false, 
        users: false, 
        poles: false,
        partners: false, 
        events: false 
      });
    }
  };

  const fetchAvailableLeaders = async () => {
    try {
      const { data } = await api.get("/poles/leaders/available");
      setAvailableLeaders(data);
    } catch (error) {
      console.error("Error fetching available leaders:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredUsers = users.filter(user =>
    `${user.firstName} ${user.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.role?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.username?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredPoles = poles.filter(pole =>
    pole.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (pole.description && pole.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredPartners = partners.filter(partner =>
    partner.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    partner.industry?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    partner.type?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredEvents = events.filter(event =>
    event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.location?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Role Management Functions
  const handleAssignRole = async (userId, role) => {
    setActionLoading(true);
    try {
      await api.put(`/users/${userId}/role`, { role });
      setStatus({ type: "success", message: `Role assigned as ${role}` });
      fetchData();
      setRoleDialogOpen(false);
    } catch (error) {
      setStatus({ type: "error", message: error.response?.data?.message || "Failed to assign role" });
    } finally {
      setActionLoading(false);
    }
  };

  const handleAssignPoleLeader = async () => {
    if (!selectedPole || !selectedLeader) return;
    
    setActionLoading(true);
    try {
      await api.post("/poles/leader/assign", {
        poleId: selectedPole._id,
        userId: selectedLeader
      });
      setStatus({ type: "success", message: "Pole leader assigned successfully" });
      fetchData();
      setAssignLeaderDialogOpen(false);
      setSelectedPole(null);
      setSelectedLeader("");
    } catch (error) {
      setStatus({ type: "error", message: error.response?.data?.message || "Failed to assign leader" });
    } finally {
      setActionLoading(false);
    }
  };

  const handleRemovePoleLeader = async (poleId) => {
    setActionLoading(true);
    try {
      await api.post("/poles/leader/remove", { poleId });
      setStatus({ type: "success", message: "Pole leader removed" });
      fetchData();
    } catch (error) {
      setStatus({ type: "error", message: error.response?.data?.message || "Failed to remove leader" });
    } finally {
      setActionLoading(false);
    }
  };

  const handleCreatePole = async () => {
    if (!newPole.name) return;
    
    setActionLoading(true);
    try {
      await api.post("/poles", newPole);
      setStatus({ type: "success", message: "Pole created successfully" });
      fetchData();
      setCreatePoleDialogOpen(false);
      setNewPole({ name: "", description: "" });
    } catch (error) {
      setStatus({ type: "error", message: error.response?.data?.message || "Failed to create pole" });
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeletePole = async (poleId) => {
    setActionLoading(true);
    try {
      await api.delete(`/poles/${poleId}`);
      setStatus({ type: "success", message: "Pole deleted successfully" });
      fetchData();
      setDeleteDialogOpen(false);
    } catch (error) {
      setStatus({ type: "error", message: error.response?.data?.message || "Failed to delete pole" });
    } finally {
      setActionLoading(false);
    }
  };

  const handleApproveUser = async (userId) => {
    setActionLoading(true);
    try {
      await api.post(`/users/${userId}/approve`);
      setStatus({ type: "success", message: "User approved" });
      fetchData();
      setApproveDialogOpen(false);
    } catch (error) {
      setStatus({ type: "error", message: error.response?.data?.message || "Failed to approve user" });
    } finally {
      setActionLoading(false);
    }
  };

  const handleTogglePaid = async (userId, currentStatus) => {
    setActionLoading(true);
    try {
      if (currentStatus) {
        await api.post(`/users/${userId}/remove-paid`);
        setStatus({ type: "success", message: "Paid status removed" });
      } else {
        await api.post(`/users/${userId}/grant-paid`);
        setStatus({ type: "success", message: "Paid status granted" });
      }
      fetchData();
      setPaymentDialogOpen(false);
    } catch (error) {
      setStatus({ type: "error", message: error.response?.data?.message || "Failed to update payment status" });
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    setActionLoading(true);
    try {
      await api.delete(`/users/${userId}`);
      setStatus({ type: "success", message: "User deleted successfully" });
      fetchData();
      setDeleteDialogOpen(false);
    } catch (error) {
      setStatus({ type: "error", message: error.response?.data?.message || "Failed to delete user" });
    } finally {
      setActionLoading(false);
    }
  };

  const handleToggleFeatured = async (partnerId, currentStatus) => {
    setActionLoading(true);
    try {
      await api.patch(`/partners/${partnerId}`, {
        featured: !currentStatus,
      });
      setStatus({ 
        type: "success", 
        message: `Partner ${!currentStatus ? 'added to' : 'removed from'} featured` 
      });
      fetchData();
    } catch (error) {
      setStatus({ type: "error", message: "Failed to update partner" });
    } finally {
      setActionLoading(false);
    }
  };

  const handleCreateEvent = async () => {
    setActionLoading(true);
    try {
      const eventData = {
        title: newEvent.title,
        description: newEvent.description,
        date: new Date(newEvent.date).toISOString(),
        location: newEvent.location,
        capacity: parseInt(newEvent.capacity) || 0,
        image: newEvent.image || "",
        status: newEvent.status,
        tags: newEvent.tags.filter(tag => tag.trim() !== ""),
        poles: newEvent.poles,
      };

      await api.post("/events", eventData);
      setStatus({ type: "success", message: "Event created successfully" });
      fetchData();
      setAddEventDialogOpen(false);
      setNewEvent({
        title: "",
        description: "",
        date: "",
        location: "",
        tags: [],
        poles: [],
        capacity: 0,
        image: "",
        status: "upcoming",
      });
    } catch (error) {
      console.error("Error creating event:", error);
      setStatus({ 
        type: "error", 
        message: error.response?.data?.message || "Failed to create event" 
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleCreatePartner = async () => {
    setActionLoading(true);
    try {
      const partnerData = {
        name: newPartner.name,
        description: newPartner.description,
        logoUrl: newPartner.logoUrl,
        website: newPartner.website || "",
        contactEmail: newPartner.contactEmail || "",
        industry: newPartner.industry || "General",
        type: newPartner.type,
        featured: newPartner.featured,
        bannerUrl: newPartner.bannerUrl || "",
        socialLinks: {
          linkedin: newPartner.socialLinks.linkedin || "",
          twitter: newPartner.socialLinks.twitter || "",
          facebook: newPartner.socialLinks.facebook || ""
        }
      };

      await api.post("/partners", partnerData);
      setStatus({ type: "success", message: "Partner created successfully" });
      fetchData();
      setAddPartnerDialogOpen(false);
      setNewPartner({
        name: "",
        description: "",
        logoUrl: "",
        website: "",
        contactEmail: "",
        industry: "General",
        type: "Strategic",
        featured: false,
        bannerUrl: "",
        socialLinks: {
          linkedin: "",
          twitter: "",
          facebook: ""
        }
      });
    } catch (error) {
      console.error("Error creating partner:", error);
      setStatus({ 
        type: "error", 
        message: error.response?.data?.message || "Failed to create partner" 
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeletePartner = async (partnerId) => {
    setActionLoading(true);
    try {
      await api.delete(`/partners/${partnerId}`);
      setStatus({ type: "success", message: "Partner deleted successfully" });
      fetchData();
      setDeleteDialogOpen(false);
    } catch (error) {
      setStatus({ type: "error", message: error.response?.data?.message || "Failed to delete partner" });
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteEvent = async (eventId) => {
    setActionLoading(true);
    try {
      await api.delete(`/events/${eventId}`);
      setStatus({ type: "success", message: "Event deleted successfully" });
      fetchData();
      setDeleteDialogOpen(false);
    } catch (error) {
      setStatus({ type: "error", message: error.response?.data?.message || "Failed to delete event" });
    } finally {
      setActionLoading(false);
    }
  };

  const getTypeColor = (type) => {
    const colors = {
      Strategic: theme.palette.primary.main,
      Media: theme.palette.secondary.main,
      Sponsor: theme.palette.success.main,
    };
    return colors[type] || theme.palette.grey[500];
  };

  const getRoleColor = (role) => {
    const colors = {
      admin: theme.palette.error.main,
      moderator: theme.palette.warning.main,
      member: theme.palette.primary.main,
      treasurer: theme.palette.success.main,
      'human resources': theme.palette.info.main,
      'general secretary': theme.palette.secondary.main,
    };
    return colors[role] || theme.palette.grey[500];
  };

  const getRoleIcon = (role) => {
    const icons = {
      admin: <AdminPanelSettings />,
      moderator: <SupervisorAccount />,
      treasurer: <AttachMoney />,
      'human resources': <BusinessCenter />,
      'general secretary': <School />,
      member: <People />,
    };
    return icons[role] || <People />;
  };

  const getRoleBadge = (user) => {
    if (user.role === 'moderator') {
      // Check if user is a pole leader
      const isPoleLeader = poles.some(pole => pole.leader?._id === user._id);
      return isPoleLeader ? "Pole Leader" : "Moderator";
    }
    return user.role.charAt(0).toUpperCase() + user.role.slice(1);
  };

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
                  ADMINISTRATION PANEL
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
                  Control Center
                </Typography>
                <Typography variant="h6" sx={{ 
                  fontWeight: 400,
                  color: 'text.secondary',
                  maxWidth: 600,
                }}>
                  Manage users, poles, partners, and events with powerful administration tools.
                </Typography>
              </Box>
              
              <Stack direction="row" spacing={2}>
                <Tooltip title="Refresh Data">
                  <IconButton 
                    onClick={fetchData}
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
          <Alert 
            severity={status.type} 
            sx={{ 
              mb: 3, 
              borderRadius: 2,
              border: `1px solid ${alpha(
                status.type === 'success' ? theme.palette.success.main :
                status.type === 'error' ? theme.palette.error.main :
                theme.palette.info.main, 0.2
              )}`,
            }}
            onClose={() => setStatus(null)}
          >
            {status.message}
          </Alert>
        )}

        {/* Search & Actions Bar */}
        <Paper sx={{ 
          p: 3, 
          mb: 4,
          borderRadius: 3,
          background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.9)} 0%, ${alpha(theme.palette.background.paper, 0.7)} 100%)`,
          backdropFilter: 'blur(10px)',
          border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
        }}>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems="center">
            <TextField
              placeholder="Search users, poles, partners, or events..."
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
              sx={{ flex: 1 }}
            />
            <Stack direction="row" spacing={1}>
              <Button
                variant="outlined"
                startIcon={<FilterList />}
                onClick={() => setSearchQuery("")}
              >
                Clear
              </Button>
              <Button
                variant="contained"
                startIcon={<Download />}
                sx={{
                  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                }}
              >
                Export
              </Button>
            </Stack>
          </Stack>
        </Paper>

        {/* Main Content with Tabs */}
        <Paper sx={{ 
          borderRadius: 3,
          overflow: 'hidden',
          border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
          background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.95)} 0%, ${alpha(theme.palette.background.paper, 0.98)} 100%)`,
          backdropFilter: 'blur(10px)',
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
            <Tab icon={<People />} label="Users" />
            <Tab icon={<GroupWork />} label="Poles" />
            <Tab icon={<Business />} label="Partners" />
            <Tab icon={<Event />} label="Events" />
          </Tabs>

          {/* Users Tab */}
          <TabPanel value={tabValue} index={0}>
            {loading.users ? (
              <Box sx={{ p: 4, textAlign: 'center' }}>
                <LinearProgress sx={{ mb: 2 }} />
                <Typography color="text.secondary">Loading users...</Typography>
              </Box>
            ) : (
              <Box sx={{ p: 2 }}>
                <Stack spacing={3}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography variant="h6" fontWeight={700}>
                      Member Management
                    </Typography>
                    <Chip
                      label={`${filteredUsers.length} users found`}
                      color="primary"
                      variant="outlined"
                      size="small"
                    />
                  </Stack>
                  
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow sx={{ 
                          bgcolor: alpha(theme.palette.primary.main, 0.05),
                          '& th': { fontWeight: 700 }
                        }}>
                          <TableCell>User</TableCell>
                          <TableCell>Contact</TableCell>
                          <TableCell>Role</TableCell>
                          <TableCell>Status</TableCell>
                          <TableCell align="right">Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {filteredUsers.map((user) => (
                          <TableRow 
                            key={user._id} 
                            hover
                            sx={{ 
                              '&:hover': { 
                                bgcolor: alpha(theme.palette.primary.main, 0.02),
                              }
                            }}
                          >
                            <TableCell>
                              <Stack direction="row" spacing={2} alignItems="center">
                                <Avatar 
                                  src={user.profileImage} 
                                  sx={{ 
                                    border: `2px solid ${alpha(getRoleColor(user.role), 0.2)}`
                                  }}
                                />
                                <Box>
                                  <Typography fontWeight={700}>
                                    {user.firstName} {user.lastName}
                                  </Typography>
                                  <Typography variant="caption" color="text.secondary">
                                    @{user.username} • Joined {new Date(user.createdAt).toLocaleDateString()}
                                  </Typography>
                                </Box>
                              </Stack>
                            </TableCell>
                            <TableCell>
                              <Typography variant="body2">{user.email}</Typography>
                              {user.phone && (
                                <Typography variant="caption" color="text.secondary">
                                  {user.phone}
                                </Typography>
                              )}
                            </TableCell>
                            <TableCell>
                              <Chip
                                icon={getRoleIcon(user.role)}
                                label={getRoleBadge(user)}
                                size="small"
                                sx={{
                                  bgcolor: `${alpha(getRoleColor(user.role), 0.1)}`,
                                  color: getRoleColor(user.role),
                                  fontWeight: 600,
                                  textTransform: 'capitalize',
                                }}
                              />
                            </TableCell>
                            <TableCell>
                              <Stack spacing={0.5}>
                                <Chip
                                  label={user.approved ? 'Approved' : 'Pending'}
                                  size="small"
                                  color={user.approved ? 'success' : 'warning'}
                                  variant="outlined"
                                />
                                <Chip
                                  label={user.paid ? 'Paid' : 'Unpaid'}
                                  size="small"
                                  color={user.paid ? 'success' : 'default'}
                                  variant="outlined"
                                />
                              </Stack>
                            </TableCell>
                            <TableCell align="right">
                              <Stack direction="row" spacing={1} justifyContent="flex-end">
                                {!user.approved && (
                                  <Tooltip title="Approve User">
                                    <IconButton 
                                      size="small"
                                      sx={{ 
                                        bgcolor: alpha(theme.palette.success.main, 0.1),
                                        '&:hover': { bgcolor: alpha(theme.palette.success.main, 0.2) }
                                      }}
                                      onClick={() => {
                                        setSelectedUser(user);
                                        setApproveDialogOpen(true);
                                      }}
                                      disabled={actionLoading}
                                    >
                                      <ThumbUp />
                                    </IconButton>
                                  </Tooltip>
                                )}
                                <Tooltip title={user.paid ? "Remove Paid" : "Grant Paid"}>
                                  <IconButton 
                                    size="small"
                                    sx={{ 
                                      bgcolor: alpha(theme.palette.warning.main, 0.1),
                                      '&:hover': { bgcolor: alpha(theme.palette.warning.main, 0.2) }
                                    }}
                                    onClick={() => {
                                      setSelectedUser(user);
                                      setPaymentDialogOpen(true);
                                    }}
                                    disabled={actionLoading}
                                  >
                                    <Payment />
                                  </IconButton>
                                </Tooltip>
                                <Tooltip title="Assign Role">
                                  <IconButton 
                                    size="small"
                                    sx={{ 
                                      bgcolor: alpha(theme.palette.info.main, 0.1),
                                      '&:hover': { bgcolor: alpha(theme.palette.info.main, 0.2) }
                                    }}
                                    onClick={() => {
                                      setSelectedUser(user);
                                      setSelectedRole(user.role);
                                      setRoleDialogOpen(true);
                                    }}
                                    disabled={actionLoading}
                                  >
                                    <Badge />
                                  </IconButton>
                                </Tooltip>
                                {user.role !== 'admin' && (
                                  <Tooltip title="Delete User">
                                    <IconButton 
                                      size="small"
                                      sx={{ 
                                        bgcolor: alpha(theme.palette.error.main, 0.1),
                                        '&:hover': { bgcolor: alpha(theme.palette.error.main, 0.2) }
                                      }}
                                      onClick={() => {
                                        setSelectedUser(user);
                                        setDeleteDialogOpen(true);
                                      }}
                                      disabled={actionLoading}
                                    >
                                      <Delete />
                                    </IconButton>
                                  </Tooltip>
                                )}
                              </Stack>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Stack>
              </Box>
            )}
          </TabPanel>

          {/* Poles Tab */}
          <TabPanel value={tabValue} index={1}>
            {loading.poles ? (
              <Box sx={{ p: 4, textAlign: 'center' }}>
                <LinearProgress sx={{ mb: 2 }} />
                <Typography color="text.secondary">Loading poles...</Typography>
              </Box>
            ) : (
              <Box sx={{ p: 2 }}>
                <Stack spacing={3}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography variant="h6" fontWeight={700}>
                      Pole Management
                    </Typography>
                    <Button
                      variant="contained"
                      startIcon={<PersonAdd />}
                      onClick={() => setCreatePoleDialogOpen(true)}
                      sx={{
                        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                        '&:hover': {
                          background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%) !important`
                        }
                      }}
                    >
                      Create New Pole
                    </Button>
                  </Stack>
                  
                  {filteredPoles.length === 0 ? (
                    <Paper sx={{ 
                      p: 8, 
                      textAlign: 'center',
                      borderRadius: 3,
                      bgcolor: alpha(theme.palette.background.default, 0.5),
                    }}>
                      <GroupWork sx={{ fontSize: 60, color: "action.disabled", mb: 2 }} />
                      <Typography variant="h6" color="text.secondary" gutterBottom>
                        No poles found
                      </Typography>
                      <Typography color="text.secondary">
                        Create your first pole to get started.
                      </Typography>
                    </Paper>
                  ) : (
                    <Grid container spacing={3}>
                      {filteredPoles.map((pole, index) => (
                        <Grid item xs={12} md={6} lg={4} key={pole._id}>
                          <Card
                            sx={{
                              borderRadius: 3,
                              p: 0,
                              border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                              transition: 'all 0.3s ease',
                              '&:hover': {
                                transform: 'translateY(-4px)',
                                boxShadow: theme.shadows[8],
                              },
                            }}
                          >
                            <CardContent>
                              <Stack spacing={2}>
                                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                                  <Box>
                                    <Typography variant="h6" fontWeight={900}>
                                      {pole.name}
                                    </Typography>
                                    {pole.description && (
                                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                                        {pole.description}
                                      </Typography>
                                    )}
                                  </Box>
                                  <IconButton
                                    size="small"
                                    onClick={() => {
                                      setSelectedPole(pole);
                                      setDeleteDialogOpen(true);
                                    }}
                                  >
                                    <Delete />
                                  </IconButton>
                                </Stack>
                                
                                <Divider />
                                
                                <Stack spacing={2}>
                                  <Box>
                                    <Typography variant="caption" color="text.secondary">
                                      Leader
                                    </Typography>
                                    {pole.leader ? (
                                      <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5 }}>
                                        <Avatar 
                                          src={pole.leader.profileImage} 
                                          sx={{ width: 32, height: 32 }}
                                        />
                                        <Box>
                                          <Typography variant="body2" fontWeight={600}>
                                            {pole.leader.firstName} {pole.leader.lastName}
                                          </Typography>
                                          <Typography variant="caption" color="text.secondary">
                                            {pole.leader.email}
                                          </Typography>
                                        </Box>
                                        <Tooltip title="Remove Leader">
                                          <IconButton 
                                            size="small"
                                            onClick={() => handleRemovePoleLeader(pole._id)}
                                            disabled={actionLoading}
                                          >
                                            <PersonOff fontSize="small" />
                                          </IconButton>
                                        </Tooltip>
                                      </Stack>
                                    ) : (
                                      <Box sx={{ mt: 1 }}>
                                        <Button
                                          variant="outlined"
                                          size="small"
                                          startIcon={<PersonAdd />}
                                          onClick={async () => {
                                            setSelectedPole(pole);
                                            await fetchAvailableLeaders();
                                            setAssignLeaderDialogOpen(true);
                                          }}
                                        >
                                          Assign Leader
                                        </Button>
                                      </Box>
                                    )}
                                  </Box>
                                  
                                  <Box>
                                    <Typography variant="caption" color="text.secondary">
                                      Members ({pole.members?.length || 0})
                                    </Typography>
                                    {pole.members && pole.members.length > 0 ? (
                                      <Box sx={{ mt: 1 }}>
                                        <Stack direction="row" spacing={-1}>
                                          {pole.members.slice(0, 3).map((member, idx) => (
                                            <Avatar 
                                              key={idx}
                                              src={member.profileImage}
                                              sx={{ 
                                                width: 32, 
                                                height: 32, 
                                                border: `2px solid ${theme.palette.background.paper}`,
                                                zIndex: 3 - idx
                                              }}
                                            />
                                          ))}
                                          {pole.members.length > 3 && (
                                            <Avatar 
                                              sx={{ 
                                                width: 32, 
                                                height: 32, 
                                                bgcolor: theme.palette.primary.main,
                                                border: `2px solid ${theme.palette.background.paper}`,
                                                zIndex: 0
                                              }}
                                            >
                                              +{pole.members.length - 3}
                                            </Avatar>
                                          )}
                                        </Stack>
                                      </Box>
                                    ) : (
                                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                                        No members yet
                                      </Typography>
                                    )}
                                  </Box>
                                </Stack>
                                
                                <Divider />
                                
                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                  <Chip
                                    label={pole.active ? 'Active' : 'Inactive'}
                                    size="small"
                                    color={pole.active ? 'success' : 'error'}
                                    variant="outlined"
                                  />
                                  <Typography variant="caption" color="text.secondary">
                                    Created {new Date(pole.createdAt).toLocaleDateString()}
                                  </Typography>
                                </Stack>
                              </Stack>
                            </CardContent>
                          </Card>
                        </Grid>
                      ))}
                    </Grid>
                  )}
                </Stack>
              </Box>
            )}
          </TabPanel>

          {/* Partners Tab */}
          <TabPanel value={tabValue} index={2}>
            {loading.partners ? (
              <Box sx={{ p: 4, textAlign: 'center' }}>
                <LinearProgress sx={{ mb: 2 }} />
                <Typography color="text.secondary">Loading partners...</Typography>
              </Box>
            ) : (
              <Box sx={{ p: 2 }}>
                <Stack spacing={3}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography variant="h6" fontWeight={700}>
                      Partner Management
                    </Typography>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Chip
                        label={`${filteredPartners.length} partners found`}
                        color="primary"
                        variant="outlined"
                        size="small"
                      />
                      <Button
                        variant="contained"
                        startIcon={<PersonAdd />}
                        onClick={() => {
                          setNewPartner({
                            name: "",
                            description: "",
                            logoUrl: "",
                            website: "",
                            contactEmail: "",
                            industry: "General",
                            type: "Strategic",
                            featured: false,
                            bannerUrl: "",
                            socialLinks: {
                              linkedin: "",
                              twitter: "",
                              facebook: ""
                            }
                          });
                          setAddPartnerDialogOpen(true);
                        }}
                        sx={{
                          background: `linear-gradient(135deg, ${theme.palette.success.main} 0%, ${theme.palette.success.dark} 100%)`,
                          borderRadius: 2,
                          '&:hover': {
                            background: `linear-gradient(135deg, ${theme.palette.success.dark} 0%, ${theme.palette.success.main} 100%)`,
                          }
                        }}
                      >
                        Add Partner
                      </Button>
                    </Stack>
                  </Stack>
                  
                  {filteredPartners.length === 0 ? (
                    <Paper sx={{ 
                      p: 8, 
                      textAlign: 'center',
                      borderRadius: 3,
                      bgcolor: alpha(theme.palette.background.default, 0.5),
                    }}>
                      <Business sx={{ fontSize: 60, color: "action.disabled", mb: 2 }} />
                      <Typography variant="h6" color="text.secondary" gutterBottom>
                        No partners found
                      </Typography>
                      <Typography color="text.secondary" sx={{ mb: 3 }}>
                        Start by adding your first strategic partner.
                      </Typography>
                      <Button
                        variant="contained"
                        startIcon={<PersonAdd />}
                        onClick={() => {
                          setNewPartner({
                            name: "",
                            description: "",
                            logoUrl: "",
                            website: "",
                            contactEmail: "",
                            industry: "General",
                            type: "Strategic",
                            featured: false,
                            bannerUrl: "",
                            socialLinks: {
                              linkedin: "",
                              twitter: "",
                              facebook: ""
                            }
                          });
                          setAddPartnerDialogOpen(true);
                        }}
                        sx={{
                          background: `linear-gradient(135deg, ${theme.palette.success.main} 0%, ${theme.palette.success.dark} 100%)`,
                        }}
                      >
                        Add First Partner
                      </Button>
                    </Paper>
                  ) : (
                    <Grid container spacing={3}>
                      {filteredPartners.map((partner) => (
                        <Grid item xs={12} md={6} key={partner._id}>
                          <Card
                            sx={{
                              borderRadius: 3,
                              p: 0,
                              border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                              transition: 'all 0.3s ease',
                              '&:hover': {
                                transform: 'translateY(-4px)',
                                boxShadow: theme.shadows[8],
                              },
                            }}
                          >
                            <CardContent>
                              <Stack spacing={2}>
                                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                                  <Stack direction="row" spacing={2} alignItems="center">
                                    <Avatar 
                                      src={partner.logoUrl} 
                                      sx={{ 
                                        width: 56, 
                                        height: 56,
                                        border: `2px solid ${alpha(getTypeColor(partner.type), 0.2)}`
                                      }}
                                    />
                                    <Box>
                                      <Typography variant="h6" fontWeight={900}>
                                        {partner.name}
                                      </Typography>
                                      <Stack direction="row" spacing={1} sx={{ mt: 0.5 }}>
                                        <Chip
                                          label={partner.type}
                                          size="small"
                                          sx={{
                                            bgcolor: alpha(getTypeColor(partner.type), 0.1),
                                            color: getTypeColor(partner.type),
                                            fontWeight: 600,
                                          }}
                                        />
                                        {partner.industry && (
                                          <Chip
                                            label={partner.industry}
                                            size="small"
                                            variant="outlined"
                                          />
                                        )}
                                      </Stack>
                                    </Box>
                                  </Stack>
                                  <Tooltip title={partner.featured ? "Remove from featured" : "Add to featured"}>
                                    <IconButton
                                      onClick={() => handleToggleFeatured(partner._id, partner.featured)}
                                      disabled={actionLoading}
                                      sx={{
                                        bgcolor: partner.featured ? 
                                          alpha(theme.palette.warning.main, 0.1) : 
                                          alpha(theme.palette.action.disabled, 0.1),
                                      }}
                                    >
                                      {partner.featured ? (
                                        <Star color="warning" />
                                      ) : (
                                        <StarBorder />
                                      )}
                                    </IconButton>
                                  </Tooltip>
                                </Stack>
                                
                                {partner.description && (
                                  <Typography 
                                    variant="body2" 
                                    color="text.secondary"
                                    sx={{
                                      display: '-webkit-box',
                                      WebkitLineClamp: 2,
                                      WebkitBoxOrient: 'vertical',
                                      overflow: 'hidden',
                                    }}
                                  >
                                    {partner.description}
                                  </Typography>
                                )}
                                
                                <Stack direction="row" spacing={1} alignItems="center">
                                  {partner.website && (
                                    <Tooltip title="Website">
                                      <IconButton 
                                        size="small"
                                        sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1) }}
                                      >
                                        <Language fontSize="small" />
                                      </IconButton>
                                    </Tooltip>
                                  )}
                                  {partner.socialLinks?.linkedin && (
                                    <Tooltip title="LinkedIn">
                                      <IconButton 
                                        size="small" 
                                        sx={{ bgcolor: alpha('#0077b5', 0.1), color: '#0077b5' }}
                                      >
                                        <LinkedIn fontSize="small" />
                                      </IconButton>
                                    </Tooltip>
                                  )}
                                  {partner.contactEmail && (
                                    <Tooltip title="Email">
                                      <IconButton 
                                        size="small"
                                        sx={{ bgcolor: alpha(theme.palette.info.main, 0.1) }}
                                      >
                                        <Email fontSize="small" />
                                      </IconButton>
                                    </Tooltip>
                                  )}
                                </Stack>
                                
                                <Divider />
                                
                                <Stack direction="row" spacing={1} justifyContent="flex-end">
                                  <Button
                                    size="small"
                                    variant="outlined"
                                    onClick={() => {
                                      setSelectedUser({ _id: partner._id, name: partner.name });
                                      setDeleteDialogOpen(true);
                                    }}
                                    disabled={actionLoading}
                                    startIcon={<Delete />}
                                    sx={{ borderRadius: 2 }}
                                  >
                                    Delete
                                  </Button>
                                </Stack>
                              </Stack>
                            </CardContent>
                          </Card>
                        </Grid>
                      ))}
                    </Grid>
                  )}
                </Stack>
              </Box>
            )}
          </TabPanel>

          {/* Events Tab */}
          <TabPanel value={tabValue} index={3}>
            {loading.events ? (
              <Box sx={{ p: 4, textAlign: 'center' }}>
                <LinearProgress sx={{ mb: 2 }} />
                <Typography color="text.secondary">Loading events...</Typography>
              </Box>
            ) : (
              <Box sx={{ p: 2 }}>
                <Stack spacing={3}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography variant="h6" fontWeight={700}>
                      Event Management
                    </Typography>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Chip
                        label={`${filteredEvents.length} events found`}
                        color="primary"
                        variant="outlined"
                        size="small"
                      />
                      <Button
                        variant="contained"
                        startIcon={<PersonAdd />}
                        onClick={() => {
                          setNewEvent({
                            title: "",
                            description: "",
                            date: "",
                            location: "",
                            tags: [],
                            poles: [],
                            capacity: 0,
                            image: "",
                            status: "upcoming",
                          });
                          setAddEventDialogOpen(true);
                        }}
                        sx={{
                          background: `linear-gradient(135deg, ${theme.palette.secondary.main} 0%, ${theme.palette.secondary.dark} 100%)`,
                          borderRadius: 2,
                          '&:hover': {
                            background: `linear-gradient(135deg, ${theme.palette.secondary.dark} 0%, ${theme.palette.secondary.main} 100%)`,
                          }
                        }}
                      >
                        Add Event
                      </Button>
                    </Stack>
                  </Stack>
                  
                  {filteredEvents.length === 0 ? (
                    <Paper sx={{ 
                      p: 8, 
                      textAlign: 'center',
                      borderRadius: 3,
                      bgcolor: alpha(theme.palette.background.default, 0.5),
                    }}>
                      <Event sx={{ fontSize: 60, color: "action.disabled", mb: 2 }} />
                      <Typography variant="h6" color="text.secondary" gutterBottom>
                        No events found
                      </Typography>
                      <Typography color="text.secondary" sx={{ mb: 3 }}>
                        Start by creating your first event.
                      </Typography>
                      <Button
                        variant="contained"
                        startIcon={<PersonAdd />}
                        onClick={() => {
                          setNewEvent({
                            title: "",
                            description: "",
                            date: "",
                            location: "",
                            tags: [],
                            poles: [],
                            capacity: 0,
                            image: "",
                            status: "upcoming",
                          });
                          setAddEventDialogOpen(true);
                        }}
                        sx={{
                          background: `linear-gradient(135deg, ${theme.palette.secondary.main} 0%, ${theme.palette.secondary.dark} 100%)`,
                        }}
                      >
                        Create First Event
                      </Button>
                    </Paper>
                  ) : (
                    <TableContainer>
                      <Table>
                        <TableHead>
                          <TableRow sx={{ 
                            bgcolor: alpha(theme.palette.secondary.main, 0.05),
                            '& th': { fontWeight: 700 }
                          }}>
                            <TableCell>Event</TableCell>
                            <TableCell>Date & Time</TableCell>
                            <TableCell>Location</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell>Attendance</TableCell>
                            <TableCell align="right">Actions</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {filteredEvents.map((event) => {
                            const isUpcoming = new Date(event.date) > new Date();
                            const attendance = event.attendees?.length || 0;
                            const eventPoles = event.poles?.map(poleId => 
                              poles.find(p => p._id === poleId)?.name
                            ).filter(Boolean).join(', ') || 'All';
                            
                            return (
                              <TableRow 
                                key={event._id} 
                                hover
                                sx={{ 
                                  '&:hover': { 
                                    bgcolor: alpha(theme.palette.secondary.main, 0.02),
                                  }
                                }}
                              >
                                <TableCell>
                                  <Box>
                                    <Typography fontWeight={700}>{event.title}</Typography>
                                    <Typography variant="caption" color="text.secondary">
                                      {event.description?.substring(0, 50)}...
                                    </Typography>
                                  </Box>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">
                                    {new Date(event.date).toLocaleDateString()}
                                  </Typography>
                                  <Typography variant="caption" color="text.secondary">
                                    {new Date(event.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">{event.location}</Typography>
                                </TableCell>
                                <TableCell>
                                  <Stack spacing={0.5}>
                                    <Chip
                                      label={isUpcoming ? 'Upcoming' : 'Past'}
                                      size="small"
                                      color={isUpcoming ? 'success' : 'default'}
                                      variant="outlined"
                                    />
                                    <Chip
                                      label={eventPoles}
                                      size="small"
                                      sx={{ 
                                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                                        color: theme.palette.primary.main,
                                        fontSize: '0.7rem'
                                      }}
                                    />
                                  </Stack>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">
                                    {attendance}/{event.capacity || '∞'}
                                  </Typography>
                                </TableCell>
                                <TableCell align="right">
                                  <Stack direction="row" spacing={1} justifyContent="flex-end">
                                    <Tooltip title="Delete">
                                      <IconButton 
                                        size="small"
                                        sx={{ 
                                          bgcolor: alpha(theme.palette.error.main, 0.1),
                                          '&:hover': { bgcolor: alpha(theme.palette.error.main, 0.2) }
                                        }}
                                        onClick={() => {
                                          setSelectedUser({ _id: event._id, name: event.title });
                                          setDeleteDialogOpen(true);
                                        }}
                                        disabled={actionLoading}
                                      >
                                        <Delete />
                                      </IconButton>
                                    </Tooltip>
                                  </Stack>
                                </TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  )}
                </Stack>
              </Box>
            )}
          </TabPanel>
        </Paper>
      </Container>

      {/* Role Assignment Dialog */}
      <Dialog
        open={roleDialogOpen}
        onClose={() => setRoleDialogOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: getDialogStyle(theme.palette.info.main) }}
      >
        <DialogTitle>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Avatar sx={{ bgcolor: alpha(theme.palette.info.main, 0.1) }}>
              <Badge sx={{ color: theme.palette.info.main }} />
            </Avatar>
            <Box>
              <Typography variant="h6" fontWeight={900}>
                Assign Role
              </Typography>
              <Typography variant="caption" display="block" color="text.secondary">
                {selectedUser && `${selectedUser.firstName} ${selectedUser.lastName}`}
              </Typography>
            </Box>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Stack spacing={3} sx={{ mt: 2 }}>
            <FormControl fullWidth size="small">
              <InputLabel>Select Role</InputLabel>
              <Select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                label="Select Role"
                sx={{ borderRadius: 2 }}
              >
                {ALL_ROLES.map((role) => (
                  <MenuItem key={role} value={role}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      {getRoleIcon(role)}
                      <Typography>
                        {role.charAt(0).toUpperCase() + role.slice(1)}
                      </Typography>
                    </Stack>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <Alert severity="info" sx={{ borderRadius: 2 }}>
              Note: Assigning "moderator" role automatically makes user a pole leader.
              Other global roles (admin, treasurer, HR, secretary) are unique per system.
            </Alert>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 2 }}>
          <Stack direction="row" spacing={2} width="100%" justifyContent="flex-end">
            <Button
              variant="outlined"
              onClick={() => setRoleDialogOpen(false)}
              disabled={actionLoading}
              sx={{ borderRadius: 2 }}
              size="small"
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={() => handleAssignRole(selectedUser._id, selectedRole)}
              disabled={!selectedRole || actionLoading}
              sx={{ 
                borderRadius: 2,
                background: `linear-gradient(135deg, ${theme.palette.info.main} 0%, ${theme.palette.info.dark} 100%)`,
              }}
              size="small"
            >
              {actionLoading ? 'Assigning...' : 'Assign Role'}
            </Button>
          </Stack>
        </DialogActions>
      </Dialog>

      {/* Assign Pole Leader Dialog */}
      <Dialog
        open={assignLeaderDialogOpen}
        onClose={() => setAssignLeaderDialogOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: getDialogStyle(theme.palette.warning.main) }}
      >
        <DialogTitle>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Avatar sx={{ bgcolor: alpha(theme.palette.warning.main, 0.1) }}>
              <SupervisorAccount sx={{ color: theme.palette.warning.main }} />
            </Avatar>
            <Box>
              <Typography variant="h6" fontWeight={900}>
                Assign Pole Leader
              </Typography>
              <Typography variant="caption" display="block" color="text.secondary">
                {selectedPole && selectedPole.name}
              </Typography>
            </Box>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Stack spacing={3} sx={{ mt: 2 }}>
            <FormControl fullWidth size="small">
              <InputLabel>Select Leader</InputLabel>
              <Select
                value={selectedLeader}
                onChange={(e) => setSelectedLeader(e.target.value)}
                label="Select Leader"
                sx={{ borderRadius: 2 }}
              >
                <MenuItem value=""><em>Select a leader</em></MenuItem>
                {availableLeaders.map((user) => (
                  <MenuItem key={user._id} value={user._id}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar src={user.profileImage} sx={{ width: 32, height: 32 }} />
                      <Box>
                        <Typography>{user.firstName} {user.lastName}</Typography>
                        <Typography variant="caption" color="text.secondary">
                          @{user.username}
                        </Typography>
                      </Box>
                    </Stack>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <Alert severity="info" sx={{ borderRadius: 2 }}>
              Note: The selected user will automatically become a moderator and will have access to manage this pole.
            </Alert>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 2 }}>
          <Stack direction="row" spacing={2} width="100%" justifyContent="flex-end">
            <Button
              variant="outlined"
              onClick={() => setAssignLeaderDialogOpen(false)}
              disabled={actionLoading}
              sx={{ borderRadius: 2 }}
              size="small"
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleAssignPoleLeader}
              disabled={!selectedLeader || actionLoading}
              sx={{ 
                borderRadius: 2,
                background: `linear-gradient(135deg, ${theme.palette.warning.main} 0%, ${theme.palette.warning.dark} 100%)`,
              }}
              size="small"
            >
              {actionLoading ? 'Assigning...' : 'Assign Leader'}
            </Button>
          </Stack>
        </DialogActions>
      </Dialog>

      {/* Create Pole Dialog */}
      <Dialog
        open={createPoleDialogOpen}
        onClose={() => setCreatePoleDialogOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: getDialogStyle(theme.palette.primary.main) }}
      >
        <DialogTitle>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Avatar sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1) }}>
              <GroupWork sx={{ color: theme.palette.primary.main }} />
            </Avatar>
            <Box>
              <Typography variant="h6" fontWeight={900}>
                Create New Pole
              </Typography>
              <Typography variant="caption" display="block" color="text.secondary">
                Define a new pole in the organization
              </Typography>
            </Box>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Stack spacing={3} sx={{ mt: 2 }}>
            <TextField
              label="Pole Name *"
              value={newPole.name}
              onChange={(e) => setNewPole({ ...newPole, name: e.target.value })}
              fullWidth
              required
              size="small"
              sx={{ borderRadius: 2 }}
            />
            <TextField
              label="Description"
              value={newPole.description}
              onChange={(e) => setNewPole({ ...newPole, description: e.target.value })}
              fullWidth
              multiline
              rows={3}
              size="small"
              sx={{ borderRadius: 2 }}
            />
            <Alert severity="info" sx={{ borderRadius: 2 }}>
              You can assign a leader to this pole after creation.
            </Alert>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 2 }}>
          <Stack direction="row" spacing={2} width="100%" justifyContent="flex-end">
            <Button
              variant="outlined"
              onClick={() => setCreatePoleDialogOpen(false)}
              disabled={actionLoading}
              sx={{ borderRadius: 2 }}
              size="small"
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleCreatePole}
              disabled={!newPole.name || actionLoading}
              sx={{ 
                borderRadius: 2,
                background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
              }}
              size="small"
            >
              {actionLoading ? 'Creating...' : 'Create Pole'}
            </Button>
          </Stack>
        </DialogActions>
      </Dialog>

      {/* Add Partner Dialog */}
      <Dialog
        open={addPartnerDialogOpen}
        onClose={() => setAddPartnerDialogOpen(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: getDialogStyle(theme.palette.success.main) }}
      >
        <DialogTitle>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Avatar sx={{ bgcolor: alpha(theme.palette.success.main, 0.1) }}>
              <Business sx={{ color: theme.palette.success.main }} />
            </Avatar>
            <Box>
              <Typography variant="h6" fontWeight={900}>
                Add New Partner
              </Typography>
              <Typography variant="caption" display="block" color="text.secondary">
                Fill in the partner details below
              </Typography>
            </Box>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Stack spacing={3} sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  label="Partner Name *"
                  value={newPartner.name}
                  onChange={(e) => setNewPartner({ ...newPartner, name: e.target.value })}
                  fullWidth
                  required
                  size="small"
                  sx={{ borderRadius: 2 }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth size="small">
                  <InputLabel>Type *</InputLabel>
                  <Select
                    value={newPartner.type}
                    onChange={(e) => setNewPartner({ ...newPartner, type: e.target.value })}
                    label="Type *"
                    sx={{ borderRadius: 2 }}
                  >
                    {PARTNER_TYPES.map((type) => (
                      <MenuItem key={type} value={type}>
                        {type}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Description *"
                  value={newPartner.description}
                  onChange={(e) => setNewPartner({ ...newPartner, description: e.target.value })}
                  fullWidth
                  multiline
                  rows={3}
                  required
                  size="small"
                  sx={{ borderRadius: 2 }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  label="Logo URL *"
                  value={newPartner.logoUrl}
                  onChange={(e) => setNewPartner({ ...newPartner, logoUrl: e.target.value })}
                  fullWidth
                  required
                  size="small"
                  placeholder="https://example.com/logo.png"
                  sx={{ borderRadius: 2 }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  label="Industry"
                  value={newPartner.industry}
                  onChange={(e) => setNewPartner({ ...newPartner, industry: e.target.value })}
                  fullWidth
                  size="small"
                  placeholder="Technology, Education, NGO, etc."
                  sx={{ borderRadius: 2 }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  label="Website"
                  value={newPartner.website}
                  onChange={(e) => setNewPartner({ ...newPartner, website: e.target.value })}
                  fullWidth
                  size="small"
                  placeholder="https://example.com"
                  sx={{ borderRadius: 2 }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  label="Contact Email"
                  value={newPartner.contactEmail}
                  onChange={(e) => setNewPartner({ ...newPartner, contactEmail: e.target.value })}
                  fullWidth
                  type="email"
                  size="small"
                  placeholder="contact@example.com"
                  sx={{ borderRadius: 2 }}
                />
              </Grid>
              <Grid item xs={12}>
                <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                  Social Links
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={4}>
                    <TextField
                      label="LinkedIn"
                      value={newPartner.socialLinks.linkedin}
                      onChange={(e) => setNewPartner({ 
                        ...newPartner, 
                        socialLinks: { ...newPartner.socialLinks, linkedin: e.target.value }
                      })}
                      fullWidth
                      size="small"
                      placeholder="https://linkedin.com/company/example"
                      sx={{ borderRadius: 2 }}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <TextField
                      label="Twitter"
                      value={newPartner.socialLinks.twitter}
                      onChange={(e) => setNewPartner({ 
                        ...newPartner, 
                        socialLinks: { ...newPartner.socialLinks, twitter: e.target.value }
                      })}
                      fullWidth
                      size="small"
                      placeholder="https://twitter.com/example"
                      sx={{ borderRadius: 2 }}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <TextField
                      label="Facebook"
                      value={newPartner.socialLinks.facebook}
                      onChange={(e) => setNewPartner({ 
                        ...newPartner, 
                        socialLinks: { ...newPartner.socialLinks, facebook: e.target.value }
                      })}
                      fullWidth
                      size="small"
                      placeholder="https://facebook.com/example"
                      sx={{ borderRadius: 2 }}
                    />
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Banner URL"
                  value={newPartner.bannerUrl}
                  onChange={(e) => setNewPartner({ ...newPartner, bannerUrl: e.target.value })}
                  fullWidth
                  size="small"
                  placeholder="https://example.com/banner.jpg"
                  sx={{ borderRadius: 2 }}
                />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={newPartner.featured}
                      onChange={(e) => setNewPartner({ ...newPartner, featured: e.target.checked })}
                      color="warning"
                      size="small"
                    />
                  }
                  label={
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Star color={newPartner.featured ? "warning" : "disabled"} fontSize="small" />
                      <Typography variant="body2">Featured Partner</Typography>
                    </Stack>
                  }
                />
              </Grid>
            </Grid>
            <Alert severity="info" sx={{ borderRadius: 2 }}>
              Fields marked with * are required. Industry defaults to "General" if left empty.
            </Alert>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 2 }}>
          <Stack direction="row" spacing={2} width="100%" justifyContent="flex-end">
            <Button
              variant="outlined"
              onClick={() => setAddPartnerDialogOpen(false)}
              disabled={actionLoading}
              sx={{ borderRadius: 2 }}
              size="small"
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleCreatePartner}
              disabled={!newPartner.name || !newPartner.description || !newPartner.logoUrl || actionLoading}
              sx={{ 
                borderRadius: 2,
                background: `linear-gradient(135deg, ${theme.palette.success.main} 0%, ${theme.palette.success.dark} 100%)`,
              }}
              size="small"
            >
              {actionLoading ? 'Creating...' : 'Create Partner'}
            </Button>
          </Stack>
        </DialogActions>
      </Dialog>

      {/* Add Event Dialog */}
      <Dialog
        open={addEventDialogOpen}
        onClose={() => setAddEventDialogOpen(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: getDialogStyle(theme.palette.secondary.main) }}
      >
        <DialogTitle>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Avatar sx={{ bgcolor: alpha(theme.palette.secondary.main, 0.1) }}>
              <Event sx={{ color: theme.palette.secondary.main }} />
            </Avatar>
            <Box>
              <Typography variant="h6" fontWeight={900}>
                Create New Event
              </Typography>
              <Typography variant="caption" display="block" color="text.secondary">
                Schedule a new event for the community
              </Typography>
            </Box>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Stack spacing={3} sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  label="Event Title *"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                  fullWidth
                  required
                  size="small"
                  sx={{ borderRadius: 2 }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Description *"
                  value={newEvent.description}
                  onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                  fullWidth
                  multiline
                  rows={3}
                  required
                  size="small"
                  sx={{ borderRadius: 2 }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  label="Date and Time *"
                  type="datetime-local"
                  value={newEvent.date}
                  onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                  fullWidth
                  required
                  size="small"
                  InputLabelProps={{ shrink: true }}
                  sx={{ borderRadius: 2 }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  label="Location *"
                  value={newEvent.location}
                  onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                  fullWidth
                  required
                  size="small"
                  sx={{ borderRadius: 2 }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  label="Capacity *"
                  type="number"
                  value={newEvent.capacity}
                  onChange={(e) => setNewEvent({ ...newEvent, capacity: e.target.value })}
                  fullWidth
                  required
                  size="small"
                  InputProps={{ inputProps: { min: 0 } }}
                  sx={{ borderRadius: 2 }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth size="small">
                  <InputLabel>Status</InputLabel>
                  <Select
                    value={newEvent.status}
                    onChange={(e) => setNewEvent({ ...newEvent, status: e.target.value })}
                    label="Status"
                    sx={{ borderRadius: 2 }}
                  >
                    <MenuItem value="upcoming">Upcoming</MenuItem>
                    <MenuItem value="completed">Completed</MenuItem>
                    <MenuItem value="cancelled">Cancelled</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth size="small">
                  <InputLabel>Select Poles</InputLabel>
                  <Select
                    multiple
                    value={newEvent.poles}
                    onChange={(e) => setNewEvent({ ...newEvent, poles: e.target.value })}
                    label="Select Poles"
                    sx={{ borderRadius: 2 }}
                    renderValue={(selected) => (
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {selected.map((poleId) => {
                          const pole = poles.find(p => p._id === poleId);
                          return pole ? (
                            <Chip key={poleId} label={pole.name} size="small" />
                          ) : null;
                        })}
                      </Box>
                    )}
                  >
                    {poles.map((pole) => (
                      <MenuItem key={pole._id} value={pole._id}>
                        <Checkbox checked={newEvent.poles.indexOf(pole._id) > -1} />
                        <ListItemText primary={pole.name} />
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Tags (comma-separated)"
                  value={newEvent.tags.join(', ')}
                  onChange={(e) => {
                    const tagsArray = e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag !== '');
                    setNewEvent({ ...newEvent, tags: tagsArray });
                  }}
                  fullWidth
                  size="small"
                  placeholder="webdev, workshop, networking"
                  sx={{ borderRadius: 2 }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Image URL"
                  value={newEvent.image}
                  onChange={(e) => setNewEvent({ ...newEvent, image: e.target.value })}
                  fullWidth
                  size="small"
                  placeholder="https://example.com/event-image.jpg"
                  sx={{ borderRadius: 2 }}
                />
              </Grid>
            </Grid>
            <Alert severity="info" sx={{ borderRadius: 2 }}>
              Fields marked with * are required. Select multiple poles if the event is for multiple poles.
            </Alert>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 2 }}>
          <Stack direction="row" spacing={2} width="100%" justifyContent="flex-end">
            <Button
              variant="outlined"
              onClick={() => setAddEventDialogOpen(false)}
              disabled={actionLoading}
              sx={{ borderRadius: 2 }}
              size="small"
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleCreateEvent}
              disabled={!newEvent.title || !newEvent.description || !newEvent.date || !newEvent.location || !newEvent.capacity || actionLoading}
              sx={{ 
                borderRadius: 2,
                background: `linear-gradient(135deg, ${theme.palette.secondary.main} 0%, ${theme.palette.secondary.dark} 100%)`,
              }}
              size="small"
            >
              {actionLoading ? 'Creating...' : 'Create Event'}
            </Button>
          </Stack>
        </DialogActions>
      </Dialog>

      {/* Approve User Dialog */}
      <Dialog
        open={approveDialogOpen}
        onClose={() => setApproveDialogOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: getDialogStyle(theme.palette.success.main) }}
      >
        <DialogTitle>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Avatar sx={{ bgcolor: alpha(theme.palette.success.main, 0.1) }}>
              <ThumbUp sx={{ color: theme.palette.success.main }} />
            </Avatar>
            <Box>
              <Typography variant="h6" fontWeight={900}>
                Approve User
              </Typography>
              <Typography variant="caption" display="block" color="text.secondary">
                {selectedUser && `${selectedUser.firstName} ${selectedUser.lastName}`}
              </Typography>
            </Box>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Stack spacing={3} sx={{ mt: 2 }}>
            <Alert severity="info" sx={{ borderRadius: 2 }}>
              Approve {selectedUser && `${selectedUser.firstName} ${selectedUser.lastName}`} to grant them access to the system?
            </Alert>
            <Typography>
              Once approved, the user will be able to:
            </Typography>
            <Stack spacing={1}>
              <Typography variant="body2">• Access member-only features</Typography>
              <Typography variant="body2">• Register for events</Typography>
              <Typography variant="body2">• Participate in forums</Typography>
              <Typography variant="body2">• Join poles</Typography>
            </Stack>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 2 }}>
          <Stack direction="row" spacing={2} width="100%" justifyContent="flex-end">
            <Button
              variant="outlined"
              onClick={() => setApproveDialogOpen(false)}
              disabled={actionLoading}
              sx={{ borderRadius: 2 }}
              size="small"
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={() => handleApproveUser(selectedUser._id)}
              disabled={actionLoading}
              sx={{ 
                borderRadius: 2,
                background: `linear-gradient(135deg, ${theme.palette.success.main} 0%, ${theme.palette.success.dark} 100%)`,
              }}
              size="small"
            >
              {actionLoading ? 'Approving...' : 'Approve User'}
            </Button>
          </Stack>
        </DialogActions>
      </Dialog>

      {/* Payment Dialog */}
      <Dialog
        open={paymentDialogOpen}
        onClose={() => setPaymentDialogOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: getDialogStyle(theme.palette.warning.main) }}
      >
        <DialogTitle>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Avatar sx={{ bgcolor: alpha(theme.palette.warning.main, 0.1) }}>
              <Payment sx={{ color: theme.palette.warning.main }} />
            </Avatar>
            <Box>
              <Typography variant="h6" fontWeight={900}>
                Update Payment Status
              </Typography>
              <Typography variant="caption" display="block" color="text.secondary">
                {selectedUser && `${selectedUser.firstName} ${selectedUser.lastName}`}
              </Typography>
            </Box>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Stack spacing={3} sx={{ mt: 2 }}>
            <Alert severity="info" sx={{ borderRadius: 2 }}>
              Current status: {selectedUser && (selectedUser.paid ? 'PAID' : 'UNPAID')}
            </Alert>
            <Typography>
              Update payment status for this user?
            </Typography>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 2 }}>
          <Stack direction="row" spacing={2} width="100%" justifyContent="flex-end">
            <Button
              variant="outlined"
              onClick={() => setPaymentDialogOpen(false)}
              disabled={actionLoading}
              sx={{ borderRadius: 2 }}
              size="small"
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={() => handleTogglePaid(selectedUser._id, selectedUser.paid)}
              disabled={actionLoading}
              sx={{ 
                borderRadius: 2,
                background: `linear-gradient(135deg, ${theme.palette.warning.main} 0%, ${theme.palette.warning.dark} 100%)`,
              }}
              size="small"
            >
              {actionLoading ? 'Updating...' : selectedUser?.paid ? 'Mark as Unpaid' : 'Mark as Paid'}
            </Button>
          </Stack>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: getDialogStyle(theme.palette.error.main) }}
      >
        <DialogTitle>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Avatar sx={{ bgcolor: alpha(theme.palette.error.main, 0.1) }}>
              <Delete sx={{ color: theme.palette.error.main }} />
            </Avatar>
            <Box>
              <Typography variant="h6" fontWeight={900} color="error">
                Confirm Delete
              </Typography>
              <Typography variant="caption" display="block" color="text.secondary">
                This action cannot be undone
              </Typography>
            </Box>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Stack spacing={3} sx={{ mt: 2 }}>
            <Alert severity="error" sx={{ borderRadius: 2 }}>
              Please confirm you want to delete:
            </Alert>
            <Typography variant="body1" sx={{ fontWeight: 600, textAlign: 'center' }}>
              {selectedUser?.name || selectedUser?.title || selectedPole?.name}
            </Typography>
            {selectedPole && (
              <Alert severity="warning" sx={{ borderRadius: 2 }}>
                Warning: Deleting this pole will remove all member associations and leader assignments.
              </Alert>
            )}
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 2 }}>
          <Stack direction="row" spacing={2} width="100%" justifyContent="flex-end">
            <Button
              variant="outlined"
              onClick={() => setDeleteDialogOpen(false)}
              disabled={actionLoading}
              sx={{ borderRadius: 2 }}
              size="small"
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={() => {
                if (tabValue === 0 && selectedUser) handleDeleteUser(selectedUser._id);
                else if (tabValue === 1 && selectedPole) handleDeletePole(selectedPole._id);
                else if (tabValue === 2 && selectedUser) handleDeletePartner(selectedUser._id);
                else if (tabValue === 3 && selectedUser) handleDeleteEvent(selectedUser._id);
              }}
              disabled={actionLoading}
              sx={{ 
                borderRadius: 2,
                background: `linear-gradient(135deg, ${theme.palette.error.main} 0%, ${theme.palette.error.dark} 100%)`,
              }}
              size="small"
            >
              {actionLoading ? 'Deleting...' : 'Confirm Delete'}
            </Button>
          </Stack>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminPanel;