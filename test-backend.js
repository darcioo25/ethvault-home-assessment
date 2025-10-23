const axios = require('axios');

// Test if backend is running
async function testBackend() {
  try {
    console.log('🧪 Testing Backend API...');
    console.log('=' * 50);
    
    // Test the main backend endpoint
    const response = await axios.get('http://localhost:5135/');
    console.log('✅ Backend is running!');
    console.log('📊 Response:', response.data);
    
    // Test if it's the Express server
    if (response.data.includes('Server is Running')) {
      console.log('🎉 Backend server is working correctly!');
    }
    
  } catch (error) {
    console.log('❌ Backend is not running or not accessible');
    console.log('Error:', error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.log('💡 This means the backend server is not running on port 5135');
      console.log('💡 Try running: docker-compose up --build');
    }
  }
}

// Test if frontend is running
async function testFrontend() {
  try {
    console.log('\n🧪 Testing Frontend...');
    console.log('=' * 50);
    
    const response = await axios.get('http://localhost:5134/');
    console.log('✅ Frontend is running!');
    console.log('📊 Response status:', response.status);
    
  } catch (error) {
    console.log('❌ Frontend is not running or not accessible');
    console.log('Error:', error.message);
  }
}

// Run tests
async function runTests() {
  await testBackend();
  await testFrontend();
  
  console.log('\n🔍 Manual Testing:');
  console.log('1. Backend: curl http://localhost:5135/');
  console.log('2. Frontend: curl http://localhost:5134/');
  console.log('3. Or open in browser: http://localhost:5134');
}

runTests();
