from flask import Flask, render_template, request, jsonify, redirect, url_for, flash
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime, timedelta
import json
import os
from werkzeug.utils import secure_filename

app = Flask(__name__)
app.config['SECRET_KEY'] = 'your-secret-key-here'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///diagnox.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['UPLOAD_FOLDER'] = 'uploads'

# Ensure upload folder exists
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

db = SQLAlchemy(app)

# Database Models
class Patient(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    age = db.Column(db.Integer)
    gender = db.Column(db.String(10))
    diagnosis = db.Column(db.String(200))
    status = db.Column(db.String(50))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
class Diagnostic(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    patient_id = db.Column(db.Integer, db.ForeignKey('patient.id'), nullable=False)
    modality = db.Column(db.String(50))  # EHR, Images, Genomics
    result = db.Column(db.Text)
    accuracy = db.Column(db.Float)
    status = db.Column(db.String(50))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class DataUpload(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    filename = db.Column(db.String(200), nullable=False)
    modality = db.Column(db.String(50))
    patient_id = db.Column(db.Integer, db.ForeignKey('patient.id'))
    status = db.Column(db.String(50))
    uploaded_at = db.Column(db.DateTime, default=datetime.utcnow)

# Sample data for demonstration
def create_sample_data():
    if Patient.query.count() == 0:
        patients = [
            Patient(name="John Doe", age=45, gender="Male", diagnosis="Cardiovascular Disease", status="Active"),
            Patient(name="Jane Smith", age=32, gender="Female", diagnosis="Diabetes Type 2", status="Active"),
            Patient(name="Mike Johnson", age=58, gender="Male", diagnosis="Hypertension", status="Active"),
            Patient(name="Sarah Wilson", age=29, gender="Female", diagnosis="Asthma", status="Active"),
        ]
        for patient in patients:
            db.session.add(patient)
        db.session.commit()

# Routes
@app.route('/')
def homepage():
    # Get basic statistics for the homepage
    total_patients = Patient.query.count()
    total_diagnostics = Diagnostic.query.count()
    return render_template('homepage.html', 
                         total_patients=total_patients,
                         total_diagnostics=total_diagnostics)

@app.route('/dashboard')
def dashboard():
    # Get statistics
    total_patients = Patient.query.count()
    total_diagnostics = Diagnostic.query.count()
    pending_reviews = Diagnostic.query.filter_by(status='pending').count()
    
    # Calculate accuracy rate (mock data)
    accuracy_rate = 94.2
    
    # Get recent activity
    recent_diagnostics = Diagnostic.query.order_by(Diagnostic.created_at.desc()).limit(5).all()
    
    # Mock chart data
    accuracy_data = [
        {'month': 'Jan', 'accuracy': 89, 'cases': 120},
        {'month': 'Feb', 'accuracy': 91, 'cases': 145},
        {'month': 'Mar', 'accuracy': 93, 'cases': 167},
        {'month': 'Apr', 'accuracy': 94, 'cases': 189},
        {'month': 'May', 'accuracy': 95, 'cases': 203},
        {'month': 'Jun', 'accuracy': 94, 'cases': 178},
    ]
    
    modality_data = [
        {'name': 'EHR Data', 'value': 45, 'color': '#1976d2'},
        {'name': 'Medical Images', 'value': 30, 'color': '#dc004e'},
        {'name': 'Genomics', 'value': 15, 'color': '#2e7d32'},
        {'name': 'Other', 'value': 10, 'color': '#ed6c02'},
    ]
    
    return render_template('dashboard.html',
                         total_patients=total_patients,
                         total_diagnostics=total_diagnostics,
                         accuracy_rate=accuracy_rate,
                         pending_reviews=pending_reviews,
                         recent_diagnostics=recent_diagnostics,
                         accuracy_data=accuracy_data,
                         modality_data=modality_data)

@app.route('/upload')
def data_upload():
    uploads = DataUpload.query.order_by(DataUpload.uploaded_at.desc()).all()
    return render_template('data_upload.html', uploads=uploads)

@app.route('/upload', methods=['POST'])
def upload_file():
    if 'file' not in request.files:
        flash('No file selected', 'error')
        return redirect(url_for('data_upload'))
    
    file = request.files['file']
    if file.filename == '':
        flash('No file selected', 'error')
        return redirect(url_for('data_upload'))
    
    if file:
        filename = secure_filename(file.filename)
        modality = request.form.get('modality', 'Other')
        
        # Save file
        file.save(os.path.join(app.config['UPLOAD_FOLDER'], filename))
        
        # Create upload record
        upload = DataUpload(
            filename=filename,
            modality=modality,
            status='uploaded'
        )
        db.session.add(upload)
        db.session.commit()
        
        flash('File uploaded successfully!', 'success')
        return redirect(url_for('data_upload'))

@app.route('/diagnostics')
def diagnostics():
    diagnostics_list = Diagnostic.query.order_by(Diagnostic.created_at.desc()).all()
    patients = Patient.query.all()
    return render_template('diagnostics.html', diagnostics=diagnostics_list, patients=patients)

@app.route('/diagnostics', methods=['POST'])
def run_diagnostic():
    patient_id = request.form.get('patient_id')
    modality = request.form.get('modality')
    
    # Mock diagnostic processing
    diagnostic = Diagnostic(
        patient_id=patient_id,
        modality=modality,
        result="Sample diagnostic result",
        accuracy=94.5,
        status="completed"
    )
    db.session.add(diagnostic)
    db.session.commit()
    
    flash('Diagnostic completed successfully!', 'success')
    return redirect(url_for('diagnostics'))

@app.route('/patient/<int:patient_id>')
def patient_profile(patient_id):
    patient = Patient.query.get_or_404(patient_id)
    diagnostics = Diagnostic.query.filter_by(patient_id=patient_id).all()
    return render_template('patient_profile.html', patient=patient, diagnostics=diagnostics)

@app.route('/explainability')
def explainability():
    return render_template('explainability.html')

@app.route('/analytics')
def analytics():
    # Mock analytics data
    monthly_data = [
        {'month': 'Jan', 'patients': 120, 'diagnostics': 150, 'accuracy': 89},
        {'month': 'Feb', 'patients': 145, 'diagnostics': 180, 'accuracy': 91},
        {'month': 'Mar', 'patients': 167, 'diagnostics': 210, 'accuracy': 93},
        {'month': 'Apr', 'patients': 189, 'diagnostics': 240, 'accuracy': 94},
        {'month': 'May', 'patients': 203, 'diagnostics': 270, 'accuracy': 95},
        {'month': 'Jun', 'patients': 178, 'diagnostics': 220, 'accuracy': 94},
    ]
    
    return render_template('analytics.html', monthly_data=monthly_data)

@app.route('/api/stats')
def api_stats():
    total_patients = Patient.query.count()
    total_diagnostics = Diagnostic.query.count()
    accuracy_rate = 94.2
    pending_reviews = Diagnostic.query.filter_by(status='pending').count()
    
    return jsonify({
        'total_patients': total_patients,
        'total_diagnostics': total_diagnostics,
        'accuracy_rate': accuracy_rate,
        'pending_reviews': pending_reviews
    })

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
        create_sample_data()
    app.run(debug=True)
