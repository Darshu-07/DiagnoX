import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Tabs,
  Tab,
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  Analytics as AnalyticsIcon,
  People,
  MedicalServices,
  Psychology,
  Science,
  Timeline,
  FilterList,
} from '@mui/icons-material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';

const Analytics: React.FC = () => {
  const [timeRange, setTimeRange] = useState('6months');
  const [activeTab, setActiveTab] = useState(0);

  const diagnosticTrends = [
    { month: 'Jan', diabetes: 45, hypertension: 38, cancer: 12, cardiovascular: 28 },
    { month: 'Feb', diabetes: 52, hypertension: 42, cancer: 15, cardiovascular: 31 },
    { month: 'Mar', diabetes: 48, hypertension: 39, cancer: 13, cardiovascular: 29 },
    { month: 'Apr', diabetes: 61, hypertension: 45, cancer: 18, cardiovascular: 35 },
    { month: 'May', diabetes: 58, hypertension: 43, cancer: 16, cardiovascular: 33 },
    { month: 'Jun', diabetes: 67, hypertension: 49, cancer: 20, cardiovascular: 38 },
  ];

  const accuracyByModality = [
    { modality: 'EHR + Images', accuracy: 94.2, cases: 892 },
    { modality: 'EHR + Genomics', accuracy: 96.8, cases: 445 },
    { modality: 'Images + Genomics', accuracy: 92.1, cases: 234 },
    { modality: 'All Modalities', accuracy: 97.5, cases: 156 },
  ];

  const patientDemographics = [
    { age: '18-30', count: 156, percentage: 12.5 },
    { age: '31-45', count: 298, percentage: 23.9 },
    { age: '46-60', count: 445, percentage: 35.7 },
    { age: '61-75', count: 234, percentage: 18.8 },
    { age: '75+', count: 114, percentage: 9.1 },
  ];

  const diseaseDistribution = [
    { disease: 'Diabetes', count: 267, color: '#1976d2' },
    { disease: 'Hypertension', count: 189, color: '#dc004e' },
    { disease: 'Cardiovascular', count: 156, color: '#2e7d32' },
    { disease: 'Cancer', count: 89, color: '#ed6c02' },
    { disease: 'Other', count: 546, color: '#9c27b0' },
  ];

  const modelPerformance = [
    { model: 'BERT Clinical', accuracy: 94.2, precision: 92.8, recall: 91.5 },
    { model: 'ResNet Medical', accuracy: 88.7, precision: 87.3, recall: 89.1 },
    { model: 'Bi-LSTM Genomic', accuracy: 96.3, precision: 95.1, recall: 94.8 },
    { model: 'Fusion Model', accuracy: 97.5, precision: 96.9, recall: 96.2 },
  ];

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
          Healthcare Analytics
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Comprehensive analytics and insights from multi-modal AI diagnostics
        </Typography>
      </Box>

      {/* Filters and Controls */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item>
              <Typography variant="subtitle1">Time Range:</Typography>
            </Grid>
            <Grid item>
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <Select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                >
                  <MenuItem value="1month">Last Month</MenuItem>
                  <MenuItem value="3months">Last 3 Months</MenuItem>
                  <MenuItem value="6months">Last 6 Months</MenuItem>
                  <MenuItem value="1year">Last Year</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs />
            <Grid item>
              <Button variant="outlined" startIcon={<FilterList />}>
                Advanced Filters
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Grid container spacing={3}>
        {/* Key Metrics */}
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <People color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6">Total Patients</Typography>
              </Box>
              <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1 }}>
                1,247
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <TrendingUp color="success" sx={{ mr: 1 }} />
                <Typography variant="body2" color="success.main">
                  +12.5% from last month
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <MedicalServices color="secondary" sx={{ mr: 1 }} />
                <Typography variant="h6">AI Diagnoses</Typography>
              </Box>
              <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1 }}>
                892
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <TrendingUp color="success" sx={{ mr: 1 }} />
                <Typography variant="body2" color="success.main">
                  +8.3% from last month
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Psychology color="success" sx={{ mr: 1 }} />
                <Typography variant="h6">Accuracy Rate</Typography>
              </Box>
              <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1 }}>
                94.2%
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <TrendingUp color="success" sx={{ mr: 1 }} />
                <Typography variant="body2" color="success.main">
                  +2.1% from last month
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Science color="warning" sx={{ mr: 1 }} />
                <Typography variant="h6">Active Models</Typography>
              </Box>
              <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1 }}>
                4
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Typography variant="body2" color="text.secondary">
                  All operational
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Diagnostic Trends */}
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Diagnostic Trends Over Time
              </Typography>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={diagnosticTrends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="diabetes" stackId="1" stroke="#1976d2" fill="#1976d2" fillOpacity={0.6} />
                  <Area type="monotone" dataKey="hypertension" stackId="1" stroke="#dc004e" fill="#dc004e" fillOpacity={0.6} />
                  <Area type="monotone" dataKey="cancer" stackId="1" stroke="#2e7d32" fill="#2e7d32" fillOpacity={0.6} />
                  <Area type="monotone" dataKey="cardiovascular" stackId="1" stroke="#ed6c02" fill="#ed6c02" fillOpacity={0.6} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Accuracy by Modality */}
        <Grid item xs={12} lg={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Accuracy by Data Modality
              </Typography>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={accuracyByModality} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" domain={[85, 100]} />
                  <YAxis dataKey="modality" type="category" width={120} />
                  <Tooltip />
                  <Bar dataKey="accuracy" fill="#1976d2" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Patient Demographics */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Patient Age Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={patientDemographics}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="age" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#9c27b0" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Disease Distribution */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Disease Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={diseaseDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="count"
                  >
                    {diseaseDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Model Performance Comparison */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Model Performance Comparison
              </Typography>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={modelPerformance}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="model" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="accuracy" fill="#1976d2" name="Accuracy" />
                  <Bar dataKey="precision" fill="#dc004e" name="Precision" />
                  <Bar dataKey="recall" fill="#2e7d32" name="Recall" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Insights and Recommendations */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Key Insights & Recommendations
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} md={4}>
                  <Box sx={{ p: 2, border: '1px solid', borderColor: 'success.main', borderRadius: 1, bgcolor: 'success.50' }}>
                    <Typography variant="subtitle2" color="success.main" gutterBottom>
                      🎯 High Performance
                    </Typography>
                    <Typography variant="body2">
                      Fusion model combining all modalities achieves 97.5% accuracy, 
                      outperforming individual models by 3-9%.
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Box sx={{ p: 2, border: '1px solid', borderColor: 'warning.main', borderRadius: 1, bgcolor: 'warning.50' }}>
                    <Typography variant="subtitle2" color="warning.main" gutterBottom>
                      📈 Growing Demand
                    </Typography>
                    <Typography variant="body2">
                      Diabetes and hypertension cases increased by 12.5% and 8.3% respectively 
                      over the last 6 months.
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Box sx={{ p: 2, border: '1px solid', borderColor: 'info.main', borderRadius: 1, bgcolor: 'info.50' }}>
                    <Typography variant="subtitle2" color="info.main" gutterBottom>
                      🔬 Genomic Advantage
                    </Typography>
                    <Typography variant="body2">
                      Genomic data integration improves diagnostic accuracy by 2.3% 
                      compared to EHR + imaging alone.
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Analytics;
