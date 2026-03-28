import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { UploadCloud, FileText, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function InputForm() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [parseLoading, setParseLoading] = useState(false);
  const [resumeName, setResumeName] = useState("");
  
  const location = useLocation();
  const [formData, setFormData] = useState({
    cgpa: 8.0,
    dsaCount: 100,
    projects: 2,
    internships: 0,
    certifications: 1,
    oops: 75,
    cn: 70,
    dbms: 70,
    technicalSkills: 'React, Node, Python'
  });

  useEffect(() => {
    // If arriving from Mock Test, autobill the state
    if (location.state && location.state.autoFill) {
      setFormData(prev => ({ ...prev, ...location.state.autoFill }));
    }

    // Basic auth check for demo purposes
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    } else {
      // Allow testing without login
      setUser({ name: "Demo User", email: "demo@example.com" });
    }
  }, [navigate, location.state]);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setResumeName(file.name);
    setParseLoading(true);
    const pdfData = new FormData();
    pdfData.append('resume', file);

    try {
      const res = await axios.post('http://localhost:5001/upload-resume', pdfData);
      const parsedData = res.data;
      
      setFormData(prev => ({
        ...prev,
        cgpa: parsedData.cgpa || prev.cgpa,
        dsaCount: parsedData.dsaCount || prev.dsaCount,
        projects: Math.max(parsedData.projects || prev.projects, 1),
        internships: parsedData.internships || prev.internships,
        certifications: parsedData.certifications || prev.certifications,
        oops: parsedData.oops || prev.oops,
        cn: parsedData.cn || prev.cn,
        dbms: parsedData.dbms || prev.dbms,
        technicalSkills: parsedData.skills && parsedData.skills.length > 0 
            ? parsedData.skills.join(', ') 
            : prev.technicalSkills
      }));
      
      alert(parsedData.message || 'Resume parsed! Form automatically filled.');
    } catch (err) {
      console.error(err);
      alert('Error parsing resume. Make sure ML service is running.');
    } finally {
      setParseLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        name: user?.name,
        email: user?.email,
        cgpa: Number(formData.cgpa),
        dsaCount: Number(formData.dsaCount),
        projects: Number(formData.projects),
        internships: Number(formData.internships),
        certifications: Number(formData.certifications),
        oops: Number(formData.oops),
        cn: Number(formData.cn),
        dbms: Number(formData.dbms),
        technicalSkills: formData.technicalSkills.split(',').map(s => s.trim())
      };
      
      const res = await axios.post('http://localhost:5000/api/predict', payload);
      navigate('/dashboard', { state: { result: res.data } });
    } catch (error) {
      console.error(error);
      alert('Error connecting to backend API');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container" style={{ padding: '4rem 1rem', display: 'flex', justifyContent: 'center' }}>
      <motion.div 
        className="glass-card" 
        style={{ padding: '3rem', width: '100%', maxWidth: '700px' }}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h2 style={{ textAlign: 'center', marginBottom: '0.5rem', color: 'var(--text-main)', fontSize: '2rem' }}>Academic & Skill Details</h2>
        <p style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--text-muted)' }}>
          Enter your metrics accurately or let AI extract them from your resume.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
          {/* AI Resume Upload Section */}
          <div style={{ 
            border: '2px dashed rgba(139, 92, 246, 0.5)', 
            padding: '2rem', 
            textAlign: 'center', 
            borderRadius: '12px', 
            cursor: parseLoading ? 'not-allowed' : 'pointer', 
            position: 'relative',
            background: 'rgba(139, 92, 246, 0.05)',
            transition: 'all 0.3s ease',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
          }}>
            {parseLoading ? (
               <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                 <div className="spinner" style={{ border: '3px solid rgba(255,255,255,0.1)', borderTop: '3px solid #8B5CF6', borderRadius: '50%', width: '40px', height: '40px', animation: 'spin 1s linear infinite', marginBottom: '1rem' }} />
                 <p style={{ color: 'var(--text-main)', fontWeight: 'bold' }}>Analyzing with AI...</p>
               </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                 {resumeName ? (
                   <>
                     <FileText size={48} color="#10B981" style={{ marginBottom: '1rem' }} />
                     <p style={{ color: '#10B981', fontWeight: 'bold', fontSize: '0.9rem' }}>{resumeName} Parsed!</p>
                   </>
                 ) : (
                   <>
                     <UploadCloud size={40} color="#8B5CF6" style={{ marginBottom: '0.5rem' }} />
                     <p style={{ color: 'var(--text-main)', fontSize: '1.1rem', fontWeight: 'bold' }}>Smart Auto-Fill</p>
                     <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Upload your PDF Resume here.</p>
                   </>
                 )}
              </div>
            )}
            <input 
              type="file" 
              accept=".pdf" 
              onChange={handleFileUpload} 
              disabled={parseLoading} 
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: parseLoading ? 'not-allowed' : 'pointer' }} 
            />
          </div>

          {/* Test Alternative Section */}
          <div style={{ 
            padding: '2rem', 
            textAlign: 'center', 
            borderRadius: '12px', 
            border: '1px solid rgba(16, 185, 129, 0.3)',
            background: 'rgba(16, 185, 129, 0.05)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
             <CheckCircle size={40} color="#10B981" style={{ marginBottom: '0.5rem' }} />
             <p style={{ color: 'var(--text-main)', fontSize: '1.1rem', fontWeight: 'bold' }}>Take MCQ Test</p>
             <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>Evaluate your actual knowledge.</p>
             <button type="button" className="btn" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', background: '#10B981' }} onClick={() => navigate('/test')}>Start Test</button>
          </div>
        </div>

        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '600', letterSpacing: '0.5px' }}>CGPA (OUT OF 10.0)</label>
              <input type="number" step="0.1" name="cgpa" className="input-field" style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.8rem', borderRadius: '8px', color: 'white' }} value={formData.cgpa} onChange={handleChange} required />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '600', letterSpacing: '0.5px' }}>DSA PROBLEMS SOLVED</label>
              <input type="number" name="dsaCount" className="input-field" style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.8rem', borderRadius: '8px', color: 'white' }} value={formData.dsaCount} onChange={handleChange} required />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '600', letterSpacing: '0.5px' }}>PROJECTS COMPLETED</label>
              <input type="number" name="projects" className="input-field" style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.8rem', borderRadius: '8px', color: 'white' }} value={formData.projects} onChange={handleChange} required />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '600', letterSpacing: '0.5px' }}>INTERNSHIPS</label>
              <input type="number" name="internships" className="input-field" style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.8rem', borderRadius: '8px', color: 'white' }} value={formData.internships} onChange={handleChange} required />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '600', letterSpacing: '0.5px' }}>CERTIFICATIONS</label>
              <input type="number" name="certifications" className="input-field" style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.8rem', borderRadius: '8px', color: 'white' }} value={formData.certifications} onChange={handleChange} required />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '600', letterSpacing: '0.5px' }}>OOPS SCORE (%)</label>
              <input type="number" name="oops" className="input-field" style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.8rem', borderRadius: '8px', color: 'white' }} value={formData.oops} onChange={handleChange} required />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '600', letterSpacing: '0.5px' }}>CN SCORE (%)</label>
              <input type="number" name="cn" className="input-field" style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.8rem', borderRadius: '8px', color: 'white' }} value={formData.cn} onChange={handleChange} required />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '600', letterSpacing: '0.5px' }}>DBMS SCORE (%)</label>
              <input type="number" name="dbms" className="input-field" style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.8rem', borderRadius: '8px', color: 'white' }} value={formData.dbms} onChange={handleChange} required />
            </div>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '600', letterSpacing: '0.5px' }}>TECHNICAL SKILLS (COMMA SEPARATED)</label>
            <input type="text" name="technicalSkills" className="input-field" style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.8rem', borderRadius: '8px', color: 'white' }} value={formData.technicalSkills} onChange={handleChange} />
          </div>

          <motion.button 
            type="submit" 
            className="btn" 
            style={{ marginTop: '1rem', padding: '1rem', width: '100%', fontSize: '1.1rem', fontWeight: 'bold' }} 
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {loading ? 'Analyzing Readiness...' : 'Analyze Readiness Score →'}
          </motion.button>
        </form>
      </motion.div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `}} />
    </div>
  );
}
