import { useEffect, useState, useMemo } from "react";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  Grid,
  IconButton,
  InputAdornment,
  LinearProgress,
  Paper,
  Stack,
  TextField,
  Typography,
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Badge,
  Fab,
  alpha,
  useTheme,
  Skeleton,
  CircularProgress,
  Fade,
  Zoom,
  Grow,
} from "@mui/material";
import {
  Add as AddIcon,
  Search as SearchIcon,
  Whatshot as TrendingIcon,
  Comment as CommentIcon,
  Person as PersonIcon,
  Send as SendIcon,
  ThumbUp as ThumbUpIcon,
  ThumbUpOutlined as ThumbUpOutlinedIcon,
  BookmarkBorder as BookmarkIcon,
  Tag as TagIcon,
  TrendingUp as TrendingUpIcon,
  Schedule as ScheduleIcon,
  Forum as ForumIcon,
  Close as CloseIcon,
  ArrowBack as ArrowBackIcon,
  Fireplace as FireIcon,
  TrendingFlat as TrendingFlatIcon,
  FilterList as FilterIcon,
  Sort as SortIcon,
  ForumOutlined as ForumOutlinedIcon,
  Lightbulb as IdeaIcon,
  QuestionAnswer as QAIcon,
  Groups as GroupIcon,
  EmojiEvents as BadgeIcon,
  Rocket as RocketIcon,
  CheckCircle as CheckIcon,
  MoreVert as MoreIcon,
  Share as ShareIcon,
  Bookmark as BookmarkFilledIcon,
} from "@mui/icons-material";
import { styled } from "@mui/material/styles";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

dayjs.extend(relativeTime);

// Enhanced Styled Components
const GlassCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.9)} 0%, ${alpha(theme.palette.background.paper, 0.7)} 100%)`,
  backdropFilter: 'blur(10px)',
  border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
  borderRadius: 16,
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  cursor: 'pointer',
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    transform: 'translateY(-8px) scale(1.01)',
    boxShadow: `0 20px 40px ${alpha(theme.palette.primary.main, 0.15)}`,
    borderColor: alpha(theme.palette.primary.main, 0.3),
    '& .hover-gradient': {
      opacity: 1,
    },
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
    background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
    opacity: 0,
    transition: 'opacity 0.3s ease',
  },
  '&:hover::before': {
    opacity: 1,
  },
}));

const TopicCard = styled(GlassCard)(({ theme }) => ({
  '& .hover-gradient': {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.05)} 0%, transparent 100%)`,
    opacity: 0,
    transition: 'opacity 0.3s ease',
  },
}));

const PopularTopicCard = styled(Card)(({ theme, rank }) => ({
  background: rank <= 3 
    ? `linear-gradient(135deg, ${alpha(theme.palette.warning.main, 0.1)} 0%, ${alpha(theme.palette.warning.light, 0.05)} 100%)`
    : `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.9)} 0%, ${alpha(theme.palette.background.paper, 0.7)} 100%)`,
  border: `1px solid ${rank <= 3 ? alpha(theme.palette.warning.main, 0.3) : alpha(theme.palette.divider, 0.2)}`,
  borderRadius: 12,
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  backdropFilter: 'blur(10px)',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: rank <= 3 
      ? `0 12px 24px ${alpha(theme.palette.warning.main, 0.15)}`
      : `0 12px 24px ${alpha(theme.palette.primary.main, 0.1)}`,
    borderColor: rank <= 3 ? theme.palette.warning.main : theme.palette.primary.main,
  },
}));

const UserReplyBubble = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: 20,
  background: `linear-gradient(135deg, ${theme.palette.success.main} 0%, ${theme.palette.success.dark} 100%)`,
  color: theme.palette.success.contrastText,
  position: 'relative',
  boxShadow: `0 4px 12px ${alpha(theme.palette.success.main, 0.3)}`,
  '&:before': {
    content: '""',
    position: 'absolute',
    right: -8,
    top: 16,
    width: 0,
    height: 0,
    borderTop: '8px solid transparent',
    borderBottom: '8px solid transparent',
    borderLeft: `8px solid ${theme.palette.success.dark}`,
  }
}));

const OtherReplyBubble = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: 20,
  background: `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${alpha(theme.palette.primary.main, 0.9)} 100%)`,
  color: theme.palette.primary.contrastText,
  position: 'relative',
  boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.2)}`,
  '&:before': {
    content: '""',
    position: 'absolute',
    left: -8,
    top: 16,
    width: 0,
    height: 0,
    borderTop: '8px solid transparent',
    borderBottom: '8px solid transparent',
    borderRight: `8px solid ${theme.palette.primary.main}`,
  }
}));

const GradientBadge = styled(Box)(({ theme }) => ({
  padding: theme.spacing(0.5, 1.5),
  borderRadius: 20,
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
  color: 'white',
  fontSize: '0.75rem',
  fontWeight: 'bold',
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.spacing(0.5),
}));

const StatBadge = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(0.5),
  padding: theme.spacing(0.5, 1),
  borderRadius: 12,
  background: alpha(theme.palette.primary.main, 0.1),
  color: theme.palette.primary.main,
  fontSize: '0.875rem',
  fontWeight: 600,
}));

const ForumPage = () => {
  const theme = useTheme();
  const { user, isAuthenticated } = useAuth();
  const [topics, setTopics] = useState([]);
  const [popularTopics, setPopularTopics] = useState([]);
  const [selected, setSelected] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [topicForm, setTopicForm] = useState({ title: "", body: "", tags: [], category: "general"});
  const [error, setError] = useState(null);
  const [loadingTopics, setLoadingTopics] = useState(true);
  const [loadingReplies, setLoadingReplies] = useState(false);
  const [loadingPopular, setLoadingPopular] = useState(false);
  const [showNewTopic, setShowNewTopic] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentTag, setCurrentTag] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [bookmarkedTopics, setBookmarkedTopics] = useState(new Set());
  const [activeCategory, setActiveCategory] = useState("all");
  const [newTopicCategory, setNewTopicCategory] = useState("general");

// Update your filtering categories to match backend values:
const filterCategories = [
  { id: "all", label: "All", icon: <ForumIcon />, count: topics.length },
  { 
    id: "question", 
    label: "Questions", 
    icon: <QAIcon />, 
    count: topics.filter(t => t.category === 'question').length 
  },
  { 
    id: "idea", 
    label: "Ideas", 
    icon: <IdeaIcon />, 
    count: topics.filter(t => t.category === 'idea').length 
  },
  { 
    id: "project", 
    label: "Projects", 
    icon: <RocketIcon />, 
    count: topics.filter(t => t.category === 'project').length 
  },
  { 
    id: "announcement", 
    label: "Announcements", 
    icon: <GroupIcon />, 
    count: topics.filter(t => t.category === 'announcement').length 
  },
  { 
    id: "general", 
    label: "General", 
    icon: <ForumIcon />, 
    count: topics.filter(t => t.category === 'general').length 
  },
  { 
    id: "discussion", 
    label: "Discussions", 
    icon: <CommentIcon />, 
    count: topics.filter(t => t.category === 'discussion').length 
  },
];
  
  const formCategories = [
  { 
    value: "question", 
    label: "Question", 
    icon: <QAIcon />, 
    description: "Ask for help or information",
    color: theme.palette.info.main
  },
  { 
    value: "idea", 
    label: "Idea", 
    icon: <IdeaIcon />, 
    description: "Share suggestions and concepts",
    color: theme.palette.warning.main
  },
  { 
    value: "project", 
    label: "Project", 
    icon: <RocketIcon />, 
    description: "Discuss projects and collaborations",
    color: theme.palette.success.main
  },
  { 
    value: "announcement", 
    label: "Announcement", 
    icon: <GroupIcon />, 
    description: "Make important announcements",
    color: theme.palette.error.main
  },
  { 
    value: "general", 
    label: "General", 
    icon: <ForumIcon />, 
    description: "General discussion topics",
    color: theme.palette.primary.main
  },
  { 
    value: "discussion", 
    label: "Discussion", 
    icon: <CommentIcon />, 
    description: "Open-ended conversations",
    color: theme.palette.secondary.main
  },
];

const fetchTopics = async () => {
  try {
    setLoadingTopics(true);
    let url = "/forum";
    const params = [];
    
    if (currentTag !== "all") params.push(`tag=${currentTag}`);
    if (activeCategory !== "all") params.push(`category=${activeCategory}`);
    if (searchQuery) params.push(`search=${encodeURIComponent(searchQuery)}`);
    if (sortBy) params.push(`sort=${sortBy}`);
    
    if (params.length > 0) url += `?${params.join('&')}`;
    
    const { data } = await api.get(url);
    setTopics(data);
  } catch (err) {
    console.error("Error fetching topics:", err);
    setError(err.response?.data?.message || "Failed to load topics");
  } finally {
    setLoadingTopics(false);
  }
};

  const fetchPopularTopics = async () => {
    try {
      setLoadingPopular(true);
      const { data } = await api.get("/forum/popular");
      setPopularTopics(data);
    } catch (err) {
      console.error("Failed to load popular topics:", err);
      setPopularTopics([]);
    } finally {
      setLoadingPopular(false);
    }
  };

  const openTopic = async (topicId) => {
    try {
      setLoadingReplies(true);
      const { data } = await api.get(`/forum/${topicId}`);
      const topic = {
        ...data.topic,
        author: data.topic.author || { firstName: "Unknown", lastName: "", profileImage: "" },
      };
      const replies = data.replies.map((r) => ({
        ...r,
        author: r.author || { firstName: "Unknown", lastName: "", profileImage: "" },
      }));
      setSelected({ topic, replies });
    } catch (err) {
      console.error("Error opening topic:", err);
      setError(err.response?.data?.message || "Failed to load topic");
    } finally {
      setLoadingReplies(false);
    }
  };

const handleCreateTopic = async (event) => {
  event.preventDefault();
  if (!topicForm.body || !topicForm.title) return;
  
  try {
    const payload = {
      title: topicForm.title,
      body: topicForm.body,
      category: topicForm.category || "general", // Ensure it's set
      tags: topicForm.tags,
    };
    
    console.log("Creating topic with payload:", payload); // Debug log
    
    const { data } = await api.post("/forum", payload);
    console.log("Created topic:", data); // Debug log
    
    await fetchTopics();
    await fetchPopularTopics();
    
    // Reset form
    setTopicForm({ title: "", body: "", tags: [], category: "general" });
    setShowNewTopic(false);
    
    // Open the newly created topic
    openTopic(data._id);
  } catch (err) {
    console.error("Error creating topic:", err);
    setError(err.response?.data?.message || "Unable to create topic");
  }
};

  const handleReply = async () => {
    if (!replyText.trim() || !selected) return;
    try {
      const { data } = await api.post(`/forum/${selected.topic._id}/reply`, { body: replyText });
      
      const newReply = {
        ...data,
        author: {
          _id: user._id,
          firstName: user.firstName,
          lastName: user.lastName,
          profileImage: user.profileImage
        }
      };
      
      setSelected(prev => ({
        ...prev,
        replies: [...prev.replies, newReply]
      }));
      
      setReplyText("");
      
      fetchTopics();
      fetchPopularTopics();
    } catch (err) {
      console.error("Error replying to topic:", err);
      setError(err.response?.data?.message || "Unable to reply");
    }
  };

  const handleLikeTopic = async (topicId, e) => {
    if (e) e.stopPropagation();
    if (!isAuthenticated) {
      setError("Please sign in to like topics");
      return;
    }
    
    try {
      const { data } = await api.post(`/forum/${topicId}/like`);
      
      setTopics(prev => prev.map(topic => {
        if (topic._id === topicId) {
          return {
            ...topic,
            likes: data.liked 
              ? [...(topic.likes || []), user._id]
              : (topic.likes || []).filter(id => id.toString() !== user._id.toString()),
            likesCount: data.likesCount
          };
        }
        return topic;
      }));
      
      setPopularTopics(prev => prev.map(topic => {
        if (topic._id === topicId) {
          return {
            ...topic,
            likes: data.liked 
              ? [...(topic.likes || []), user._id]
              : (topic.likes || []).filter(id => id.toString() !== user._id.toString()),
            likesCount: data.likesCount
          };
        }
        return topic;
      }));
      
      if (selected && selected.topic._id === topicId) {
        setSelected(prev => ({
          ...prev,
          topic: {
            ...prev.topic,
            likes: data.liked 
              ? [...(prev.topic.likes || []), user._id]
              : (prev.topic.likes || []).filter(id => id.toString() !== user._id.toString()),
            likesCount: data.likesCount
          }
        }));
      }
    } catch (err) {
      console.error("Failed to like topic:", err);
      setError(err.response?.data?.message || "Failed to like topic");
    }
  };

  const handleBookmark = (topicId) => {
    const newBookmarks = new Set(bookmarkedTopics);
    if (newBookmarks.has(topicId)) {
      newBookmarks.delete(topicId);
    } else {
      newBookmarks.add(topicId);
    }
    setBookmarkedTopics(newBookmarks);
  };

  useEffect(() => {
    fetchTopics();
    fetchPopularTopics();
  }, []);

  const filteredTopics = useMemo(() => {
    let filtered = topics.filter(topic => {
      const matchesSearch = topic.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           topic.body?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           topic.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = activeCategory === "all" || 
                             (topic.tags?.includes(activeCategory) || 
                              (activeCategory === "questions" && topic.tags?.includes("question")) ||
                              (activeCategory === "ideas" && topic.tags?.includes("idea")) ||
                              (activeCategory === "projects" && topic.tags?.includes("project")) ||
                              (activeCategory === "announcements" && topic.tags?.includes("announcement")));
      return matchesSearch && matchesCategory;
    });

    if (currentTag !== "all") {
      filtered = filtered.filter(topic => 
        topic.tags?.includes(currentTag)
      );
    }

    if (sortBy === "popular") {
      filtered = [...filtered].sort((a, b) => {
        const scoreA = (a.repliesCount || 0) * 2 + (a.likesCount || 0);
        const scoreB = (b.repliesCount || 0) * 2 + (b.likesCount || 0);
        return scoreB - scoreA;
      });
    } else if (sortBy === "newest") {
      filtered = [...filtered].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return filtered;
  }, [topics, searchQuery, currentTag, sortBy, activeCategory]);

  const allTags = useMemo(() => {
    const tags = new Set();
    topics.forEach(topic => {
      topic.tags?.forEach(tag => tags.add(tag));
    });
    return Array.from(tags);
  }, [topics]);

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
        <Container maxWidth="xl">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={7}>
              <Fade in timeout={800}>
                <Stack spacing={3}>
                  <Box>
                    <GradientBadge sx={{ mb: 2 }}>
                      <ForumIcon sx={{ fontSize: 16 }} />
                      Community Hub
                    </GradientBadge>
                    <Typography variant="h1" sx={{ 
                      fontWeight: 900,
                      fontSize: { xs: '2.5rem', md: '3.5rem' },
                      lineHeight: 1.1,
                      background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      mb: 2,
                    }}>
                      Connect. Share. Grow.
                    </Typography>
                    <Typography variant="h5" sx={{ 
                      fontWeight: 400,
                      color: 'text.secondary',
                      maxWidth: 600,
                    }}>
                      Join discussions, share knowledge, and collaborate with fellow students in our vibrant community.
                    </Typography>
                  </Box>

                  <Stack direction="row" spacing={2} flexWrap="wrap" gap={2}>
                    {isAuthenticated && (
                      <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => setShowNewTopic(true)}
                        size="large"
                        sx={{
                          borderRadius: 3,
                          px: 4,
                          py: 1.5,
                          fontSize: '1rem',
                          fontWeight: 700,
                          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                          '&:hover': {
                            transform: 'translateY(-2px)',
                            boxShadow: `0 12px 24px ${alpha(theme.palette.primary.main, 0.3)}`,
                          },
                          transition: 'all 0.3s',
                        }}
                      >
                        Start New Discussion
                      </Button>
                    )}
                    
                    <Button
                      variant="outlined"
                      startIcon={<TrendingIcon />}
                      onClick={() => setSortBy("popular")}
                      size="large"
                      sx={{ borderRadius: 3, px: 4 }}
                    >
                      Explore Trending
                    </Button>
                  </Stack>

                  {/* Quick Stats */}
                  <Stack direction="row" spacing={4} sx={{ pt: 2 }}>
                    {[
                      { value: topics.length, label: 'Discussions', icon: <ForumOutlinedIcon /> },
                      { value: topics.reduce((acc, t) => acc + (t.repliesCount || 0), 0), label: 'Replies', icon: <CommentIcon /> },
                      { value: topics.reduce((acc, t) => acc + (t.likesCount || 0), 0), label: 'Total Likes', icon: <ThumbUpIcon /> },
                      { value: popularTopics.length, label: 'Active Topics', icon: <FireIcon /> },
                    ].map((stat, index) => (
                      <Grow in timeout={800 + index * 100} key={stat.label}>
                        <Box>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Box sx={{ 
                              p: 1, 
                              borderRadius: 2,
                              bgcolor: alpha(theme.palette.primary.main, 0.1),
                              color: theme.palette.primary.main,
                            }}>
                              {stat.icon}
                            </Box>
                            <Box>
                              <Typography variant="h4" fontWeight={900}>
                                {stat.value}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {stat.label}
                              </Typography>
                            </Box>
                          </Stack>
                        </Box>
                      </Grow>
                    ))}
                  </Stack>
                </Stack>
              </Fade>
            </Grid>

            <Grid item xs={12} md={5}>
              <Zoom in timeout={1000}>
                <Box sx={{ 
                  position: 'relative',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: -20,
                    right: -20,
                    width: 200,
                    height: 200,
                    borderRadius: '50%',
                    background: `radial-gradient(circle, ${alpha(theme.palette.primary.main, 0.1)} 0%, transparent 70%)`,
                  }
                }}>
                  <Paper sx={{ 
                    p: 4, 
                    borderRadius: 4,
                    background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.9)} 0%, ${alpha(theme.palette.background.paper, 0.7)} 100%)`,
                    backdropFilter: 'blur(10px)',
                    border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
                    boxShadow: `0 20px 40px ${alpha(theme.palette.primary.main, 0.1)}`,
                  }}>
                    <Typography variant="h6" fontWeight={700} gutterBottom sx={{ color: 'primary.main' }}>
                      💡 Community Tips
                    </Typography>
                    <Stack spacing={2}>
                      {[
                        "Be respectful and constructive in discussions",
                        "Use tags to categorize your topics",
                        "Mark solutions with ✅ when answered",
                        "Share resources and helpful links",
                        "Engage with new members warmly",
                      ].map((tip, index) => (
                        <Stack key={index} direction="row" spacing={2} alignItems="flex-start">
                          <CheckIcon color="success" sx={{ mt: 0.5, fontSize: 20 }} />
                          <Typography variant="body2" color="text.secondary">
                            {tip}
                          </Typography>
                        </Stack>
                      ))}
                    </Stack>
                  </Paper>
                </Box>
              </Zoom>
            </Grid>
          </Grid>
        </Container>
      </Box>
      {/* Main Content */}
      <Container maxWidth="xl" sx={{ py: 4, mt: -4 }}>
        <Grid container spacing={4}>
          {/* Left Sidebar */}
          <Grid item xs={12} lg={3}>
            <Stack spacing={3}>
              {/* Search Box */}
              <Paper sx={{ 
                p: 2.5, 
                borderRadius: 3,
                background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.9)} 0%, ${alpha(theme.palette.background.paper, 0.7)} 100%)`,
                backdropFilter: 'blur(10px)',
                border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
              }}>
                <TextField
                  fullWidth
                  placeholder="Search discussions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon color="primary" />
                      </InputAdornment>
                    ),
                    sx: { borderRadius: 2 }
                  }}
                />
              </Paper>

              {/* Categories Filter */}
              <Paper sx={{ 
                p: 3, 
                borderRadius: 3,
                background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.9)} 0%, ${alpha(theme.palette.background.paper, 0.7)} 100%)`,
                backdropFilter: 'blur(10px)',
                border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
              }}>
                <Typography variant="h6" fontWeight={700} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <FilterIcon /> Categories
                </Typography>
                <Stack spacing={1}>
                  <Button
                    key="all"
                    onClick={() => setActiveCategory("all")}
                    sx={{
                      justifyContent: 'flex-start',
                      py: 1.5,
                      borderRadius: 2,
                      bgcolor: activeCategory === "all" ? alpha(theme.palette.primary.main, 0.1) : 'transparent',
                      color: activeCategory === "all" ? 'primary.main' : 'text.secondary',
                      '&:hover': {
                        bgcolor: alpha(theme.palette.primary.main, 0.05),
                      },
                    }}
                  >
                    <Box sx={{ flex: 1, textAlign: 'left' }}>
                      All Categories
                    </Box>
                    <Chip label={topics.length} size="small" />
                  </Button>
                  {filterCategories.map((category) => (
                    <Button
                      key={category.id}
                      startIcon={category.icon}
                      onClick={() => {
                        // Toggle: if clicking the same category, go back to "all"
                        if (activeCategory === category.id) {
                          setActiveCategory("all");
                        } else {
                          setActiveCategory(category.id);
                        }
                      }}
                      sx={{
                        justifyContent: 'flex-start',
                        py: 1.5,
                        borderRadius: 2,
                        bgcolor: activeCategory === category.id ? alpha(theme.palette.primary.main, 0.1) : 'transparent',
                        color: activeCategory === category.id ? 'primary.main' : 'text.secondary',
                        '&:hover': {
                          bgcolor: alpha(theme.palette.primary.main, 0.05),
                        },
                      }}
                    >
                      <Box sx={{ flex: 1, textAlign: 'left' }}>
                        {category.label}
                      </Box>
                      <Chip label={category.count} size="small" />
                    </Button>
                  ))}
                </Stack>
              </Paper>

              {/* Sort Options */}
              <Paper sx={{ 
                p: 3, 
                borderRadius: 3,
                background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.9)} 0%, ${alpha(theme.palette.background.paper, 0.7)} 100%)`,
                backdropFilter: 'blur(10px)',
                border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
              }}>
                <Typography variant="h6" fontWeight={700} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <SortIcon /> Sort By
                </Typography>
                <ToggleButtonGroup
                  value={sortBy}
                  exclusive
                  onChange={(e, value) => value && setSortBy(value)}
                  orientation="vertical"
                  fullWidth
                  sx={{ gap: 1 }}
                >
                  <ToggleButton value="newest" sx={{ 
                    borderRadius: 2,
                    py: 1.5,
                    justifyContent: 'flex-start',
                    gap: 2,
                  }}>
                    <ScheduleIcon />
                    <Box sx={{ flex: 1, textAlign: 'left' }}>Newest</Box>
                  </ToggleButton>
                  <ToggleButton value="popular" sx={{ 
                    borderRadius: 2,
                    py: 1.5,
                    justifyContent: 'flex-start',
                    gap: 2,
                  }}>
                    <TrendingUpIcon />
                    <Box sx={{ flex: 1, textAlign: 'left' }}>Most Popular</Box>
                  </ToggleButton>
                </ToggleButtonGroup>
              </Paper>

              {/* Popular Topics */}
              <Paper sx={{ 
                p: 3, 
                borderRadius: 3,
                background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.9)} 0%, ${alpha(theme.palette.background.paper, 0.7)} 100%)`,
                backdropFilter: 'blur(10px)',
                border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
              }}>
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 3 }}>
                  <TrendingIcon color="warning" />
                  <Typography variant="h6" fontWeight={700}>
                    🔥 Trending Now
                  </Typography>
                </Stack>

                {loadingPopular ? (
                  <Stack spacing={2}>
                    {[1, 2, 3].map((i) => (
                      <Skeleton key={i} variant="rounded" height={80} sx={{ borderRadius: 2 }} />
                    ))}
                  </Stack>
                ) : (
                  <Stack spacing={2}>
                    {popularTopics.slice(0, 5).map((topic, index) => {
                      const hasLiked = topic.likes?.includes(user?._id);
                      const isBookmarked = bookmarkedTopics.has(topic._id);
                      
                      return (
                        <PopularTopicCard
                          key={topic._id}
                          rank={index + 1}
                          onClick={() => openTopic(topic._id)}
                          sx={{
                            opacity: selected?.topic._id === topic._id ? 1 : 0.9,
                          }}
                        >
                          <CardContent sx={{ p: 2 }}>
                            <Stack spacing={1.5}>
                              <Stack direction="row" spacing={1.5} alignItems="flex-start">
                                <Box
                                  sx={{
                                    width: 28,
                                    height: 28,
                                    borderRadius: "50%",
                                    background: `linear-gradient(135deg, ${index < 3 ? theme.palette.warning.main : theme.palette.primary.main}, ${index < 3 ? theme.palette.warning.dark : theme.palette.secondary.main})`,
                                    color: "white",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: 12,
                                    fontWeight: "bold",
                                    flexShrink: 0,
                                    boxShadow: `0 4px 12px ${alpha(index < 3 ? theme.palette.warning.main : theme.palette.primary.main, 0.3)}`,
                                  }}
                                >
                                  {index + 1}
                                </Box>
                                <Box sx={{ flex: 1 }}>
                                  <Typography 
                                    variant="subtitle2" 
                                    fontWeight="bold" 
                                    sx={{ 
                                      display: '-webkit-box',
                                      WebkitLineClamp: 2,
                                      WebkitBoxOrient: 'vertical',
                                      overflow: 'hidden',
                                      mb: 0.5,
                                    }}
                                  >
                                    {topic.title}
                                  </Typography>
                                  <Stack direction="row" spacing={1} alignItems="center">
                                    <IconButton 
                                      size="small"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleBookmark(topic._id);
                                      }}
                                      sx={{ p: 0 }}
                                    >
                                      {isBookmarked ? (
                                        <BookmarkFilledIcon fontSize="small" color="warning" />
                                      ) : (
                                        <BookmarkIcon fontSize="small" />
                                      )}
                                    </IconButton>
                                  </Stack>
                                </Box>
                              </Stack>
                              
                              <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Stack direction="row" spacing={2} alignItems="center">
                                  <StatBadge>
                                    <CommentIcon fontSize="small" />
                                    {topic.repliesCount || 0}
                                  </StatBadge>
                                  
                                  <StatBadge>
                                    <IconButton 
                                      size="small"
                                      onClick={(e) => handleLikeTopic(topic._id, e)}
                                      color={hasLiked ? "primary" : "default"}
                                      sx={{ p: 0 }}
                                    >
                                      {hasLiked ? 
                                        <ThumbUpIcon fontSize="small" /> : 
                                        <ThumbUpOutlinedIcon fontSize="small" />
                                      }
                                    </IconButton>
                                    {topic.likesCount || 0}
                                  </StatBadge>
                                </Stack>
                                
                                <Typography variant="caption" color="text.secondary">
                                  {dayjs(topic.createdAt).fromNow()}
                                </Typography>
                              </Stack>
                            </Stack>
                          </CardContent>
                        </PopularTopicCard>
                      );
                    })}
                  </Stack>
                )}
              </Paper>
            </Stack>
          </Grid>

          {/* Main Content Area */}
          <Grid item xs={12} lg={9}>
            <Stack spacing={4}>
              {/* Tags Filter */}
              {allTags.length > 0 && (
                <Paper sx={{ 
                  p: 2.5, 
                  borderRadius: 3,
                  background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.9)} 0%, ${alpha(theme.palette.background.paper, 0.7)} 100%)`,
                  backdropFilter: 'blur(10px)',
                  border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
                }}>
                  <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
                    <TagIcon color="primary" />
                    <Typography variant="h6" fontWeight={700}>
                      Popular Tags
                    </Typography>
                  </Stack>

                    <Stack direction="row" flexWrap="wrap" gap={1}>
                      <Chip
                        label="All Topics"
                        color={currentTag === "all" ? "primary" : "default"}
                        onClick={() => setCurrentTag("all")}
                        variant={currentTag === "all" ? "filled" : "outlined"}
                        sx={{ 
                          fontWeight: 600,
                          '&:hover': { transform: 'translateY(-2px)' },
                          transition: 'all 0.2s',
                        }}
                      />
                      {allTags.slice(0, 8).map((tag) => (
                        <Chip
                          key={tag}
                          label={tag}
                          color={currentTag === tag ? "primary" : "default"}
                          onClick={() => {
                            // Toggle: if clicking the same tag, go back to "all"
                            if (currentTag === tag) {
                              setCurrentTag("all");
                            } else {
                              setCurrentTag(tag);
                            }
                          }}
                          variant={currentTag === tag ? "filled" : "outlined"}
                          sx={{ 
                            fontWeight: 500,
                            '&:hover': { transform: 'translateY(-2px)' },
                            transition: 'all 0.2s',
                          }}
                        />
                      ))}
                    </Stack>
                </Paper>
              )}

              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 2,
              }}>
                <Box>
                  <Typography variant="h3" fontWeight={900} sx={{ mb: 1 }}>
                    {activeCategory !== "all" 
                      ? `${filterCategories.find(c => c.id === activeCategory)?.label}`
                      : "All Discussions"
                    }
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {filteredTopics.length} discussion{filteredTopics.length !== 1 ? 's' : ''} 
                    {currentTag !== "all" && ` in "${currentTag}"`}
                    {activeCategory !== "all" && ` • ${filterCategories.find(c => c.id === activeCategory)?.label}`}
                  </Typography>
                </Box>
                
                {!isAuthenticated && (
                  <Button
                    variant="outlined"
                    startIcon={<AddIcon />}
                    onClick={() => setError("Please sign in to create a new discussion")}
                    sx={{ borderRadius: 3 }}
                  >
                    New Discussion
                  </Button>
                )}
              </Box>

              {/* Topics List */}
              {loadingTopics ? (
                <Stack spacing={3}>
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} variant="rounded" height={160} sx={{ borderRadius: 3 }} />
                  ))}
                </Stack>
              ) : filteredTopics.length === 0 ? (
                <Box sx={{ 
                  py: 10, 
                  textAlign: 'center',
                  borderRadius: 3,
                  background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.9)} 0%, ${alpha(theme.palette.background.paper, 0.7)} 100%)`,
                  backdropFilter: 'blur(10px)',
                  border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
                }}>
                  <ForumOutlinedIcon sx={{ fontSize: 80, color: "action.disabled", mb: 2 }} />
                  <Typography variant="h5" color="text.secondary" gutterBottom>
                    No discussions found
                  </Typography>
                  <Typography color="text.secondary" sx={{ mb: 4, maxWidth: 400, mx: 'auto' }}>
                    {searchQuery ? "Try a different search term or create a new discussion" : "Be the first to start a discussion!"}
                  </Typography>
                  {isAuthenticated && (
                    <Button
                      variant="contained"
                      startIcon={<AddIcon />}
                      onClick={() => setShowNewTopic(true)}
                      size="large"
                    >
                      Start New Discussion
                    </Button>
                  )}
                </Box>
              ) : (
                <Stack spacing={3}>
                  {filteredTopics.map((topic, index) => {
                    const hasLiked = topic.likes?.includes(user?._id);
                    const isBookmarked = bookmarkedTopics.has(topic._id);
                    const isSelected = selected?.topic._id === topic._id;
                    
                    return (
                      <Grow in timeout={index * 100} key={topic._id}>
                        <TopicCard
                          onClick={() => openTopic(topic._id)}
                          sx={{
                            borderColor: isSelected ? 'primary.main' : 'divider',
                            borderWidth: isSelected ? 2 : 1,
                          }}
                        >
                          <div className="hover-gradient" />
                          <CardContent>
                            <Stack spacing={2}>
                              {/* Title and Stats Row */}
                              <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2}>
                                <Box sx={{ flex: 1, minWidth: 0 }}>
                                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                                    {topic.tags?.map((tag, i) => i < 2 && (
                                      <Chip
                                        key={tag}
                                        label={tag}
                                        size="small"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          setCurrentTag(tag);
                                        }}
                                        variant="outlined"
                                      />
                                    ))}
                                  </Stack>
                                  
                                  <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ 
                                    display: '-webkit-box',
                                    WebkitLineClamp: 2,
                                    WebkitBoxOrient: 'vertical',
                                    overflow: 'hidden',
                                  }}>
                                    {topic.title || "Untitled Discussion"}
                                  </Typography>
                                  
                                  {topic.body && (
                                    <Typography
                                      variant="body2"
                                      color="text.secondary"
                                      sx={{
                                        display: '-webkit-box',
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: 'vertical',
                                        overflow: 'hidden',
                                        mb: 2,
                                      }}
                                    >
                                      {topic.body}
                                    </Typography>
                                  )}
                                </Box>
                                
                                {/* Stats and Actions */}
                                <Stack direction="column" spacing={1} alignItems="flex-end">
                                  <Stack direction="row" spacing={1}>
                                    <IconButton 
                                      size="small"
                                      onClick={(e) => handleLikeTopic(topic._id, e)}
                                      color={hasLiked ? "primary" : "default"}
                                      sx={{ 
                                        bgcolor: alpha(hasLiked ? theme.palette.primary.main : theme.palette.grey[300], 0.1),
                                        '&:hover': {
                                          bgcolor: alpha(theme.palette.primary.main, 0.2),
                                        }
                                      }}
                                    >
                                      {hasLiked ? 
                                        <ThumbUpIcon fontSize="small" /> : 
                                        <ThumbUpOutlinedIcon fontSize="small" />
                                      }
                                    </IconButton>
                                    
                                    <IconButton 
                                      size="small"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleBookmark(topic._id);
                                      }}
                                      sx={{ 
                                        bgcolor: alpha(isBookmarked ? theme.palette.warning.main : theme.palette.grey[300], 0.1),
                                        '&:hover': {
                                          bgcolor: alpha(theme.palette.warning.main, 0.2),
                                        }
                                      }}
                                    >
                                      {isBookmarked ? (
                                        <BookmarkFilledIcon fontSize="small" color="warning" />
                                      ) : (
                                        <BookmarkIcon fontSize="small" />
                                      )}
                                    </IconButton>
                                    
                                    <IconButton 
                                      size="small"
                                      sx={{ 
                                        bgcolor: alpha(theme.palette.grey[300], 0.1),
                                        '&:hover': {
                                          bgcolor: alpha(theme.palette.primary.main, 0.2),
                                        }
                                      }}
                                    >
                                      <ShareIcon fontSize="small" />
                                    </IconButton>
                                  </Stack>
                                  
                                  <Stack direction="row" spacing={2} alignItems="center">
                                    <Tooltip title="Replies">
                                      <StatBadge>
                                        <CommentIcon fontSize="small" />
                                        <Typography variant="caption" fontWeight={700}>
                                          {topic.repliesCount || 0}
                                        </Typography>
                                      </StatBadge>
                                    </Tooltip>
                                    
                                    <Tooltip title="Likes">
                                      <StatBadge>
                                        <ThumbUpIcon fontSize="small" />
                                        <Typography variant="caption" fontWeight={700}>
                                          {topic.likes?.length || 0}
                                        </Typography>
                                      </StatBadge>
                                    </Tooltip>
                                  </Stack>
                                </Stack>
                              </Stack>
                              
                              {/* Author and Time */}
                              <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Stack direction="row" spacing={1.5} alignItems="center">
                                  <Avatar
                                    src={topic.author?.profileImage}
                                    sx={{ 
                                      width: 36, 
                                      height: 36,
                                      border: `2px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                                    }}
                                  >
                                    {!topic.author?.profileImage && 
                                      <PersonIcon fontSize="small" />
                                    }
                                  </Avatar>
                                  <Box>
                                    <Typography
                                        component={Link}
                                        to={`/profile/${topic.author?.username}`}
                                        variant="body2"
                                        fontWeight="medium"
                                        sx={{ 
                                          textDecoration: "none", 
                                          color: "inherit",
                                          cursor: "pointer",
                                          '&:hover': { color: 'primary.main' }
                                        }}
                                      >
                                        {topic.author?.firstName} {topic.author?.lastName}
                                      </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                      {dayjs(topic.createdAt).fromNow()}
                                    </Typography>
                                  </Box>
                                </Stack>
                                
                                {topic.repliesCount > 0 && (
                                  <Chip
                                    label={`${topic.repliesCount} ${topic.repliesCount === 1 ? 'reply' : 'replies'}`}
                                    size="small"
                                    color="primary"
                                    variant="outlined"
                                  />
                                )}
                              </Stack>
                            </Stack>
                          </CardContent>
                        </TopicCard>
                      </Grow>
                    );
                  })}
                </Stack>
              )}
            </Stack>
          </Grid>
        </Grid>
      </Container>

      {/* Topic Dialog - Enhanced */}
      <Dialog
        open={!!selected}
        onClose={() => setSelected(null)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: { 
            borderRadius: { xs: 0, sm: 4 },
            maxHeight: '90vh',
            background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.95)} 0%, ${alpha(theme.palette.background.paper, 0.98)} 100%)`,
            backdropFilter: 'blur(20px)',
            border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
            boxShadow: `0 25px 50px -12px ${alpha(theme.palette.primary.main, 0.25)}`,
          }
        }}
      >
        {selected && (
          <>
            <DialogTitle sx={{ 
              pb: 2, 
              position: 'sticky', 
              top: 0, 
              zIndex: 1,
              background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.95)} 0%, ${alpha(theme.palette.background.paper, 0.98)} 100%)`,
              backdropFilter: 'blur(10px)',
              borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
            }}>
              <Stack spacing={2}>
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Stack direction="row" alignItems="center" spacing={2}>
                    <IconButton onClick={() => setSelected(null)} size="small" sx={{ 
                      border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
                      '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.1) }
                    }}>
                      <ArrowBackIcon />
                    </IconButton>
                    <Typography variant="h5" component="div" noWrap sx={{ flex: 1, fontWeight: 900 }}>
                      {selected.topic.title}
                    </Typography>
                  </Stack>
                  <IconButton onClick={() => setSelected(null)} size="small">
                    <CloseIcon />
                  </IconButton>
                </Stack>
                
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar
                    src={selected.topic.author?.profileImage}
                    sx={{ width: 40, height: 40 }}
                  />
                  <Box sx={{ flex: 1 }}>
                    <Typography
                        component={Link}
                        to={`/profile/${selected.topic.author?.username}`}
                        variant="subtitle1"
                        fontWeight="medium"
                        sx={{ 
                          textDecoration: "none", 
                          color: "inherit",
                          cursor: "pointer",
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1,
                        }}
                      >
                        {selected.topic.author?.firstName} {selected.topic.author?.lastName}
                        <BadgeIcon color="warning" sx={{ fontSize: 16 }} />
                      </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Started {dayjs(selected.topic.createdAt).fromNow()}
                    </Typography>
                  </Box>
                  
                  <Tooltip title="Likes">
                    <Button
                      size="small"
                      startIcon={selected.topic.likes?.includes(user?._id) ? 
                        <ThumbUpIcon /> : 
                        <ThumbUpOutlinedIcon />
                      }
                      onClick={() => handleLikeTopic(selected.topic._id)}
                      color={selected.topic.likes?.includes(user?._id) ? "primary" : "default"}
                      variant="outlined"
                      sx={{ borderRadius: 3 }}
                    >
                      {selected.topic.likesCount || 0}
                    </Button>
                  </Tooltip>
                </Stack>
              </Stack>
            </DialogTitle>
            
            <DialogContent dividers sx={{ pt: 3 }}>
              <Stack spacing={4}>
                {/* Topic Content */}
                <Paper elevation={0} sx={{ 
                  p: 3, 
                  bgcolor: alpha(theme.palette.primary.main, 0.03),
                  borderRadius: 3,
                  border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                }}>
                  <Typography variant="body1" sx={{ 
                    lineHeight: 1.8,
                    fontSize: '1.1rem',
                  }}>
                    {selected.topic.body}
                  </Typography>
                </Paper>

                <Divider sx={{ borderStyle: 'dashed' }} />

                {/* Replies Section */}
                <Box>
                  <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
                    <Typography variant="h6" fontWeight="bold" sx={{ 
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                    }}>
                      <CommentIcon />
                      {selected.replies.length} {selected.replies.length === 1 ? 'Reply' : 'Replies'}
                    </Typography>
                    <Chip 
                      label="Latest First" 
                      size="small" 
                      variant="outlined"
                    />
                  </Stack>

                  {loadingReplies ? (
                    <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                      <CircularProgress />
                    </Box>
                  ) : selected.replies.length === 0 ? (
                    <Box sx={{ 
                      py: 6, 
                      textAlign: 'center',
                      borderRadius: 3,
                      bgcolor: alpha(theme.palette.primary.main, 0.02),
                    }}>
                      <CommentIcon sx={{ fontSize: 48, color: "action.disabled", mb: 2 }} />
                      <Typography variant="h6" color="text.secondary" gutterBottom>
                        No replies yet
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 400, mx: 'auto', mb: 3 }}>
                        Be the first to share your thoughts on this discussion
                      </Typography>
                      {!isAuthenticated && (
                        <Button
                          variant="outlined"
                          component={Link}
                          to="/login"
                        >
                          Sign in to Reply
                        </Button>
                      )}
                    </Box>
                  ) : (
                    <Stack spacing={3}>
                      {selected.replies.map((reply) => {
                        const isCurrentUser = reply.author?._id === user?._id;
                        return (
                          <Box key={reply._id}>
                            <Stack
                              direction="row"
                              spacing={2}
                              sx={{
                                flexDirection: isCurrentUser ? "row-reverse" : "row",
                              }}
                            >
                              <Avatar
                                src={reply.author?.profileImage}
                                sx={{ 
                                  width: 44, 
                                  height: 44,
                                  border: `2px solid ${alpha(isCurrentUser ? theme.palette.success.main : theme.palette.primary.main, 0.2)}`,
                                }}
                              />
                              <Box sx={{ maxWidth: "85%" }}>
                                <Stack
                                  direction={isCurrentUser ? "row-reverse" : "row"}
                                  spacing={1}
                                  alignItems="center"
                                  sx={{ mb: 1 }}
                                >
                                  <Typography
                                      component={isCurrentUser ? "span" : Link}
                                      to={isCurrentUser ? undefined : `/profile/${reply.author?.username}`}
                                      variant="subtitle2"
                                      fontWeight="bold"
                                      sx={{
                                        textDecoration: "none",
                                        color: "inherit",
                                        cursor: isCurrentUser ? "default" : "pointer",
                                      }}
                                    >
                                      {isCurrentUser
                                        ? "You"
                                        : `${reply.author?.firstName} ${reply.author?.lastName}`}
                                    </Typography>
                                  <Typography variant="caption" color="text.secondary">
                                    {dayjs(reply.createdAt).fromNow()}
                                  </Typography>
                                </Stack>
                                {isCurrentUser ? (
                                  <UserReplyBubble>
                                    <Typography variant="body2">{reply.body}</Typography>
                                  </UserReplyBubble>
                                ) : (
                                  <OtherReplyBubble>
                                    <Typography variant="body2">{reply.body}</Typography>
                                  </OtherReplyBubble>
                                )}
                              </Box>
                            </Stack>
                          </Box>
                        );
                      })}
                    </Stack>
                  )}
                </Box>

                {/* Reply Input */}
                {isAuthenticated ? (
                  <Box sx={{ 
                    mt: 3,
                    p: 3,
                    borderRadius: 3,
                    bgcolor: alpha(theme.palette.primary.main, 0.02),
                    border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                  }}>
                    <Typography variant="subtitle1" fontWeight="medium" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <SendIcon color="primary" />
                      Add Your Reply
                    </Typography>
                    <Stack spacing={2}>
                      <TextField
                        fullWidth
                        multiline
                        minRows={4}
                        placeholder="Share your thoughts, ask questions, or provide helpful information..."
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        InputProps={{
                          sx: { borderRadius: 2 }
                        }}
                      />
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="caption" color="text.secondary">
                          Press Enter to add a new line
                        </Typography>
                        <Button
                          variant="contained"
                          endIcon={<SendIcon />}
                          onClick={handleReply}
                          disabled={!replyText.trim()}
                          sx={{ 
                            borderRadius: 3,
                            px: 4,
                            py: 1,
                            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                          }}
                        >
                          Post Reply
                        </Button>
                      </Stack>
                    </Stack>
                  </Box>
                ) : (
                  <Alert 
                    severity="info" 
                    sx={{ 
                      borderRadius: 3,
                      bgcolor: alpha(theme.palette.info.main, 0.1),
                    }}
                  >
                    <Stack spacing={1}>
                      <Typography fontWeight={600}>
                        Want to join the conversation?
                      </Typography>
                      <Typography variant="body2">
                        Sign in to share your thoughts and reply to this discussion.
                      </Typography>
                      <Button
                        variant="outlined"
                        component={Link}
                        to="/login"
                        size="small"
                        sx={{ alignSelf: 'flex-start', mt: 1 }}
                      >
                        Sign In
                      </Button>
                    </Stack>
                  </Alert>
                )}
              </Stack>
            </DialogContent>
          </>
        )}
      </Dialog>
          <Dialog
            open={showNewTopic}
            onClose={() => setShowNewTopic(false)}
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
            <DialogTitle sx={{ pb: 2 }}>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Stack direction="row" alignItems="center" spacing={2}>
                  <Box sx={{ 
                    p: 1, 
                    borderRadius: 2,
                    bgcolor: alpha(theme.palette.primary.main, 0.1),
                    color: theme.palette.primary.main,
                  }}>
                    <AddIcon />
                  </Box>
                  <Box>
                    <Typography variant="h4" fontWeight={900}>
                      Start New Discussion
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Share your ideas with the community
                    </Typography>
                  </Box>
                </Stack>
                <IconButton onClick={() => setShowNewTopic(false)}>
                  <CloseIcon />
                </IconButton>
              </Stack>
            </DialogTitle>
            
            <DialogContent>
              <form onSubmit={handleCreateTopic}>
                <Stack spacing={4} sx={{ mt: 1 }}>
                  {/* Title Field */}
                  <TextField
                    label="Discussion Title"
                    fullWidth
                    required
                    placeholder="What would you like to discuss?"
                    value={topicForm.title}
                    onChange={(e) => setTopicForm({ ...topicForm, title: e.target.value })}
                    helperText="Make it clear and engaging to attract responses"
                    InputProps={{
                      sx: { 
                        borderRadius: 2,
                        fontSize: '1.1rem',
                      }
                    }}
                  />

                  {/* Category Selection */}
                    <Box>
                      <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                        Category *
                      </Typography>
                      <Typography variant="caption" color="text.secondary" gutterBottom sx={{ mb: 2, display: 'block' }}>
                        Select the most relevant category for your topic
                      </Typography>
                      
                      <Grid container spacing={2}>
                        {formCategories.map((cat) => {
                          const isSelected = topicForm.category === cat.value;
                          return (
                            <Grid item xs={6} sm={4} key={cat.value}>
                              <Card
                                onClick={() => setTopicForm({ ...topicForm, category: cat.value })}
                                sx={{
                                  p: 2,
                                  borderRadius: 2,
                                  cursor: 'pointer',
                                  border: `2px solid ${isSelected ? cat.color : alpha(theme.palette.divider, 0.2)}`,
                                  bgcolor: isSelected ? alpha(cat.color, 0.08) : 'transparent',
                                  transition: 'all 0.2s',
                                  position: 'relative',
                                  overflow: 'hidden',
                                  '&:hover': {
                                    borderColor: cat.color,
                                    bgcolor: alpha(cat.color, 0.05),
                                    transform: 'translateY(-2px)',
                                  },
                                  '&::after': isSelected ? {
                                    content: '""',
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                    height: 3,
                                    background: `linear-gradient(90deg, ${cat.color}, ${alpha(cat.color, 0.7)})`,
                                  } : {}
                                }}
                              >
                                <Stack spacing={1} alignItems="center">
                                  <Box sx={{ 
                                    p: 1.5, 
                                    borderRadius: 2,
                                    bgcolor: alpha(cat.color, 0.1),
                                    color: cat.color,
                                  }}>
                                    {cat.icon}
                                  </Box>
                                  <Typography variant="subtitle2" fontWeight={600}>
                                    {cat.label}
                                  </Typography>
                                  <Typography variant="caption" color="text.secondary" align="center" sx={{ fontSize: '0.7rem' }}>
                                    {cat.description}
                                  </Typography>
                                  {isSelected && (
                                    <Box sx={{
                                      position: 'absolute',
                                      top: 4,
                                      right: 4,
                                      width: 16,
                                      height: 16,
                                      borderRadius: '50%',
                                      bgcolor: cat.color,
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                    }}>
                                      <CheckIcon sx={{ color: 'white', fontSize: 12 }} />
                                    </Box>
                                  )}
                                </Stack>
                              </Card>
                            </Grid>
                          );
                        })}
                      </Grid>
                        {/* Show selected category */}
                      {topicForm.category && (
                        <Alert 
                          severity="info" 
                          sx={{ 
                            mt: 2, 
                            borderRadius: 1,
                            bgcolor: alpha(theme.palette.info.main, 0.05),
                            border: `1px solid ${alpha(theme.palette.info.main, 0.1)}`,
                          }}
                          icon={false}
                        >
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Typography variant="caption" fontWeight={600}>
                              Selected:
                            </Typography>
                            <Chip
                              label={formCategories.find(c => c.value === topicForm.category)?.label || 'General'}
                              size="small"
                              sx={{
                                bgcolor: alpha(formCategories.find(c => c.value === topicForm.category)?.color || theme.palette.primary.main, 0.1),
                                color: formCategories.find(c => c.value === topicForm.category)?.color || theme.palette.primary.main,
                              }}
                            />
                            <Button
                              size="small"
                              onClick={() => setTopicForm({ ...topicForm, category: "general" })}
                              sx={{ ml: 'auto' }}
                            >
                              Change
                            </Button>
                          </Stack>
                        </Alert>
                      )}
                    </Box>

                  {/* Body Field */}
                  <TextField
                    label="Details"
                    fullWidth
                    multiline
                    minRows={8}
                    required
                    placeholder="Share more details about your topic... Be specific and provide context to get better responses."
                    value={topicForm.body}
                    onChange={(e) => setTopicForm({ ...topicForm, body: e.target.value })}
                    helperText="Include any relevant information, questions, or resources"
                    InputProps={{
                      sx: { 
                        borderRadius: 2,
                        fontSize: '1rem',
                      }
                    }}
                  />

                  {/* Tags Field - Optional */}
                  <Box>
                    <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                      Tags (Optional)
                    </Typography>
                    <TextField
                      fullWidth
                      placeholder="Add tags separated by commas (e.g., react, programming, help)"
                      value={topicForm.tags.join(', ')}
                      onChange={(e) => {
                        const tags = e.target.value
                          .split(',')
                          .map(tag => tag.trim())
                          .filter(tag => tag.length > 0);
                        setTopicForm({ ...topicForm, tags });
                      }}
                      helperText="Add relevant tags to help others find your discussion"
                      InputProps={{
                        sx: { borderRadius: 2 }
                      }}
                    />
                    {topicForm.tags.length > 0 && (
                      <Stack direction="row" spacing={1} flexWrap="wrap" gap={1} sx={{ mt: 2 }}>
                        {topicForm.tags.map((tag, index) => (
                          <Chip
                            key={index}
                            label={tag}
                            onDelete={() => {
                              const newTags = [...topicForm.tags];
                              newTags.splice(index, 1);
                              setTopicForm({ ...topicForm, tags: newTags });
                            }}
                            size="small"
                            variant="outlined"
                          />
                        ))}
                      </Stack>
                    )}
                  </Box>

                  {/* Tips Section */}
                  <Paper sx={{ 
                    p: 2, 
                    borderRadius: 2,
                    bgcolor: alpha(theme.palette.info.main, 0.05),
                    border: `1px solid ${alpha(theme.palette.info.main, 0.1)}`,
                  }}>
                    <Stack direction="row" spacing={2} alignItems="flex-start">
                      <IdeaIcon color="info" sx={{ mt: 0.5 }} />
                      <Box>
                        <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                          Tips for a Great Discussion
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          • Be clear and specific in your question<br/>
                          • Provide context and background information<br/>
                          • Use proper formatting and paragraphs<br/>
                          • Add relevant tags to reach the right audience
                        </Typography>
                      </Box>
                    </Stack>
                  </Paper>
                </Stack>
              </form>
            </DialogContent>
            
            <DialogActions sx={{ p: 3, pt: 1 }}>
              <Button
                variant="outlined"
                onClick={() => {
                  setShowNewTopic(false);
                  setTopicForm({ title: "", body: "", tags: [], category: "general" });
                }}
                sx={{ borderRadius: 3, px: 4 }}
              >
                Cancel
              </Button>
              <Button
                variant="contained"
                onClick={handleCreateTopic}
                disabled={!topicForm.body.trim() || !topicForm.title.trim()}
                sx={{ 
                  borderRadius: 3,
                  px: 4,
                  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                }}
              >
                Publish Discussion
              </Button>
            </DialogActions>
          </Dialog>
    </Box>
  );
};

export default ForumPage;