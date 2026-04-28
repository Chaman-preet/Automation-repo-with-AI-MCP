/**
 * Global setup for Playwright tests
 * Runs once before all tests
 */

import { FullConfig } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

async function globalSetup(config: FullConfig) {
  console.log('🚀 Starting global setup...');
  
  // Create necessary directories
  const directories = [
    'screenshots',
    'test-results',
    'playwright-report'
  ];
  
  for (const dir of directories) {
    const dirPath = path.join(process.cwd(), dir);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
      console.log(`📁 Created directory: ${dirPath}`);
    }
  }
  
  // Log test configuration
  console.log('⚙️ Test Configuration:');
  console.log(`   Workers: ${config.workers || 'default'}`);
  console.log(`   Projects: ${config.projects?.length || 0}`);
  
  // Set environment variables if needed
  process.env.TEST_START_TIME = new Date().toISOString();
  
  console.log('✅ Global setup completed');
}

export default globalSetup;
