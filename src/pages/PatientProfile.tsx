import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  Divider,
  Button,
} from '@mui/material';
import {
  Person,
  MedicalServices,
  History,
  TrendingUp,
  CheckCircle,
  Warning,
  CalendarToday,
  LocationOn,
  Phone,
  Email,
  Science,
  Dna,
  Image,
  Description,
} from '@mui/icons-material';

const PatientProfile: React.FC = () => {
  const patientData = {
    basicInfo: {
      name: 'John Doe',
      age: 45,
      gender: 'Male',
      id: 'P-001',
      email: 'john.doe@email.com',
      phone: '+1 (555) 123-4567',
      address: '123 Medical Center Dr, Healthcare City, HC 12345',
      bloodType: 'O+',
      height: '175 cm',
      weight: '85 kg',
      bmi: 27.8,
    },
    medicalHistory: [
      {
        date: '2024-01-15',
        diagnosis: 'Type 2 Diabetes',
        severity: 'Moderate',
        status: 'Active',
        treatment: 'Metformin 500mg BID',
      },
      {
        date: '2023-08-22',
        diagnosis: 'Hypertension',
        severity: 'Mild',
        status: 'Controlled',
        treatment: 'Lisinopril 10mg daily',
      },
      {
        date: '2022-11-10',
        diagnosis: 'Hyperlipidemia',
        severity: 'Mild',
        status: 'Controlled',
        treatment: 'Atorvastatin 20mg daily',
      },
    ],
    aiInsights: {
      riskScore: 78,
      predictedConditions: ['Cardiovascular Disease', 'Diabetic Retinopathy'],
      geneticRisk: 'High',
      lifestyleFactors: ['Sedentary', 'Poor Diet', 'Stress'],
      recommendations: [
        'Increase physical activity to 150 minutes/week',
        'Adopt Mediterranean diet',
        'Regular blood glucose monitoring',
        'Annual eye examination',
        'Cardiovascular risk assessment',
      ],
    },
    dataSources: {
      ehr: {
        status: 'Complete',
        lastUpdated: '2024-01-20',
        records: 45,
      },
      imaging: {
        status: 'Partial',
        lastUpdated: '2024-01-18',
        records: 12,
      },
      genomic: {
        status: 'Complete',
        lastUpdated: '2024-01-15',
        records: 1,
      },
    },
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
          Patient Profile
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Comprehensive patient information with AI-powered insights and personalized recommendations
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Basic Information */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Avatar sx={{ width: 80, height: 80, bgcolor: 'primary.main', mr: 2 }}>
                  <Person sx={{ fontSize: 40 }} />
                </Avatar>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                    {patientData.basicInfo.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Patient ID: {patientData.basicInfo.id}
                  </Typography>
                  <Chip label="Active Patient" color="success" size="small" />
                </Box>
              </Box>

              <Divider sx={{ my: 2 }} />

              <List dense>
                <ListItem>
                  <ListItemIcon>
                    <CalendarToday fontSize="small" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Age"
                    secondary={`${patientData.basicInfo.age} years old`}
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <Person fontSize="small" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Gender"
                    secondary={patientData.basicInfo.gender}
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <MedicalServices fontSize="small" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Blood Type"
                    secondary={patientData.basicInfo.bloodType}
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <TrendingUp fontSize="small" />
                  </ListItemIcon>
                  <ListItemText
                    primary="BMI"
                    secondary={`${patientData.basicInfo.bmi} (${patientData.basicInfo.height}, ${patientData.basicInfo.weight})`}
                  />
                </ListItem>
              </List>

              <Divider sx={{ my: 2 }} />

              <Typography variant="subtitle2" gutterBottom>
                Contact Information
              </Typography>
              <List dense>
                <ListItem>
                  <ListItemIcon>
                    <Email fontSize="small" />
                  </ListItemIcon>
                  <ListItemText primary={patientData.basicInfo.email} />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <Phone fontSize="small" />
                  </ListItemIcon>
                  <ListItemText primary={patientData.basicInfo.phone} />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <LocationOn fontSize="small" />
                  </ListItemIcon>
                  <ListItemText primary={patientData.basicInfo.address} />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Medical History Timeline */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Medical History Timeline
              </Typography>
              <Timeline>
                {patientData.medicalHistory.map((record, index) => (
                  <TimelineItem key={index}>
                    <TimelineSeparator>
                      <TimelineDot color={record.status === 'Active' ? 'error' : 'success'} />
                      {index < patientData.medicalHistory.length - 1 && <TimelineConnector />}
                    </TimelineSeparator>
                    <TimelineContent>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                          {record.diagnosis}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {record.date} • {record.severity} severity
                        </Typography>
                        <Box sx={{ mt: 1 }}>
                          <Chip
                            label={record.status}
                            size="small"
                            color={record.status === 'Active' ? 'error' : 'success'}
                            variant="outlined"
                            sx={{ mr: 1 }}
                          />
                          <Chip
                            label={record.treatment}
                            size="small"
                            variant="outlined"
                          />
                        </Box>
                      </Box>
                    </TimelineContent>
                  </TimelineItem>
                ))}
              </Timeline>
            </CardContent>
          </Card>
        </Grid>

        {/* AI Insights */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                AI-Powered Insights
              </Typography>
              
              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Overall Risk Score
                </Typography>
                <Typography variant="h3" color="error" sx={{ fontWeight: 'bold' }}>
                  {patientData.aiInsights.riskScore}%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  High risk category
                </Typography>
              </Box>

              <Typography variant="subtitle2" gutterBottom>
                Predicted Conditions
              </Typography>
              <Box sx={{ mb: 2 }}>
                {patientData.aiInsights.predictedConditions.map((condition, index) => (
                  <Chip
                    key={index}
                    label={condition}
                    color="warning"
                    variant="outlined"
                    sx={{ mr: 1, mb: 1 }}
                  />
                ))}
              </Box>

              <Typography variant="subtitle2" gutterBottom>
                Genetic Risk
              </Typography>
              <Chip
                label={patientData.aiInsights.geneticRisk}
                color="error"
                sx={{ mb: 2 }}
              />

              <Typography variant="subtitle2" gutterBottom>
                Lifestyle Factors
              </Typography>
              <Box sx={{ mb: 2 }}>
                {patientData.aiInsights.lifestyleFactors.map((factor, index) => (
                  <Chip
                    key={index}
                    label={factor}
                    size="small"
                    variant="outlined"
                    sx={{ mr: 1, mb: 1 }}
                  />
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Data Sources */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Data Sources Status
              </Typography>
              
              <List>
                <ListItem>
                  <ListItemIcon>
                    <Description color="primary" />
                  </ListItemIcon>
                  <ListItemText
                    primary="EHR Data"
                    secondary={`${patientData.dataSources.ehr.records} records • Last updated: ${patientData.dataSources.ehr.lastUpdated}`}
                  />
                  <Chip
                    label={patientData.dataSources.ehr.status}
                    color="success"
                    size="small"
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <Image color="secondary" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Medical Images"
                    secondary={`${patientData.dataSources.imaging.records} records • Last updated: ${patientData.dataSources.imaging.lastUpdated}`}
                  />
                  <Chip
                    label={patientData.dataSources.imaging.status}
                    color="warning"
                    size="small"
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <Dna color="success" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Genomic Data"
                    secondary={`${patientData.dataSources.genomic.records} records • Last updated: ${patientData.dataSources.genomic.lastUpdated}`}
                  />
                  <Chip
                    label={patientData.dataSources.genomic.status}
                    color="success"
                    size="small"
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Recommendations */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Personalized Recommendations
              </Typography>
              <Grid container spacing={2}>
                {patientData.aiInsights.recommendations.map((recommendation, index) => (
                  <Grid item xs={12} md={6} key={index}>
                    <Box sx={{ display: 'flex', alignItems: 'center', p: 2, border: '1px solid', borderColor: 'grey.200', borderRadius: 1 }}>
                      <CheckCircle color="primary" sx={{ mr: 2 }} />
                      <Typography variant="body2">
                        {recommendation}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
              <Box sx={{ mt: 3, textAlign: 'center' }}>
                <Button variant="contained" startIcon={<Science />}>
                  Generate New AI Analysis
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default PatientProfile;
