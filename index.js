const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.json({ message: "API is running" });
});

app.get('/health', (req, res) => {
  res.json({ message: "healthy" });
});

app.get('/me', (req, res) => {
  res.json({
    name: "Chukwuemeka Emmanuel Abuba",
    email: "devemeka@outlook.com",
    github: "https://github.com/DevvEmeka"
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});