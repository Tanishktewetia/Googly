#!/usr/bin/env node

/**
 * Diagnostic script to test upload endpoint connectivity
 * Run with: node backend/test-upload.js
 */

const baseUrl = 'http://localhost:5000';

async function testEndpoint() {
  console.log('🔍 Testing Upload Endpoint...\n');

  try {
    // Test 1: Check if backend is running
    console.log('1️⃣  Checking if backend is running...');
    const healthResponse = await fetch(`${baseUrl}/api/health`);
    if (!healthResponse.ok) {
      throw new Error(`Backend health check failed: ${healthResponse.status}`);
    }
    const health = await healthResponse.json();
    console.log('✅ Backend is running:', health);

    // Test 2: Check CORS preflight
    console.log('\n2️⃣  Testing CORS preflight request...');
    const preflightResponse = await fetch(`${baseUrl}/api/upload/supabase`, {
      method: 'OPTIONS',
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': 'Bearer test-token',
      },
    });
    console.log('✅ CORS preflight status:', preflightResponse.status);

    // Test 3: Check endpoint exists (POST without file)
    console.log('\n3️⃣  Testing upload endpoint (no file)...');
    const noFileResponse = await fetch(`${baseUrl}/api/upload/supabase`, {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer test-token',
      },
      body: new FormData(), // Empty form data
    });
    const noFileData = await noFileResponse.json();
    console.log('✅ Upload endpoint response:', noFileResponse.status, noFileData);

  } catch (error) {
    console.error('❌ Error:', error.message);
    console.log('\n📋 Troubleshooting tips:');
    console.log('1. Make sure backend is running: npm run dev (in backend/ folder)');
    console.log('2. Make sure .env file has SUPABASE_KEY set');
    console.log('3. Check backend console for detailed error messages');
    console.log('4. Run: node backend/test-upload.js to test connectivity');
  }
}

testEndpoint();
