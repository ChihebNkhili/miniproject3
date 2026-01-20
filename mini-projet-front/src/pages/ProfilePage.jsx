import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Grid,
  Stack,
  Typography,
  Avatar,
  Button,
  Card,
  CardContent,
  Divider,
  IconButton,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  LinearProgress,
  Tooltip,
  Chip,
  Paper,
  Badge,
  InputAdornment,
  Tabs,
  Tab,
  CardMedia,
} from "@mui/material";
import {
  CameraAlt as CameraAltIcon,
  Save as SaveIcon,
  Lock as LockIcon,
  Close as CloseIcon,
  Forum as ForumIcon,
  ThumbUp as ThumbUpIcon,
  ThumbUpOutlined as ThumbUpOutlinedIcon,
  Comment as CommentIcon,
  Person as PersonIcon,
  Search as SearchIcon,
  Send as SendIcon,
  ArrowBack as ArrowBackIcon,
  Info as InfoIcon,
  Event as EventIcon,
  EmojiEvents as BadgeIcon,
  Edit as EditIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  CalendarMonth as CalendarIcon,
  LocationOn as LocationIcon,
  Shield as ShieldIcon,
  Paid as PaidIcon,
  Group as GroupIcon
} from "@mui/icons-material";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { styled } from "@mui/material/styles";

dayjs.extend(relativeTime);

// Styled Components
const TopicCard = styled(Card)(({ theme }) => ({
  background: `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${theme.palette.grey[50]} 100%)`,
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: 12,
  transition: "all 0.3s ease",
  cursor: "pointer",
  "&:hover": {
    transform: "translateY(-4px)",
    boxShadow: theme.shadows[8],
    borderColor: theme.palette.primary.main,
    background: `linear-gradient(135deg, ${theme.palette.primary.light}08, ${theme.palette.primary.main}05)`,
  },
}));

const UserReplyBubble = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: 16,
  backgroundColor: theme.palette.success.light,
  border: `1px solid ${theme.palette.success.main}`,
  color: theme.palette.success.contrastText,
  position: "relative",
  "&:before": {
    content: '""',
    position: "absolute",
    right: -8,
    top: 16,
    width: 0,
    height: 0,
    borderTop: "8px solid transparent",
    borderBottom: "8px solid transparent",
    borderLeft: `8px solid ${theme.palette.success.main}`,
  }
}));

const OtherReplyBubble = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: 16,
  backgroundColor: theme.palette.primary.light,
  border: `1px solid ${theme.palette.primary.main}`,
  color: theme.palette.primary.contrastText,
  position: "relative",
  "&:before": {
    content: '""',
    position: "absolute",
    left: -8,
    top: 16,
    width: 0,
    height: 0,
    borderTop: "8px solid transparent",
    borderBottom: "8px transparent",
    borderRight: `8px solid ${theme.palette.primary.main}`,
  }
}));

export default function ProfilePage() {
  const { username } = useParams();
  const navigate = useNavigate();
  const { auth, user: currentUser, setAuth } = useAuth();

  // Profile data
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Topics
  const [topics, setTopics] = useState([]);
  const [topicsLoading, setTopicsLoading] = useState(false);
  const [topicsError, setTopicsError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Topic dialog
  const [selected, setSelected] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [loadingReplies, setLoadingReplies] = useState(false);

  // Edit profile
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState(null);
  const [uploadError, setUploadError] = useState(null);

  // Edit about/interests
  const [editMode, setEditMode] = useState(false);
  const [editedProfile, setEditedProfile] = useState({
    about: "",
    interests: []
  });
  const [editLoading, setEditLoading] = useState(false);

  // Password dialog
  const [pwdDialogOpen, setPwdDialogOpen] = useState(false);
  const [pwdState, setPwdState] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [pwdLoading, setPwdLoading] = useState(false);
  const [pwdError, setPwdError] = useState(null);
  const [pwdSuccess, setPwdSuccess] = useState(null);

  // Activity/Events
  const [events, setEvents] = useState([]);
  const [eventsLoading, setEventsLoading] = useState(false);

  // Tabs
  const [activeTab, setActiveTab] = useState(0);

  const isOwnProfile = !username || (currentUser && (username === currentUser.username || username === currentUser._id));

  // Fetch profile data
  useEffect(() => {
    let isMounted = true;

    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = isOwnProfile
          ? await api.get("/users/me")
          : await api.get(`/users/profile/${username}`);

        if (isMounted) {
          const profileData = res.data;
          setProfile(profileData);
          setAvatarPreview(profileData.profileImage || "");
          setEditedProfile({
            about: profileData.about || "",
            interests: profileData.interests || []
          });
          
          // Fetch topics for this user
          fetchUserTopics(profileData._id);
          
          // Fetch events if own profile
          if (isOwnProfile) {
            fetchUserEvents();
          }
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.status === 404
              ? "Profile not found"
              : "Failed to load profile"
          );
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchProfile();

    return () => {
      isMounted = false;
    };
  }, [username, isOwnProfile, currentUser]);

  // Fetch user's topics
  const fetchUserTopics = async (userId) => {
    setTopicsLoading(true);
    setTopicsError(null);
    try {
      const endpoint = isOwnProfile ? "/users/me/topics" : `/users/${userId}/topics`;
      const res = await api.get(endpoint);
      setTopics(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Failed to fetch user topics", err);
      setTopicsError(err.response?.data?.message || err.message || "Failed to load topics");
    } finally {
      setTopicsLoading(false);
    }
  };

  // Fetch user's events
  const fetchUserEvents = async () => {
    setEventsLoading(true);
    try {
      const res = await api.get("/users/me/activity");
      setEvents(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Failed to fetch user events", err);
    } finally {
      setEventsLoading(false);
    }
  };

  // Open topic with replies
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

  // Handle reply to topic
  const handleReply = async () => {
    if (!replyText.trim() || !selected) return;
    try {
      const { data } = await api.post(`/forum/${selected.topic._id}/reply`, { body: replyText });
      
      const newReply = {
        ...data,
        author: {
          _id: currentUser._id,
          firstName: currentUser.firstName,
          lastName: currentUser.lastName,
          profileImage: currentUser.profileImage
        }
      };
      
      setSelected(prev => ({
        ...prev,
        replies: [...prev.replies, newReply]
      }));
      
      setReplyText("");
      
      // Refresh topics
      if (profile?._id) {
        fetchUserTopics(profile._id);
      }
    } catch (err) {
      console.error("Error replying to topic:", err);
      setError(err.response?.data?.message || "Unable to reply");
    }
  };

  // Handle like topic
  const handleLikeTopic = async (topicId, e) => {
    if (e) e.stopPropagation();
    if (!auth?.token) {
      setError("Please sign in to like topics");
      return;
    }
    
    try {
      const { data } = await api.post(`/forum/${topicId}/like`);
      
      // Update topics list
      setTopics(prev => prev.map(topic => {
        if (topic._id === topicId) {
          return {
            ...topic,
            likes: data.liked 
              ? [...(topic.likes || []), currentUser._id]
              : (topic.likes || []).filter(id => id.toString() !== currentUser._id.toString()),
            likesCount: data.likesCount
          };
        }
        return topic;
      }));
      
      // Update selected topic if open
      if (selected && selected.topic._id === topicId) {
        setSelected(prev => ({
          ...prev,
          topic: {
            ...prev.topic,
            likes: data.liked 
              ? [...(prev.topic.likes || []), currentUser._id]
              : (prev.topic.likes || []).filter(id => id.toString() !== currentUser._id.toString()),
            likesCount: data.likesCount
          }
        }));
      }
    } catch (err) {
      console.error("Failed to like topic:", err);
      setError(err.response?.data?.message || "Failed to like topic");
    }
  };

  // Avatar handlers
  const handlePickAvatar = (e) => {
    setMessage(null);
    setUploadError(null);

    const f = e.target.files?.[0];
    if (!f) return;

    if (!f.type.startsWith("image/")) {
      setUploadError("Please choose an image file.");
      return;
    }
    if (f.size > 5 * 1024 * 1024) {
      setUploadError("Image must be smaller than 5MB.");
      return;
    }

    setAvatarFile(f);
    const url = URL.createObjectURL(f);
    setAvatarPreview(url);
  };

  const handleUploadAvatar = async () => {
    if (!avatarFile || !isOwnProfile) return;
    setUploading(true);
    setMessage(null);
    setUploadError(null);

    try {
      const fd = new FormData();
      fd.append("avatar", avatarFile);

      const token = auth?.token || localStorage.getItem("token");
      const res = await api.patch("/users/me", fd, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: token ? `Bearer ${token}` : undefined,
        },
      });

      const updatedUser = res.data.user || res.data;
      if (updatedUser) {
        const currentToken = auth?.token || localStorage.getItem("token");
        if (currentToken) {
          localStorage.setItem("token", currentToken);
          api.defaults.headers.common.Authorization = `Bearer ${currentToken}`;
        }
        localStorage.setItem("user", JSON.stringify(updatedUser));
        setAuth({ token: currentToken, user: updatedUser });

        setMessage("Profile picture updated.");
        setAvatarFile(null);
        setProfile(updatedUser);
      } else {
        setMessage("Profile updated. Refresh to see changes.");
      }
    } catch (err) {
      console.error(err);
      setUploadError(err.response?.data?.message || err.message || "Failed to upload avatar");
    } finally {
      setUploading(false);
    }
  };

  const handleDiscardAvatar = () => {
    setAvatarFile(null);
    setAvatarPreview(profile?.profileImage || "");
    setMessage(null);
    setUploadError(null);
  };

  // Handle save profile changes
  const handleSaveProfile = async () => {
    if (!isOwnProfile) return;
    
    setEditLoading(true);
    try {
      const token = auth?.token || localStorage.getItem("token");
      const res = await api.patch("/users/me", editedProfile, {
        headers: {
          Authorization: token ? `Bearer ${token}` : undefined,
        },
      });

      const updatedUser = res.data.user || res.data;
      if (updatedUser) {
        localStorage.setItem("user", JSON.stringify(updatedUser));
        setAuth({ token: auth.token, user: updatedUser });
        setProfile(updatedUser);
        setMessage("Profile updated successfully!");
        setEditMode(false);
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || err.message || "Failed to update profile");
    } finally {
      setEditLoading(false);
    }
  };

  // Password handlers
  const openPwdDialog = () => {
    setPwdDialogOpen(true);
    setPwdState({ currentPassword: "", newPassword: "", confirmPassword: "" });
    setPwdError(null);
    setPwdSuccess(null);
  };

  const closePwdDialog = () => {
    setPwdDialogOpen(false);
  };

  const handleChangePwdField = (key) => (e) => {
    setPwdState((s) => ({ ...s, [key]: e.target.value }));
    setPwdError(null);
    setPwdSuccess(null);
  };

  const handleSubmitPassword = async () => {
    setPwdError(null);
    setPwdSuccess(null);

    if (!pwdState.currentPassword || !pwdState.newPassword || !pwdState.confirmPassword) {
      setPwdError("All fields are required.");
      return;
    }
    if (pwdState.newPassword !== pwdState.confirmPassword) {
      setPwdError("New password and confirmation do not match.");
      return;
    }
    if (pwdState.newPassword.length < 8) {
      setPwdError("New password must be at least 8 characters.");
      return;
    }

    setPwdLoading(true);
    try {
      const token = auth?.token || localStorage.getItem("token");
      const res = await api.post(
        "/users/me/password",
        {
          currentPassword: pwdState.currentPassword,
          newPassword: pwdState.newPassword,
        },
        {
          headers: { Authorization: token ? `Bearer ${token}` : undefined },
        }
      );

      setPwdSuccess(res.data?.message || "Password changed successfully.");
      setPwdState({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setTimeout(() => setPwdDialogOpen(false), 1200);
    } catch (err) {
      console.error(err);
      setPwdError(err.response?.data?.message || err.message || "Failed to change password");
    } finally {
      setPwdLoading(false);
    }
  };
 //role display
 const getRoleDisplay = (profile) => {
  if (!profile) {
    return {
      label: "Member",
      color: "text.secondary",
      icon: <PersonIcon fontSize="small" />,
    };
  }

  if (profile.role === "admin") {
    return {
      label: "President",
      color: "#d4af37",
      emoji: "👑",
    };
  }

  if (profile.role === "moderator") {
    if (profile.principalPole === "treasurer") {
      return {
        label: "Treasurer",
        color: "success.main",
        icon: <PaidIcon fontSize="small" />,
      };
    }
    if (profile.principalPole === "Human Resources") {
      return {
        label: "Human Ressources",
        color: "orange",
        icon: <GroupIcon fontSize="small" />,
      };
    }

    return {
      label: profile.principalPole
        ? `Chair ${profile.principalPole}`
        : "Chair",
      color: "info.main",
      icon: <ShieldIcon fontSize="small" />,
    };
  }

  return {
    label: "Member",
    color: "text.secondary",
    icon: <PersonIcon fontSize="small" />,
  };
};



  // Filter topics by search query
  const filteredTopics = topics.filter(topic => {
    return topic.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
           topic.body?.toLowerCase().includes(searchQuery.toLowerCase()) ||
           topic.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
  });

  if (loading) {
    return (
      <Box sx={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  if (!profile) {
    return (
      <Box sx={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Typography>Profile not found</Typography>
      </Box>
    );
  }
const roleDisplay = getRoleDisplay(profile);
  return (
    <Box sx={{ py: { xs: 4, md: 6 }, bgcolor: "background.default" }}>
      <Container maxWidth="lg">
        {/* Profile Header */}
        <Card sx={{ borderRadius: 3, mb: 4 }}>
          <CardContent>
            <Grid container spacing={4}>
              <Grid item xs={12} md={4}>
                <Stack alignItems="center" spacing={2}>
                  <Box sx={{ position: "relative" }}>
                    <Avatar
                      src={avatarPreview}
                      sx={{
                        width: 150,
                        height: 150,
                        boxShadow: 6,
                        border: "4px solid",
                        borderColor: "background.paper",
                      }}
                    />
                    {isOwnProfile && (
                      <>
                        <input
                          id="avatar-input"
                          type="file"
                          accept="image/*"
                          onChange={handlePickAvatar}
                          style={{ display: "none" }}
                        />
                        <Tooltip title="Change profile picture">
                          <IconButton
                            color="primary"
                            component="label"
                            htmlFor="avatar-input"
                            sx={{
                              position: "absolute",
                              right: 0,
                              bottom: 0,
                              bgcolor: "background.paper",
                              boxShadow: 2,
                            }}
                          >
                            <CameraAltIcon />
                          </IconButton>
                        </Tooltip>
                      </>
                    )}
                  </Box>

                  <Box textAlign="center">
                    <Typography variant="h4" sx={{ fontWeight: 800 }}>
                      {profile.firstName} {profile.lastName}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      @{profile.username || profile.email?.split('@')[0]}
                    </Typography>
                   <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        color: roleDisplay.color,
                        fontWeight: 600,
                      }}
                    >
                      <Box sx={{ lineHeight: 1 }}>
                        {roleDisplay.icon || roleDisplay.emoji}
                      </Box>
                      <Typography
                        component="span"
                        sx={{ fontWeight: 700, fontSize: 16 }}
                      >
                        {roleDisplay.label}
                      </Typography>
                    </Box>

                  </Box>

                  {isOwnProfile && (
                    <Stack spacing={1} sx={{ width: "100%" }}>
                      {message && <Alert severity="success" sx={{ width: "100%" }}>{message}</Alert>}
                      {uploadError && <Alert severity="error" sx={{ width: "100%" }}>{uploadError}</Alert>}

                      <Stack direction="row" spacing={1}>
                        <Button
                          fullWidth
                          variant="contained"
                          startIcon={<SaveIcon />}
                          onClick={handleUploadAvatar}
                          disabled={!avatarFile || uploading}
                        >
                          {uploading ? <CircularProgress size={20} color="inherit" /> : "Save Photo"}
                        </Button>

                        <Button
                          fullWidth
                          variant="outlined"
                          onClick={handleDiscardAvatar}
                          disabled={!avatarFile || uploading}
                        >
                          Discard
                        </Button>
                      </Stack>

                      <Button
                        fullWidth
                        variant="text"
                        startIcon={<LockIcon />}
                        onClick={openPwdDialog}
                      >
                        Change password
                      </Button>
                    </Stack>
                  )}
                </Stack>
              </Grid>

              <Grid item xs={12} md={8}>
                {/* Tabs */}
                <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
                  <Tabs value={activeTab} onChange={(e, newValue) => setActiveTab(newValue)}>
                    <Tab label="Profile Info" />
                    <Tab label="Discussions" />
                    <Tab label="Badges" />
                    <Tab label="Activity" />
                  </Tabs>
                </Box>

                {/* Tab Content */}
                {activeTab === 0 && (
                  <Stack spacing={3}>
                    <Box>
                      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                        <Typography variant="h6" sx={{ fontWeight: 800 }}>
                          Profile Information
                        </Typography>
                        {isOwnProfile && !editMode && (
                          <Button
                            startIcon={<EditIcon />}
                            onClick={() => setEditMode(true)}
                            size="small"
                          >
                            Edit Profile
                          </Button>
                        )}
                      </Stack>

                      <Grid container spacing={2}>
                        {/* Contact info - only show to own profile */}
                        {isOwnProfile && (
                          <>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="subtitle2" sx={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1 }}>
                                <EmailIcon fontSize="small" />
                                Email
                              </Typography>
                              <Typography variant="body1">
                                {profile.email}
                              </Typography>
                            </Grid>

                            {profile.phone && (
                              <Grid item xs={12} sm={6}>
                                <Typography variant="subtitle2" sx={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1 }}>
                                  <PhoneIcon fontSize="small" />
                                  Phone
                                </Typography>
                                <Typography variant="body1">
                                  {profile.phone}
                                </Typography>
                              </Grid>
                            )}
                          </>
                        )}

                        {/* About section - editable for own profile */}
                        <Grid item xs={12}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                            About
                          </Typography>
                          {editMode ? (
                            <TextField
                              fullWidth
                              multiline
                              rows={4}
                              value={editedProfile.about}
                              onChange={(e) => setEditedProfile({...editedProfile, about: e.target.value})}
                              placeholder="Tell us about yourself..."
                            />
                          ) : (
                            <Typography variant="body1" color="text.secondary" sx={{ whiteSpace: 'pre-wrap' }}>
                              {profile.about || "No bio yet."}
                            </Typography>
                          )}
                        </Grid>

                        {/* Interests - editable for own profile */}
                        <Grid item xs={12}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                            Interests
                          </Typography>
                          {editMode ? (
                            <TextField
                              fullWidth
                              value={editedProfile.interests.join(', ')}
                              onChange={(e) => setEditedProfile({
                                ...editedProfile, 
                                interests: e.target.value.split(',').map(i => i.trim()).filter(i => i)
                              })}
                              placeholder="Add interests separated by commas..."
                              helperText="Separate interests with commas"
                            />
                          ) : profile.interests?.length > 0 ? (
                            <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                              {profile.interests.map((interest, index) => (
                                <Chip key={index} label={interest} size="small" />
                              ))}
                            </Stack>
                          ) : (
                            <Typography variant="body1" color="text.secondary">
                              No interests added yet.
                            </Typography>
                          )}
                        </Grid>

                        {/* Edit mode actions */}
                        {editMode && (
                          <Grid item xs={12}>
                            <Stack direction="row" spacing={2} justifyContent="flex-end">
                              <Button onClick={() => {
                                setEditMode(false);
                                setEditedProfile({
                                  about: profile.about || "",
                                  interests: profile.interests || []
                                });
                              }}>
                                Cancel
                              </Button>
                              <Button
                                variant="contained"
                                onClick={handleSaveProfile}
                                disabled={editLoading}
                                startIcon={editLoading ? <CircularProgress size={20} /> : <SaveIcon />}
                              >
                                Save Changes
                              </Button>
                            </Stack>
                          </Grid>
                        )}

                        {/* Stats - always visible */}
                        <Grid item xs={12} sm={4}>
                          <Paper elevation={0} sx={{ p: 2, textAlign: 'center', borderRadius: 2, bgcolor: 'primary.light' }}>
                            <EventIcon color="primary" />
                            <Typography variant="h6" sx={{ fontWeight: 800 }}>
                              {profile.stats?.eventsAttended ?? 0}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Events Attended
                            </Typography>
                          </Paper>
                        </Grid>

                        <Grid item xs={12} sm={4}>
                          <Paper elevation={0} sx={{ p: 2, textAlign: 'center', borderRadius: 2, bgcolor: 'secondary.light' }}>
                            <ForumIcon color="secondary" />
                            <Typography variant="h6" sx={{ fontWeight: 800 }}>
                              {profile.stats?.postsCreated ?? 0}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Posts Created
                            </Typography>
                          </Paper>
                        </Grid>

                        <Grid item xs={12} sm={4}>
                          <Paper elevation={0} sx={{ p: 2, textAlign: 'center', borderRadius: 2, bgcolor: 'warning.light' }}>
                            <BadgeIcon color="warning" />
                            <Typography variant="h6" sx={{ fontWeight: 800 }}>
                              {Array.isArray(profile.badges) ? profile.badges.length : 0}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Badges Earned
                            </Typography>
                          </Paper>
                        </Grid>
                      </Grid>
                    </Box>
                  </Stack>
                )}

                {activeTab === 1 && (
                  <Stack spacing={3}>
                    {/* Search Box */}
                    <Paper elevation={0} sx={{ borderRadius: 2, p: 2 }}>
                      <TextField
                        fullWidth
                        placeholder={`Search ${isOwnProfile ? 'your' : `${profile.firstName}'s`} topics...`}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <SearchIcon />
                            </InputAdornment>
                          ),
                          sx: { borderRadius: 1 }
                        }}
                      />
                    </Paper>

                    {/* Topics Header */}
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <ForumIcon color="primary" />
                        <Typography variant="h6" fontWeight="bold">
                          {isOwnProfile ? 'Your Discussions' : `${profile.firstName}'s Discussions`}
                        </Typography>
                      </Stack>
                      <Typography variant="body2" color="text.secondary">
                        {filteredTopics.length} {filteredTopics.length === 1 ? 'topic' : 'topics'} found
                      </Typography>
                    </Stack>

                    {/* Topics List */}
                    {topicsLoading ? (
                      <Box sx={{ display: "flex", justifyContent: "center", py: 3 }}>
                        <CircularProgress />
                      </Box>
                    ) : topicsError ? (
                      <Alert severity="error">{topicsError}</Alert>
                    ) : filteredTopics.length === 0 ? (
                      <Paper sx={{ p: 8, textAlign: "center", borderRadius: 2 }}>
                        <ForumIcon sx={{ fontSize: 60, color: "action.disabled", mb: 2 }} />
                        <Typography variant="h6" color="text.secondary" gutterBottom>
                          No discussions found
                        </Typography>
                        <Typography color="text.secondary" sx={{ mb: 3 }}>
                          {searchQuery ? "Try a different search term" : `${isOwnProfile ? "You haven't" : `${profile.firstName} hasn't`} started any discussions yet!`}
                        </Typography>
                        {isOwnProfile && (
                          <Button
                            variant="contained"
                            component={Link}
                            to="/forum"
                            startIcon={<ForumIcon />}
                          >
                            Go to Forum
                          </Button>
                        )}
                      </Paper>
                    ) : (
                      <Stack spacing={2}>
                        {filteredTopics.map((topic) => {
                          const hasLiked = topic.likes?.includes(currentUser?._id);
                          
                          return (
                            <TopicCard
                              key={topic._id}
                              onClick={() => openTopic(topic._id)}
                              sx={{
                                borderColor: selected?.topic?._id === topic._id ? "primary.main" : "divider",
                                borderWidth: selected?.topic?._id === topic._id ? 2 : 1,
                              }}
                            >
                              <CardContent>
                                <Stack spacing={2}>
                                  {/* Title and Stats Row */}
                                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                                    <Box sx={{ flex: 1, mr: 2 }}>
                                      <Typography variant="h6" fontWeight="bold" gutterBottom>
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
                                            mb: 1,
                                          }}
                                        >
                                          {topic.body}
                                        </Typography>
                                      )}
                                    </Box>
                                    
                                    {/* Stats */}
                                    <Stack direction="row" spacing={1} alignItems="center">
                                      <Tooltip title="Replies">
                                        <Badge 
                                          badgeContent={topic.repliesCount || 0} 
                                          color="primary"
                                          sx={{ 
                                            '& .MuiBadge-badge': { 
                                              fontSize: 10,
                                              height: 20,
                                              minWidth: 20,
                                            }
                                          }}
                                        >
                                          <CommentIcon color="action" />
                                        </Badge>
                                      </Tooltip>
                                      
                                      <Tooltip title="Likes">
                                        <Badge 
                                          badgeContent={topic.likesCount || topic.likes?.length || 0}
                                          color="secondary"
                                          sx={{ 
                                            '& .MuiBadge-badge': { 
                                              fontSize: 10,
                                              height: 20,
                                              minWidth: 20,
                                            }
                                          }}
                                        >
                                          <IconButton 
                                            size="small"
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              handleLikeTopic(topic._id);
                                            }}
                                            color={hasLiked ? "primary" : "default"}
                                            sx={{ p: 0.5 }}
                                            disabled={!auth?.token}
                                          >
                                            {hasLiked ? 
                                              <ThumbUpIcon fontSize="small" /> : 
                                              <ThumbUpOutlinedIcon fontSize="small" />
                                            }
                                          </IconButton>
                                        </Badge>
                                      </Tooltip>
                                    </Stack>
                                  </Stack>
                                  
                                  {/* Author and Tags Row */}
                                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                                    <Stack direction="row" spacing={1.5} alignItems="center">
                                      <Avatar
                                        src={profile.profileImage}
                                        sx={{ width: 32, height: 32 }}
                                      >
                                        {!profile.profileImage && 
                                          <PersonIcon fontSize="small" />
                                        }
                                      </Avatar>
                                      <Box>
                                        <Typography variant="body2" fontWeight="medium">
                                          {profile.firstName} {profile.lastName}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                          {dayjs(topic.createdAt).fromNow()}
                                        </Typography>
                                      </Box>
                                    </Stack>
                                    
                                    <Stack direction="row" spacing={0.5}>
                                      {topic.tags?.slice(0, 2).map((tag) => (
                                        <Chip
                                          key={tag}
                                          label={tag}
                                          size="small"
                                          variant="outlined"
                                        />
                                      ))}
                                      {topic.tags && topic.tags.length > 2 && (
                                        <Chip
                                          label={`+${topic.tags.length - 2}`}
                                          size="small"
                                          variant="outlined"
                                        />
                                      )}
                                    </Stack>
                                  </Stack>
                                </Stack>
                              </CardContent>
                            </TopicCard>
                          );
                        })}
                      </Stack>
                    )}
                  </Stack>
                )}

                {activeTab === 2 && (
                  <Box>
                    <Typography variant="h6" gutterBottom>Badges Earned</Typography>
                    {profile.badges && profile.badges.length > 0 ? (
                      <Grid container spacing={2}>
                        {profile.badges.map((badge, index) => (
                          <Grid item xs={6} sm={4} key={index}>
                            <Card sx={{ textAlign: 'center', borderRadius: 2 }}>
                              <CardContent>
                                <BadgeIcon color="warning" sx={{ fontSize: 40, mb: 1 }} />
                                <Typography variant="body2" fontWeight="bold">{badge.name}</Typography>
                                <Typography variant="caption" color="text.secondary">{badge.description}</Typography>
                              </CardContent>
                            </Card>
                          </Grid>
                        ))}
                      </Grid>
                    ) : (
                      <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 2 }}>
                        <BadgeIcon sx={{ fontSize: 60, color: "action.disabled", mb: 2 }} />
                        <Typography color="text.secondary">
                          No badges yet. Participate in the community to earn badges!
                        </Typography>
                      </Paper>
                    )}
                  </Box>
                )}

                {activeTab === 3 && (
                  <Box>
                    <Typography variant="h6" gutterBottom>Recent Activity</Typography>
                    {isOwnProfile ? (
                      eventsLoading ? (
                        <Box sx={{ display: "flex", justifyContent: "center", py: 3 }}>
                          <CircularProgress />
                        </Box>
                      ) : events.length > 0 ? (
                        <Stack spacing={2}>
                          {events.map((event, index) => (
                            <Card key={index} sx={{ borderRadius: 2 }}>
                              <CardContent>
                                <Stack direction="row" spacing={2} alignItems="flex-start">
                                  <CalendarIcon color="primary" />
                                  <Box sx={{ flex: 1 }}>
                                    <Typography variant="subtitle1" fontWeight="bold">
                                      {event.title}
                                    </Typography>
                                    <Stack direction="row" spacing={2} alignItems="center" mt={1}>
                                      <Typography variant="caption" color="text.secondary">
                                        <CalendarIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                                        {dayjs(event.date).format('MMM D, YYYY')}
                                      </Typography>
                                      {event.location && (
                                        <Typography variant="caption" color="text.secondary">
                                          <LocationIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                                          {event.location}
                                        </Typography>
                                      )}
                                    </Stack>
                                  </Box>
                                </Stack>
                              </CardContent>
                            </Card>
                          ))}
                        </Stack>
                      ) : (
                        <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 2 }}>
                          <EventIcon sx={{ fontSize: 60, color: "action.disabled", mb: 2 }} />
                          <Typography color="text.secondary">
                            No recent activity. Join events to see your activity here!
                          </Typography>
                        </Paper>
                      )
                    ) : (
                      <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 2 }}>
                        <EventIcon sx={{ fontSize: 60, color: "action.disabled", mb: 2 }} />
                        <Typography color="text.secondary">
                          Activity is private. Only visible to the profile owner.
                        </Typography>
                      </Paper>
                    )}
                  </Box>
                )}
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Container>

      {/* Selected Topic Dialog */}
      <Dialog
        open={!!selected}
        onClose={() => setSelected(null)}
        maxWidth="md"
        fullWidth
        fullScreen={window.innerWidth < 900}
        PaperProps={{
          sx: { 
            borderRadius: { xs: 0, sm: 3 },
            maxHeight: '90vh'
          }
        }}
      >
        {selected && (
          <>
            <DialogTitle sx={{ pb: 2 }}>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Stack direction="row" alignItems="center" spacing={1} sx={{ flex: 1, mr: 2 }}>
                  <IconButton onClick={() => setSelected(null)} size="small">
                    <ArrowBackIcon />
                  </IconButton>
                  <Typography variant="h5" component="div" noWrap sx={{ flex: 1 }}>
                    {selected.topic.title}
                  </Typography>
                </Stack>
                <IconButton onClick={() => setSelected(null)} size="small">
                  <CloseIcon />
                </IconButton>
              </Stack>
            </DialogTitle>
            
            <DialogContent dividers sx={{ pt: 3 }}>
              <Stack spacing={3}>
                {/* Topic Content */}
                <Box>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
                    <Avatar
                      src={selected.topic.author?.profileImage || profile.profileImage}
                      sx={{ width: 48, height: 48 }}
                    />
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="subtitle1" fontWeight="medium">
                        {selected.topic.author?.firstName || profile.firstName} {selected.topic.author?.lastName || profile.lastName}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Started {dayjs(selected.topic.createdAt).fromNow()}
                      </Typography>
                    </Box>
                    <Tooltip title="Likes">
                        <Stack direction="row" alignItems="center" spacing={0.5}>
                          <IconButton 
                            size="small"
                            onClick={() => handleLikeTopic(selected.topic._id)}
                            color={selected.topic.likes?.includes(currentUser?._id) ? "primary" : "default"}
                            disabled={!auth?.token}
                          >
                            {selected.topic.likes?.includes(currentUser?._id) ? 
                              <ThumbUpIcon /> : 
                              <ThumbUpOutlinedIcon />
                            }
                          </IconButton>
                          <Typography variant="body2" fontWeight="medium">
                            {selected.topic.likesCount || selected.topic.likes?.length || 0}
                          </Typography>
                        </Stack>
                      </Tooltip>
                  </Stack>
                  
                  <Paper elevation={0} sx={{ p: 3, bgcolor: 'grey.50', borderRadius: 2 }}>
                    <Typography variant="body1" sx={{ lineHeight: 1.7 }}>
                      {selected.topic.body}
                    </Typography>
                  </Paper>
                </Box>

                <Divider />

                {/* Replies Section */}
                <Box>
                  <Typography variant="h6" fontWeight="bold" sx={{ mb: 3 }}>
                    {selected.replies.length} {selected.replies.length === 1 ? 'Reply' : 'Replies'}
                  </Typography>

                  {loadingReplies ? (
                    <LinearProgress />
                  ) : selected.replies.length === 0 ? (
                    <Box sx={{ py: 4, textAlign: "center" }}>
                      <CommentIcon sx={{ fontSize: 40, color: "action.disabled", mb: 1 }} />
                      <Typography color="text.secondary">
                        No replies yet
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Be the first to respond to this discussion
                      </Typography>
                    </Box>
                  ) : (
                    <Stack spacing={3}>
                      {selected.replies.map((reply) => {
                        const isCurrentUser = reply.author?._id === currentUser?._id;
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
                                sx={{ width: 40, height: 40 }}
                              />
                              <Box sx={{ maxWidth: "85%" }}>
                                <Stack
                                  direction={isCurrentUser ? "row-reverse" : "row"}
                                  spacing={1}
                                  alignItems="center"
                                  sx={{ mb: 1 }}
                                >
                                  <Typography variant="subtitle2" fontWeight="bold">
                                    {isCurrentUser ? 'You' : `${reply.author?.firstName} ${reply.author?.lastName}`}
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
{auth?.token ? (
  <Box sx={{ mt: 3 }}>
    <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
      Add your reply
    </Typography>
    <Stack spacing={2}>
      <TextField
        fullWidth
        multiline
        minRows={3}
        placeholder="Share your thoughts..."
        value={replyText}
        onChange={(e) => setReplyText(e.target.value)}
        InputProps={{
          sx: { borderRadius: 1 }
        }}
      />
      <Stack direction="row" justifyContent="flex-end">
        <Button
          variant="contained"
          endIcon={<SendIcon />}
          onClick={handleReply}
          disabled={!replyText.trim()}
          sx={{ px: 4 }}
        >
          Post Reply
        </Button>
      </Stack>
    </Stack>
  </Box>
) : (
  <Alert severity="info" sx={{ borderRadius: 2 }}>
    <Typography>
      <strong>Want to join the conversation?</strong> Sign in to share your thoughts and reply to this discussion.
    </Typography>
  </Alert>
)}
              </Stack>
            </DialogContent>
          </>
        )}
      </Dialog>

      {/* Change password dialog */}
      {isOwnProfile && (
        <Dialog open={pwdDialogOpen} onClose={closePwdDialog} maxWidth="sm" fullWidth>
          <DialogTitle>
            Change Password
            <IconButton
              aria-label="close"
              onClick={closePwdDialog}
              sx={{ position: "absolute", right: 8, top: 8 }}
            >
              <CloseIcon />
            </IconButton>
          </DialogTitle>

          <DialogContent dividers>
            {pwdError && <Alert severity="error" sx={{ mb: 2 }}>{pwdError}</Alert>}
            {pwdSuccess && <Alert severity="success" sx={{ mb: 2 }}>{pwdSuccess}</Alert>}

            <Stack spacing={2}>
              <TextField
                label="Current password"
                type="password"
                value={pwdState.currentPassword}
                onChange={(e) => handleChangePwdField("currentPassword")(e)}
                fullWidth
                autoFocus
              />

              <TextField
                label="New password"
                type="password"
                value={pwdState.newPassword}
                onChange={(e) => handleChangePwdField("newPassword")(e)}
                fullWidth
              />

              <Box>
                <LinearProgress
                  variant="determinate"
                  value={((() => {
                    const p = pwdState.newPassword;
                    if (!p) return 0;
                    let score = 0;
                    if (p.length >= 8) score++;
                    if (/[a-z]/.test(p)) score++;
                    if (/[A-Z]/.test(p)) score++;
                    if (/\d/.test(p)) score++;
                    if (/[^A-Za-z0-9]/.test(p)) score++;
                    return (score / 5) * 100;
                  })())}
                  sx={{ height: 8, borderRadius: 2 }}
                />
                <Typography variant="caption" color="text.secondary">
                  {(() => {
                    const p = pwdState.newPassword;
                    if (!p) return "Very weak";
                    let score = 0;
                    if (p.length >= 8) score++;
                    if (/[a-z]/.test(p)) score++;
                    if (/[A-Z]/.test(p)) score++;
                    if (/\d/.test(p)) score++;
                    if (/[^A-Za-z0-9]/.test(p)) score++;
                    if (score === 5) return "Very strong";
                    if (score === 4) return "Strong";
                    if (score === 3) return "Good";
                    if (score === 2) return "Weak";
                    return "Very weak";
                  })()}
                </Typography>
              </Box>

              <TextField
                label="Confirm new password"
                type="password"
                value={pwdState.confirmPassword}
                onChange={(e) => handleChangePwdField("confirmPassword")(e)}
                fullWidth
              />
            </Stack>
          </DialogContent>

          <DialogActions sx={{ px: 3, py: 2 }}>
            <Button onClick={closePwdDialog} disabled={pwdLoading}>Cancel</Button>
            <Button
              variant="contained"
              onClick={handleSubmitPassword}
              disabled={pwdLoading}
              startIcon={pwdLoading ? <CircularProgress size={18} color="inherit" /> : <LockIcon />}
            >
              {pwdLoading ? "Saving..." : "Change Password"}
            </Button>
          </DialogActions>
        </Dialog>
      )}
    </Box>
  );
}