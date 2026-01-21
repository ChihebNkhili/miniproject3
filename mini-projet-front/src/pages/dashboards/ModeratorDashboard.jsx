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
  Tab,
  Tabs,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  ListItemSecondaryAction,
  CircularProgress,
  Fab,
  Menu,
  CardHeader,
  CardActions,
  Collapse,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Input,
  Checkbox,
} from "@mui/material";
import {
  People,
  Shield,
  Warning,
  CheckCircle,
  Cancel,
  PendingActions,
  TrendingUp,
  Download,
  Refresh,
  SupervisorAccount,
  Search,
  FilterList,
  Email,
  Phone,
  CalendarToday,
  HourglassEmpty,
  AccountCircle,
  Psychology,
  WorkHistory,
  ContentPaste,
  Chat,
  Flag,
  Report,
  Block,
  Check,
  Visibility,
  BarChart,
  PieChart,
  AutoGraph,
  AdminPanelSettings,
  Edit,
  Delete,
  History,
  Notifications,
  Security,
  ThumbUp,
  ThumbDown,
  Comment,
  Article,
  Topic,
  Category,
  Tag,
  ExpandMore,
  Send,
  Add,
  Group,
  PersonAdd,
  PersonRemove,
  ChatBubble,
  Announcement,
  Campaign,
  NotificationsActive,
  NotificationsOff,
  Dashboard as DashboardIcon,
  Groups,
  Diversity3,
  EmojiEvents,
  PostAdd,
  Event,
  LocalActivity,
  Insights,
  Speed,
  Lan,
  MilitaryTech,
  Verified,
  HowToReg,
  VerifiedUser,
  AttachMoney,
  Payment,
  MoneyOff,
  School,
  WorkspacePremium,
  FilterAlt,
  Sort,
  MoreVert,
  PlaylistAddCheck,
  TaskAlt,
  Publish,
  CloudUpload,
  Description,
  NoteAdd,
  Ballot,
  Checklist,
  RateReview,
  Reviews,
  Feedback,
  CommentBank,
  Forum,
  QuestionAnswer,
  ContactSupport,
  Help,
  Info,
  PriorityHigh,
  Error,
  ReportProblem,
  Gavel,
  Balance,
  Policy,
  Rule,
  DoneAll,
  HowToVote,
  Poll,
  Analytics,
  Assessment,
  DataUsage,
  TrendingFlat,
  TrendingDown,
  Equalizer,
  MultilineChart,
  ShowChart,
  Timeline,
  InsertChart,
  InsertChartOutlined,
  InsertChartRounded,
  PieChartOutline,
  DonutLarge,
  DonutSmall,
  BubbleChart,
  ScatterPlot,
  ViewModule,
  ViewList,
  ViewColumn,
  TableChart,
  GridView,
  ViewCompact,
  ViewDay,
  ViewWeek,
  ViewAgenda,
  ViewCarousel,
  ViewQuilt,
  ViewStream,
  ViewHeadline,
  ViewComfy,
  ViewCozy,
  ViewCompactAlt,
  SsidChart,
  Leaderboard,
  QueryStats,
  StackedLineChart,
  StackedBarChart,
  Clear,
  GroupAdd,
  Business,
} from "@mui/icons-material";
import api from "../../services/api";

// Custom Components
const StatCard = ({ icon, label, value, gradient, tooltip, subtitle, onClick, loading }) => {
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
            {loading ? (
              <CircularProgress size={40} sx={{ color: 'white' }} />
            ) : (
              <>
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
              </>
            )}
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
};

const PoleMemberCard = ({ member, onSendNotification, onViewProfile, isSelected, onSelect }) => {
  const theme = useTheme();
  
  return (
    <Paper
      sx={{
        p: 2,
        borderRadius: 2,
        border: `2px solid ${isSelected ? theme.palette.primary.main : alpha(theme.palette.divider, 0.2)}`,
        transition: 'all 0.2s ease',
        '&:hover': {
          borderColor: theme.palette.primary.main,
          transform: 'translateY(-2px)',
        },
      }}
    >
      <Stack direction="row" alignItems="center" spacing={2}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Checkbox
            checked={isSelected}
            onChange={(e) => onSelect(member._id, e.target.checked)}
            sx={{ mr: 1 }}
          />
          <Avatar 
            src={member.profileImage} 
            sx={{ 
              width: 50, 
              height: 50,
              border: `2px solid ${alpha(theme.palette.primary.main, 0.3)}`,
            }}
          >
            {member.firstName?.[0]}{member.lastName?.[0]}
          </Avatar>
        </Box>
        
        <Box sx={{ flex: 1 }}>
          <Typography variant="subtitle1" fontWeight={600}>
            {member.firstName} {member.lastName}
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center">
            <AccountCircle sx={{ fontSize: 14, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">
              @{member.username}
            </Typography>
          </Stack>
          <Stack direction="row" spacing={2} sx={{ mt: 0.5 }}>
            <Chip
              label={member.role}
              size="small"
              color={
                member.role === 'admin' ? 'error' :
                member.role === 'moderator' ? 'warning' :
                member.role === 'human resources' ? 'info' : 'default'
              }
              variant="outlined"
            />
            <Chip
              label={member.approved ? "Approved" : "Pending"}
              size="small"
              color={member.approved ? "success" : "warning"}
              variant="outlined"
            />
            <Chip
              label={member.paid ? "Paid" : "Unpaid"}
              size="small"
              color={member.paid ? "success" : "error"}
              variant="outlined"
            />
          </Stack>
        </Box>
        
        <Stack direction="row" spacing={1}>
          <Tooltip title="Send Notification">
            <IconButton 
              size="small" 
              onClick={() => onSendNotification(member)}
              sx={{ 
                bgcolor: alpha(theme.palette.primary.main, 0.1),
                '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.2) }
              }}
            >
              <Campaign fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="View Profile">
            <IconButton 
              size="small" 
              onClick={() => onViewProfile(member)}
              sx={{ 
                bgcolor: alpha(theme.palette.info.main, 0.1),
                '&:hover': { bgcolor: alpha(theme.palette.info.main, 0.2) }
              }}
            >
              <Visibility fontSize="small" />
            </IconButton>
          </Tooltip>
        </Stack>
      </Stack>
    </Paper>
  );
};

const JoinRequestCard = ({ request, onApprove, onReject, onViewProfile, isLoading }) => {
  const theme = useTheme();
  
  return (
    <Paper
      sx={{
        p: 3,
        mb: 2,
        borderRadius: 3,
        background: `linear-gradient(135deg, ${alpha(theme.palette.warning.main, 0.05)} 0%, ${alpha(theme.palette.background.paper, 0.7)} 100%)`,
        border: `1px solid ${alpha(theme.palette.warning.main, 0.2)}`,
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: `0 8px 16px ${alpha(theme.palette.warning.main, 0.15)}`,
        },
      }}
    >
      <Stack spacing={2}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar 
              src={request.user?.profileImage} 
              sx={{ 
                width: 50, 
                height: 50,
                border: `2px solid ${alpha(theme.palette.warning.main, 0.3)}`,
              }}
            >
              {request.user?.firstName?.[0]}{request.user?.lastName?.[0]}
            </Avatar>
            <Box>
              <Typography variant="h6" fontWeight={900}>
                {request.user?.firstName} {request.user?.lastName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                @{request.user?.username} • {request.user?.email}
              </Typography>
            </Box>
          </Stack>
          <Chip
            label="PENDING"
            size="small"
            color="warning"
            icon={<PendingActions />}
          />
        </Stack>
        
        <Divider />
        
        <Stack spacing={1}>
          <Stack direction="row" spacing={1} alignItems="center">
            <Business sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography variant="body2">
              Requesting to join: <strong>{request.pole?.name}</strong>
            </Typography>
          </Stack>
          
          <Stack direction="row" spacing={1} alignItems="center">
            <CalendarToday sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">
              Requested on {new Date(request.createdAt).toLocaleDateString()}
            </Typography>
          </Stack>
          
          {request.message && (
            <Paper sx={{ p: 2, mt: 1, bgcolor: alpha(theme.palette.warning.main, 0.05) }}>
              <Typography variant="body2" sx={{ fontStyle: 'italic' }}>
                "{request.message}"
              </Typography>
            </Paper>
          )}
          
          <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
            <Chip
              label={request.user?.approved ? "Approved" : "Pending Approval"}
              size="small"
              color={request.user?.approved ? "success" : "warning"}
              variant="outlined"
            />
            <Chip
              label={request.user?.paid ? "Paid" : "Unpaid"}
              size="small"
              color={request.user?.paid ? "success" : "error"}
              variant="outlined"
            />
            <Chip
              label={request.user?.role || "Member"}
              size="small"
              color="default"
              variant="outlined"
            />
          </Stack>
        </Stack>
        
        <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
          <Button
            variant="outlined"
            size="small"
            fullWidth
            onClick={() => onViewProfile(request.user)}
            disabled={isLoading}
            sx={{ borderRadius: 2 }}
          >
            View Profile
          </Button>
          <Button
            variant="contained"
            color="error"
            size="small"
            fullWidth
            onClick={() => onReject(request._id)}
            disabled={isLoading}
            startIcon={<Clear />}
            sx={{ borderRadius: 2 }}
          >
            Reject
          </Button>
          <Button
            variant="contained"
            color="success"
            size="small"
            fullWidth
            onClick={() => onApprove(request._id)}
            disabled={isLoading}
            startIcon={<CheckCircle />}
            sx={{ borderRadius: 2 }}
          >
            Approve
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
};

const NotificationItem = ({ notification, onMarkRead, onDelete }) => {
  const theme = useTheme();
  
  return (
    <Paper
      sx={{
        p: 2,
        mb: 1,
        borderRadius: 2,
        bgcolor: notification.isRead ? 'background.paper' : alpha(theme.palette.info.main, 0.05),
        borderLeft: `4px solid ${
          notification.type === 'alert' ? theme.palette.error.main :
          notification.type === 'info' ? theme.palette.info.main :
          notification.type === 'success' ? theme.palette.success.main :
          theme.palette.primary.main
        }`,
        transition: 'all 0.2s ease',
        '&:hover': {
          bgcolor: alpha(theme.palette.primary.main, 0.03),
        },
      }}
    >
      <Stack direction="row" spacing={2} alignItems="flex-start">
        <Avatar sx={{ 
          bgcolor: alpha(
            notification.type === 'alert' ? theme.palette.error.main :
            notification.type === 'info' ? theme.palette.info.main :
            notification.type === 'success' ? theme.palette.success.main :
            theme.palette.primary.main, 0.1
          ),
          color: notification.type === 'alert' ? theme.palette.error.main :
                 notification.type === 'info' ? theme.palette.info.main :
                 notification.type === 'success' ? theme.palette.success.main :
                 theme.palette.primary.main,
          width: 40,
          height: 40,
        }}>
          {notification.type === 'alert' ? <Warning /> :
           notification.type === 'info' ? <Info /> :
           notification.type === 'success' ? <Check /> : <Notifications />}
        </Avatar>
        
        <Box sx={{ flex: 1 }}>
          <Typography variant="body2" sx={{ fontWeight: notification.isRead ? 400 : 600 }}>
            {notification.message}
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
            {new Date(notification.createdAt).toLocaleString()}
            {notification.payload?.sender && ` • From: ${notification.payload.sender}`}
          </Typography>
          
          {notification.payload?.details && (
            <Collapse in>
              <Paper sx={{ mt: 1, p: 1, bgcolor: 'action.hover' }}>
                <Typography variant="caption">
                  {notification.payload.details}
                </Typography>
              </Paper>
            </Collapse>
          )}
        </Box>
        
        <Stack direction="column" spacing={0.5}>
          {!notification.isRead && (
            <Tooltip title="Mark as read">
              <IconButton size="small" onClick={() => onMarkRead(notification._id)}>
                <Check fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
          <Tooltip title="Delete">
            <IconButton size="small" onClick={() => onDelete(notification._id)}>
              <Delete fontSize="small" />
            </IconButton>
          </Tooltip>
        </Stack>
      </Stack>
    </Paper>
  );
};

const ActivityTimeline = ({ activities }) => {
  const theme = useTheme();
  
  return (
    <Box>
      {activities.map((activity, index) => (
        <Box key={index} sx={{ display: 'flex', mb: 3, position: 'relative' }}>
          {/* Timeline line */}
          {index !== activities.length - 1 && (
            <Box
              sx={{
                position: 'absolute',
                left: 20,
                top: 40,
                bottom: -20,
                width: 2,
                bgcolor: 'divider',
              }}
            />
          )}
          
          {/* Icon */}
          <Box sx={{ mr: 2, position: 'relative' }}>
            <Avatar
              sx={{
                width: 40,
                height: 40,
                bgcolor: alpha(
                  activity.type === 'user_joined' ? theme.palette.success.main :
                  activity.type === 'post_created' ? theme.palette.info.main :
                  activity.type === 'event_attended' ? theme.palette.warning.main :
                  theme.palette.primary.main,
                  0.1
                ),
                color: activity.type === 'user_joined' ? theme.palette.success.main :
                       activity.type === 'post_created' ? theme.palette.info.main :
                       activity.type === 'event_attended' ? theme.palette.warning.main :
                       theme.palette.primary.main,
              }}
            >
              {activity.type === 'user_joined' ? <PersonAdd /> :
               activity.type === 'post_created' ? <PostAdd /> :
               activity.type === 'event_attended' ? <Event /> : <LocalActivity />}
            </Avatar>
          </Box>
          
          {/* Content */}
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" fontWeight={600}>
              {activity.title}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {activity.description}
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
              {new Date(activity.timestamp).toLocaleString()}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
};

// Main Dashboard Component
const ModeratorDashboard = () => {
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [poleMembers, setPoleMembers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [pole, setPole] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [status, setStatus] = useState(null);
  const [selectedMembers, setSelectedMembers] = useState([]);
  const [notificationDialogOpen, setNotificationDialogOpen] = useState(false);
  const [newNotification, setNewNotification] = useState({
    message: '',
    type: 'info',
    selectedUsers: 'all',
  });
  const [userStats, setUserStats] = useState(null);
  const [activities, setActivities] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [memberFilter, setMemberFilter] = useState('all');
  
  // New state for join requests
  const [joinRequests, setJoinRequests] = useState([]);
  const [joinRequestsLoading, setJoinRequestsLoading] = useState(false);
  const [processingRequest, setProcessingRequest] = useState(null);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [selectedRequestId, setSelectedRequestId] = useState(null);
  const [rejectReason, setRejectReason] = useState('');

  // Fetch all data on component mount
  useEffect(() => {
    fetchDashboardData();
  }, []);

  useEffect(() => {
    if (pole?._id) {
      fetchJoinRequests();
    }
  }, [pole]);

  // Filter pole members based on search and filter
  const filteredPoleMembers = poleMembers.filter(member => {
    const matchesSearch = searchQuery === '' || 
      member.firstName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.lastName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.username?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = 
      memberFilter === 'all' ||
      (memberFilter === 'approved' && member.approved) ||
      (memberFilter === 'unapproved' && !member.approved) ||
      (memberFilter === 'paid' && member.paid) ||
      (memberFilter === 'unpaid' && !member.paid);
    
    return matchesSearch && matchesFilter;
  });

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Get current user (moderator) details
      const userRes = await api.get("/users/me");
      setCurrentUser(userRes.data);
      
      // Get user stats (global stats)
      const statsRes = await api.get("/users/stats");
      setStats(statsRes.data);
      
      // Get all users (moderator can see all - according to your routes)
      const usersRes = await api.get("/users");
      setUsers(usersRes.data);
      
      // Get pole details for the moderator
      try {
        const poleRes = await api.get("/poles/my-pole");
        setPole(poleRes.data);
        
        // Get pole members
        const poleMembersRes = await api.get("/users/pole-members");
        setPoleMembers(poleMembersRes.data || []);
        
        // Calculate user stats for the pole
        const poleUserStats = calculatePoleUserStats(poleMembersRes.data || []);
        setUserStats(poleUserStats);
        
        // Generate recent activities
        const recentActivities = generateRecentActivities(poleMembersRes.data || []);
        setActivities(recentActivities);
      } catch (poleError) {
        console.warn("Could not fetch pole data:", poleError);
        // Pole leader might not have a pole assigned yet
      }
      
      // Get notifications
      const notificationsRes = await api.get("/notifications");
      setNotifications(notificationsRes.data);
      
    } catch (error) {
      console.error("Failed to load dashboard data:", error);
      setStatus({ type: "error", message: "Failed to load dashboard data" });
    } finally {
      setLoading(false);
    }
  };

  const fetchJoinRequests = async () => {
    if (!pole?._id) return;
    
    try {
      setJoinRequestsLoading(true);
      const response = await api.get(`/poles/${pole._id}/join-requests`);
      setJoinRequests(response.data);
    } catch (error) {
      console.error("Failed to fetch join requests:", error);
      setStatus({ type: "error", message: "Failed to fetch join requests" });
    } finally {
      setJoinRequestsLoading(false);
    }
  };

  const calculatePoleUserStats = (members) => {
    if (!members || members.length === 0) {
      return {
        total: 0,
        approved: 0,
        unapproved: 0,
        paid: 0,
        unpaid: 0,
        active: 0,
        newThisMonth: 0,
      };
    }
    
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    return {
      total: members.length,
      approved: members.filter(m => m.approved).length,
      unapproved: members.filter(m => !m.approved).length,
      paid: members.filter(m => m.paid).length,
      unpaid: members.filter(m => !m.paid).length,
      active: members.filter(m => {
        const lastActive = new Date(m.lastLogin || m.createdAt);
        return lastActive > thirtyDaysAgo;
      }).length,
      newThisMonth: members.filter(m => {
        const createdAt = new Date(m.createdAt);
        return createdAt > thirtyDaysAgo;
      }).length,
    };
  };

  const generateRecentActivities = (members) => {
    const activities = [];
    
    // Add recent member joins
    const recentMembers = members
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);
    
    recentMembers.forEach(member => {
      activities.push({
        type: 'user_joined',
        title: `${member.firstName} ${member.lastName} joined the pole`,
        description: `@${member.username} - ${member.email}`,
        timestamp: member.createdAt,
      });
    });
    
    // Add join request activities
    joinRequests.slice(0, 3).forEach(request => {
      activities.push({
        type: 'join_request',
        title: `${request.user?.firstName} ${request.user?.lastName} requested to join`,
        description: `Requested to join ${pole?.name}`,
        timestamp: request.createdAt,
      });
    });
    
    // Add some sample activities (in real app, fetch from activity log)
    activities.push(
      {
        type: 'post_created',
        title: 'New discussion started in forum',
        description: 'Topic: "Upcoming Pole Activities"',
        timestamp: new Date(Date.now() - 86400000).toISOString(),
      },
      {
        type: 'event_attended',
        title: '5 members attended monthly meeting',
        description: 'Pole meeting for November 2024',
        timestamp: new Date(Date.now() - 172800000).toISOString(),
      }
    );
    
    return activities.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  };

  const handleSendNotification = async () => {
    try {
      setLoading(true);
      
      // Determine recipients
      let endpoint = "/notifications/send-to-pole";
      let data = {
        message: newNotification.message,
        type: newNotification.type,
        payload: {
          details: `Notification from ${currentUser.firstName} ${currentUser.lastName}, Pole Leader of ${pole?.name}`
        }
      };
      
      if (newNotification.selectedUsers === 'selected' && selectedMembers.length > 0) {
        endpoint = "/notifications/send-to-users";
        data = {
          ...data,
          userIds: selectedMembers
        };
      } else if (newNotification.selectedUsers === 'unapproved') {
        endpoint = "/notifications/send-to-users";
        const unapprovedIds = poleMembers.filter(m => !m.approved).map(m => m._id);
        data = {
          ...data,
          userIds: unapprovedIds
        };
      } else if (newNotification.selectedUsers === 'unpaid') {
        endpoint = "/notifications/send-to-users";
        const unpaidIds = poleMembers.filter(m => !m.paid).map(m => m._id);
        data = {
          ...data,
          userIds: unpaidIds
        };
      }
      
      // Send notification
      const response = await api.post(endpoint, data);
      
      setStatus({ 
        type: "success", 
        message: response.data.message || "Notification sent successfully!"
      });
      
      // Refresh notifications
      const notificationsRes = await api.get("/notifications");
      setNotifications(notificationsRes.data);
      
      setNotificationDialogOpen(false);
      setNewNotification({ message: '', type: 'info', selectedUsers: 'all' });
      setSelectedMembers([]);
      
    } catch (error) {
      console.error("Failed to send notification:", error);
      setStatus({ 
        type: "error", 
        message: error.response?.data?.message || "Failed to send notification" 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleMarkNotificationRead = async (notificationId) => {
    try {
      await api.patch(`/notifications/${notificationId}/read`);
      setNotifications(notifications.map(n => 
        n._id === notificationId ? { ...n, isRead: true } : n
      ));
    } catch (error) {
      console.error("Failed to mark notification as read:", error);
    }
  };

  const handleDeleteNotification = async (notificationId) => {
    try {
      await api.delete(`/notifications/${notificationId}`);
      setNotifications(notifications.filter(n => n._id !== notificationId));
      setStatus({ type: "success", message: "Notification deleted" });
    } catch (error) {
      console.error("Failed to delete notification:", error);
    }
  };

  const handleSelectAllMembers = (checked) => {
    if (checked) {
      setSelectedMembers(filteredPoleMembers.map(member => member._id));
    } else {
      setSelectedMembers([]);
    }
  };

  const handleMemberSelect = (memberId, checked) => {
    if (checked) {
      setSelectedMembers([...selectedMembers, memberId]);
    } else {
      setSelectedMembers(selectedMembers.filter(id => id !== memberId));
    }
  };

  const handleApproveMember = async (memberId) => {
    try {
      await api.post(`/users/${memberId}/approve`);
      
      // Update local state
      setPoleMembers(poleMembers.map(member => 
        member._id === memberId ? { ...member, approved: true } : member
      ));
      
      setStatus({ type: "success", message: "Member approved successfully" });
      
      // Update stats
      const updatedStats = calculatePoleUserStats(
        poleMembers.map(m => m._id === memberId ? { ...m, approved: true } : m)
      );
      setUserStats(updatedStats);
      
    } catch (error) {
      console.error("Failed to approve member:", error);
      setStatus({ type: "error", message: "Failed to approve member" });
    }
  };

  // Join request handlers
  const handleApproveJoinRequest = async (requestId) => {
    try {
      setProcessingRequest(requestId);
      await api.post(`/join-requests/${requestId}/approve`);
      
      // Remove from local state
      setJoinRequests(joinRequests.filter(req => req._id !== requestId));
      
      // Refresh pole members
      const poleMembersRes = await api.get("/users/pole-members");
      setPoleMembers(poleMembersRes.data || []);
      
      // Update stats
      const updatedStats = calculatePoleUserStats(poleMembersRes.data || []);
      setUserStats(updatedStats);
      
      // Update activities
      const recentActivities = generateRecentActivities(poleMembersRes.data || []);
      setActivities(recentActivities);
      
      setStatus({ type: "success", message: "Join request approved successfully" });
      
    } catch (error) {
      console.error("Failed to approve join request:", error);
      setStatus({ type: "error", message: "Failed to approve join request" });
    } finally {
      setProcessingRequest(null);
    }
  };

  const handleRejectJoinRequest = async (requestId, reason = "") => {
    try {
      setProcessingRequest(requestId);
      await api.post(`/join-requests/${requestId}/reject`, { reason });
      
      // Remove from local state
      setJoinRequests(joinRequests.filter(req => req._id !== requestId));
      
      setStatus({ type: "success", message: "Join request rejected" });
      
    } catch (error) {
      console.error("Failed to reject join request:", error);
      setStatus({ type: "error", message: "Failed to reject join request" });
    } finally {
      setProcessingRequest(null);
      setRejectDialogOpen(false);
      setSelectedRequestId(null);
      setRejectReason("");
    }
  };

  const handleOpenRejectDialog = (requestId) => {
    setSelectedRequestId(requestId);
    setRejectDialogOpen(true);
  };

  const handleViewProfile = (user) => {
    // In a real app, this would navigate to the user's profile page
    // For now, show a message
    setStatus({ 
      type: "info", 
      message: `Viewing ${user.firstName} ${user.lastName}'s profile` 
    });
  };

  if (loading && !stats) {
    return (
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '100vh' 
      }}>
        <CircularProgress />
      </Box>
    );
  }

  const statCards = [
    {
      icon: <Groups />,
      label: "Pole Members",
      value: userStats?.total || 0,
      subtitle: `${userStats?.active || 0} active this month`,
      gradient: [`${theme.palette.primary.main}`, `${theme.palette.primary.dark}`],
      tooltip: "Total members in your pole",
    },
    {
      icon: <HowToReg />,
      label: "Approved",
      value: userStats?.approved || 0,
      subtitle: `${userStats?.unapproved || 0} pending approval`,
      gradient: [`${theme.palette.success.main}`, `${theme.palette.success.dark}`],
      tooltip: "Approved members in your pole",
    },
    {
      icon: <Payment />,
      label: "Paid Members",
      value: userStats?.paid || 0,
      subtitle: `${userStats?.unpaid || 0} unpaid`,
      gradient: [`${theme.palette.info.main}`, `${theme.palette.info.dark}`],
      tooltip: "Members with paid status",
    },
    {
      icon: <GroupAdd />,
      label: "Join Requests",
      value: joinRequests.length,
      subtitle: "Pending approval",
      gradient: [`${theme.palette.warning.main}`, `${theme.palette.warning.dark}`],
      tooltip: "Pending join requests for your pole",
      onClick: () => setActiveTab(1),
    },
  ];

  return (
    <Box sx={{ 
      minHeight: '100vh',
      background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.03)} 0%, ${alpha(theme.palette.secondary.main, 0.02)} 100%)`,
      pb: 8,
    }}>
      {/* Header */}
      <Box sx={{ 
        py: 6,
        background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 100%)`,
        borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
        position: 'relative',
        overflow: 'hidden',
      }}>
        <Container maxWidth="lg">
          <Stack spacing={3}>
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
              <Box>
                <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
                  <Avatar 
                    src={currentUser?.profileImage} 
                    sx={{ 
                      width: 60, 
                      height: 60,
                      border: `3px solid ${theme.palette.primary.main}`,
                    }}
                  />
                  <Box>
                    <Typography variant="overline" fontWeight={800} color="primary.main" sx={{ letterSpacing: 2 }}>
                      MODERATOR DASHBOARD
                    </Typography>
                    <Typography variant="h1" sx={{ 
                      fontWeight: 900,
                      fontSize: { xs: '2rem', md: '2.5rem' },
                      lineHeight: 1.1,
                      background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}>
                      {pole?.name || "Your Pole"} Leadership Panel
                    </Typography>
                    <Typography variant="h6" sx={{ 
                      fontWeight: 400,
                      color: 'text.secondary',
                    }}>
                      Manage your pole members, send notifications, and track activities
                    </Typography>
                  </Box>
                </Stack>
                
                {pole && (
                  <Paper sx={{ 
                    display: 'inline-flex',
                    p: 1.5,
                    borderRadius: 2,
                    bgcolor: alpha(theme.palette.primary.main, 0.1),
                    border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                  }}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Diversity3 sx={{ color: theme.palette.primary.main }} />
                      <Box>
                        <Typography variant="body2" fontWeight={600}>
                          {pole.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {pole.description || "No description available"}
                        </Typography>
                      </Box>
                      <Chip 
                        label="Pole Leader" 
                        color="primary" 
                        size="small" 
                        icon={<Shield />}
                      />
                    </Stack>
                  </Paper>
                )}
              </Box>
              
              <Stack direction="row" spacing={2}>
                <Tooltip title="Refresh Data">
                  <IconButton 
                    onClick={() => {
                      fetchDashboardData();
                      if (pole?._id) fetchJoinRequests();
                    }}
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
            onClose={() => setStatus(null)}
            sx={{ mb: 3, borderRadius: 2 }}
          >
            {status.message}
          </Alert>
        )}

        {/* Tabs */}
        <Paper sx={{ mb: 4, borderRadius: 3 }}>
          <Tabs
            value={activeTab}
            onChange={(e, newValue) => setActiveTab(newValue)}
            variant="fullWidth"
            sx={{
              '& .MuiTab-root': {
                fontWeight: 700,
                fontSize: '0.875rem',
                py: 2,
              }
            }}
          >
            <Tab icon={<DashboardIcon />} label="Overview" />
            <Tab icon={<GroupAdd />} label="Join Requests" />
            <Tab icon={<Groups />} label="Pole Members" />
            <Tab icon={<Campaign />} label="Notifications" />
            <Tab icon={<Insights />} label="Analytics" />
          </Tabs>
        </Paper>

        {/* Tab Content */}
        {activeTab === 0 && (
          <>
            {/* Stats Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
              {statCards.map((card, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <StatCard {...card} />
                </Grid>
              ))}
            </Grid>

            {/* Quick Actions */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={12} md={8}>
                <Paper sx={{ p: 3, borderRadius: 3, height: '100%' }}>
                  <Typography variant="h6" fontWeight={700} gutterBottom>
                    <WorkHistory sx={{ mr: 1, verticalAlign: 'middle' }} />
                    Recent Activities
                  </Typography>
                  <ActivityTimeline activities={activities.slice(0, 5)} />
                </Paper>
              </Grid>
              
              <Grid item xs={12} md={4}>
                <Paper sx={{ p: 3, borderRadius: 3, height: '100%' }}>
                  <Typography variant="h6" fontWeight={700} gutterBottom>
                    <Speed sx={{ mr: 1, verticalAlign: 'middle' }} />
                    Quick Actions
                  </Typography>
                  <Stack spacing={2} sx={{ mt: 2 }}>
                    <Button
                      variant="contained"
                      fullWidth
                      startIcon={<GroupAdd />}
                      onClick={() => setActiveTab(1)}
                      sx={{ justifyContent: 'flex-start' }}
                    >
                      Review Join Requests ({joinRequests.length})
                    </Button>
                    <Button
                      variant="contained"
                      fullWidth
                      startIcon={<Campaign />}
                      onClick={() => {
                        setActiveTab(3);
                        setNotificationDialogOpen(true);
                      }}
                      sx={{ justifyContent: 'flex-start' }}
                    >
                      Send Notification
                    </Button>
                    <Button
                      variant="outlined"
                      fullWidth
                      startIcon={<Groups />}
                      onClick={() => setActiveTab(2)}
                      sx={{ justifyContent: 'flex-start' }}
                    >
                      Manage Members
                    </Button>
                  </Stack>
                </Paper>
              </Grid>
            </Grid>
          </>
        )}

        {activeTab === 1 && (
          <>
            {/* Join Requests Management */}
            <Paper sx={{ p: 3, borderRadius: 3, mb: 4 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                <Box>
                  <Typography variant="h5" fontWeight={900} gutterBottom>
                    <GroupAdd sx={{ mr: 1, verticalAlign: 'middle' }} />
                    Join Requests Management
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Review and approve/reject requests to join {pole?.name || 'your pole'} ({joinRequests.length} pending)
                  </Typography>
                </Box>
                
                <Stack direction="row" spacing={2}>
                  <Button
                    variant="outlined"
                    startIcon={<Refresh />}
                    onClick={fetchJoinRequests}
                    disabled={joinRequestsLoading}
                  >
                    Refresh
                  </Button>
                </Stack>
              </Stack>

              {joinRequestsLoading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                  <CircularProgress />
                </Box>
              ) : joinRequests.length === 0 ? (
                <Paper sx={{ 
                  p: 8, 
                  textAlign: 'center',
                  borderRadius: 3,
                  bgcolor: alpha(theme.palette.background.default, 0.5),
                }}>
                  <GroupAdd sx={{ fontSize: 60, color: 'text.disabled', mb: 2 }} />
                  <Typography variant="h6" color="text.secondary" gutterBottom>
                    No pending join requests
                  </Typography>
                  <Typography color="text.secondary">
                    All join requests have been processed
                  </Typography>
                </Paper>
              ) : (
                <Stack spacing={2}>
                  {joinRequests.map((request) => (
                    <JoinRequestCard
                      key={request._id}
                      request={request}
                      onApprove={handleApproveJoinRequest}
                      onReject={handleOpenRejectDialog}
                      onViewProfile={handleViewProfile}
                      isLoading={processingRequest === request._id}
                    />
                  ))}
                </Stack>
              )}
            </Paper>
          </>
        )}

        {activeTab === 2 && (
          <>
            {/* Pole Members Management */}
            <Paper sx={{ p: 3, borderRadius: 3, mb: 4 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                <Box>
                  <Typography variant="h5" fontWeight={900} gutterBottom>
                    <Groups sx={{ mr: 1, verticalAlign: 'middle' }} />
                    Pole Members Management
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Manage {pole?.name || 'your pole'} members ({filteredPoleMembers.length} total)
                  </Typography>
                </Box>
                
                <Stack direction="row" spacing={2}>
                  <Button
                    variant="contained"
                    startIcon={<Campaign />}
                    onClick={() => setNotificationDialogOpen(true)}
                    disabled={selectedMembers.length === 0 && newNotification.selectedUsers !== 'all'}
                  >
                    Notify Selected ({selectedMembers.length})
                  </Button>
                </Stack>
              </Stack>

              {/* Search and Filter */}
              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={12} md={6}>
                  <TextField
                    placeholder="Search members..."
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
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <FormControl size="small" sx={{ minWidth: 150 }}>
                      <InputLabel>Filter by</InputLabel>
                      <Select
                        value={memberFilter}
                        label="Filter by"
                        onChange={(e) => setMemberFilter(e.target.value)}
                      >
                        <MenuItem value="all">All Members</MenuItem>
                        <MenuItem value="approved">Approved Only</MenuItem>
                        <MenuItem value="unapproved">Unapproved Only</MenuItem>
                        <MenuItem value="paid">Paid Only</MenuItem>
                        <MenuItem value="unpaid">Unpaid Only</MenuItem>
                      </Select>
                    </FormControl>
                    
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={selectedMembers.length === filteredPoleMembers.length}
                          indeterminate={selectedMembers.length > 0 && selectedMembers.length < filteredPoleMembers.length}
                          onChange={(e) => handleSelectAllMembers(e.target.checked)}
                        />
                      }
                      label="Select All"
                    />
                  </Stack>
                </Grid>
              </Grid>

              {/* Members List */}
              {filteredPoleMembers.length === 0 ? (
                <Paper sx={{ p: 8, textAlign: 'center', borderRadius: 2 }}>
                  <Groups sx={{ fontSize: 60, color: 'text.disabled', mb: 2 }} />
                  <Typography variant="h6" color="text.secondary">
                    No members found
                  </Typography>
                  <Typography color="text.secondary">
                    {searchQuery ? 'Try a different search term' : 'No members in this pole yet'}
                  </Typography>
                </Paper>
              ) : (
                <Grid container spacing={2}>
                  {filteredPoleMembers.map((member) => (
                    <Grid item xs={12} key={member._id}>
                      <PoleMemberCard
                        member={member}
                        isSelected={selectedMembers.includes(member._id)}
                        onSelect={handleMemberSelect}
                        onSendNotification={() => {
                          setSelectedMembers([member._id]);
                          setNewNotification({ ...newNotification, selectedUsers: 'selected' });
                          setNotificationDialogOpen(true);
                        }}
                        onViewProfile={() => {
                          setStatus({ type: "info", message: `Viewing ${member.firstName}'s profile` });
                        }}
                      />
                    </Grid>
                  ))}
                </Grid>
              )}

              {/* Member Stats */}
              {userStats && (
                <Paper sx={{ mt: 4, p: 3, borderRadius: 2, bgcolor: 'action.hover' }}>
                  <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                    Member Statistics
                  </Typography>
                  <Grid container spacing={3}>
                    <Grid item xs={6} md={3}>
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          Approval Rate
                        </Typography>
                        <Typography variant="h4" fontWeight={900} color="success.main">
                          {Math.round((userStats.approved / userStats.total) * 100)}%
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} md={3}>
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          Payment Rate
                        </Typography>
                        <Typography variant="h4" fontWeight={900} color="info.main">
                          {Math.round((userStats.paid / userStats.total) * 100)}%
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} md={3}>
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          Active Members
                        </Typography>
                        <Typography variant="h4" fontWeight={900} color="primary.main">
                          {userStats.active}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6} md={3}>
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          Monthly Growth
                        </Typography>
                        <Typography variant="h4" fontWeight={900} color="warning.main">
                          +{userStats.newThisMonth}
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </Paper>
              )}
            </Paper>
          </>
        )}

        {activeTab === 3 && (
          <>
            {/* Notifications Tab */}
            <Grid container spacing={3}>
              <Grid item xs={12} md={8}>
                <Paper sx={{ p: 3, borderRadius: 3, height: '100%' }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                    <Typography variant="h5" fontWeight={900}>
                      <Notifications sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Recent Notifications
                    </Typography>
                    <Button
                      variant="outlined"
                      startIcon={<Delete />}
                      onClick={() => {
                        const readIds = notifications.filter(n => n.isRead).map(n => n._id);
                        if (readIds.length > 0) {
                          if (window.confirm(`Delete ${readIds.length} read notifications?`)) {
                            readIds.forEach(id => handleDeleteNotification(id));
                          }
                        }
                      }}
                    >
                      Clear Read
                    </Button>
                  </Stack>

                  {notifications.length === 0 ? (
                    <Paper sx={{ p: 8, textAlign: 'center', borderRadius: 2 }}>
                      <NotificationsOff sx={{ fontSize: 60, color: 'text.disabled', mb: 2 }} />
                      <Typography variant="h6" color="text.secondary">
                        No notifications yet
                      </Typography>
                      <Typography color="text.secondary">
                        Notifications you send will appear here
                      </Typography>
                    </Paper>
                  ) : (
                    <Box sx={{ maxHeight: 500, overflow: 'auto' }}>
                      {notifications.map((notification) => (
                        <NotificationItem
                          key={notification._id}
                          notification={notification}
                          onMarkRead={handleMarkNotificationRead}
                          onDelete={handleDeleteNotification}
                        />
                      ))}
                    </Box>
                  )}
                </Paper>
              </Grid>

              <Grid item xs={12} md={4}>
                <Paper sx={{ p: 3, borderRadius: 3, height: '100%' }}>
                  <Typography variant="h5" fontWeight={900} gutterBottom>
                    <Campaign sx={{ mr: 1, verticalAlign: 'middle' }} />
                    Send Notification
                  </Typography>
                  
                  <Stack spacing={3} sx={{ mt: 2 }}>
                    <TextField
                      label="Message"
                      multiline
                      rows={4}
                      value={newNotification.message}
                      onChange={(e) => setNewNotification({ ...newNotification, message: e.target.value })}
                      placeholder="Enter notification message..."
                      fullWidth
                    />
                    
                    <FormControl fullWidth>
                      <InputLabel>Notification Type</InputLabel>
                      <Select
                        value={newNotification.type}
                        label="Notification Type"
                        onChange={(e) => setNewNotification({ ...newNotification, type: e.target.value })}
                      >
                        <MenuItem value="info">Information</MenuItem>
                        <MenuItem value="alert">Alert</MenuItem>
                        <MenuItem value="success">Success</MenuItem>
                        <MenuItem value="warning">Warning</MenuItem>
                        <MenuItem value="event">Event</MenuItem>
                      </Select>
                    </FormControl>
                    
                    <FormControl fullWidth>
                      <InputLabel>Send To</InputLabel>
                      <Select
                        value={newNotification.selectedUsers}
                        label="Send To"
                        onChange={(e) => setNewNotification({ ...newNotification, selectedUsers: e.target.value })}
                      >
                        <MenuItem value="all">All Pole Members</MenuItem>
                        <MenuItem value="selected">Selected Members Only</MenuItem>
                        <MenuItem value="unapproved">Unapproved Members</MenuItem>
                        <MenuItem value="unpaid">Unpaid Members</MenuItem>
                      </Select>
                    </FormControl>
                    
                    {newNotification.selectedUsers === 'selected' && (
                      <Alert severity="info">
                        {selectedMembers.length} member(s) selected
                      </Alert>
                    )}
                    
                    <Button
                      variant="contained"
                      fullWidth
                      startIcon={<Send />}
                      onClick={handleSendNotification}
                      disabled={!newNotification.message.trim()}
                      sx={{ 
                        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                      }}
                    >
                      Send Notification
                    </Button>
                    
                    <Divider />
                    
                    <Typography variant="body2" color="text.secondary">
                      <strong>Tips:</strong>
                      <ul>
                        <li>Keep messages clear and concise</li>
                        <li>Use alerts for urgent matters</li>
                        <li>Select specific groups for targeted communication</li>
                      </ul>
                    </Typography>
                  </Stack>
                </Paper>
              </Grid>
            </Grid>
          </>
        )}

        {activeTab === 4 && (
          <>
            {/* Analytics Tab */}
            <Paper sx={{ p: 3, borderRadius: 3, mb: 4 }}>
              <Typography variant="h5" fontWeight={900} gutterBottom>
                <Analytics sx={{ mr: 1, verticalAlign: 'middle' }} />
                Pole Analytics
              </Typography>
              
              <Grid container spacing={3} sx={{ mt: 2 }}>
                <Grid item xs={12} md={6}>
                  <Paper sx={{ p: 3, borderRadius: 2 }}>
                    <Typography variant="h6" gutterBottom>
                      Member Status Distribution
                    </Typography>
                    <Box sx={{ mt: 3 }}>
                      {[
                        { label: 'Approved', value: userStats?.approved || 0, color: theme.palette.success.main },
                        { label: 'Unapproved', value: userStats?.unapproved || 0, color: theme.palette.warning.main },
                        { label: 'Paid', value: userStats?.paid || 0, color: theme.palette.info.main },
                        { label: 'Unpaid', value: userStats?.unpaid || 0, color: theme.palette.error.main },
                      ].map((item, index) => (
                        <Box key={index} sx={{ mb: 2 }}>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                            <Typography variant="body2">
                              {item.label}
                            </Typography>
                            <Typography variant="body2" fontWeight={700}>
                              {item.value} ({Math.round((item.value / userStats?.total) * 100) || 0}%)
                            </Typography>
                          </Stack>
                          <LinearProgress 
                            variant="determinate" 
                            value={(item.value / userStats?.total) * 100 || 0} 
                            sx={{ 
                              height: 8, 
                              borderRadius: 4,
                              bgcolor: alpha(item.color, 0.1),
                              '& .MuiLinearProgress-bar': {
                                bgcolor: item.color,
                                borderRadius: 4,
                              }
                            }} 
                          />
                        </Box>
                      ))}
                    </Box>
                  </Paper>
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <Paper sx={{ p: 3, borderRadius: 2, height: '100%' }}>
                    <Typography variant="h6" gutterBottom>
                      Activity Insights
                    </Typography>
                    <Stack spacing={3} sx={{ mt: 2 }}>
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Monthly Activity Growth
                        </Typography>
                        <Typography variant="h3" fontWeight={900}>
                          +{userStats?.newThisMonth || 0}
                        </Typography>
                      </Box>
                      
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Active Participation Rate
                        </Typography>
                        <Typography variant="h3" fontWeight={900} color="success.main">
                          {Math.round((userStats?.active / userStats?.total) * 100) || 0}%
                        </Typography>
                      </Box>
                      
                      <Divider />
                      
                      <Box>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          Quick Stats
                        </Typography>
                        <Grid container spacing={2}>
                          <Grid item xs={6}>
                            <Typography variant="body2">
                              Total Members: <strong>{userStats?.total}</strong>
                            </Typography>
                          </Grid>
                          <Grid item xs={6}>
                            <Typography variant="body2">
                              Active: <strong>{userStats?.active}</strong>
                            </Typography>
                          </Grid>
                          <Grid item xs={6}>
                            <Typography variant="body2">
                              New This Month: <strong>{userStats?.newThisMonth}</strong>
                            </Typography>
                          </Grid>
                          <Grid item xs={6}>
                            <Typography variant="body2">
                              Inactive: <strong>{userStats?.total - userStats?.active}</strong>
                            </Typography>
                          </Grid>
                        </Grid>
                      </Box>
                    </Stack>
                  </Paper>
                </Grid>
              </Grid>
            </Paper>
          </>
        )}

        {/* FAB for quick notification */}
        <Fab
          color="primary"
          sx={{ 
            position: 'fixed', 
            bottom: 24, 
            right: 24,
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
          }}
          onClick={() => setNotificationDialogOpen(true)}
        >
          <Campaign />
        </Fab>
      </Container>

      {/* Send Notification Dialog */}
      <Dialog
        open={notificationDialogOpen}
        onClose={() => setNotificationDialogOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: { 
            borderRadius: 4,
          }
        }}
      >
        <DialogTitle>
          <Typography variant="h6" fontWeight={900}>
            <Campaign sx={{ mr: 1, verticalAlign: 'middle' }} />
            Send Notification
          </Typography>
        </DialogTitle>
        <DialogContent dividers>
          <Stack spacing={3} sx={{ pt: 2 }}>
            <Alert severity="info">
              Sending to: {
                newNotification.selectedUsers === 'all' ? 'All pole members' :
                newNotification.selectedUsers === 'selected' ? `${selectedMembers.length} selected members` :
                newNotification.selectedUsers === 'unapproved' ? 'Unapproved members' :
                'Unpaid members'
              }
            </Alert>
            
            <TextField
              label="Notification Message"
              multiline
              rows={4}
              value={newNotification.message}
              onChange={(e) => setNewNotification({ ...newNotification, message: e.target.value })}
              placeholder="Enter your message here..."
              fullWidth
            />
            
            <FormControl fullWidth>
              <InputLabel>Type</InputLabel>
              <Select
                value={newNotification.type}
                label="Type"
                onChange={(e) => setNewNotification({ ...newNotification, type: e.target.value })}
              >
                <MenuItem value="info">Information</MenuItem>
                <MenuItem value="alert">Alert</MenuItem>
                <MenuItem value="success">Success</MenuItem>
                <MenuItem value="warning">Warning</MenuItem>
                <MenuItem value="event">Event Announcement</MenuItem>
              </Select>
            </FormControl>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 2 }}>
          <Button
            variant="outlined"
            onClick={() => setNotificationDialogOpen(false)}
            sx={{ borderRadius: 2 }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSendNotification}
            disabled={!newNotification.message.trim()}
            startIcon={<Send />}
            sx={{ 
              borderRadius: 2,
              background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
            }}
          >
            Send Notification
          </Button>
        </DialogActions>
      </Dialog>

      {/* Reject Join Request Dialog */}
      <Dialog
        open={rejectDialogOpen}
        onClose={() => setRejectDialogOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: { 
            borderRadius: 4,
          }
        }}
      >
        <DialogTitle>
          <Typography variant="h6" fontWeight={900} color="warning">
            <Warning sx={{ mr: 1, verticalAlign: 'middle' }} />
            Reject Join Request
          </Typography>
        </DialogTitle>
        <DialogContent dividers>
          <Stack spacing={3} sx={{ pt: 2 }}>
            <Alert severity="warning">
              Are you sure you want to reject this join request?
            </Alert>
            
            <TextField
              label="Rejection Reason (Optional)"
              multiline
              rows={3}
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="Provide a reason for rejection (optional)..."
              fullWidth
            />
            
            <Typography variant="body2" color="text.secondary">
              The user will be notified of your decision. Providing a reason can help them understand your decision.
            </Typography>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 2 }}>
          <Button
            variant="outlined"
            onClick={() => {
              setRejectDialogOpen(false);
              setSelectedRequestId(null);
              setRejectReason("");
            }}
            sx={{ borderRadius: 2 }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            color="error"
            onClick={() => handleRejectJoinRequest(selectedRequestId, rejectReason)}
            disabled={processingRequest === selectedRequestId}
            startIcon={<Clear />}
            sx={{ 
              borderRadius: 2,
              background: `linear-gradient(135deg, ${theme.palette.error.main} 0%, ${theme.palette.error.dark} 100%)`,
            }}
          >
            {processingRequest === selectedRequestId ? 'Rejecting...' : 'Reject Request'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ModeratorDashboard;