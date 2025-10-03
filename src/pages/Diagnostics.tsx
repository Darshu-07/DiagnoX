import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  Button,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Avatar,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Alert,
  Rating,
  Divider,
} from '@mui/material';
import {
  MedicalServices,
  Psychology,
  TrendingUp,
  CheckCircle,
  Warning,
  Error,
  ExpandMore,
  Science,
  Dna,
  Image,
  Description,
  Timeline,
  LocalHospital,
  Medication,
} from '@mui/icons-material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const Diagnostics: React.FC = () => {
  const [selectedPatient, setSelectedPatient] = useState('patient-1');

  const diagnosticResults = {
    'patient-1': {
      patientInfo: {
        name: 'John Doe',
        age: 45,
        gender: 'Male',
        id: 'P-001',
      },
      diagnosis: {
        primary: 'Type 2 Diabetes',
        confidence: 94.2,
        secondary: ['Hypertension', 'Obesity'],
        riskFactors: ['Family History', 'Sedentary Lifestyle', 'Poor Diet'],
      },
      modalities: {
        ehr: { confidence: 92, insights: ['Elevated HbA1c', 'High blood pressure readings'] },
        imaging: { confidence: 88, insights: ['Retinal changes', 'Cardiac enlargement'] },
        genomic: { confidence: 96, insights: ['TCF7L2 variant', 'KCNJ11 mutation'] },
      },
      treatment: {
        recommendations: [
          'Metformin 500mg twice daily',
          'Lifestyle modification program',
          'Regular blood glucose monitoring',
          'Cardiovascular risk assessment',
        ],
        priority: 'High',
        followUp: '3 months',
      },
      explainability: {
        shapValues: [
          { feature: 'HbA1c Level', importance: 0.35 },
          { feature: 'Genetic Risk Score', importance: 0.28 },
          { feature: 'BMI', importance: 0.22 },
          { feature: 'Blood Pressure', importance: 0.15 },
        ],
        limeExplanation: 'The model identified elevated HbA1c levels and genetic markers as the primary indicators for diabetes diagnosis.',
      },
    },
  };

  const patient = diagnosticResults[selectedPatient as keyof typeof diagnosticResults];

  const modalityData = [
    { modality: 'EHR Data', confidence: patient.modalities.ehr.confidence, color: '#1976d2' },
    { modality: 'Medical Images', confidence: patient.modalities.imaging.confidence, color: '#dc004e' },
    { modality: 'Genomics', confidence: patient.modalities.genomic.confidence, color: '#2e7d32' },
  ];

  const riskAssessmentData = [
    { factor: 'Genetic Risk', score: 85 },
    { factor: 'Lifestyle Risk', score: 72 },
    { factor: 'Environmental Risk', score: 45 },
    { factor: 'Clinical Risk', score: 78 },
    { factor: 'Age Risk', score: 60 },
  ];

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
          AI Diagnostic Results
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Multi-modal AI analysis with explainable insights and personalized treatment recommendations
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Patient Information */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Patient Information
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
                  <MedicalServices />
                </Avatar>
                <Box>
                  <Typography variant="h6">{patient.patientInfo.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    ID: {patient.patientInfo.id} | {patient.patientInfo.age} years, {patient.patientInfo.gender}
                  </Typography>
                </Box>
              </Box>
              
              <Typography variant="subtitle2" gutterBottom>
                Primary Diagnosis
              </Typography>
              <Alert severity="warning" sx={{ mb: 2 }}>
                <Typography variant="h6">{patient.diagnosis.primary}</Typography>
                <Typography variant="body2">
                  Confidence: {patient.diagnosis.confidence}%
                </Typography>
              </Alert>

              <Typography variant="subtitle2" gutterBottom>
                Secondary Conditions
              </Typography>
              <Box sx={{ mb: 2 }}>
                {patient.diagnosis.secondary.map((condition, index) => (
                  <Chip
                    key={index}
                    label={condition}
                    size="small"
                    variant="outlined"
                    sx={{ mr: 1, mb: 1 }}
                  />
                ))}
              </Box>

              <Typography variant="subtitle2" gutterBottom>
                Risk Factors
              </Typography>
              <Box>
                {patient.diagnosis.riskFactors.map((factor, index) => (
                  <Chip
                    key={index}
                    label={factor}
                    size="small"
                    color="error"
                    variant="outlined"
                    sx={{ mr: 1, mb: 1 }}
                  />
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Diagnostic Confidence */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Multi-Modal Diagnostic Confidence
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={modalityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="modality" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="confidence" fill="#1976d2" />
                </BarChart>
              </ResponsiveContainer>
              
              <Grid container spacing={2} sx={{ mt: 2 }}>
                {Object.entries(patient.modalities).map(([key, value]) => (
                  <Grid item xs={12} md={4} key={key}>
                    <Card variant="outlined">
                      <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                          {key === 'ehr' && <Description color="primary" />}
                          {key === 'imaging' && <Image color="secondary" />}
                          {key === 'genomic' && <Dna color="success" />}
                          <Typography variant="subtitle2" sx={{ ml: 1 }}>
                            {key.toUpperCase()} Analysis
                          </Typography>
                        </Box>
                        <Typography variant="h4" color="primary" sx={{ fontWeight: 'bold' }}>
                          {value.confidence}%
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Confidence Score
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Treatment Recommendations */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Treatment Recommendations
              </Typography>
              <Alert severity="error" sx={{ mb: 2 }}>
                <Typography variant="subtitle2">Priority: {patient.treatment.priority}</Typography>
                <Typography variant="body2">Follow-up: {patient.treatment.followUp}</Typography>
              </Alert>
              
              <List>
                {patient.treatment.recommendations.map((recommendation, index) => (
                  <ListItem key={index}>
                    <ListItemIcon>
                      <Medication color="primary" />
                    </ListItemIcon>
                    <ListItemText primary={recommendation} />
                  </ListItem>
                ))}
              </List>
              
              <Button
                variant="contained"
                startIcon={<LocalHospital />}
                fullWidth
                sx={{ mt: 2 }}
              >
                Generate Treatment Plan
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Risk Assessment */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Risk Assessment
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={riskAssessmentData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="factor" />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} />
                  <Radar
                    name="Risk Score"
                    dataKey="score"
                    stroke="#1976d2"
                    fill="#1976d2"
                    fillOpacity={0.3}
                  />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Explainability */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                AI Explainability & Insights
              </Typography>
              
              <Accordion defaultExpanded>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography variant="subtitle1">SHAP Feature Importance</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container spacing={2}>
                    {patient.explainability.shapValues.map((feature, index) => (
                      <Grid item xs={12} md={6} key={index}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                          <Typography variant="body2" sx={{ flexGrow: 1 }}>
                            {feature.feature}
                          </Typography>
                          <Typography variant="body2" color="primary" sx={{ fontWeight: 'bold' }}>
                            {feature.importance.toFixed(2)}
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={feature.importance * 100}
                          sx={{ height: 8, borderRadius: 4 }}
                        />
                      </Grid>
                    ))}
                  </Grid>
                </AccordionDetails>
              </Accordion>

              <Accordion>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography variant="subtitle1">LIME Explanation</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Alert severity="info">
                    <Typography variant="body2">
                      {patient.explainability.limeExplanation}
                    </Typography>
                  </Alert>
                </AccordionDetails>
              </Accordion>

              <Accordion>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography variant="subtitle1">Clinical Insights by Modality</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container spacing={2}>
                    {Object.entries(patient.modalities).map(([key, value]) => (
                      <Grid item xs={12} md={4} key={key}>
                        <Card variant="outlined">
                          <CardContent>
                            <Typography variant="subtitle2" gutterBottom>
                              {key.toUpperCase()} Insights
                            </Typography>
                            <List dense>
                              {value.insights.map((insight, index) => (
                                <ListItem key={index} sx={{ px: 0 }}>
                                  <ListItemIcon sx={{ minWidth: 32 }}>
                                    <CheckCircle color="success" fontSize="small" />
                                  </ListItemIcon>
                                  <ListItemText primary={insight} />
                                </ListItem>
                              ))}
                            </List>
                          </CardContent>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                </AccordionDetails>
              </Accordion>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Diagnostics;
