import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const allQuestions = [
  { id: 1, domain: 'DSA', q: 'Which data structure uses LIFO?', options: ['Queue', 'Stack', 'Tree', 'Graph'], ans: 'Stack' },
  { id: 2, domain: 'DSA', q: 'What is the time complexity of Binary Search?', options: ['O(n)', 'O(n log n)', 'O(log n)', 'O(1)'], ans: 'O(log n)' },
  { id: 3, domain: 'DSA', q: 'Which sorting algorithm is fastest in average case?', options: ['Bubble', 'Quick', 'Selection', 'Insertion'], ans: 'Quick' },
  { id: 10, domain: 'DSA', q: 'What is the worst-case time complexity of QuickSort?', options: ['O(n)', 'O(n log n)', 'O(n^2)', 'O(1)'], ans: 'O(n^2)' },
  { id: 11, domain: 'DSA', q: 'Which data structure is used for BFS traversal?', options: ['Stack', 'Queue', 'Array', 'Heap'], ans: 'Queue' },
  { id: 12, domain: 'DSA', q: 'What data structure is used to implement a LRU Cache?', options: ['Hash Map + DLL', 'Array', 'Binary Search Tree', 'Stack'], ans: 'Hash Map + DLL' },
  { id: 13, domain: 'DSA', q: 'Which algorithm is used to find the shortest path in an unweighted graph?', options: ['Dijkstra', 'DFS', 'BFS', 'Kruskal'], ans: 'BFS' },
  
  { id: 4, domain: 'OOPs', q: 'Which of these is NOT a pillar of OOP?', options: ['Inheritance', 'Polymorphism', 'Compilation', 'Encapsulation'], ans: 'Compilation' },
  { id: 5, domain: 'OOPs', q: 'Hiding internal state and requiring interaction via methods is known as:', options: ['Abstraction', 'Encapsulation', 'Polymorphism', 'Inheritance'], ans: 'Encapsulation' },
  { id: 14, domain: 'OOPs', q: 'Which concept allows multiple methods with identical names but different parameters?', options: ['Overriding', 'Overloading', 'Operator Overloading', 'Encapsulation'], ans: 'Overloading' },
  { id: 15, domain: 'OOPs', q: 'In Java, multiple inheritance is supported through:', options: ['Classes', 'Interfaces', 'Abstract Classes', 'Not Supported'], ans: 'Interfaces' },
  { id: 16, domain: 'OOPs', q: 'What keyword prevents a class from being inherited in Java?', options: ['static', 'final', 'const', 'private'], ans: 'final' },
  
  { id: 6, domain: 'CN', q: 'Which layer of the OSI model does TCP operate on?', options: ['Network', 'Transport', 'Data Link', 'Application'], ans: 'Transport' },
  { id: 7, domain: 'CN', q: 'What does a router use to make forwarding decisions?', options: ['MAC Address', 'IP Address', 'Port Number', 'Host Name'], ans: 'IP Address' },
  { id: 17, domain: 'CN', q: 'Which protocol is used to reliably transfer files?', options: ['UDP', 'FTP', 'SMTP', 'ICMP'], ans: 'FTP' },
  { id: 18, domain: 'CN', q: 'What is the default port for HTTPS?', options: ['80', '21', '443', '22'], ans: '443' },
  { id: 19, domain: 'CN', q: 'Which device operates at the Data Link Layer?', options: ['Router', 'Hub', 'Switch', 'Repeater'], ans: 'Switch' },

  { id: 8, domain: 'DBMS', q: 'Which ACID property ensures transactions are all-or-nothing?', options: ['Atomicity', 'Consistency', 'Isolation', 'Durability'], ans: 'Atomicity' },
  { id: 9, domain: 'DBMS', q: 'What normal form eliminates transitive dependencies?', options: ['1NF', '2NF', '3NF', 'BCNF'], ans: '3NF' },
  { id: 20, domain: 'DBMS', q: 'Which JOIN returns all rows from the right table and matched rows from the left?', options: ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL JOIN'], ans: 'RIGHT JOIN' },
  { id: 21, domain: 'DBMS', q: 'What command removes all records without deleting table structure?', options: ['DROP', 'TRUNCATE', 'DELETE', 'REMOVE'], ans: 'TRUNCATE' },
  { id: 22, domain: 'DBMS', q: 'Which of the following is a NoSQL database?', options: ['MySQL', 'PostgreSQL', 'MongoDB', 'Oracle'], ans: 'MongoDB' },
  
  { id: 23, domain: 'Aptitude', q: 'If A is twice as fast as B, and B completes a job in 12 days, how long do they take together?', options: ['4 days', '6 days', '3 days', '8 days'], ans: '4 days' },
  { id: 24, domain: 'Aptitude', q: 'What is the next number in the series: 2, 6, 12, 20, ?', options: ['28', '30', '32', '36'], ans: '30' },
  { id: 25, domain: 'Aptitude', q: 'A train 120m long passes a pole in 6 seconds. Find its speed in km/hr.', options: ['60', '72', '80', '90'], ans: '72' },
  { id: 26, domain: 'Aptitude', q: 'If 20% of a number is 40, what is the number?', options: ['100', '150', '200', '250'], ans: '200' },
  { id: 27, domain: 'Aptitude', q: 'Find the odd one out: 3, 5, 11, 14, 17, 21', options: ['11', '14', '17', '21'], ans: '14' }
];

export default function MockTest() {
  const navigate = useNavigate();
  // Randomly select 15 questions per test
  const [questions] = useState(() => {
    return [...allQuestions].sort(() => 0.5 - Math.random()).slice(0, 15);
  });
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isFinished, setIsFinished] = useState(false);

  const handleSelect = (option) => {
    setAnswers({ ...answers, [currentQ]: option });
  };

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      finishTest();
    }
  };

  const finishTest = () => {
    // Calculate scores
    let domains = { DSA: { correct: 0, total: 0 }, OOPs: { correct: 0, total: 0 }, CN: { correct: 0, total: 0 }, DBMS: { correct: 0, total: 0 }, Aptitude: { correct: 0, total: 0 } };
    
    questions.forEach((q, idx) => {
      domains[q.domain].total++;
      if (answers[idx] === q.ans) domains[q.domain].correct++;
    });

    // Convert to 100 scale
    const getScore = (domain) => domains[domain].total > 0 ? Math.round((domains[domain].correct / domains[domain].total) * 100) : 50; // Fallback to 50 if none appeared
    
    // DSA mapping (roughly correct % * 3 = problems solved estimate plus aptitude boost)
    const dsaEquivalent = (getScore('DSA') * 3) + (getScore('Aptitude') * 0.5); 

    // Route to input form with calculated state
    navigate('/form', {
      state: {
        autoFill: {
          dsaCount: Math.round(dsaEquivalent),
          oops: getScore('OOPs'),
          cn: getScore('CN'),
          dbms: getScore('DBMS')
        }
      }
    });
  };

  const q = questions[currentQ];

  return (
    <div className="page-container" style={{ paddingTop: '8rem' }}>
      <motion.div 
        className="glass-card" 
        style={{ padding: '3rem', width: '100%', maxWidth: '700px' }}
        key={currentQ}
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', color: 'var(--text-muted)' }}>
          <span>Question {currentQ + 1} of {questions.length}</span>
          <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>{q.domain}</span>
        </div>
        
        <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem', lineHeight: '1.4' }}>{q.q}</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleSelect(opt)}
              style={{
                background: answers[currentQ] === opt ? 'rgba(139, 92, 246, 0.4)' : 'rgba(255,255,255,0.05)',
                border: answers[currentQ] === opt ? '1px solid var(--primary)' : '1px solid rgba(255,255,255,0.1)',
                padding: '1rem',
                borderRadius: '8px',
                color: 'var(--text-main)',
                textAlign: 'left',
                fontSize: '1.1rem',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              {opt}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '3rem' }}>
          <button 
            className="btn" 
            style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.2)' }}
            onClick={() => setCurrentQ(Math.max(0, currentQ - 1))}
            disabled={currentQ === 0}
          >
            Previous
          </button>
          <button 
            className="btn" 
            onClick={handleNext}
            disabled={!answers[currentQ]}
          >
            {currentQ === questions.length - 1 ? 'Finish & Analyze →' : 'Next Question'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
