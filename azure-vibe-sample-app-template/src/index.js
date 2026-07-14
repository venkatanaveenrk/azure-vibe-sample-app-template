// ================================================================
// Sample Express server — replace with your app
// ================================================================

const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    app: process.env.WEBSITE_SITE_NAME || 'vibe-app',
    env: process.env.NODE_ENV,
    buildId: process.env.BUILD_ID || 'local',
    timestamp: new Date().toISOString()
  });
});

// Example: read a secret from env (injected by pipeline from Key Vault)
app.get('/info', (req, res) => {
  res.json({
    hasDbConnection: !!process.env.DB_CONNECTION,
    nodeEnv: process.env.NODE_ENV,
    apiVersion: process.env.API_VERSION
  });
});

app.listen(PORT, () => {
  console.log(`✅ Server listening on port ${PORT}`);
  console.log(`   Environment: ${process.env.NODE_ENV}`);
  console.log(`   Build ID:    ${process.env.BUILD_ID || 'local'}`);
});
