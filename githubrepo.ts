import { chromium, Browser, Page } from 'playwright';

/**
 * This script automates the process of:
 * 1. Opening Chrome browser
 * 2. Navigating to the Microsoft Playwright-MCP GitHub repository
 * 3. Clicking on the Issues tab
 * 4. Displaying information about the open issues
 */
async function exploreGitHubRepo() {
  console.log('Starting GitHub repository exploration...');
  
  // Launch Chrome browser
  const browser: Browser = await chromium.launch({ 
    headless: false, // Makes the browser visible
    slowMo: 100 // Slows down actions for better visibility
  });

  // Create a new browser context
  const context = await browser.newContext();
  
  // Create a new page
  const page: Page = await context.newPage();

  try {
    // Step 1: Navigate to the Microsoft Playwright-MCP GitHub repository
    console.log('Navigating to Microsoft Playwright-MCP repository...');
    await page.goto('https://github.com/microsoft/playwright-mcp');
    
    // Wait for the page to load completely
    await page.waitForLoadState('networkidle');
    
    // Step 2: Get repository information
    const repoTitle = await page.title();
    const starCount = await page.textContent('a:has-text("Star")');
    console.log(`Repository: ${repoTitle}`);
    console.log(`Stars: ${starCount?.trim()}`);
    
    // Step 3: Click on the Issues tab
    console.log('Clicking on the Issues tab...');
    await page.click('a:has-text("Issues")');
    
    // Wait for the issues page to load
    await page.waitForSelector('h1:has-text("Issues")');
    
    // Step 4: Get issue statistics
    const issueStats = await page.$$eval('.states a', elements => 
      elements.map(el => el.textContent?.trim())
    );
    console.log('Issue Statistics:', issueStats.join(', '));
    
    // Step 5: Get open issues
    const openIssues = await page.$$eval('div[aria-label="Issues"] .js-issue-row', rows => 
      rows.slice(0, 5).map(row => {
        const titleElement = row.querySelector('.js-navigation-open');
        const dateElement = row.querySelector('relative-time');
        return {
          title: titleElement?.textContent?.trim(),
          url: titleElement?.getAttribute('href'),
          date: dateElement?.textContent?.trim()
        };
      })
    );
    
    console.log('\nRecent Issues:');
    openIssues.forEach((issue, index) => {
      console.log(`${index + 1}. ${issue.title} (${issue.date})`);
    });
    
    // Step 6: Take a screenshot for reference
    await page.screenshot({ path: 'github-issues.png' });
    console.log('\nScreenshot saved as github-issues.png');
    
    // Pause to allow viewing the page
    await new Promise(r => setTimeout(r, 5000));
    
  } catch (error) {
    console.error('An error occurred:', error);
  } finally {
    // Close the browser
    await browser.close();
    console.log('Browser closed. Exploration complete.');
  }
}

// Run the script
exploreGitHubRepo().catch(console.error);

console.log('Script started...');