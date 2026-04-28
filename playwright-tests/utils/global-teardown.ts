/**
 * Global teardown for Playwright tests
 * Runs once after all tests
 */

async function globalTeardown() {
  console.log('🧹 Starting global teardown...');
  
  // Log test completion time
  const startTime = process.env.TEST_START_TIME;
  if (startTime) {
    const endTime = new Date();
    const duration = endTime.getTime() - new Date(startTime).getTime();
    console.log(`⏱️ Total test execution time: ${Math.round(duration / 1000)} seconds`);
  }
  
  // Additional cleanup if needed
  console.log('✅ Global teardown completed');
}

export default globalTeardown;
