import React from 'react';

function Leaderboard() {
  const dummyData = [
    { name: "Sai Krishna", donations: 1500 },
    { name: "Ravi Kumar", donations: 1200 },
    { name: "Anjali Mehta", donations: 950 },
    { name: "John Paul", donations: 850 },
    { name: "Zara Shaikh", donations: 700 }
  ];

  const getRankBadge = (index) => {
    const badgeStyles = [
      { emoji: "🥇", color: "#ffd700" }, // gold
      { emoji: "🥈", color: "#c0c0c0" }, // silver
      { emoji: "🥉", color: "#cd7f32" }  // bronze
    ];
    return badgeStyles[index] || { emoji: `#${index + 1}`, color: "#ddd" };
  };

  return (
    <div style={{
      padding: '40px',
      maxWidth: '700px',
      margin: 'auto',
      background: '#fff',
      borderRadius: '15px',
      boxShadow: '0 6px 18px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{
        textAlign: 'center',
        marginBottom: '30px',
        color: '#333',
        fontWeight: 600
      }}>
        📊 Leaderboard – Top Interns
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {dummyData.map((user, index) => {
          const { emoji, color } = getRankBadge(index);

          return (
            <div key={index} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '15px 20px',
              background: '#f8f9fb',
              borderRadius: '10px',
              boxShadow: '0 2px 6px rgba(0,0,0,0.05)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div style={{
                  fontSize: '24px',
                  backgroundColor: color,
                  color: '#fff',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '50%',
                  fontWeight: 'bold',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                  {emoji}
                </div>
                <span style={{ fontSize: '18px', fontWeight: 500 }}>{user.name}</span>
              </div>
              <div style={{ fontSize: '16px', color: '#007bff', fontWeight: 600 }}>
                ₹{user.donations}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Leaderboard;
