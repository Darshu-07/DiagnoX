import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Avatar,
  Chip,
  Paper,
} from '@mui/material';
import {
  Science,
  MedicalServices,
  Person,
  Psychology,
  Analytics,
  CloudUpload,
  ArrowForward,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Welcome: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  // If user is already authenticated, redirect to dashboard
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const features = [
    {
      icon: <MedicalServices sx={{ fontSize: 40 }} />,
      title: 'AI Diagnostics',
      description: 'Advanced machine learning algorithms for accurate medical diagnosis',
      color: 'primary',
    },
    {
      icon: <Psychology sx={{ fontSize: 40 }} />,
      title: 'Explainable AI',
      description: 'Understand how AI makes diagnostic decisions with transparent explanations',
      color: 'secondary',
    },
    {
      icon: <Analytics sx={{ fontSize: 40 }} />,
      title: 'Health Analytics',
      description: 'Comprehensive health data analysis and trend tracking',
      color: 'success',
    },
    {
      icon: <CloudUpload sx={{ fontSize: 40 }} />,
      title: 'Multi-Modal Data',
      description: 'Fusion of EHR, medical images, and genomic data for holistic insights',
      color: 'info',
    },
  ];

  const userTypes = [
    {
      icon: <Person sx={{ fontSize: 60 }} />,
      title: 'Patients',
      description: 'Access your health records, view AI diagnostics, and track your progress',
      features: ['View diagnostic results', 'Track health trends', 'Access medical history'],
      buttonText: 'Patient Login',
      buttonVariant: 'outlined' as const,
      onClick: () => navigate('/login'),
    },
    {
      icon: <MedicalServices sx={{ fontSize: 60 }} />,
      title: 'Healthcare Professionals',
      description: 'Manage patient data, run AI diagnostics, and access explainable insights',
      features: ['AI-powered diagnostics', 'Patient management', 'Explainable insights'],
      buttonText: 'Doctor Login',
      buttonVariant: 'contained' as const,
      onClick: () => navigate('/login'),
    },
  ];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        pt: 8,
        pb: 8,
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Avatar
            sx={{
              width: 120,
              height: 120,
              bgcolor: 'white',
              mx: 'auto',
              mb: 3,
              boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            }}
          >
            <Science sx={{ fontSize: 60, color: 'primary.main' }} />
          </Avatar>
          <Typography
            variant="h2"
            component="h1"
            gutterBottom
            sx={{
              fontWeight: 'bold',
              color: 'white',
              mb: 2,
            }}
          >
            DiagnoX
          </Typography>
          <Typography
            variant="h5"
            sx={{
              color: 'rgba(255,255,255,0.9)',
              mb: 4,
              maxWidth: 600,
              mx: 'auto',
            }}
          >
            AI-Powered Healthcare Diagnostics Platform
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'rgba(255,255,255,0.8)',
              mb: 6,
              maxWidth: 800,
              mx: 'auto',
            }}
          >
            Revolutionizing healthcare with explainable AI, multi-modal data fusion, and personalized diagnostics
          </Typography>
          
          {/* Action Buttons */}
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/register')}
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: 2,
                textTransform: 'none',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                bgcolor: 'white',
                color: 'primary.main',
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.9)',
                },
              }}
              endIcon={<ArrowForward />}
            >
              Get Started
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => navigate('/login')}
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: 2,
                textTransform: 'none',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                borderColor: 'white',
                color: 'white',
                '&:hover': {
                  borderColor: 'white',
                  bgcolor: 'rgba(255,255,255,0.1)',
                },
              }}
            >
              Sign In
            </Button>
          </Box>
        </Box>

        {/* Features Section */}
        <Box sx={{ mb: 8 }}>
          <Typography
            variant="h4"
            component="h2"
            sx={{
              textAlign: 'center',
              color: 'white',
              mb: 6,
              fontWeight: 'bold',
            }}
          >
            Platform Features
          </Typography>
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    textAlign: 'center',
                    borderRadius: 3,
                    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                    transition: 'transform 0.2s',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                    },
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ mb: 2 }}>
                      <Avatar
                        sx={{
                          width: 80,
                          height: 80,
                          bgcolor: `${feature.color}.light`,
                          mx: 'auto',
                          mb: 2,
                        }}
                      >
                        {feature.icon}
                      </Avatar>
                    </Box>
                    <Typography variant="h6" component="h3" gutterBottom sx={{ fontWeight: 'bold' }}>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* User Types Section */}
        <Box sx={{ mb: 8 }}>
          <Typography
            variant="h4"
            component="h2"
            sx={{
              textAlign: 'center',
              color: 'white',
              mb: 6,
              fontWeight: 'bold',
            }}
          >
            Choose Your Role
          </Typography>
          <Grid container spacing={4}>
            {userTypes.map((userType, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Paper
                  sx={{
                    p: 4,
                    height: '100%',
                    borderRadius: 3,
                    textAlign: 'center',
                    bgcolor: 'rgba(255,255,255,0.95)',
                    backdropFilter: 'blur(10px)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                    transition: 'transform 0.2s',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                    },
                  }}
                >
                  <Box sx={{ mb: 3 }}>
                    <Avatar
                      sx={{
                        width: 100,
                        height: 100,
                        bgcolor: 'primary.light',
                        mx: 'auto',
                        mb: 2,
                      }}
                    >
                      {userType.icon}
                    </Avatar>
                  </Box>
                  <Typography variant="h5" component="h3" gutterBottom sx={{ fontWeight: 'bold' }}>
                    {userType.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                    {userType.description}
                  </Typography>
                  
                  <Box sx={{ mb: 3 }}>
                    {userType.features.map((feature, featureIndex) => (
                      <Chip
                        key={featureIndex}
                        label={feature}
                        size="small"
                        sx={{ m: 0.5 }}
                        variant="outlined"
                      />
                    ))}
                  </Box>
                  
                  <Button
                    variant={userType.buttonVariant}
                    size="large"
                    onClick={userType.onClick}
                    sx={{
                      px: 4,
                      py: 1.5,
                      borderRadius: 2,
                      textTransform: 'none',
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                    }}
                  >
                    {userType.buttonText}
                  </Button>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Footer */}
        <Box sx={{ textAlign: 'center', mt: 8 }}>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
            © 2024 DiagnoX. All rights reserved. | Privacy Policy | Terms of Service
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Welcome;
