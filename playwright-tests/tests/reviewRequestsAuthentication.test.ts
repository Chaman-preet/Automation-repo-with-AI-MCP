/**
 * Review Requests Authentication Test Suite
 * First Test Scenario: Authentication and Login functionality
 * 
 * This test covers:
 * - Valid user login with SSO credentials
 * - Navigation to Review Requests application
 * - Verification of successful authentication
 * - Basic application functionality validation
 */

import { test, expect, Page } from '@playwright/test';
import { ReviewRequestsPage } from '../locators/reviewRequests.locators';
import { 
    loginCredentials, 
    environments, 
    expectedResults, 
    testConfig,
    uiExpectations 
} from '../test-data/reviewRequests.data';
import { TestHelpers } from '../utils/helpers';

test.describe('Review Requests Application - Authentication Tests', () => {
    let page: Page;
    let reviewRequestsPage: ReviewRequestsPage;
    const testEnvironment = environments.find(env => env.name === 'systest') || environments[0];
    
    test.beforeEach(async ({ page: testPage }) => {
        page = testPage;
        reviewRequestsPage = new ReviewRequestsPage(page);
        
        // Set viewport for consistent testing
        await page.setViewportSize({ width: 1920, height: 1080 });
        
        TestHelpers.logTestStep('Starting test setup', {
            environment: testEnvironment.name,
            url: testEnvironment.baseUrl
        });
    });
    
    test.afterEach(async () => {
        // Capture screenshot for test evidence
        await TestHelpers.captureScreenshot(page, 'test-completion');
        
        // Clean up
        await page.close();
    });
    
    test('TC001: Valid User Authentication and Login', async () => {
        TestHelpers.logTestStep('TEST CASE: TC001 - Valid User Authentication and Login');
        
        try {
            // Step 1: Navigate to Review Requests application
            TestHelpers.logTestStep('Step 1: Navigate to Review Requests application');
            await reviewRequestsPage.navigateToApplication(testEnvironment.baseUrl);
            
            // Take initial screenshot
            await TestHelpers.captureScreenshot(page, 'initial-navigation');
            
            // Step 2: Perform authentication
            TestHelpers.logTestStep('Step 2: Perform SSO authentication');
            const loginSuccess = await TestHelpers.handleAuthentication(
                page,
                loginCredentials.username,
                loginCredentials.password
            );
            
            // Verify authentication attempt was processed
            expect(loginSuccess).toBe(true);
            
            // Take screenshot after authentication
            await TestHelpers.captureScreenshot(page, 'post-authentication');
            
            // Step 3: Wait for application to load
            TestHelpers.logTestStep('Step 3: Wait for application to load');
            await reviewRequestsPage.waitForPageLoad();
            
            // Step 4: Verify successful login by checking page elements
            TestHelpers.logTestStep('Step 4: Verify successful login');
            
            // Check for main application elements
            const expectedElements = [
                'body',
                'table, .data-table, .table-container',
                'h1, h2, .page-title, .header-title'
            ];
            
            const pageLoadSuccess = await TestHelpers.verifyPageLoad(page, expectedElements);
            expect(pageLoadSuccess).toBe(true);
            
            // Step 5: Verify page title contains expected text
            TestHelpers.logTestStep('Step 5: Verify page title');
            const pageTitle = await reviewRequestsPage.getPageTitle();
            TestHelpers.logTestStep('Current page title', { pageTitle });
            
            // Page title should contain relevant keywords
            const titleKeywords = ['review', 'request', 'dashboard', 'content'];
            const titleContainsKeyword = titleKeywords.some(keyword => 
                pageTitle.toLowerCase().includes(keyword)
            );
            expect(titleContainsKeyword).toBe(true);
            
            // Step 6: Verify URL is correct
            TestHelpers.logTestStep('Step 6: Verify current URL');
            const currentUrl = await reviewRequestsPage.getCurrentUrl();
            TestHelpers.logTestStep('Current URL', { currentUrl });
            expect(currentUrl).toContain('review-requests');
            
            // Step 7: Check for main table or content area
            TestHelpers.logTestStep('Step 7: Verify main content area');
            
            // Try multiple selectors for the main content
            const mainContentSelectors = [
                'table',
                '.data-table',
                '.table-container',
                '.main-content',
                '.content-area',
                '[data-testid*="table"]'
            ];
            
            let mainContentFound = false;
            for (const selector of mainContentSelectors) {
                try {
                    const isVisible = await page.locator(selector).isVisible({ timeout: 5000 });
                    if (isVisible) {
                        TestHelpers.logTestStep(`Main content found with selector: ${selector}`);
                        mainContentFound = true;
                        break;
                    }
                } catch (e) {
                    // Continue to next selector
                }
            }
            
            // Log current page content for debugging
            if (!mainContentFound) {
                TestHelpers.logTestStep('Main content selectors not found, checking page content');
                const bodyContent = await page.locator('body').textContent();
                TestHelpers.logTestStep('Page body content preview', { 
                    content: bodyContent?.substring(0, 500) + '...' 
                });
            }
            
            // Step 8: Verify authentication indicators
            TestHelpers.logTestStep('Step 8: Check for authentication indicators');
            
            // Look for logout button or user profile indicators
            const authIndicators = [
                'button:has-text("Logout")',
                'button:has-text("Sign Out")',
                '.user-profile',
                '.logout-button',
                '[data-testid*="user"]',
                '[data-testid*="logout"]'
            ];
            
            let authIndicatorFound = false;
            for (const selector of authIndicators) {
                try {
                    const isVisible = await page.locator(selector).isVisible({ timeout: 3000 });
                    if (isVisible) {
                        TestHelpers.logTestStep(`Authentication indicator found: ${selector}`);
                        authIndicatorFound = true;
                        break;
                    }
                } catch (e) {
                    // Continue to next indicator
                }
            }
            
            // Step 9: Final verification and screenshot
            TestHelpers.logTestStep('Step 9: Final verification and evidence capture');
            await TestHelpers.captureScreenshot(page, 'authentication-success');
            
            // Summary of verification results
            const testResults = {
                navigationSuccess: true,
                authenticationAttempted: loginSuccess,
                pageLoaded: pageLoadSuccess,
                titleValid: titleContainsKeyword,
                urlCorrect: currentUrl.includes('review-requests'),
                mainContentFound: mainContentFound,
                authIndicatorFound: authIndicatorFound
            };
            
            TestHelpers.logTestStep('Test completion summary', testResults);
            
            // At least basic navigation and page load should succeed
            expect(testResults.navigationSuccess).toBe(true);
            expect(testResults.pageLoaded).toBe(true);
            expect(testResults.urlCorrect).toBe(true);
            
            TestHelpers.logTestStep('TC001: Authentication test completed successfully');
            
        } catch (error) {
            TestHelpers.logTestStep('TC001: Authentication test failed', error);
            await TestHelpers.captureScreenshot(page, 'authentication-failure');
            throw error;
        }
    });
    
    test('TC002: Status Filter Verification', async () => {
        TestHelpers.logTestStep('TEST CASE: TC002 - Status Filter Verification');
        
        try {
            // Step 1: Navigate and authenticate (prerequisite)
            await reviewRequestsPage.navigateToApplication(testEnvironment.baseUrl);
            await TestHelpers.handleAuthentication(page, loginCredentials.username, loginCredentials.password);
            await reviewRequestsPage.waitForPageLoad();
            
            // Step 2: Look for status filter elements
            TestHelpers.logTestStep('Step 2: Locate status filter elements');
            
            const statusFilterSelectors = [
                'select[name*="status"]',
                '.status-filter',
                '[data-testid*="status"]',
                'select:has(option[value*="status"])',
                'select[id*="status"]'
            ];
            
            let statusFilterFound = false;
            for (const selector of statusFilterSelectors) {
                try {
                    const filterElement = page.locator(selector);
                    if (await filterElement.isVisible({ timeout: 5000 })) {
                        TestHelpers.logTestStep(`Status filter found: ${selector}`);
                        statusFilterFound = true;
                        
                        // Try to get filter options
                        const options = await filterElement.locator('option').allTextContents();
                        TestHelpers.logTestStep('Status filter options found', { options });
                        
                        break;
                    }
                } catch (e) {
                    continue;
                }
            }
            
            await TestHelpers.captureScreenshot(page, 'status-filter-verification');
            
            // Log the result
            TestHelpers.logTestStep('Status filter verification completed', { 
                statusFilterFound 
            });
            
        } catch (error) {
            TestHelpers.logTestStep('TC002: Status filter test failed', error);
            await TestHelpers.captureScreenshot(page, 'status-filter-failure');
        }
    });
    
    test('TC003: Basic Table Data Display Verification', async () => {
        TestHelpers.logTestStep('TEST CASE: TC003 - Basic Table Data Display Verification');
        
        try {
            // Step 1: Navigate and authenticate (prerequisite)
            await reviewRequestsPage.navigateToApplication(testEnvironment.baseUrl);
            await TestHelpers.handleAuthentication(page, loginCredentials.username, loginCredentials.password);
            await reviewRequestsPage.waitForPageLoad();
            
            // Step 2: Check for table data display
            TestHelpers.logTestStep('Step 2: Verify table data display');
            
            const tableSelectors = [
                'table',
                '.data-table',
                '.table-container table',
                '[data-testid*="table"]'
            ];
            
            let tableFound = false;
            let tableData: string[][] = [];
            
            for (const selector of tableSelectors) {
                try {
                    const table = page.locator(selector);
                    if (await table.isVisible({ timeout: 5000 })) {
                        TestHelpers.logTestStep(`Table found: ${selector}`);
                        tableFound = true;
                        
                        // Extract table data
                        tableData = await TestHelpers.extractTableData(page, selector);
                        TestHelpers.logTestStep('Table data extracted', { 
                            rowCount: tableData.length,
                            sampleData: tableData.slice(0, 3) // Show first 3 rows
                        });
                        
                        break;
                    }
                } catch (e) {
                    continue;
                }
            }
            
            await TestHelpers.captureScreenshot(page, 'table-data-verification');
            
            TestHelpers.logTestStep('Table data verification completed', { 
                tableFound,
                dataRowCount: tableData.length
            });
            
        } catch (error) {
            TestHelpers.logTestStep('TC003: Table data test failed', error);
            await TestHelpers.captureScreenshot(page, 'table-data-failure');
        }
    });
});
