const express = require('express');
const axios = require('axios');

const app = express();
const port = process.env.PORT || 3000;

app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Uses axios so the demo connects to the axios story in the talk
app.get('/', async (req, res) => {
  try {
    const { data } = await axios.get('https://api.github.com/repos/axios/axios', { timeout: 5000 });
    res.json({ message: 'Hello from WeAreDevelopers India 2026', axiosStars: data.stargazers_count });
  } catch {
    res.json({ message: 'Hello from WeAreDevelopers India 2026', axiosStars: null });
  }
});

app.listen(port, () => console.log(`Listening on ${port}`));
