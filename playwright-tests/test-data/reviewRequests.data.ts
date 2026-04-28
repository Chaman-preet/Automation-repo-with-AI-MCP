/**
 * Test data for Review Requests application
 * Contains credentials, test inputs, and expected results
 */

export interface LoginCredentials {
    username: string;
    password: string;
}

export interface TestEnvironment {
    baseUrl: string;
    name: string;
}

export interface StatusFilterOptions {
    value: string;
    displayName: string;
}

export interface ExpectedResults {
    pageTitle: string;
    successMessage?: string;
    errorMessage?: string;
}

// Test environments
export const environments: TestEnvironment[] = [
    {
        name: 'systest',
        baseUrl: 'https://authoring.systest.cha.rbxd.ds/review-requests/'
    },
    {
        name: 'staging',
        baseUrl: 'https://authoring.staging.cha.rbxd.ds/review-requests/'
    }
];

// Login credentials
export const loginCredentials: LoginCredentials = {
    username: 'SptCmsTestEditor@cha.rbxd.ds',
    password: 'Passw0rd'
};

// Test user credentials for different scenarios
export const testUsers = {
    validUser: {
        username: 'SptCmsTestEditor@cha.rbxd.ds',
        password: 'Passw0rd'
    },
    invalidUser: {
        username: 'invalid@test.com',
        password: 'wrongpassword'
    }
};

// Status filter test data
export const statusFilterOptions: StatusFilterOptions[] = [
    { value: 'all', displayName: 'All' },
    { value: 'active', displayName: 'Active' },
    { value: 'completed', displayName: 'Completed' },
    { value: 'pending', displayName: 'Pending' },
    { value: 'in-progress', displayName: 'In Progress' },
    { value: 'rejected', displayName: 'Rejected' }
];

// Content filter test data
export const contentFilterTestData = [
    'review',
    'request',
    'document',
    'content',
    'test',
    'sample'
];

// Expected results for different test scenarios
export const expectedResults: Record<string, ExpectedResults> = {
    loginSuccess: {
        pageTitle: 'Review Requests',
        successMessage: 'Login successful'
    },
    loginFailure: {
        pageTitle: 'Login',
        errorMessage: 'Invalid credentials'
    },
    statusFilter: {
        pageTitle: 'Review Requests'
    },
    contentFilter: {
        pageTitle: 'Review Requests'
    },
    pagination: {
        pageTitle: 'Review Requests'
    }
};

// Test timeouts and delays
export const testConfig = {
    defaultTimeout: 30000,
    shortTimeout: 5000,
    longTimeout: 60000,
    pageLoadDelay: 2000,
    actionDelay: 1000,
    maxRetries: 3
};

// UI element expectations
export const uiExpectations = {
    minTableRows: 0,
    maxTableRows: 50,
    expectedTableHeaders: [
        'Title',
        'Status',
        'Created Date',
        'Updated Date',
        'Author',
        'Actions'
    ],
    paginationElements: [
        'Previous',
        'Next',
        'Page Numbers',
        'Items per page'
    ]
};

// Test scenarios priority mapping
export const testScenarios = {
    authentication: {
        priority: 'high',
        category: 'smoke',
        testCases: [
            'Valid user login',
            'Invalid user login',
            'SSO authentication',
            'Session timeout',
            'Logout functionality'
        ]
    },
    statusFiltering: {
        priority: 'high',
        category: 'regression',
        testCases: [
            'Filter by All status',
            'Filter by Active status',
            'Filter by Completed status',
            'Filter by Pending status',
            'Reset filters'
        ]
    },
    contentFiltering: {
        priority: 'medium',
        category: 'regression',
        testCases: [
            'Search by keyword',
            'Clear search',
            'Search with no results',
            'Case insensitive search'
        ]
    },
    tableDisplay: {
        priority: 'high',
        category: 'smoke',
        testCases: [
            'Table data display',
            'Table headers verification',
            'Empty state handling',
            'Data sorting'
        ]
    },
    pagination: {
        priority: 'medium',
        category: 'regression',
        testCases: [
            'Navigate to next page',
            'Navigate to previous page',
            'Jump to specific page',
            'Change items per page'
        ]
    }
};

// Error messages and validation text
export const validationMessages = {
    requiredField: 'This field is required',
    invalidCredentials: 'Invalid username or password',
    sessionExpired: 'Your session has expired',
    networkError: 'Network connection error',
    noDataFound: 'No data found',
    loadingData: 'Loading...'
};

// Browser and viewport configurations
export const browserConfig = {
    viewport: {
        width: 1920,
        height: 1080
    },
    headless: false,
    slowMo: 500,
    screenshot: {
        mode: 'on-failure',
        fullPage: true
    },
    video: {
        mode: 'retain-on-failure',
        size: { width: 1920, height: 1080 }
    }
};
