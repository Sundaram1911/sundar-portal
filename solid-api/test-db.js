const fs = require('fs');
const path = require('path');
const { Client } = require('pg');

// Simple helper to parse .env file
function loadEnv() {
  const envPath = path.join(__dirname, '.env');
  if (!fs.existsSync(envPath)) {
    console.log('❌ No .env file found at', envPath);
    return {};
  }
  
  const envContent = fs.readFileSync(envPath, 'utf8');
  const env = {};
  envContent.split('\n').forEach(line => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return;
    const match = trimmed.match(/^([^=]+)=(.*)$/);
    if (match) {
      let key = match[1].trim();
      let val = match[2].trim();
      // Remove surrounding quotes if any
      if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1);
      if (val.startsWith("'") && val.endsWith("'")) val = val.slice(1, -1);
      env[key] = val;
    }
  });
  return env;
}

async function testConnection() {
  const env = loadEnv();
  
  const host = env.DEFAULT_DATABASE_HOST || 'localhost';
  const port = parseInt(env.DEFAULT_DATABASE_PORT || '5432', 10);
  const user = env.DEFAULT_DATABASE_USER || '';
  const password = env.DEFAULT_DATABASE_PASSWORD || '';
  const database = env.DEFAULT_DATABASE_NAME || '';
  const sslEnabled = env.DEFAULT_DATABASE_SSL === 'true';

  console.log('🔌 Testing connection with configuration:');
  console.log(`- Host: ${host}`);
  console.log(`- Port: ${port}`);
  console.log(`- User: ${user}`);
  console.log(`- Database: ${database}`);
  console.log(`- SSL Enabled (.env): ${sslEnabled}`);
  console.log('--------------------------------------------------');

  // Test 1: Try without SSL
  console.log('🔄 Attempting connection WITHOUT SSL...');
  const clientNoSsl = new Client({
    host,
    port,
    user,
    password,
    database,
    connectionTimeoutMillis: 5000,
  });

  try {
    await clientNoSsl.connect();
    console.log('✅ Success! Connected WITHOUT SSL.');
    const res = await clientNoSsl.query('SELECT version()');
    console.log('📄 DB Version:', res.rows[0].version);
    await clientNoSsl.end();
    return;
  } catch (err) {
    console.log(`❌ Failed without SSL: ${err.message}`);
  }

  console.log('--------------------------------------------------');

  // Test 2: Try WITH SSL
  console.log('🔄 Attempting connection WITH SSL (rejectUnauthorized: false)...');
  const clientWithSsl = new Client({
    host,
    port,
    user,
    password,
    database,
    ssl: { rejectUnauthorized: false },
    connectionTimeoutMillis: 5000,
  });

  try {
    await clientWithSsl.connect();
    console.log('✅ Success! Connected WITH SSL.');
    const res = await clientWithSsl.query('SELECT version()');
    console.log('📄 DB Version:', res.rows[0].version);
    await clientWithSsl.end();
  } catch (err) {
    console.log(`❌ Failed with SSL: ${err.message}`);
  }
}

testConnection();
