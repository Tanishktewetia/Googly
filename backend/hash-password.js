import bcrypt from 'bcryptjs';

// The password to hash (provided in command line argument)
const password = process.argv[2];

if (!password) {
  console.error('Please provide a password to hash');
  console.error('Usage: node hash-password.js YOUR_PASSWORD');
  process.exit(1);
}

// Generate hash with salt rounds of 10
try {
  const hash = await bcrypt.hash(password, 10);
  console.log('Your hashed password:');
  console.log(hash);
  console.log('\nAdd this to your .env file as ADMIN_PASS=YOUR_HASHED_PASSWORD');
} catch (err) {
  console.error('Error generating hash:', err);
}