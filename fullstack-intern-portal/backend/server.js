const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get('/api/intern', (req, res) => {
  res.json({
    name: "Sai Krishna",
    referralCode: "saikrishna2025",
    totalDonations: 1500
  });
});

app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});
