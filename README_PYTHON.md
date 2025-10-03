# DiagnoX - AI Healthcare Platform (Python Version)

A comprehensive AI-powered healthcare diagnostics platform built with Python Flask, featuring multi-modal data fusion, explainable AI, and personalized treatment recommendations.

## 🚀 Features

- **Dashboard**: Real-time analytics and performance metrics
- **Data Upload**: Support for EHR, medical images, and genomic data
- **AI Diagnostics**: Multi-modal diagnostic analysis
- **Patient Profiles**: Comprehensive patient management
- **Explainability**: AI model interpretability and transparency
- **Analytics**: Advanced reporting and insights

## 🛠️ Technology Stack

- **Backend**: Python Flask
- **Database**: SQLite (with SQLAlchemy ORM)
- **Frontend**: HTML, CSS, JavaScript, Bootstrap 5
- **Charts**: Chart.js
- **Icons**: Bootstrap Icons

## 📋 Prerequisites

- Python 3.8 or higher
- pip (Python package installer)

## 🚀 Installation

1. **Clone the repository** (if not already done):
   ```bash
   git clone <repository-url>
   cd diagnox-frontend
   ```

2. **Install Python dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the application**:
   ```bash
   python app.py
   ```

4. **Access the application**:
   Open your browser and navigate to `http://localhost:5000`

## 📁 Project Structure

```
diagnox-frontend/
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── templates/            # HTML templates
│   ├── base.html         # Base template with navigation
│   ├── dashboard.html    # Dashboard page
│   ├── data_upload.html  # Data upload page
│   ├── diagnostics.html  # Diagnostics page
│   ├── patient_profile.html # Patient profile page
│   ├── explainability.html  # AI explainability page
│   └── analytics.html    # Analytics page
├── uploads/              # File upload directory (created automatically)
└── diagnox.db           # SQLite database (created automatically)
```

## 🗄️ Database Models

- **Patient**: Patient information and demographics
- **Diagnostic**: AI diagnostic results and analysis
- **DataUpload**: File upload tracking and management

## 🔧 Configuration

The application uses the following configuration:

- **Database**: SQLite (`diagnox.db`)
- **Upload Folder**: `uploads/`
- **Secret Key**: Configure in `app.py`
- **Debug Mode**: Enabled for development

## 📊 Features Overview

### Dashboard
- Real-time statistics and metrics
- Interactive charts and visualizations
- Recent activity feed
- Quick action buttons

### Data Upload
- Multi-format file support (CSV, JSON, DICOM, FASTQ)
- Data modality classification
- Upload history and tracking
- File validation and guidelines

### Diagnostics
- AI-powered diagnostic analysis
- Multi-modal data processing
- Accuracy metrics and confidence scores
- Diagnostic history and results

### Patient Profiles
- Comprehensive patient information
- Diagnostic history tracking
- Treatment recommendations
- Performance metrics

### Explainability
- Feature importance analysis
- Model confidence visualization
- Decision path explanation
- Performance metrics breakdown

### Analytics
- Monthly performance trends
- Model comparison and ranking
- Accuracy distribution analysis
- Real-time event tracking

## 🔒 Security Features

- File upload validation
- Secure filename handling
- SQL injection prevention (SQLAlchemy ORM)
- Input sanitization

## 🚀 Deployment

### Development
```bash
python app.py
```

### Production
For production deployment, consider:

1. **WSGI Server**: Use Gunicorn or uWSGI
2. **Database**: Switch to PostgreSQL or MySQL
3. **Environment Variables**: Configure production settings
4. **HTTPS**: Enable SSL/TLS encryption
5. **Load Balancer**: For high availability

Example with Gunicorn:
```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

## 🔧 Customization

### Adding New Features
1. Create new routes in `app.py`
2. Add corresponding templates in `templates/`
3. Update navigation in `base.html`
4. Add database models if needed

### Styling
- Modify CSS in `templates/base.html`
- Use Bootstrap classes for responsive design
- Customize color scheme in CSS variables

### Database Changes
- Modify models in `app.py`
- Run database migrations if needed
- Update sample data creation

## 📈 Performance Optimization

- Database indexing for large datasets
- File upload size limits
- Caching for frequently accessed data
- Image optimization for medical images
- CDN for static assets

## 🧪 Testing

The application includes sample data for demonstration:

- 4 sample patients
- Mock diagnostic results
- Sample analytics data

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the code comments

## 🔄 Migration from React Version

This Python version maintains the same functionality as the original React TypeScript version:

- **Same Features**: All core features preserved
- **Same UI/UX**: Bootstrap-based responsive design
- **Same Data Flow**: File upload → Processing → Results
- **Enhanced Backend**: Python Flask with database integration

## 🎯 Future Enhancements

- User authentication and authorization
- Real-time notifications
- API endpoints for external integrations
- Advanced AI model integration
- Mobile app development
- Multi-language support
