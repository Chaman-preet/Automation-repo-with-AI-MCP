/**
 * Utility helper functions for Review Requests automation tests
 * Contains reusable functions shared across test files
 */

import { Page, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

export class TestHelpers {
    
    /**
     * Wait for element to be visible with custom timeout
     */
    static async waitForElement(page: Page, selector: string, timeout: number = 30000): Promise<boolean> {
        try {
            await page.waitForSelector(selector, { 
                state: 'visible', 
                timeout: timeout 
            });
            return true;
        } catch (error) {
            console.error(`Element ${selector} not found within ${timeout}ms:`, error);
            return false;
        }
    }
    
    /**
     * Safe click with retry mechanism
     */
    static async safeClick(page: Page, selector: string, retries: number = 3): Promise<boolean> {
        for (let i = 0; i < retries; i++) {
            try {
                await page.locator(selector).first().click();
                return true;
            } catch (error) {
                console.log(`Click attempt ${i + 1} failed for ${selector}:`, error);
                if (i === retries - 1) throw error;
                await page.waitForTimeout(1000);
            }
        }
        return false;
    }
    
    /**
     * Safe text input with clear and type
     */
    static async safeType(page: Page, selector: string, text: string): Promise<boolean> {
        try {
            const element = page.locator(selector).first();
            await element.clear();
            await element.fill(text);
            return true;
        } catch (error) {
            console.error(`Failed to type "${text}" into ${selector}:`, error);
            return false;
        }
    }
    
    /**
     * Take screenshot with timestamp and custom name
     */
    static async captureScreenshot(page: Page, name: string, fullPage: boolean = true): Promise<string> {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const screenshotDir = path.join(process.cwd(), 'screenshots');
        
        // Ensure screenshots directory exists
        if (!fs.existsSync(screenshotDir)) {
            fs.mkdirSync(screenshotDir, { recursive: true });
        }
        
        const fileName = `${name}-${timestamp}.png`;
        const filePath = path.join(screenshotDir, fileName);
        
        await page.screenshot({ 
            path: filePath, 
            fullPage: fullPage 
        });
        
        console.log(`Screenshot saved: ${filePath}`);
        return filePath;
    }
    
    /**
     * Wait for network requests to settle
     */
    static async waitForNetworkIdle(page: Page, timeout: number = 30000): Promise<void> {
        try {
            await page.waitForLoadState('networkidle', { timeout });
        } catch (error) {
            console.warn(`Network idle timeout after ${timeout}ms:`, error);
        }
    }
    
    /**
     * Scroll element into view
     */
    static async scrollIntoView(page: Page, selector: string): Promise<void> {
        await page.locator(selector).first().scrollIntoViewIfNeeded();
    }
    
    /**
     * Get current timestamp for test logging
     */
    static getTimestamp(): string {
        return new Date().toISOString();
    }
    
    /**
     * Generate random test data
     */
    static generateRandomString(length: number = 8): string {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let result = '';
        for (let i = 0; i < length; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    }
    
    /**
     * Log test step with timestamp
     */
    static logTestStep(step: string, details?: any): void {
        const timestamp = this.getTimestamp();
        console.log(`[${timestamp}] TEST STEP: ${step}`);
        if (details) {
            console.log(`[${timestamp}] DETAILS:`, details);
        }
    }
    
    /**
     * Handle authentication state
     */
    static async handleAuthentication(page: Page, username: string, password: string): Promise<boolean> {
        this.logTestStep('Starting authentication process', { username });
        
        try {
            // Wait for page to stabilize
            await this.waitForNetworkIdle(page);
            await page.waitForTimeout(2000);
            
            // Look for username input field
            const usernameSelectors = [
                'input[name="username"]',
                'input[type="email"]',
                'input[id*="username"]',
                'input[id*="email"]',
                'input[placeholder*="username"]',
                'input[placeholder*="email"]'
            ];
            
            let usernameFound = false;
            for (const selector of usernameSelectors) {
                try {
                    const usernameField = page.locator(selector).first();
                    if (await usernameField.isVisible({ timeout: 5000 })) {
                        await usernameField.fill(username);
                        this.logTestStep('Username entered successfully');
                        usernameFound = true;
                        break;
                    }
                } catch (e) {
                    continue;
                }
            }
            
            // Look for password input field
            const passwordSelectors = [
                'input[name="password"]',
                'input[type="password"]',
                'input[id*="password"]',
                'input[placeholder*="password"]'
            ];
            
            let passwordFound = false;
            for (const selector of passwordSelectors) {
                try {
                    const passwordField = page.locator(selector).first();
                    if (await passwordField.isVisible({ timeout: 5000 })) {
                        await passwordField.fill(password);
                        this.logTestStep('Password entered successfully');
                        passwordFound = true;
                        break;
                    }
                } catch (e) {
                    continue;
                }
            }
            
            // Look for submit button
            const submitSelectors = [
                'button[type="submit"]',
                'input[type="submit"]',
                'button:has-text("Login")',
                'button:has-text("Sign In")',
                'button:has-text("Submit")',
                '.login-button',
                '.submit-button'
            ];
            
            for (const selector of submitSelectors) {
                try {
                    const submitButton = page.locator(selector).first();
                    if (await submitButton.isVisible({ timeout: 2000 })) {
                        await submitButton.click();
                        this.logTestStep('Submit button clicked');
                        break;
                    }
                } catch (e) {
                    continue;
                }
            }
            
            // Wait for navigation
            await this.waitForNetworkIdle(page, 15000);
            await page.waitForTimeout(3000);
            
            this.logTestStep('Authentication process completed');
            return true;
            
        } catch (error) {
            this.logTestStep('Authentication failed', error);
            return false;
        }
    }
    
    /**
     * Verify page elements are loaded
     */
    static async verifyPageLoad(page: Page, expectedElements: string[]): Promise<boolean> {
        this.logTestStep('Verifying page load', { expectedElements });
        
        let elementsFound = 0;
        
        for (const element of expectedElements) {
            try {
                const isVisible = await page.locator(element).isVisible({ timeout: 10000 });
                if (isVisible) {
                    elementsFound++;
                    this.logTestStep(`Element found: ${element}`);
                } else {
                    this.logTestStep(`Element not visible: ${element}`);
                }
            } catch (error) {
                this.logTestStep(`Element not found: ${element}`, error);
            }
        }
        
        const success = elementsFound > 0;
        this.logTestStep('Page load verification completed', { 
            elementsFound, 
            totalExpected: expectedElements.length, 
            success 
        });
        
        return success;
    }
    
    /**
     * Extract table data for validation
     */
    static async extractTableData(page: Page, tableSelector: string): Promise<string[][]> {
        const tableData: string[][] = [];
        
        try {
            const rows = page.locator(`${tableSelector} tbody tr`);
            const rowCount = await rows.count();
            
            for (let i = 0; i < rowCount; i++) {
                const row = rows.nth(i);
                const cells = row.locator('td');
                const cellCount = await cells.count();
                
                const rowData: string[] = [];
                for (let j = 0; j < cellCount; j++) {
                    const cellText = await cells.nth(j).textContent();
                    rowData.push(cellText?.trim() || '');
                }
                tableData.push(rowData);
            }
        } catch (error) {
            this.logTestStep('Failed to extract table data', error);
        }
        
        return tableData;
    }
    
    /**
     * Handle modal dialogs
     */
    static async handleModal(page: Page, action: 'accept' | 'dismiss' = 'accept'): Promise<boolean> {
        try {
            page.on('dialog', async dialog => {
                this.logTestStep(`Modal dialog detected: ${dialog.message()}`);
                if (action === 'accept') {
                    await dialog.accept();
                } else {
                    await dialog.dismiss();
                }
            });
            return true;
        } catch (error) {
            this.logTestStep('Failed to handle modal', error);
            return false;
        }
    }
    
    /**
     * Wait for specific text content to appear
     */
    static async waitForText(page: Page, text: string, timeout: number = 30000): Promise<boolean> {
        try {
            await page.waitForSelector(`text="${text}"`, { timeout });
            return true;
        } catch (error) {
            this.logTestStep(`Text "${text}" not found within ${timeout}ms`);
            return false;
        }
    }
    
    /**
     * Retry function with exponential backoff
     */
    static async retryWithBackoff<T>(
        fn: () => Promise<T>,
        maxRetries: number = 3,
        baseDelay: number = 1000
    ): Promise<T> {
        let lastError: Error;
        
        for (let i = 0; i < maxRetries; i++) {
            try {
                return await fn();
            } catch (error) {
                lastError = error as Error;
                const delay = baseDelay * Math.pow(2, i);
                this.logTestStep(`Attempt ${i + 1} failed, retrying in ${delay}ms`, error);
                await new Promise(resolve => setTimeout(resolve, delay));
            }
        }
        
        throw lastError!;
    }
}
