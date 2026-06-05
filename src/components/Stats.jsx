import React from 'react';
import './Stats.css';
import useScrollAnimation from '../utils/useScrollAnimation';
import { FaUsers, FaChartLine, FaMedal, FaRocket } from 'react-icons/fa';

const stats = [
  { icon: <FaUsers />,     value: '35+',  label: 'Client Accounts' },
  { icon: <FaChartLine />, value: '73%',  label: 'Conversion Rate'  },
  { icon: <FaMedal />,     value: '10',   label: 'Years Leadership' },
  { icon: <FaRocket />,    value: '4',    label: 'Live Apps Built'  },
];

const Stats = () => {
  const [ref, isVisible] = useScrollAnimation(0.2);

  return (
    <div className={`stats-bar${isVisible ? ' in-view' : ''}`} ref={ref} aria-label="Key metrics">
      {stats.map((s, i) => (
        <div className="stat-item" key={i} style={{ transitionDelay: `${i * 0.12}s` }}>
          <span className="stat-icon">{s.icon}</span>
          <span className="stat-value">{s.value}</span>
          <span className="stat-label">{s.label}</span>
        </div>
      ))}
    </div>
  );
};

export default Stats;
