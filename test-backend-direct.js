// Test backend directly without Docker
const { spawn } = require('child_process');
const axios = require('axios');

console.log('🚀 Starting Backend Test...');
console.log('=' * 50);

// Start the backend server
console.log('📡 Starting backend server...');
const backend = spawn('node', ['backend/index.js'], {
  cwd: process.cwd(),
  stdio: 'pipe'
});

let serverStarted = false;

// Listen for backend output
backend.stdout.on('data', (data) => {
  const output = data.toString();
  console.log('Backend:', output);
  
  if (output.includes('Server running') && !serverStarted) {
    serverStarted = true;
    console.log('✅ Backend server started successfully!');
    
    // Test the backend after a short delay
    setTimeout(async () => {
      try {
        console.log('\n🧪 Testing backend API...');
        const response = await axios.get('http://localhost:4000/');
        console.log('✅ Backend API is working!');
        console.log('📊 Response:', response.data);
        
        // Clean up
        backend.kill();
        console.log('\n🎉 Backend test completed successfully!');
        process.exit(0);
        
      } catch (error) {
        console.log('❌ Backend API test failed:', error.message);
        backend.kill();
        process.exit(1);
      }
    }, 2000);
  }
});

backend.stderr.on('data', (data) => {
  console.log('Backend Error:', data.toString());
});

backend.on('close', (code) => {
  if (!serverStarted) {
    console.log('❌ Backend failed to start');
    process.exit(1);
  }
});

// Timeout after 10 seconds
setTimeout(() => {
  if (!serverStarted) {
    console.log('❌ Backend startup timeout');
    backend.kill();
    process.exit(1);
  }
}, 10000);
