import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { LogIn, UserPlus } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
      const res = await axios.post(`http://localhost:5000${endpoint}`, formData);
      
      if (isLogin) {
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        navigate('/form');
      } else {
        alert('Registration successful! Please log in.');
        setIsLogin(true);
      }
    } catch (err) {
      alert(err.response?.data?.error || 'An error occurred during authentication');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', width: '100vw', background: 'var(--bg-dark)', overflow: 'hidden', flexWrap: 'wrap' }}>
      
      {/* Left Side: Hero Marketing */}
      <motion.div 
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{ flex: '1 1 500px', padding: '4rem 6rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', borderRight: '1px solid rgba(255,255,255,0.05)' }}
      >
        <div style={{ position: 'absolute', width: '80%', height: '80%', background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, rgba(0,0,0,0) 70%)', top: '10%', left: '10%', filter: 'blur(60px)', zIndex: 0 }} />
        
        <div style={{ zIndex: 1, maxWidth: '600px' }}>
          <div style={{ display: 'inline-block', padding: '0.4rem 1rem', background: 'rgba(255,255,255,0.1)', color: 'white', borderRadius: '30px', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '2rem', letterSpacing: '1px' }}>
            V2.0 LIVE
          </div>
          <h1 style={{ fontSize: '4.5rem', fontWeight: '800', lineHeight: 1.1, marginBottom: '1.5rem', background: 'linear-gradient(to right, #FFFFFF, #A78BFA)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Placement Preparation & Analysis
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '2.5rem' }}>
            Leverage Machine Learning to predict your campus placement chances, auto-fill your resume metrics, and follow personalized roadmaps to bridge your skill gaps.
          </p>
          
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <span style={{ padding: '0.6rem 1.2rem', background: 'rgba(139, 92, 246, 0.1)', border: '1px solid rgba(139, 92, 246, 0.2)', borderRadius: '30px', color: '#A78BFA', fontWeight: '600' }}>✨ AI Resume Parsing</span>
            <span style={{ padding: '0.6rem 1.2rem', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: '30px', color: '#10B981', fontWeight: '600' }}>🎓 Mock Assessments</span>
            <span style={{ padding: '0.6rem 1.2rem', background: 'rgba(56, 189, 248, 0.1)', border: '1px solid rgba(56, 189, 248, 0.2)', borderRadius: '30px', color: '#38BDF8', fontWeight: '600' }}>📊 Analytics Dashboard</span>
          </div>
        </div>
      </motion.div>

      {/* Right Side: Auth Form */}
      <div style={{ flex: '1 1 400px', display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative', padding: '2rem' }}>
         <div style={{ position: 'absolute', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, rgba(0,0,0,0) 70%)', bottom: '-10%', right: '-10%', filter: 'blur(60px)', zIndex: 0 }} />

        <motion.div 
          className="glass-card" 
          style={{ padding: '3.5rem', width: '100%', maxWidth: '440px', zIndex: 1 }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <h2 className="text-center mb-1" style={{ fontSize: '2.2rem', fontWeight: '800' }}>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
          <p className="text-center mb-4" style={{color: 'var(--text-muted)', fontSize: '1rem'}}>
            {isLogin ? 'Log in to continue your journey' : 'Register to start analyzing your skills'}
          </p>
          
          <form className="flex-col" style={{ gap: '1.2rem' }} onSubmit={handleSubmit}>
            {!isLogin && (
              <div>
                <label>Full Name</label>
                <input type="text" className="input-field" placeholder="John Doe" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
              </div>
            )}
            <div>
              <label>Email Address</label>
              <input type="email" className="input-field" placeholder="student@example.com" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
            </div>
            <div>
              <label>Password</label>
              <input type="password" className="input-field" placeholder="••••••••" required value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} />
            </div>
            <motion.button 
              type="submit" 
              className="btn" 
              style={{marginTop: '1.5rem', width: '100%', padding: '1rem', fontSize: '1.1rem'}}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={loading}
            >
              {isLogin ? <LogIn size={20} /> : <UserPlus size={20} />}
              {loading ? 'Processing...' : (isLogin ? 'Login to Portal' : 'Register Account')}
            </motion.button>
          </form>
          
          <p className="text-center" style={{marginTop: '2rem', fontSize: '1rem', color: 'var(--text-muted)'}}>
            {isLogin ? "Don't have an account? " : "Already registered? "}
            <span style={{color: '#8B5CF6', cursor: 'pointer', fontWeight: 600, transition: 'color 0.3s ease'}} onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? 'Sign up here' : 'Log in here'}
            </span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
