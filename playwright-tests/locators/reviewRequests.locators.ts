/**
 * Page Object Model for Review Requests Application
 * Contains all locators and page-specific methods
 */

import { Page, Locator } from '@playwright/test';

export class ReviewRequestsPage {
    readonly page: Page;
    
    // Authentication locators
    readonly loginButton: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly submitButton: Locator;
    readonly logoutButton: Locator;
    
    // Main application locators
    readonly pageTitle: Locator;
    readonly reviewRequestsHeader: Locator;
    readonly statusFilter: Locator;
    readonly contentFilter: Locator;
    readonly dataTable: Locator;
    readonly tableRows: Locator;
    readonly paginationContainer: Locator;
    readonly loadingSpinner: Locator;
    
    // Status filter options
    readonly statusFilterOptions: Locator;
    readonly allStatusOption: Locator;
    readonly activeStatusOption: Locator;
    readonly completedStatusOption: Locator;
    readonly pendingStatusOption: Locator;
    
    // Table elements
    readonly tableHeaders: Locator;
    readonly tableBody: Locator;
    readonly noDataMessage: Locator;
    
    // Pagination elements
    readonly nextPageButton: Locator;
    readonly previousPageButton: Locator;
    readonly pageNumbers: Locator;
    readonly itemsPerPageSelect: Locator;
    
    constructor(page: Page) {
        this.page = page;
        
        // Authentication selectors
        this.loginButton = page.getByRole('button', { name: /login|sign in/i });
        this.usernameInput = page.locator('input[name="username"], input[type="email"], input[id*="username"], input[id*="email"]');
        this.passwordInput = page.locator('input[name="password"], input[type="password"], input[id*="password"]');
        this.submitButton = page.getByRole('button', { name: /submit|login|sign in/i });
        this.logoutButton = page.getByRole('button', { name: /logout|sign out/i });
        
        // Main application selectors
        this.pageTitle = page.locator('title');
        this.reviewRequestsHeader = page.locator('h1, h2, .page-title, .header-title').filter({ hasText: /review.request/i });
        this.statusFilter = page.locator('select[name*="status"], .status-filter, [data-testid*="status"]');
        this.contentFilter = page.locator('input[name*="search"], input[placeholder*="search"], .search-input');
        this.dataTable = page.locator('table, .data-table, .table-container');
        this.tableRows = page.locator('table tbody tr, .table-row');
        this.paginationContainer = page.locator('.pagination, .pager, [data-testid*="pagination"]');
        this.loadingSpinner = page.locator('.loading, .spinner, [data-testid*="loading"]');
        
        // Status filter options
        this.statusFilterOptions = page.locator('select[name*="status"] option, .status-option');
        this.allStatusOption = page.locator('option[value="all"], .status-option:has-text("All")');
        this.activeStatusOption = page.locator('option[value="active"], .status-option:has-text("Active")');
        this.completedStatusOption = page.locator('option[value="completed"], .status-option:has-text("Completed")');
        this.pendingStatusOption = page.locator('option[value="pending"], .status-option:has-text("Pending")');
        
        // Table elements
        this.tableHeaders = page.locator('table thead th, .table-header');
        this.tableBody = page.locator('table tbody, .table-body');
        this.noDataMessage = page.locator('.no-data, .empty-state, [data-testid*="no-data"]');
        
        // Pagination elements
        this.nextPageButton = page.locator('.pagination-next, [aria-label*="next"], .next-page');
        this.previousPageButton = page.locator('.pagination-prev, [aria-label*="previous"], .prev-page');
        this.pageNumbers = page.locator('.page-number, .pagination-page');
        this.itemsPerPageSelect = page.locator('select[name*="pageSize"], .items-per-page');
    }
    
    // Authentication methods
    async navigateToApplication(url: string) {
        await this.page.goto(url);
        await this.page.waitForLoadState('networkidle');
    }
    
    async performLogin(username: string, password: string) {
        // Handle SSO login flow
        await this.page.waitForTimeout(2000); // Wait for page to stabilize
        
        // Check if already logged in
        const isLoggedIn = await this.reviewRequestsHeader.isVisible().catch(() => false);
        if (isLoggedIn) {
            return true;
        }
        
        // Look for username field and enter credentials
        const usernameField = await this.usernameInput.first();
        if (await usernameField.isVisible()) {
            await usernameField.fill(username);
        }
        
        const passwordField = await this.passwordInput.first();
        if (await passwordField.isVisible()) {
            await passwordField.fill(password);
        }
        
        // Submit the form
        const submitBtn = await this.submitButton.first();
        if (await submitBtn.isVisible()) {
            await submitBtn.click();
        }
        
        // Wait for navigation and page load
        await this.page.waitForLoadState('networkidle');
        await this.page.waitForTimeout(3000);
        
        return true;
    }
    
    async verifyLoginSuccess() {
        // Verify successful login by checking for main application elements
        await this.page.waitForSelector('body', { timeout: 10000 });
        
        // Check for review requests header or main content
        const headerVisible = await this.reviewRequestsHeader.isVisible().catch(() => false);
        const tableVisible = await this.dataTable.isVisible().catch(() => false);
        
        return headerVisible || tableVisible;
    }
    
    // Status filter methods
    async selectStatusFilter(status: string) {
        await this.statusFilter.selectOption(status);
        await this.page.waitForLoadState('networkidle');
    }
    
    async verifyStatusFilterOptions() {
        await this.statusFilter.click();
        const options = await this.statusFilterOptions.allTextContents();
        return options;
    }
    
    // Table interaction methods
    async getTableRowCount() {
        return await this.tableRows.count();
    }
    
    async getTableHeaders() {
        return await this.tableHeaders.allTextContents();
    }
    
    async verifyTableDataDisplayed() {
        const rowCount = await this.getTableRowCount();
        return rowCount > 0;
    }
    
    // Content filtering methods
    async applyContentFilter(searchTerm: string) {
        await this.contentFilter.fill(searchTerm);
        await this.page.waitForLoadState('networkidle');
    }
    
    // Pagination methods
    async verifyPaginationExists() {
        return await this.paginationContainer.isVisible();
    }
    
    async clickNextPage() {
        if (await this.nextPageButton.isEnabled()) {
            await this.nextPageButton.click();
            await this.page.waitForLoadState('networkidle');
            return true;
        }
        return false;
    }
    
    async clickPreviousPage() {
        if (await this.previousPageButton.isEnabled()) {
            await this.previousPageButton.click();
            await this.page.waitForLoadState('networkidle');
            return true;
        }
        return false;
    }
    
    // Utility methods
    async takeScreenshot(name: string) {
        await this.page.screenshot({ 
            path: `screenshots/${name}-${Date.now()}.png`,
            fullPage: true 
        });
    }
    
    async waitForPageLoad() {
        await this.page.waitForLoadState('networkidle');
        await this.page.waitForTimeout(2000);
    }
    
    async getCurrentUrl() {
        return this.page.url();
    }
    
    async getPageTitle() {
        return await this.page.title();
    }
}
