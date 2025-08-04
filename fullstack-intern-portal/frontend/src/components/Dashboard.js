import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Dashboard() {
  const [data, setData] = useState({ totalDonations: 0 });

  useEffect(() => {
    axios.get('http://localhost:5000/api/intern')
      .then(res => setData(res.data))
      .catch(err => console.error(err));
  }, []);

  const allBadges = [
  {
    emoji: "🥉",
    title: "Bronze Badge",
    desc: "Unlocked at ₹500+",
    threshold: 500
  },
  {
    emoji: "🥈",
    title: "Silver Badge",
    desc: "Unlocked at ₹2000+",
    threshold: 2000
  },
  {
    emoji: "🥇",
    title: "Gold Badge",
    desc: "Unlocked at ₹5000+",
    threshold: 5000
  },
  {
    emoji: "💎",
    title: "Platinum Badge",
    desc: "Unlocked at ₹10,000+",
    threshold: 10000
  }
];


  return (
    <div style={{ padding: '30px', maxWidth: '7000px', margin: 'auto' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>🧑‍💻 Intern Dashboard</h2>

      <div style={{
        background: 'white',
        padding: '25px',
        borderRadius: '15px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        marginBottom: '30px',
      }}>
        <p><strong>Name:</strong> {data.name}</p>
        <p><strong>Referral Code:</strong> <span style={{ color: '#007bff' }}>{data.referralCode}</span></p>
        <p><strong>Total Donations:</strong> ₹{data.totalDonations}</p>
      </div>

      <h3>🏅 Rewards & Unlockables</h3>
      <div style={{
        display: 'flex',
        gap: '30px',
        flexWrap: 'wrap',
        marginTop: '30px',
        justifyContent: 'left'
      }}>
        {allBadges.map((badge, i) => (
          <RewardCard
            key={i}
            emoji={data.totalDonations >= badge.threshold ? badge.emoji : "🔒"}
            title={badge.title}
            desc={data.totalDonations >= badge.threshold ? badge.desc : `Locked – ${badge.desc}`}
            locked={data.totalDonations < badge.threshold}
          />
        ))}
      </div>

   
    </div>
  );
}

function RewardCard({ emoji, title, desc, locked }) {
  return (
    <div style={{
      background: locked ? '#f0f0f0' : '#ffffff',
      padding: '15px',
      borderRadius: '12px',
      boxShadow: '0 3px 8px rgba(0,0,0,0.06)',
      width: '160px',
      textAlign: 'center',
      opacity: locked ? 0.6 : 1,
      transition: '0.3s'
    }}>
      <div style={{ fontSize: '28px' }}>{emoji}</div>
      <h4 style={{ margin: '10px 0 5px' }}>{title}</h4>
      <p style={{ fontSize: '13px', color: locked ? '#999' : '#555' }}>{desc}</p>
    </div>
  );
}

export default Dashboard;
