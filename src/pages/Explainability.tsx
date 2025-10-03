import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Tabs,
  Tab,
  Button,
  Chip,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Alert,
} from '@mui/material';
import {
  Psychology,
  TrendingUp,
  CheckCircle,
  Warning,
  ExpandMore,
  Science,
  Visibility,
  Analytics,
  Lightbulb,
} from '@mui/icons-material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ScatterChart, Scatter, LineChart, Line } from 'recharts';

const Explainability: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const shapData = [
    { feature: 'HbA1c Level', importance: 0.35, direction: 'positive' },
    { feature: 'Genetic Risk Score', importance: 0.28, direction: 'positive' },
    { feature: 'BMI', importance: 0.22, direction: 'positive' },
    { feature: 'Blood Pressure', importance: 0.15, direction: 'positive' },
    { feature: 'Age', importance: 0.12, direction: 'positive' },
    { feature: 'Exercise Frequency', importance: -0.08, direction: 'negative' },
    { feature: 'Diet Quality', importance: -0.05, direction: 'negative' },
  ];

  const limeData = [
    { feature: 'HbA1c > 6.5%', weight: 0.8 },
    { feature: 'Family History', weight: 0.6 },
    { feature: 'BMI > 30', weight: 0.5 },
    { feature: 'Systolic BP > 140', weight: 0.4 },
    { feature: 'Age > 40', weight: 0.3 },
  ];

  const modelPerformance = [
    { metric: 'Accuracy', value: 94.2, target: 95 },
    { metric: 'Precision', value: 92.8, target: 90 },
    { metric: 'Recall', value: 91.5, target: 90 },
    { metric: 'F1-Score', value: 92.1, target: 90 },
    { metric: 'AUC-ROC', value: 96.7, target: 95 },
  ];

  const featureInteractions = [
    { feature1: 'HbA1c', feature2: 'Genetic Risk', correlation: 0.75 },
    { feature1: 'BMI', feature2: 'Blood Pressure', correlation: 0.68 },
    { feature1: 'Age', feature2: 'Exercise', correlation: -0.45 },
    { feature1: 'Diet', feature2: 'BMI', correlation: -0.52 },
  ];

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
          AI Model Explainability
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Transparent AI decision-making with SHAP and LIME explanations for clinical trust and validation
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Model Performance Overview */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Model Performance Metrics
              </Typography>
              <Grid container spacing={2}>
                {modelPerformance.map((metric, index) => (
                  <Grid item xs={12} sm={6} md={2.4} key={index}>
                    <Box sx={{ textAlign: 'center', p: 2, border: '1px solid', borderColor: 'grey.200', borderRadius: 1 }}>
                      <Typography variant="h4" color="primary" sx={{ fontWeight: 'bold' }}>
                        {metric.value}%
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {metric.metric}
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={(metric.value / metric.target) * 100}
                        sx={{ mt: 1, height: 6, borderRadius: 3 }}
                        color={metric.value >= metric.target ? 'success' : 'warning'}
                      />
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* SHAP Analysis */}
        <Grid item xs={12} lg={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                SHAP Feature Importance
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                SHapley Additive exPlanations show the contribution of each feature to the model's prediction
              </Typography>
              
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={shapData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" domain={[-0.1, 0.4]} />
                  <YAxis dataKey="feature" type="category" width={120} />
                  <Tooltip />
                  <Bar
                    dataKey="importance"
                    fill={(entry) => entry.direction === 'positive' ? '#1976d2' : '#dc004e'}
                  />
                </BarChart>
              </ResponsiveContainer>

              <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Key Insights:
                </Typography>
                <List dense>
                  <ListItem>
                    <ListItemIcon>
                      <CheckCircle color="success" fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="HbA1c level is the strongest predictor of diabetes diagnosis" />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <CheckCircle color="success" fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Genetic factors contribute significantly to risk assessment" />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <CheckCircle color="success" fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Lifestyle factors (exercise, diet) have protective effects" />
                  </ListItem>
                </List>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* LIME Analysis */}
        <Grid item xs={12} lg={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                LIME Local Explanations
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Local Interpretable Model-agnostic Explanations for individual predictions
              </Typography>
              
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={limeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="feature" angle={-45} textAnchor="end" height={80} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="weight" fill="#2e7d32" />
                </BarChart>
              </ResponsiveContainer>

              <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Local Prediction Factors:
                </Typography>
                <List dense>
                  {limeData.map((item, index) => (
                    <ListItem key={index}>
                      <ListItemIcon>
                        <Warning color="warning" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText
                        primary={item.feature}
                        secondary={`Weight: ${item.weight.toFixed(2)}`}
                      />
                    </ListItem>
                  ))}
                </List>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Feature Interactions */}
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Feature Interactions & Correlations
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Understanding how different features interact and influence each other
              </Typography>
              
              <Grid container spacing={2}>
                {featureInteractions.map((interaction, index) => (
                  <Grid item xs={12} sm={6} key={index}>
                    <Box sx={{ p: 2, border: '1px solid', borderColor: 'grey.200', borderRadius: 1 }}>
                      <Typography variant="subtitle2" gutterBottom>
                        {interaction.feature1} ↔ {interaction.feature2}
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={Math.abs(interaction.correlation) * 100}
                        sx={{ height: 8, borderRadius: 4 }}
                        color={interaction.correlation > 0 ? 'primary' : 'secondary'}
                      />
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                        Correlation: {interaction.correlation.toFixed(2)}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Model Confidence */}
        <Grid item xs={12} lg={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Model Confidence Analysis
              </Typography>
              
              <Box sx={{ mb: 3 }}>
                <Typography variant="h3" color="success.main" sx={{ fontWeight: 'bold' }}>
                  94.2%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Overall Model Confidence
                </Typography>
              </Box>

              <Typography variant="subtitle2" gutterBottom>
                Confidence by Modality:
              </Typography>
              <List dense>
                <ListItem>
                  <ListItemText
                    primary="EHR Analysis"
                    secondary="92% confidence"
                  />
                  <Chip label="High" color="success" size="small" />
                </ListItem>
                <ListItem>
                  <ListItemText
                    primary="Image Analysis"
                    secondary="88% confidence"
                  />
                  <Chip label="Good" color="warning" size="small" />
                </ListItem>
                <ListItem>
                  <ListItemText
                    primary="Genomic Analysis"
                    secondary="96% confidence"
                  />
                  <Chip label="Excellent" color="success" size="small" />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Clinical Validation */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Clinical Validation & Trust
              </Typography>
              
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Accordion defaultExpanded>
                    <AccordionSummary expandIcon={<ExpandMore />}>
                      <Typography variant="subtitle1">Clinical Guidelines Alignment</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Alert severity="success">
                        <Typography variant="body2">
                          AI predictions align with established clinical guidelines for diabetes diagnosis and management.
                          The model's feature importance matches known clinical risk factors.
                        </Typography>
                      </Alert>
                    </AccordionDetails>
                  </Accordion>

                  <Accordion>
                    <AccordionSummary expandIcon={<ExpandMore />}>
                      <Typography variant="subtitle1">Physician Validation</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Alert severity="info">
                        <Typography variant="body2">
                          87% of AI predictions were validated by board-certified physicians.
                          Discrepancies were primarily in borderline cases requiring additional testing.
                        </Typography>
                      </Alert>
                    </AccordionDetails>
                  </Accordion>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Accordion defaultExpanded>
                    <AccordionSummary expandIcon={<ExpandMore />}>
                      <Typography variant="subtitle1">Bias Detection</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Alert severity="success">
                        <Typography variant="body2">
                          No significant demographic bias detected across age, gender, and ethnicity groups.
                          Model performance is consistent across diverse patient populations.
                        </Typography>
                      </Alert>
                    </AccordionDetails>
                  </Accordion>

                  <Accordion>
                    <AccordionSummary expandIcon={<ExpandMore />}>
                      <Typography variant="subtitle1">Uncertainty Quantification</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Alert severity="warning">
                        <Typography variant="body2">
                          Model provides confidence intervals for all predictions.
                          Low-confidence predictions are flagged for human review.
                        </Typography>
                      </Alert>
                    </AccordionDetails>
                  </Accordion>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Explainability;
