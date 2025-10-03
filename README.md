# DiagnoX - AI-Powered Healthcare Diagnostics Frontend

A modern, responsive React frontend for the DiagnoX platform - an explainable AI system for personalized healthcare via multi-modal data fusion.

## 🎯 Project Overview

DiagnoX is a comprehensive healthcare AI platform that integrates multiple data modalities (EHR, medical imaging, genomics) to provide accurate, explainable, and personalized diagnostic insights.

### Key Features

- **Multi-Modal Data Upload**: Drag-and-drop interface for EHR, medical images, and genomic data
- **AI Diagnostic Results**: Real-time diagnostic analysis with confidence scores
- **Patient Profiling**: Comprehensive patient information with AI-powered insights
- **Explainability**: SHAP and LIME visualizations for transparent AI decision-making
- **Analytics Dashboard**: Comprehensive healthcare analytics and trends
- **Responsive Design**: Modern UI that works on desktop, tablet, and mobile

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd diagnox-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application.

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   └── Layout.tsx      # Main layout with sidebar navigation
├── pages/              # Main application pages
│   ├── Dashboard.tsx   # Overview dashboard with key metrics
│   ├── DataUpload.tsx  # Multi-modal data upload interface
│   ├── Diagnostics.tsx # AI diagnostic results and insights
│   ├── PatientProfile.tsx # Patient information and history
│   ├── Explainability.tsx # SHAP and LIME visualizations
│   └── Analytics.tsx   # Healthcare analytics and trends
├── App.tsx             # Main application component with routing
└── index.tsx           # Application entry point
```

## 🎨 Technology Stack

- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe JavaScript development
- **Material-UI (MUI)** - Professional UI component library
- **React Router** - Client-side routing
- **Recharts** - Beautiful and responsive charts
- **React Dropzone** - File upload functionality
- **React Query** - Data fetching and caching
- **Framer Motion** - Smooth animations and transitions

## 📊 Key Features Explained

### 1. Multi-Modal Data Upload
- **EHR Data**: CSV, JSON, and text file support
- **Medical Images**: PNG, JPG, DICOM, and NIfTI formats
- **Genomic Data**: FASTA, FASTQ, VCF, BAM, and SAM files
- **Progress Tracking**: Real-time upload progress with validation
- **Data Processing**: Automatic data validation and preprocessing

### 2. AI Diagnostic Results
- **Multi-Modal Analysis**: Combined insights from EHR, imaging, and genomics
- **Confidence Scores**: Per-modality and overall confidence metrics
- **Treatment Recommendations**: AI-generated personalized treatment plans
- **Risk Assessment**: Comprehensive risk factor analysis
- **Clinical Insights**: Detailed explanations for each diagnostic finding

### 3. Explainability Features
- **SHAP Analysis**: Feature importance visualization
- **LIME Explanations**: Local interpretable model explanations
- **Feature Interactions**: Correlation analysis between different factors
- **Model Performance**: Comprehensive performance metrics
- **Clinical Validation**: Alignment with medical guidelines

### 4. Patient Profiling
- **Comprehensive Records**: Complete patient medical history
- **AI Insights**: Risk scores and predicted conditions
- **Data Source Status**: Real-time status of different data modalities
- **Personalized Recommendations**: AI-generated health recommendations
- **Timeline View**: Chronological medical history visualization

### 5. Analytics Dashboard
- **Trend Analysis**: Disease trends over time
- **Performance Metrics**: Model accuracy and performance tracking
- **Demographics**: Patient age and disease distribution
- **Modality Comparison**: Accuracy comparison across data types
- **Key Insights**: Actionable healthcare insights

## 🎯 AI Models Integration

The frontend is designed to work with the following AI models:

- **BERT/ClinicalBERT**: NLP analysis of EHR text data
- **ResNet/DenseNet**: CNN models for medical image analysis
- **Bi-LSTM**: Deep learning for genomic sequence analysis
- **Fusion Models**: Multi-modal data integration
- **SHAP/LIME**: Explainability and interpretability

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_ENVIRONMENT=development
```

### API Integration

The frontend is designed to integrate with a backend API that provides:

- Data upload and processing endpoints
- AI model inference endpoints
- Patient data management
- Analytics and reporting endpoints

## 📱 Responsive Design

The application is fully responsive and optimized for:

- **Desktop**: Full-featured experience with sidebar navigation
- **Tablet**: Adaptive layout with collapsible navigation
- **Mobile**: Touch-optimized interface with bottom navigation

## 🎨 Customization

### Theme Customization

The application uses Material-UI theming. Customize the theme in `src/index.tsx`:

```typescript
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
      // Add your custom colors
    },
    // Customize other theme options
  },
});
```

### Component Styling

All components use Material-UI's `sx` prop for styling, making it easy to customize:

```typescript
<Card sx={{ 
  borderRadius: 12,
  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
}}>
```

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Various Platforms

- **Netlify**: Connect your repository for automatic deployments
- **Vercel**: Deploy with zero configuration
- **AWS S3**: Static hosting with CloudFront
- **Azure Static Web Apps**: Microsoft's static hosting solution

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:

- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔮 Future Enhancements

- **Real-time Collaboration**: Multi-user editing and collaboration
- **Advanced Analytics**: Machine learning-powered insights
- **Mobile App**: Native mobile application
- **Integration APIs**: Third-party healthcare system integration
- **Advanced Security**: Enhanced data protection and compliance

---

**DiagnoX** - Transforming healthcare through explainable AI and multi-modal data fusion.
