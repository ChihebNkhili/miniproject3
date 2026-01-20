import { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  Avatar,
  Button,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  useTheme,
  Chip,
  Paper,
  alpha,
  LinearProgress,
  IconButton,
  Tooltip,
  ToggleButtonGroup,
  ToggleButton,
  Container,
  Badge,
} from "@mui/material";
import {
  LinkedIn,
  Twitter,
  Facebook,
  Star,
  StarBorder,
  Language,
  Email,
  Business,
  Category,
  FilterList,
  Share,
  ArrowForward,
  Groups,
  Public,
  TrendingUp,
  BookmarkBorder,
  Bookmark,
  CheckCircle,
} from "@mui/icons-material";
import api from "../services/api";

const PartnersPage = () => {
  const theme = useTheme();
  const [partners, setPartners] = useState([]);
  const [filteredPartners, setFilteredPartners] = useState([]);
  const [selectedPartner, setSelectedPartner] = useState(null);
  const [filter, setFilter] = useState("all");
  const [industryFilter, setIndustryFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [industries, setIndustries] = useState([]);
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [sortBy, setSortBy] = useState("featured");
  const [bookmarkedPartners, setBookmarkedPartners] = useState(new Set());

  useEffect(() => {
    const fetchPartners = async () => {
      try {
        setLoading(true);
        const { data } = await api.get("/partners");
        setPartners(data);
        setFilteredPartners(data);
        
        // Extract unique industries
        const uniqueIndustries = [...new Set(data.map(p => p.industry).filter(Boolean))];
        setIndustries(uniqueIndustries);
      } catch (err) {
        console.error("Error fetching partners:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPartners();
  }, []);

  useEffect(() => {
    let filtered = [...partners];
    
    // Filter by type
    if (filter !== "all") {
      filtered = filtered.filter(partner => partner.type === filter);
    }
    
    // Filter by industry
    if (industryFilter !== "all") {
      filtered = filtered.filter(partner => partner.industry === industryFilter);
    }
    
    // Filter by featured
    if (featuredOnly) {
      filtered = filtered.filter(partner => partner.featured);
    }
    
    // Sort partners
    if (sortBy === "featured") {
      filtered = filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    } else if (sortBy === "strategic") {
      filtered = filtered.sort((a, b) => (a.type === "Strategic" ? -1 : 1));
    } else if (sortBy === "name") {
      filtered = filtered.sort((a, b) => a.name.localeCompare(b.name));
    }
    
    setFilteredPartners(filtered);
  }, [filter, industryFilter, featuredOnly, sortBy, partners]);

  const getTypeColor = (type) => {
    const colors = {
      Strategic: theme.palette.primary.main,
      Media: theme.palette.secondary.main,
      Sponsor: theme.palette.success.main,
      Technology: theme.palette.info.main,
      Education: theme.palette.warning.main,
    };
    return colors[type] || theme.palette.grey[500];
  };

  const getIndustryIcon = (industry) => {
    const icons = {
      Tech: "💻",
      Education: "🎓",
      NGO: "🤝",
      Finance: "💰",
      Healthcare: "🏥",
      Retail: "🛍️",
      Manufacturing: "🏭",
      Entertainment: "🎬",
    };
    return icons[industry] || "🏢";
  };

  const handleBookmark = (partnerId) => {
    const newBookmarks = new Set(bookmarkedPartners);
    if (newBookmarks.has(partnerId)) {
      newBookmarks.delete(partnerId);
    } else {
      newBookmarks.add(partnerId);
    }
    setBookmarkedPartners(newBookmarks);
  };

  const partnerTypes = ["all", "Strategic", "Media", "Sponsor", "Technology", "Education"];

  if (loading) {
    return (
      <Box sx={{ width: '100%', py: 10 }}>
        <LinearProgress />
        <Typography align="center" sx={{ mt: 2 }}>
          Loading our amazing partners...
        </Typography>
      </Box>
    );
  }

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
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="overline" color="primary.main" fontWeight={800} sx={{ letterSpacing: 2 }}>
              PARTNER ECOSYSTEM
            </Typography>
            <Typography variant="h1" sx={{ 
              fontWeight: 900,
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              lineHeight: 1.1,
              background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 2,
            }}>
              Our Network of Excellence
            </Typography>
            <Typography variant="h5" sx={{ 
              fontWeight: 400,
              color: 'text.secondary',
              maxWidth: 800,
              mx: 'auto',
              mb: 4,
            }}>
              Connecting with industry leaders, media partners, and strategic sponsors to deliver exceptional value.
            </Typography>

            {/* Stats */}
            <Stack direction="row" spacing={4} justifyContent="center" flexWrap="wrap" gap={3}>
              {[
                { value: partners.length, label: 'Total Partners', icon: <Groups /> },
                { value: partners.filter(p => p.featured).length, label: 'Featured', icon: <Star /> },
                { value: industries.length, label: 'Industries', icon: <Category /> },
                { value: partners.filter(p => p.type === "Strategic").length, label: 'Strategic', icon: <TrendingUp /> },
              ].map((stat, index) => (
                <Box key={index} sx={{ textAlign: 'center' }}>
                  <Typography variant="h2" fontWeight={900} sx={{ 
                    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}>
                    {stat.value}
                  </Typography>
                  <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                    <Box sx={{ color: 'primary.main' }}>{stat.icon}</Box>
                    <Typography variant="body2" color="text.secondary">
                      {stat.label}
                    </Typography>
                  </Stack>
                </Box>
              ))}
            </Stack>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ mt: 4 }}>
        {/* Filter & Sort Bar */}
        <Paper sx={{ 
              p: 5, 
              mb: 4,
              borderRadius: 3,
              background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.9)} 0%, ${alpha(theme.palette.background.paper, 0.7)} 100%)`,
              backdropFilter: 'blur(10px)',
              border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
            }}>
          <Grid container spacing={3} alignItems="center">
    <Grid item xs={12} md={4}>
      <Typography variant="h6" fontWeight={700} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <FilterList /> Partner Type
      </Typography>
      <ToggleButtonGroup
        value={filter}
        exclusive
        onChange={(e, value) => value && setFilter(value)}
        size="medium"
        sx={{ flexWrap: 'wrap', gap: 1 }}
      >
        {partnerTypes.map((type) => (
          <ToggleButton key={type} value={type} sx={{ borderRadius: 2 }}>
            {type === 'all' ? 'All Types' : type}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Grid>
    
    <Grid item xs={12} md={8}>
      <Typography variant="h6" fontWeight={700} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Category /> Industry
      </Typography>
      <ToggleButtonGroup
        value={industryFilter}
        exclusive
        onChange={(e, value) => value && setIndustryFilter(value)}
        size="medium"
        sx={{ flexWrap: 'wrap', gap: 1 }}
      >
        <ToggleButton value="all" sx={{ borderRadius: 2 }}>
          All Industries
        </ToggleButton>
        {industries.map(industry => (
          <ToggleButton key={industry} value={industry} sx={{ borderRadius: 2 }}>
            {getIndustryIcon(industry)} {industry}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Grid>
  </Grid>

          {/* Active Filters & Featured Toggle */}
          <Box sx={{ mt: 2, pt: 2, borderTop: `1px solid ${alpha(theme.palette.divider, 0.1)}` }}>
            <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap" gap={2}>
              <Button
                variant={featuredOnly ? "contained" : "outlined"}
                startIcon={featuredOnly ? <Star /> : <StarBorder />}
                onClick={() => setFeaturedOnly(!featuredOnly)}
                size="small"
                sx={{ borderRadius: 2 }}
              >
                {featuredOnly ? "Show All" : "Show Featured Only"}
              </Button>
              
              <Stack direction="row" spacing={1} flexWrap="wrap" gap={1} sx={{ flexGrow: 1 }}>
                {filter !== "all" && (
                  <Chip
                    label={`Type: ${filter}`}
                    onDelete={() => setFilter("all")}
                    size="small"
                    color="primary"
                  />
                )}
                {industryFilter !== "all" && (
                  <Chip
                    label={`Industry: ${industryFilter}`}
                    onDelete={() => setIndustryFilter("all")}
                    size="small"
                    color="secondary"
                  />
                )}
                {featuredOnly && (
                  <Chip
                    label="Featured Only"
                    onDelete={() => setFeaturedOnly(false)}
                    size="small"
                    color="warning"
                  />
                )}
              </Stack>
              
              <Button
                size="small"
                onClick={() => {
                  setFilter("all");
                  setIndustryFilter("all");
                  setFeaturedOnly(false);
                  setSortBy("featured");
                }}
              >
                Clear All
              </Button>
            </Stack>
          </Box>
        </Paper>

        {/* Partners Grid Header */}
        <Typography variant="h5" fontWeight={900} sx={{ mb: 3 }}>
          {filteredPartners.length} Partner{filteredPartners.length !== 1 ? 's' : ''} Available
        </Typography>

        {filteredPartners.length === 0 ? (
          <Paper sx={{ 
            p: 8, 
            textAlign: 'center',
            borderRadius: 3,
            background: `linear-gradient(135deg, ${alpha(theme.palette.background.paper, 0.9)} 0%, ${alpha(theme.palette.background.paper, 0.7)} 100%)`,
            backdropFilter: 'blur(10px)',
            border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
          }}>
            <Business sx={{ fontSize: 60, color: "action.disabled", mb: 2 }} />
            <Typography variant="h5" color="text.secondary" gutterBottom>
              No partners found
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
              Try changing your filters or check back later for new partnerships.
            </Typography>
            <Button 
              variant="outlined" 
              onClick={() => {
                setFilter("all");
                setIndustryFilter("all");
                setFeaturedOnly(false);
              }}
            >
              Clear All Filters
            </Button>
          </Paper>
        ) : (
          <Grid container spacing={3}>
            {filteredPartners.map((partner) => {
              const isBookmarked = bookmarkedPartners.has(partner._id);
              
              return (
                <Grid item xs={12} sm={6} md={4} key={partner._id}>
                  <Card
                    sx={{
                      borderRadius: 3,
                      overflow: 'hidden',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                      position: 'relative',
                      height: '100%',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: `0 20px 40px ${alpha(theme.palette.primary.main, 0.15)}`,
                        '& .partner-image': {
                          transform: 'scale(1.05)',
                        },
                      },
                    }}
                    onClick={() => setSelectedPartner(partner)}
                  >
                    {/* Card Header with Banner */}
                    <Box
                      className="partner-image"
                      sx={{
                        height: 140,
                        background: partner.bannerUrl 
                          ? `linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2)), url(${partner.bannerUrl})`
                          : `linear-gradient(135deg, ${getTypeColor(partner.type)} 0%, ${alpha(getTypeColor(partner.type), 0.7)} 100%)`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        transition: 'transform 0.3s ease',
                        position: 'relative',
                      }}
                    >
                      {/* Bookmark Button */}
                      <IconButton
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBookmark(partner._id);
                        }}
                        sx={{
                          position: 'absolute',
                          top: 12,
                          right: 12,
                          bgcolor: 'rgba(255,255,255,0.9)',
                          '&:hover': { bgcolor: 'white' }
                        }}
                      >
                        {isBookmarked ? (
                          <Bookmark color="primary" />
                        ) : (
                          <BookmarkBorder />
                        )}
                      </IconButton>

                      {/* Featured Badge */}
                      {partner.featured && (
                        <Chip
                          label="FEATURED"
                          icon={<Star sx={{ fontSize: 14 }} />}
                          sx={{
                            position: 'absolute',
                            top: 12,
                            left: 12,
                            bgcolor: theme.palette.warning.main,
                            color: 'white',
                            fontWeight: 700,
                          }}
                          size="small"
                        />
                      )}

                      {/* Partner Logo */}
                      <Avatar
                        src={partner.logoUrl}
                        alt={partner.name}
                        sx={{
                          width: 80,
                          height: 80,
                          border: `4px solid ${theme.palette.background.paper}`,
                          position: 'absolute',
                          bottom: -40,
                          left: 20,
                          bgcolor: theme.palette.background.default,
                        }}
                      />
                    </Box>

                    <CardContent sx={{ pt: 6 }}>
                      <Stack spacing={2}>
                        {/* Title & Type */}
                        <Box>
                          <Typography variant="h6" fontWeight={900} gutterBottom sx={{ 
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                          }}>
                            {partner.name}
                          </Typography>
                          
                          <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" gap={1}>
                            <Chip
                              label={partner.type}
                              size="small"
                              sx={{
                                bgcolor: `${getTypeColor(partner.type)}20`,
                                color: getTypeColor(partner.type),
                                fontWeight: 700,
                              }}
                            />
                            <Chip
                              label={partner.industry}
                              size="small"
                              variant="outlined"
                              icon={<span style={{ fontSize: '0.8rem' }}>{getIndustryIcon(partner.industry)}</span>}
                            />
                          </Stack>
                        </Box>

                        {/* Description */}
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{
                            display: '-webkit-box',
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                            lineHeight: 1.5,
                          }}
                        >
                          {partner.description}
                        </Typography>

                        {/* Social Preview */}
                        {(partner.socialLinks?.linkedin || partner.socialLinks?.twitter || partner.socialLinks?.facebook) && (
                          <Stack direction="row" spacing={1}>
                            {partner.socialLinks.linkedin && (
                              <IconButton 
                                size="small" 
                                color="primary" 
                                sx={{ 
                                  bgcolor: alpha(theme.palette.primary.main, 0.1),
                                  '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.2) }
                                }}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  window.open(partner.socialLinks.linkedin, "_blank");
                                }}
                              >
                                <LinkedIn fontSize="small" />
                              </IconButton>
                            )}
                            {partner.socialLinks.twitter && (
                              <IconButton 
                                size="small" 
                                color="info" 
                                sx={{ 
                                  bgcolor: alpha(theme.palette.info.main, 0.1),
                                  '&:hover': { bgcolor: alpha(theme.palette.info.main, 0.2) }
                                }}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  window.open(partner.socialLinks.twitter, "_blank");
                                }}
                              >
                                <Twitter fontSize="small" />
                              </IconButton>
                            )}
                            {partner.socialLinks.facebook && (
                              <IconButton 
                                size="small" 
                                color="primary" 
                                sx={{ 
                                  bgcolor: alpha(theme.palette.primary.main, 0.1),
                                  '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.2) }
                                }}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  window.open(partner.socialLinks.facebook, "_blank");
                                }}
                              >
                                <Facebook fontSize="small" />
                              </IconButton>
                            )}
                          </Stack>
                        )}

                        {/* View Details Button */}
                        <Button
                          variant="outlined"
                          fullWidth
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedPartner(partner);
                          }}
                          sx={{ borderRadius: 2, mt: 1 }}
                          endIcon={<ArrowForward />}
                        >
                          View Details
                        </Button>
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        )}
      </Container>

      {/* Enhanced Partner Details Dialog */}
      <Dialog
        open={!!selectedPartner}
        onClose={() => setSelectedPartner(null)}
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
        {selectedPartner && (
          <>
            {/* Dialog Banner */}
            <Box
              sx={{
                height: 200,
                background: selectedPartner.bannerUrl 
                  ? `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${selectedPartner.bannerUrl})`
                  : `linear-gradient(135deg, ${getTypeColor(selectedPartner.type)} 0%, ${alpha(getTypeColor(selectedPartner.type), 0.7)} 100%)`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                position: 'relative',
              }}
            >
              <Avatar
                src={selectedPartner.logoUrl}
                alt={selectedPartner.name}
                sx={{
                  width: 100,
                  height: 100,
                  border: `4px solid ${theme.palette.background.paper}`,
                  position: 'absolute',
                  bottom: -50,
                  left: 40,
                }}
              />
              {selectedPartner.featured && (
                <Chip
                  label="FEATURED PARTNER"
                  icon={<Star />}
                  sx={{
                    position: 'absolute',
                    top: 20,
                    right: 20,
                    bgcolor: theme.palette.warning.main,
                    color: 'white',
                    fontWeight: 700,
                    py: 1,
                  }}
                />
              )}
            </Box>

            <DialogTitle sx={{ pb: 2, pt: 8 }}>
              <Stack spacing={2}>
                <Typography variant="h4" fontWeight={900}>
                  {selectedPartner.name}
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap" gap={2}>
                  <Chip
                    label={selectedPartner.type}
                    sx={{
                      bgcolor: `${getTypeColor(selectedPartner.type)}20`,
                      color: getTypeColor(selectedPartner.type),
                      fontWeight: 700,
                    }}
                  />
                  <Chip
                    label={selectedPartner.industry}
                    variant="outlined"
                    icon={<span style={{ fontSize: '0.8rem' }}>{getIndustryIcon(selectedPartner.industry)}</span>}
                  />
                </Stack>
              </Stack>
            </DialogTitle>

            <DialogContent dividers>
              <Grid container spacing={4}>
                <Grid item xs={12} md={8}>
                  <Stack spacing={3}>
                    {/* Description */}
                    <Box>
                      <Typography variant="h6" fontWeight={700} gutterBottom>
                        About {selectedPartner.name}
                      </Typography>
                      <Typography variant="body1" sx={{ lineHeight: 1.8, whiteSpace: 'pre-line' }}>
                        {selectedPartner.description}
                      </Typography>
                    </Box>

                    {/* Partnership Details */}
                    <Grid container spacing={3}>
                      <Grid item xs={6}>
                        <Paper sx={{ 
                          p: 2, 
                          borderRadius: 2,
                          bgcolor: alpha(theme.palette.primary.main, 0.05),
                          border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                        }}>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            <Business sx={{ verticalAlign: 'middle', mr: 1, fontSize: 16 }} />
                            Industry
                          </Typography>
                          <Typography variant="h6" fontWeight={700}>
                            {selectedPartner.industry}
                          </Typography>
                        </Paper>
                      </Grid>
                      <Grid item xs={6}>
                        <Paper sx={{ 
                          p: 2, 
                          borderRadius: 2,
                          bgcolor: alpha(theme.palette.secondary.main, 0.05),
                          border: `1px solid ${alpha(theme.palette.secondary.main, 0.1)}`,
                        }}>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            <Category sx={{ verticalAlign: 'middle', mr: 1, fontSize: 16 }} />
                            Partnership Type
                          </Typography>
                          <Typography variant="h6" fontWeight={700}>
                            {selectedPartner.type}
                          </Typography>
                        </Paper>
                      </Grid>
                    </Grid>
                  </Stack>
                </Grid>
                
                <Grid item xs={12} md={4}>
                  <Stack spacing={2}>
                    {/* Website Button */}
                    {selectedPartner.website && (
                      <Button
                        fullWidth
                        variant="contained"
                        startIcon={<Language />}
                        onClick={() => window.open(selectedPartner.website, "_blank")}
                        sx={{
                          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                          borderRadius: 2,
                          py: 1.5,
                        }}
                      >
                        Visit Website
                      </Button>
                    )}
                    
                    {/* Contact Email */}
                    {selectedPartner.contactEmail && (
                      <Button
                        fullWidth
                        variant="outlined"
                        startIcon={<Email />}
                        onClick={() => window.open(`mailto:${selectedPartner.contactEmail}`, "_blank")}
                        sx={{ borderRadius: 2, py: 1.5 }}
                      >
                        Contact Email
                      </Button>
                    )}
                    
                    {/* Social Links */}
                    {(selectedPartner.socialLinks?.linkedin || selectedPartner.socialLinks?.twitter || selectedPartner.socialLinks?.facebook) && (
                      <Paper sx={{ 
                        p: 2, 
                        borderRadius: 2,
                        bgcolor: alpha(theme.palette.background.default, 0.5),
                      }}>
                        <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                          Follow on Social Media
                        </Typography>
                        <Stack direction="row" spacing={2} justifyContent="center">
                          {selectedPartner.socialLinks.linkedin && (
                            <Tooltip title="LinkedIn">
                              <IconButton 
                                color="primary" 
                                onClick={() => window.open(selectedPartner.socialLinks.linkedin, "_blank")}
                                sx={{ 
                                  bgcolor: alpha(theme.palette.primary.main, 0.1),
                                  '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.2) }
                                }}
                              >
                                <LinkedIn />
                              </IconButton>
                            </Tooltip>
                          )}
                          {selectedPartner.socialLinks.twitter && (
                            <Tooltip title="Twitter">
                              <IconButton 
                                color="info" 
                                onClick={() => window.open(selectedPartner.socialLinks.twitter, "_blank")}
                                sx={{ 
                                  bgcolor: alpha(theme.palette.info.main, 0.1),
                                  '&:hover': { bgcolor: alpha(theme.palette.info.main, 0.2) }
                                }}
                              >
                                <Twitter />
                              </IconButton>
                            </Tooltip>
                          )}
                          {selectedPartner.socialLinks.facebook && (
                            <Tooltip title="Facebook">
                              <IconButton 
                                color="primary" 
                                onClick={() => window.open(selectedPartner.socialLinks.facebook, "_blank")}
                                sx={{ 
                                  bgcolor: alpha(theme.palette.primary.main, 0.1),
                                  '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.2) }
                                }}
                              >
                                <Facebook />
                              </IconButton>
                            </Tooltip>
                          )}
                        </Stack>
                      </Paper>
                    )}
                  </Stack>
                </Grid>
              </Grid>
            </DialogContent>

            <DialogActions sx={{ p: 3, pt: 2 }}>
              <Stack direction="row" spacing={2} width="100%" justifyContent="space-between" alignItems="center">
                <Button
                  variant="outlined"
                  startIcon={<Share />}
                  sx={{ borderRadius: 2 }}
                >
                  Share Partner
                </Button>
                <Button
                  variant="contained"
                  onClick={() => setSelectedPartner(null)}
                  sx={{ 
                    borderRadius: 2,
                    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                  }}
                >
                  Close
                </Button>
              </Stack>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default PartnersPage;