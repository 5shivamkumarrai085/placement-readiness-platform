import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, AlertTriangle, Building } from 'lucide-react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend
} from 'recharts';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  // `result` comes from the successful prediction response
  const result = location.state?.result;
  
  if (!result) {
    return (
      <div className="page-container flex-col" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <h2 style={{ color: 'var(--text-main)', marginBottom: '1rem' }}>No Result Found</h2>
        <button onClick={() => navigate('/form')} className="btn" style={{ padding: '0.8rem 2rem' }}>Go Back</button>
      </div>
    );
  }

  const { probability, skillGaps, recommendations, cgpa, dsaCount, projects, internships, certifications, oops, cn, dbms } = result;

  const getScoreColor = (score) => {
    if (score >= 80) return '#10B981'; // Success Green
    if (score >= 50) return '#F59E0B'; // Warning orange
    return '#EF4444'; // Danger Red
  };

  const scoreColor = getScoreColor(probability);

  // Data for Radar Chart (Skills vs Expectations)
  const radarData = [
    { subject: 'CGPA', user: (cgpa / 10) * 100, avg: 85 },
    { subject: 'DSA', user: Math.min((dsaCount / 500) * 100, 100), avg: 50 },
    { subject: 'Projects', user: Math.min((projects / 6) * 100, 100), avg: 60 },
    { subject: 'Interns', user: Math.min((internships / 3) * 100, 100), avg: 40 },
    { subject: 'OOPs', user: oops || 0, avg: 75 },
    { subject: 'CN', user: cn || 0, avg: 70 },
    { subject: 'DBMS', user: dbms || 0, avg: 75 },
  ];

  // Data for Bar Chart (Raw comparison)
  const barData = [
    { name: 'CGPA', User: Number(cgpa), Average: 8.5 },
    { name: 'OOPs', User: Number(oops || 0), Average: 75 },
    { name: 'CN', User: Number(cn || 0), Average: 70 },
    { name: 'DBMS', User: Number(dbms || 0), Average: 75 },
    { name: 'Projects', User: Number(projects), Average: 3 },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  const getTierPrediction = (prob) => {
    if (prob >= 80) return { tier: "Top Product / FAANG", color: "#8B5CF6", desc: "You are highly competitive for top tech giants. Focus on System Design and Hard LeetCode." };
    if (prob >= 65) return { tier: "Mid-Tier Product / Unicorns", color: "#38BDF8", desc: "You have strong fundamentals. Keep grinding DSA mediums and participate in hackathons." };
    if (prob >= 45) return { tier: "Service Based / IT Giants", color: "#10B981", desc: "You meet the criteria for mass recruiters (TCS, Wipro, Infosys). Focus on Aptitude and Core CS." };
    return { tier: "Foundational Phase", color: "#F59E0B", desc: "You need to build your core profile. Focus on getting your first internship and doing CP." };
  };

  const tier = getTierPrediction(probability);

  return (
    <div className="page-container" style={{ padding: '2rem 1rem', minHeight: '100vh', display: 'flex', justifyContent: 'center' }}>
      <motion.div 
        style={{ width: '100%', maxWidth: '1000px' }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.button 
          variants={itemVariants}
          className="btn" 
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }} 
          onClick={() => navigate('/form')}
        >
          <ArrowLeft size={18} /> Update Details
        </motion.button>

        {/* Hero Score Card */}
        <motion.div variants={itemVariants} className="glass-card" style={{ padding: '3rem', marginBottom: '2rem', textAlign: 'center', background: 'rgba(255, 255, 255, 0.03)' }}>
          <h2 style={{ fontSize: '1.2rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '2px' }}>Placement Probability</h2>
          <div style={{ 
            fontSize: '6rem', 
            fontWeight: '800', 
            color: scoreColor,
            textShadow: `0 0 50px ${scoreColor}80`,
            lineHeight: '1.2',
            margin: '1rem 0'
          }}>
            {probability.toFixed(1)}%
          </div>
          <p style={{ color: 'var(--text-main)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
            {probability >= 80 ? 'Excellent! You are highly competitive for top product-based companies.' : 
             probability >= 50 ? 'Good, but focus on filling you skill gaps to reach top companies.' : 
             'You need serious preparation to boost your chances. Start with the recommendations below.'}
          </p>
        </motion.div>

        {/* Tier Prediction Card */}
        <motion.div variants={itemVariants} className="glass-card" style={{ padding: '2rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1.5rem', background: 'rgba(255,255,255,0.02)' }}>
          <div style={{ padding: '1.5rem', background: `rgba(${tier.color === '#8B5CF6' ? '139, 92, 246' : tier.color === '#38BDF8' ? '56, 189, 248' : tier.color === '#10B981' ? '16, 185, 129' : '245, 158, 11'}, 0.1)`, borderRadius: '15px' }}>
            <Building size={48} color={tier.color} />
          </div>
          <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 'bold', letterSpacing: '1px', marginBottom: '0.2rem' }}>TARGET COMPANY TIER PREDICTION</p>
            <h3 style={{ fontSize: '1.8rem', color: tier.color, marginBottom: '0.5rem' }}>{tier.tier}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>{tier.desc}</p>
          </div>
        </motion.div>

        {/* Charts Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
          {/* Radar Chart */}
          <motion.div variants={itemVariants} className="glass-card" style={{ padding: '2rem', height: '400px' }}>
            <h3 style={{ textAlign: 'center', marginBottom: '1rem', color: 'var(--text-main)' }}>Profile Balance (%)</h3>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-muted)' }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="You" dataKey="user" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.5} />
                <Radar name="Top Candidate" dataKey="avg" stroke="#10B981" fill="#10B981" fillOpacity={0.2} />
                <Legend />
                <Tooltip contentStyle={{ backgroundColor: '#1E1E2E', border: 'none', borderRadius: '8px' }} />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Bar Chart */}
          <motion.div variants={itemVariants} className="glass-card" style={{ padding: '2rem', height: '400px' }}>
            <h3 style={{ textAlign: 'center', marginBottom: '1rem', color: 'var(--text-main)' }}>Metrics vs Average</h3>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <XAxis dataKey="name" stroke="var(--text-muted)" />
                <YAxis stroke="var(--text-muted)" />
                <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: '#1E1E2E', border: 'none', borderRadius: '8px' }} />
                <Legend />
                <Bar dataKey="User" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Average" fill="rgba(255,255,255,0.2)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Analysis Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
          <motion.div variants={itemVariants} className="glass-card" style={{ padding: '2.5rem' }}>
            <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.3rem' }}>
              <AlertTriangle color="#EF4444" size={24} /> Identified Skill Gaps
            </h3>
            {skillGaps && skillGaps.length > 0 ? (
              <ul style={{ paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {skillGaps.map((gap, idx) => (
                  <li key={idx} style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.5' }}>{gap}</li>
                ))}
              </ul>
            ) : (
              <p style={{ color: '#10B981', fontSize: '1.1rem' }}>Great! No major skill gaps identified based on your input.</p>
            )}
          </motion.div>

          <motion.div variants={itemVariants} className="glass-card" style={{ padding: '2.5rem' }}>
            <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.3rem' }}>
              <CheckCircle color="#10B981" size={24} /> Actionable Recommendations
            </h3>
            {recommendations && recommendations.length > 0 ? (
              <ul style={{ paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {recommendations.map((rec, idx) => (
                  <li key={idx} style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.5' }}>{rec}</li>
                ))}
              </ul>
            ) : (
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Keep practicing data structures and building projects to maintain your edge.</p>
            )}
          </motion.div>
        </div>
        
      </motion.div>
    </div>
  );
}
