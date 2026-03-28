from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
import numpy as np
import random
import warnings
import PyPDF2
import re
warnings.filterwarnings('ignore')

app = Flask(__name__)
CORS(app)

# Generate a large dataset (2000 rows)
np.random.seed(42)
n_samples = 2000

cgpa = np.random.uniform(5.0, 10.0, n_samples)
dsa_count = np.random.randint(0, 500, n_samples)
projects = np.random.randint(0, 8, n_samples)
internships = np.random.randint(0, 4, n_samples)
certifications = np.random.randint(0, 6, n_samples)
oops_score = np.random.randint(40, 100, n_samples)
cn_score = np.random.randint(40, 100, n_samples)
dbms_score = np.random.randint(40, 100, n_samples)

# Placement chance formula (domain logic simulation)
# Adjusted to include CS Subjects weights
base_chance = (cgpa - 5) / 5 * 20 + (dsa_count / 500) * 20 + (projects / 7) * 15 + (internships / 3) * 10 + (certifications / 5) * 5 + (oops_score / 100) * 10 + (cn_score / 100) * 10 + (dbms_score / 100) * 10
# Add some noise
noise = np.random.normal(0, 5, n_samples)
placement_chance = np.clip(base_chance + noise, 0, 100)

df = pd.DataFrame({
    'cgpa': cgpa,
    'dsaCount': dsa_count,
    'projects': projects,
    'internships': internships,
    'certifications': certifications,
    'oops': oops_score,
    'cn': cn_score,
    'dbms': dbms_score,
    'placement_chance': placement_chance
})

X = df[['cgpa', 'dsaCount', 'projects', 'internships', 'certifications', 'oops', 'cn', 'dbms']]
y = df['placement_chance']

model = RandomForestRegressor(n_estimators=100, random_state=42)
model.fit(X, y)

@app.route('/predict', methods=['POST'])
def predict():
    req = request.get_json() or {}
    
    cgpa_val = float(req.get('cgpa', 0))
    dsa_val = int(req.get('dsaCount', 0))
    projects_val = int(req.get('projects', 0))
    internships_val = int(req.get('internships', 0))
    certifications_val = int(req.get('certifications', 0))
    oops_val = int(req.get('oops', 0))
    cn_val = int(req.get('cn', 0))
    dbms_val = int(req.get('dbms', 0))
    
    features = pd.DataFrame([[cgpa_val, dsa_val, projects_val, internships_val, certifications_val, oops_val, cn_val, dbms_val]], columns=X.columns)
    prediction = model.predict(features)[0]
    
    # Analyze skill gaps
    skill_gaps = []
    recommendations = []
    
    if cgpa_val < 7.5:
        skill_gaps.append("Academics")
        recommendations.append("Focus on improving your CGPA above 7.5.")
    if dsa_val < 150:
        skill_gaps.append("Data Structures and Algorithms")
        recommendations.append("Solve more DSA problems. Aim for at least 150+ problems.")
    if projects_val < 2:
        skill_gaps.append("Practical Projects")
        recommendations.append("Build more full-stack or core domain projects.")
    if internships_val == 0:
        skill_gaps.append("Industry Experience")
        recommendations.append("Try to secure at least one internship.")
    
    # Core Subjects Warnings
    if oops_val < 60:
        skill_gaps.append("Object Oriented Programming (OOPs)")
        recommendations.append("Revise core OOP concepts (Inheritance, Polymorphism, Abstraction).")
    if cn_val < 60:
        skill_gaps.append("Computer Networks (CN)")
        recommendations.append("Study OSI model, TCP/IP, and networking fundamentals.")
    if dbms_val < 60:
        skill_gaps.append("Database Management Systems (DBMS)")
        recommendations.append("Practice SQL queries and study Normalization & ACID properties.")
        
    if prediction > 80 and not recommendations:
        recommendations.append("You are well prepared! Keep practicing mock interviews.")
        
    return jsonify({
        'probability': round(prediction, 2),
        'readinessScore': round(prediction, 2),
        'skillGaps': skill_gaps,
        'recommendations': recommendations
    })

@app.route('/upload-resume', methods=['POST'])
def parse_resume():
    if 'resume' not in request.files:
        return jsonify({'error': 'No resume file uploaded'}), 400
    
    file = request.files['resume']
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400

    try:
        pdf_reader = PyPDF2.PdfReader(file)
        text = ""
        for page in pdf_reader.pages:
            text += page.extract_text() + "\n"
        
        text_lower = text.lower()
        
        # Skill extraction
        skill_keywords = ['react', 'node', 'express', 'mongodb', 'python', 'java', 'c++', 'aws', 'docker', 'sql', 'javascript', 'html', 'css', 'machine learning', 'data structures', 'algorithm', 'kubernetes']
        found_skills = [skill for skill in skill_keywords if skill in text_lower]
        
        # Estimate CGPA (e.g. 8.5)
        cgpa_match = re.search(r'\b([5-9]\.\d{1,2}|10\.0+)\b', text)
        cgpa_val = float(cgpa_match.group(1)) if cgpa_match else 7.5
        
        # Estimate projects
        projects_val = len(re.findall(r'\bproject(s)?\b', text_lower))
        projects_val = min(max(projects_val, 1), 6) # limit to realistic number
        
        # Estimate certifications
        certifs_val = len(re.findall(r'\bcertificat(e|ion|ions)?\b', text_lower))
        certifs_val = min(certifs_val, 5)
        
        # Internships
        intern_val = len(re.findall(r'\bintern(ship|s)?\b', text_lower))
        intern_val = min(intern_val, 3)

        # DSA estimation
        dsa_count = 50
        if 'leetcode' in text_lower or 'hackerrank' in text_lower or 'codeforces' in text_lower:
            dsa_count = 250
        elif 'data structure' in text_lower or 'algorithm' in text_lower:
            dsa_count = 150
            
        # Core Subjects estimation
        oops_score = 60
        if 'oop' in text_lower or 'object oriented' in text_lower or 'java' in text_lower or 'c++' in text_lower:
            oops_score = 85
            
        cn_score = 60
        if 'network' in text_lower or 'osi' in text_lower or 'tcp' in text_lower:
            cn_score = 80
            
        dbms_score = 60
        if 'dbms' in text_lower or 'sql' in text_lower or 'database' in text_lower or 'mongodb' in text_lower:
            dbms_score = 90
            
        return jsonify({
            'cgpa': cgpa_val,
            'dsaCount': dsa_count,
            'projects': projects_val,
            'internships': intern_val,
            'certifications': certifs_val,
            'oops': oops_score,
            'cn': cn_score,
            'dbms': dbms_score,
            'skills': found_skills,
            'message': 'Resume parsed successfully!'
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(port=5001, debug=True)
