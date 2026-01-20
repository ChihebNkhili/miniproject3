import React, { useEffect, useState } from "react";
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
  useTheme,
  Divider,
  IconButton,
  Link as MuiLink,
  Chip,
  Fade,
  Zoom,
  Grow,
  alpha,
  useMediaQuery,
} from "@mui/material";
import {
  People as PeopleIcon,
  Event as EventIcon,
  EmojiEvents as BadgeIcon,
  Rocket as RocketIcon,
  Chat as ChatIcon,
  Star as StarIcon,
  TrendingUp as TrendingUpIcon,
  Groups as GroupsIcon,
  VolunteerActivism as VolunteerIcon,
  School as SchoolIcon,
  AutoAwesome as SparkleIcon,
  ArrowForward as ArrowForwardIcon,
  Facebook,
  Twitter,
  LinkedIn,
  Instagram,
} from "@mui/icons-material";
import { Link } from "react-router-dom";
import api from "../services/api";

const Feature = ({ icon, title, text, delay = 0 }) => (
  <Grow in timeout={800 + delay}>
    <Card elevation={8} sx={{ 
      borderRadius: 4, 
      height: "100%",
      border: `1px solid ${alpha(useTheme().palette.divider, 0.1)}`,
      transition: 'transform 0.3s, box-shadow 0.3s',
      '&:hover': {
        transform: 'translateY(-8px)',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
      }
    }}>
      <CardContent sx={{ p: 3 }}>
        <Stack spacing={2} alignItems="flex-start">
          <Box sx={{ 
            p: 2, 
            borderRadius: 3,
            background: `linear-gradient(135deg, ${alpha(useTheme().palette.primary.main, 0.1)} 0%, ${alpha(useTheme().palette.secondary.main, 0.1)} 100%)`,
          }}>
            {icon}
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 800, lineHeight: 1.2 }}>
            {title}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {text}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  </Grow>
);

const PartnerCard = ({ partner }) => {
  const theme = useTheme();
  return (
    <Zoom in timeout={600}>
      <Card sx={{ 
        borderRadius: 3, 
        height: '100%',
        transition: 'all 0.3s ease',
        position: 'relative',
        overflow: 'hidden',
        border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
        '&:hover': {
          transform: 'translateY(-5px)',
          boxShadow: theme.shadows[8],
          '& .partner-overlay': {
            opacity: 1,
          }
        }
      }}>
        {partner.featured && (
          <Chip
            icon={<StarIcon />}
            label="Featured"
            color="warning"
            size="small"
            sx={{ position: 'absolute', top: 12, right: 12, zIndex: 2 }}
          />
        )}
        
        <Box sx={{ 
          height: 120,
          background: partner.bannerUrl 
            ? `linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2)), url(${partner.bannerUrl})`
            : `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.2)} 0%, ${alpha(theme.palette.secondary.main, 0.2)} 100%)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <Avatar
            src={partner.logoUrl}
            alt={partner.name}
            sx={{
              width: 80,
              height: 80,
              border: `4px solid ${theme.palette.background.paper}`,
              boxShadow: theme.shadows[3],
            }}
          />
        </Box>
        
        <CardContent sx={{ p: 3 }}>
          <Stack spacing={1}>
            <Typography variant="h6" fontWeight={800} noWrap>
              {partner.name}
            </Typography>
            
            <Chip
              label={partner.industry}
              size="small"
              sx={{
                alignSelf: 'flex-start',
                bgcolor: alpha(theme.palette.primary.main, 0.1),
                color: theme.palette.primary.main,
                fontWeight: 600,
              }}
            />
            
            <Typography variant="body2" color="text.secondary" sx={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              lineHeight: 1.4,
              height: 40,
            }}>
              {partner.description}
            </Typography>
            
            <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
              {partner.socialLinks?.linkedin && (
                <IconButton size="small" sx={{ color: '#0077b5' }}>
                  <LinkedIn fontSize="small" />
                </IconButton>
              )}
              {partner.socialLinks?.twitter && (
                <IconButton size="small" sx={{ color: '#1DA1F2' }}>
                  <Twitter fontSize="small" />
                </IconButton>
              )}
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </Zoom>
  );
};

const LandingPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [featuredPartners, setFeaturedPartners] = useState([]);
  const [stats, setStats] = useState({
    members: 1250,
    events: 480,
    partners: 85,
    projects: 210,
  });

  useEffect(() => {
    const fetchFeaturedPartners = async () => {
      try {
        const { data } = await api.get("/partners");
        const featured = data.filter(partner => partner.featured).slice(0, 6);
        setFeaturedPartners(featured);
      } catch (err) {
        console.error("Error fetching partners:", err);
      }
    };
    fetchFeaturedPartners();
  }, []);

  return (
    <Box sx={{ bgcolor: "background.default", color: "text.primary", overflow: 'hidden' }}>
      {/* Animated Hero Section */}
      <Box
        sx={{
          position: "relative",
          py: { xs: 6, md: 10 },
          background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.08)} 0%, ${alpha(theme.palette.secondary.main, 0.04)} 100%)`,
          overflow: "hidden",
        }}
      >
        {/* Animated background elements */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            pointerEvents: "none",
            "&::before, &::after, & > div": {
              content: '""',
              position: "absolute",
              borderRadius: "50%",
              filter: "blur(40px)",
              opacity: 0.15,
              animation: 'float 20s infinite ease-in-out',
            },
            "&::before": {
              width: 300,
              height: 300,
              background: theme.palette.primary.main,
              top: '-100px',
              left: '-100px',
              animationDelay: '0s',
            },
            "&::after": {
              width: 400,
              height: 400,
              background: theme.palette.secondary.main,
              right: '-150px',
              bottom: '-150px',
              animationDelay: '5s',
            },
            "@keyframes float": {
              "0%, 100%": { transform: "translate(0, 0) rotate(0deg)" },
              "33%": { transform: "translate(30px, -30px) rotate(120deg)" },
              "66%": { transform: "translate(-20px, 20px) rotate(240deg)" },
            },
          }}
        />

        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
          <Grid container spacing={6} alignItems="center">
            {/* Hero Left */}
            <Grid item xs={12} md={6}>
              <Fade in timeout={1000}>
                <Stack spacing={4}>
                  <Stack spacing={2}>
                    <Chip
                      icon={<SparkleIcon />}
                      label="Join Our Growing Family"
                      color="primary"
                      sx={{ 
                        alignSelf: 'flex-start',
                        fontWeight: 700,
                        fontSize: '0.875rem',
                        py: 1,
                      }}
                    />
                    
                    <Typography variant="h1" sx={{ 
                      fontWeight: 900, 
                      lineHeight: 1.1,
                      fontSize: { xs: '2.5rem', md: '3.5rem' },
                      background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}>
                      Build. Connect. Grow. Together.
                    </Typography>

                    <Typography variant="h6" sx={{ 
                      fontWeight: 400, 
                      color: 'text.secondary',
                      lineHeight: 1.6,
                    }}>
                      At UniClub, we're more than just a community—we're a family. Join thousands of students 
                      transforming ideas into reality through mentorship, collaboration, and real-world projects.
                    </Typography>
                  </Stack>

                  {/* Action Buttons */}
                  <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                    <Button
                      component={Link}
                      to="/register"
                      variant="contained"
                      size="large"
                      endIcon={<ArrowForwardIcon />}
                      sx={{
                        py: 1.5,
                        px: 4,
                        borderRadius: 3,
                        background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                        fontWeight: 800,
                        fontSize: '1rem',
                        '&:hover': {
                          transform: 'translateY(-2px)',
                          boxShadow: `0 10px 20px ${alpha(theme.palette.primary.main, 0.3)}`,
                        }
                      }}
                    >
                      Start Your Journey
                    </Button>

                    <Button
                      component={Link}
                      to="/events"
                      variant="outlined"
                      size="large"
                      sx={{ 
                        py: 1.5, 
                        px: 4, 
                        borderRadius: 3,
                        borderWidth: 2,
                        '&:hover': {
                          borderWidth: 2,
                        }
                      }}
                    >
                      Explore Events
                    </Button>
                  </Stack>

                  {/* Live Stats */}
                  <Box sx={{ 
                    display: 'flex', 
                    flexWrap: 'wrap', 
                    gap: 4,
                    pt: 2,
                  }}>
                    {[
                      { value: `${stats.members}+`, label: 'Active Members', icon: <PeopleIcon /> },
                      { value: `${stats.events}+`, label: 'Events Hosted', icon: <EventIcon /> },
                      { value: `${stats.partners}+`, label: 'Trusted Partners', icon: <VolunteerIcon /> },
                      { value: `${stats.projects}+`, label: 'Projects Completed', icon: <TrendingUpIcon /> },
                    ].map((stat, index) => (
                      <Stack key={index} spacing={0.5} sx={{ minWidth: 120 }}>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Box sx={{ 
                            p: 0.5, 
                            borderRadius: 1,
                            bgcolor: alpha(theme.palette.primary.main, 0.1),
                          }}>
                            {React.cloneElement(stat.icon, { 
                              sx: { fontSize: 16, color: theme.palette.primary.main } 
                            })}
                          </Box>
                          <Typography variant="h5" sx={{ fontWeight: 900 }}>
                            {stat.value}
                          </Typography>
                        </Stack>
                        <Typography variant="caption" color="text.secondary">
                          {stat.label}
                        </Typography>
                      </Stack>
                    ))}
                  </Box>
                </Stack>
              </Fade>
            </Grid>
<Grid item xs={12} md={6}>
  <Fade in timeout={1500}>
    <Box
      sx={{
        width: '100%',
        height: { xs: 250, md: 400 },
        borderRadius: 4,
        background: `url('https://res.cloudinary.com/dwujiov3h/image/upload/v1767044588/collaborating_students_j8ak4f.png') center/cover no-repeat`,
        boxShadow: `0 25px 50px -12px ${alpha(theme.palette.primary.main, 0.25)}`,
      }}
    />
  </Fade>
</Grid>
          </Grid>
        </Container>
      </Box>

      {/* Featured Partners Section */}
      {featuredPartners.length > 0 && (
        <Container maxWidth="lg" sx={{ py: 8 }}>
          <Fade in timeout={800}>
            <Stack spacing={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Chip
                  icon={<StarIcon />}
                  label="Trusted By Industry Leaders"
                  color="warning"
                  sx={{ mb: 2 }}
                />
                <Typography variant="h2" sx={{ fontWeight: 900, mb: 2 }}>
                  Our Featured Partners
                </Typography>
                <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto' }}>
                  We collaborate with industry leaders to bring you the best opportunities, 
                  mentorship, and real-world experiences.
                </Typography>
              </Box>

              <Grid container spacing={3}>
                {featuredPartners.map((partner, index) => (
                  <Grid item xs={12} sm={6} md={4} key={partner._id}>
                    <PartnerCard partner={partner} />
                  </Grid>
                ))}
              </Grid>

              <Box sx={{ textAlign: 'center', pt: 2 }}>
                <Button
                  component={Link}
                  to="/partners"
                  variant="outlined"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{ borderRadius: 3 }}
                >
                  View All Partners
                </Button>
              </Box>
            </Stack>
          </Fade>
        </Container>
      )}

      {/* Value Proposition Section */}
      <Box sx={{ 
        py: 8,
        background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.02)} 0%, ${alpha(theme.palette.secondary.main, 0.02)} 100%)`,
      }}>
        <Container maxWidth="lg">
          <Stack spacing={6}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h2" sx={{ fontWeight: 900, mb: 2 }}>
                Why Choose UniClub?
              </Typography>
              <Typography variant="h6" color="text.secondary">
                We're building more than a community—we're building a family that supports your growth.
              </Typography>
            </Box>

            <Grid container spacing={4}>
              {[
                {
                  icon: <GroupsIcon sx={{ fontSize: 32, color: theme.palette.primary.main }} />,
                  title: "Tight-Knit Community",
                  text: "Join a supportive family where everyone knows your name. Build meaningful connections that last beyond graduation.",
                },
                {
                  icon: <RocketIcon sx={{ fontSize: 32, color: theme.palette.secondary.main }} />,
                  title: "Real-World Projects",
                  text: "Work on actual projects with our partners. Gain experience that matters and build an impressive portfolio.",
                },
                {
                  icon: <SchoolIcon sx={{ fontSize: 32, color: theme.palette.success.main }} />,
                  title: "Expert Mentorship",
                  text: "Learn from industry professionals and senior members. Get personalized guidance for your career journey.",
                },
                {
                  icon: <BadgeIcon sx={{ fontSize: 32, color: theme.palette.warning.main }} />,
                  title: "Recognition & Growth",
                  text: "Earn badges, certificates, and leadership opportunities. Get recognized for your contributions and growth.",
                },
                {
                  icon: <EventIcon sx={{ fontSize: 32, color: theme.palette.info.main }} />,
                  title: "Exclusive Events",
                  text: "Access workshops, hackathons, and networking events with industry leaders and recruiters.",
                },
                {
                  icon: <VolunteerIcon sx={{ fontSize: 32, color: theme.palette.error.main }} />,
                  title: "Give Back",
                  text: "As you grow, help others grow too. Mentor new members and contribute to our community's success.",
                },
              ].map((feature, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Feature {...feature} delay={index * 100} />
                </Grid>
              ))}
            </Grid>
          </Stack>
        </Container>
      </Box>

      {/* Testimonial Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Fade in timeout={1000}>
          <Card sx={{ 
            borderRadius: 4,
            p: 3,
            background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.05)} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 100%)`,
            border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
          }}>
            <CardContent>
              <Grid container spacing={4} alignItems="center">
                <Grid item xs={12} md={3}>
                  <Stack alignItems="center" spacing={2}>
                    <Avatar 
                      src="https://i.pravatar.cc/120?img=32" 
                      sx={{ width: 120, height: 120, border: `4px solid ${theme.palette.background.paper}` }}
                    />
                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="subtitle1" fontWeight={800}>
                        Alex Chen
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Co-founder at TechNova
                      </Typography>
                    </Box>
                  </Stack>
                </Grid>
                <Grid item xs={12} md={9}>
                  <Typography variant="h5" sx={{ 
                    fontWeight: 400, 
                    fontStyle: 'italic',
                    lineHeight: 1.6,
                    color: 'text.primary',
                    position: 'relative',
                    pl: 4,
                    '&::before': {
                      content: '"\\201C"',
                      fontSize: '4rem',
                      color: theme.palette.primary.main,
                      position: 'absolute',
                      left: 0,
                      top: -20,
                      opacity: 0.3,
                    }
                  }}>
                    "UniClub transformed my university experience. From attending my first workshop to 
                    leading projects with our partners, I found mentors, friends, and opportunities that 
                    directly led to my dream job. This isn't just a club—it's a launchpad."
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Fade>
      </Container>

      {/* Final CTA */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box
          sx={{
            borderRadius: 4,
            p: { xs: 4, md: 6 },
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
            color: 'white',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'url("https://www.transparenttextures.com/patterns/cubes.png")',
              opacity: 0.1,
            }
          }}
        >
          <Stack spacing={4} alignItems="center" position="relative" zIndex={1}>
            <Typography variant="h2" sx={{ fontWeight: 900 }}>
              Ready to Join Our Family?
            </Typography>
            
            <Typography variant="h6" sx={{ opacity: 0.95, maxWidth: 700 }}>
              Don't just participate—belong to a community that invests in your success. 
              Your journey starts here.
            </Typography>
            
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <Button
                component={Link}
                to="/register"
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  bgcolor: 'white',
                  color: theme.palette.primary.main,
                  fontWeight: 800,
                  py: 1.5,
                  px: 4,
                  borderRadius: 3,
                  '&:hover': {
                    bgcolor: 'white',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 10px 20px rgba(0,0,0,0.2)',
                  }
                }}
              >
                Join Now — It's Free
              </Button>
              
              <Button
                component={Link}
                to="/contact"
                variant="outlined"
                size="large"
                sx={{
                  borderColor: 'white',
                  color: 'white',
                  py: 1.5,
                  px: 4,
                  borderRadius: 3,
                  '&:hover': {
                    borderColor: 'white',
                    bgcolor: 'rgba(255,255,255,0.1)',
                  }
                }}
              >
                Schedule a Tour
              </Button>
            </Stack>
            
            <Typography variant="caption" sx={{ opacity: 0.8, mt: 2 }}>
              Over 1,200 members and growing every day
            </Typography>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export default LandingPage;