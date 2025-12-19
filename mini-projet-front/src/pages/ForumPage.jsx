import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Grid,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import dayjs from "dayjs";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const ForumPage = () => {
  const { isAuthenticated } = useAuth();
  const [topics, setTopics] = useState([]);
  const [selected, setSelected] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [topicForm, setTopicForm] = useState({ title: "", body: "" });
  const [error, setError] = useState(null);

  const fetchTopics = async () => {
    const { data } = await api.get("/forum/topics");
    setTopics(data);
  };

  useEffect(() => {
    fetchTopics();
  }, []);

  const openTopic = async (topicId) => {
    const { data } = await api.get(`/forum/topics/${topicId}`);
    setSelected(data);
  };

  const handleCreateTopic = async (event) => {
    event.preventDefault();
    try {
      await api.post("/forum/topics", topicForm);
      setTopicForm({ title: "", body: "" });
      fetchTopics();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create topic");
    }
  };

  const handleReply = async () => {
    if (!selected) return;
    try {
      const { data } = await api.post(`/forum/topics/${selected.topic._id}/replies`, { body: replyText });
      setSelected((prev) => ({ ...prev, replies: [...prev.replies, data] }));
      setReplyText("");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to reply");
    }
  };

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={4}>
        <Card>
          <CardContent>
            <Typography variant="h5" sx={{ mb: 2 }}>
              Topics
            </Typography>
            <List>
              {topics.map((topic) => (
                <ListItem key={topic._id} disablePadding>
                  <ListItemButton onClick={() => openTopic(topic._id)}>
                    <ListItemText
                      primary={topic.title}
                      secondary={dayjs(topic.createdAt).format("MMM D, YYYY")}
                    />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>
        {isAuthenticated && (
          <Card sx={{ mt: 3 }}>
            <CardContent component="form" onSubmit={handleCreateTopic}>
              <Typography variant="h6">Start a topic</Typography>
              <TextField
                label="Title"
                fullWidth
                sx={{ mt: 2 }}
                value={topicForm.title}
                onChange={(e) => setTopicForm({ ...topicForm, title: e.target.value })}
              />
              <TextField
                label="Body"
                fullWidth
                multiline
                minRows={3}
                sx={{ mt: 2 }}
                value={topicForm.body}
                onChange={(e) => setTopicForm({ ...topicForm, body: e.target.value })}
              />
              <Button variant="contained" type="submit" sx={{ mt: 2 }}>
                Publish
              </Button>
            </CardContent>
          </Card>
        )}
      </Grid>
      <Grid item xs={12} md={8}>
        {!selected && <Typography>Select a topic to view the discussion.</Typography>}
        {selected && (
          <Card>
            <CardContent>
              <Typography variant="h4">{selected.topic.title}</Typography>
              <Typography color="text.secondary" sx={{ mb: 3 }}>
                {selected.topic.body}
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <Stack spacing={2}>
                {selected.replies.map((reply) => (
                  <Box key={reply._id} sx={{ background: "#f8fafc", p: 2, borderRadius: 2 }}>
                    <Typography variant="subtitle2">
                      {reply.author?.firstName} {reply.author?.lastName}
                    </Typography>
                    <Typography variant="body2">{reply.body}</Typography>
                  </Box>
                ))}
              </Stack>
              {isAuthenticated ? (
                <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
                  <TextField
                    fullWidth
                    label="Write a reply"
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                  />
                  <Button variant="contained" onClick={handleReply} disabled={!replyText}>
                    Reply
                  </Button>
                </Stack>
              ) : (
                <Alert severity="info" sx={{ mt: 2 }}>
                  Sign in to join the conversation.
                </Alert>
              )}
            </CardContent>
          </Card>
        )}
      </Grid>
      {error && (
        <Grid item xs={12}>
          <Alert severity="error">{error}</Alert>
        </Grid>
      )}
    </Grid>
  );
};

export default ForumPage;

