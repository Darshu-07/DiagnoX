import React, { useState, useCallback } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  Chip,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Paper,
  Alert,
  Stepper,
  Step,
  StepLabel,
  StepContent,
} from '@mui/material';
import {
  CloudUpload,
  Description,
  Image,
  Dna,
  CheckCircle,
  Error,
  Delete,
  Upload,
  Science,
  MedicalServices,
} from '@mui/icons-material';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: 'ehr' | 'image' | 'genomic';
  status: 'uploading' | 'completed' | 'error';
  progress: number;
  error?: string;
}

const DataUpload: React.FC = () => {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [activeStep, setActiveStep] = useState(0);

  const onDrop = useCallback((acceptedFiles: File[], rejectedFiles: any[], type: 'ehr' | 'image' | 'genomic') => {
    const newFiles: UploadedFile[] = acceptedFiles.map((file, index) => ({
      id: `${type}-${Date.now()}-${index}`,
      name: file.name,
      size: file.size,
      type,
      status: 'uploading',
      progress: 0,
    }));

    setUploadedFiles(prev => [...prev, ...newFiles]);

    // Simulate upload progress
    newFiles.forEach((file, index) => {
      const interval = setInterval(() => {
        setUploadedFiles(prev => 
          prev.map(f => {
            if (f.id === file.id) {
              const newProgress = f.progress + Math.random() * 20;
              if (newProgress >= 100) {
                clearInterval(interval);
                return { ...f, progress: 100, status: 'completed' as const };
              }
              return { ...f, progress: newProgress };
            }
            return f;
          })
        );
      }, 200);
    });

    toast.success(`${acceptedFiles.length} ${type} file(s) uploaded successfully!`);
  }, []);

  const { getRootProps: getEHRRootProps, getInputProps: getEHRInputProps, isDragActive: isEHRDragActive } = useDropzone({
    onDrop: (files) => onDrop(files, [], 'ehr'),
    accept: {
      'text/csv': ['.csv'],
      'application/json': ['.json'],
      'text/plain': ['.txt'],
    },
  });

  const { getRootProps: getImageRootProps, getInputProps: getImageInputProps, isDragActive: isImageDragActive } = useDropzone({
    onDrop: (files) => onDrop(files, [], 'image'),
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.dicom', '.nii'],
    },
  });

  const { getRootProps: getGenomicRootProps, getInputProps: getGenomicInputProps, isDragActive: isGenomicDragActive } = useDropzone({
    onDrop: (files) => onDrop(files, [], 'genomic'),
    accept: {
      'text/plain': ['.fasta', '.fastq', '.vcf', '.bam'],
      'application/octet-stream': ['.bam', '.sam'],
    },
  });

  const removeFile = (fileId: string) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== fileId));
    toast.success('File removed successfully!');
  };

  const getFileTypeIcon = (type: string) => {
    switch (type) {
      case 'ehr': return <Description />;
      case 'image': return <Image />;
      case 'genomic': return <Dna />;
      default: return <Description />;
    }
  };

  const getFileTypeColor = (type: string) => {
    switch (type) {
      case 'ehr': return 'primary';
      case 'image': return 'secondary';
      case 'genomic': return 'success';
      default: return 'default';
    }
  };

  const steps = [
    {
      label: 'Upload EHR Data',
      description: 'Upload patient electronic health records, medical history, and clinical notes.',
      icon: <Description />,
      dropzoneProps: getEHRRootProps(),
      inputProps: getEHRInputProps(),
      isDragActive: isEHRDragActive,
    },
    {
      label: 'Upload Medical Images',
      description: 'Upload X-rays, MRIs, CT scans, and other medical imaging data.',
      icon: <Image />,
      dropzoneProps: getImageRootProps(),
      inputProps: getImageInputProps(),
      isDragActive: isImageDragActive,
    },
    {
      label: 'Upload Genomic Data',
      description: 'Upload DNA sequences, genetic variants, and genomic analysis files.',
      icon: <Dna />,
      dropzoneProps: getGenomicRootProps(),
      inputProps: getGenomicInputProps(),
      isDragActive: isGenomicDragActive,
    },
  ];

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
          Multi-Modal Data Upload
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Upload diverse healthcare data sources for AI-powered diagnostics and personalized treatment recommendations
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Upload Steps */}
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Data Upload Workflow
              </Typography>
              <Stepper activeStep={activeStep} orientation="vertical">
                {steps.map((step, index) => (
                  <Step key={step.label}>
                    <StepLabel
                      StepIconComponent={() => (
                        <Box sx={{ color: 'primary.main' }}>
                          {step.icon}
                        </Box>
                      )}
                    >
                      {step.label}
                    </StepLabel>
                    <StepContent>
                      <Typography color="text.secondary" sx={{ mb: 2 }}>
                        {step.description}
                      </Typography>
                      <Paper
                        {...step.dropzoneProps}
                        sx={{
                          border: '2px dashed',
                          borderColor: step.isDragActive ? 'primary.main' : 'grey.300',
                          borderRadius: 2,
                          p: 3,
                          textAlign: 'center',
                          cursor: 'pointer',
                          bgcolor: step.isDragActive ? 'primary.50' : 'grey.50',
                          '&:hover': {
                            borderColor: 'primary.main',
                            bgcolor: 'primary.50',
                          },
                        }}
                      >
                        <input {...step.inputProps} />
                        <CloudUpload sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                        <Typography variant="h6" gutterBottom>
                          {step.isDragActive ? 'Drop files here' : 'Drag & drop files here'}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          or click to select files
                        </Typography>
                        <Button variant="outlined" startIcon={<Upload />}>
                          Select Files
                        </Button>
                      </Paper>
                      <Box sx={{ mt: 2 }}>
                        <Button
                          variant="contained"
                          onClick={() => setActiveStep((prev) => prev + 1)}
                          sx={{ mr: 1 }}
                        >
                          {index === steps.length - 1 ? 'Finish' : 'Continue'}
                        </Button>
                        <Button
                          disabled={index === 0}
                          onClick={() => setActiveStep((prev) => prev - 1)}
                        >
                          Back
                        </Button>
                      </Box>
                    </StepContent>
                  </Step>
                ))}
              </Stepper>
            </CardContent>
          </Card>
        </Grid>

        {/* Upload Progress */}
        <Grid item xs={12} lg={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Upload Progress
              </Typography>
              {uploadedFiles.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <Science sx={{ fontSize: 48, color: 'grey.400', mb: 2 }} />
                  <Typography color="text.secondary">
                    No files uploaded yet
                  </Typography>
                </Box>
              ) : (
                <List>
                  {uploadedFiles.map((file) => (
                    <ListItem key={file.id} sx={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', mb: 1 }}>
                        <ListItemIcon>
                          {getFileTypeIcon(file.type)}
                        </ListItemIcon>
                        <ListItemText
                          primary={file.name}
                          secondary={`${(file.size / 1024 / 1024).toFixed(2)} MB`}
                          sx={{ flexGrow: 1 }}
                        />
                        <Chip
                          label={file.type.toUpperCase()}
                          size="small"
                          color={getFileTypeColor(file.type) as any}
                          variant="outlined"
                          sx={{ mr: 1 }}
                        />
                        <IconButton
                          size="small"
                          onClick={() => removeFile(file.id)}
                          color="error"
                        >
                          <Delete />
                        </IconButton>
                      </Box>
                      <Box sx={{ width: '100%', mb: 1 }}>
                        <LinearProgress
                          variant="determinate"
                          value={file.progress}
                          color={file.status === 'error' ? 'error' : 'primary'}
                          sx={{ height: 6, borderRadius: 3 }}
                        />
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                        <Typography variant="caption" color="text.secondary" sx={{ flexGrow: 1 }}>
                          {file.progress.toFixed(0)}% complete
                        </Typography>
                        {file.status === 'completed' && (
                          <CheckCircle sx={{ color: 'success.main', fontSize: 16 }} />
                        )}
                        {file.status === 'error' && (
                          <Error sx={{ color: 'error.main', fontSize: 16 }} />
                        )}
                      </Box>
                    </ListItem>
                  ))}
                </List>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Data Validation */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Data Validation & Processing
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                  <Alert severity="info" icon={<MedicalServices />}>
                    <Typography variant="subtitle2">EHR Data Processing</Typography>
                    <Typography variant="body2">
                      Extracting clinical insights using BERT/ClinicalBERT models
                    </Typography>
                  </Alert>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Alert severity="info" icon={<Image />}>
                    <Typography variant="subtitle2">Image Analysis</Typography>
                    <Typography variant="body2">
                      Detecting pathological features using ResNet/DenseNet CNNs
                    </Typography>
                  </Alert>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Alert severity="info" icon={<Dna />}>
                    <Typography variant="subtitle2">Genomic Analysis</Typography>
                    <Typography variant="body2">
                      Identifying mutations using CNN/Bi-LSTM models
                    </Typography>
                  </Alert>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DataUpload;
