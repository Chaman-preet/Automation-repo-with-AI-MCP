# Review Requests Automation Test Framework

## Overview

This automated test framework is designed for testing the Review Requests application using **Playwright** with **TypeScript**. The framework follows the **Page Object Model (POM)** design pattern and is structured to support maintainable, scalable test automation.

## Framework Structure

```
/playwright-tests
│
├── 📁 tests
│   └── 📄 reviewRequestsAuthentication.test.ts    # Authentication test suite
│
├── 📁 locators
│   └── 📄 reviewRequests.locators.ts              # Page Object Model with locators
│
├── 📁 test-data
│   └── 📄 reviewRequests.data.ts                  # Test data and configurations
│
├── 📁 utils
│   ├── 📄 helpers.ts                              # Utility functions
│   ├── 📄 global-setup.ts                         # Global test setup
│   └── 📄 global-teardown.ts                      # Global test teardown
│
├── 📄 playwright.config.ts                        # Playwright configuration
├── 📄 tsconfig.json                               # TypeScript configuration
├── 📄 package.json                                # Dependencies and scripts
└── 📄 README.md                                   # This file
```

## Test Scenarios Covered

### 1. Authentication Tests (TC001-TC003)

- **TC001: Valid User Authentication and Login**
  - Navigate to Review Requests application
  - Perform SSO authentication with test credentials
  - Verify successful login and page load
  - Validate URL and page elements

- **TC002: Status Filter Verification**
  - Verify status filter functionality
  - Check filter options availability
  - Test filter interactions

- **TC003: Basic Table Data Display Verification**
  - Verify table data is displayed correctly
  - Extract and validate table information
  - Check table structure and content

## Prerequisites

1. **Node.js** (v18 or higher)
2. **npm** or **yarn**
3. **Playwright** browsers installed

## Installation

1. Navigate to the test framework directory:
   ```bash
   cd playwright-tests
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Playwright browsers:
   ```bash
   npm run install:browsers
   ```

4. Install system dependencies (if needed):
   ```bash
   npm run install:deps
   ```

## Running Tests

### Basic Test Execution

```bash
# Run all tests
npm test

# Run tests in headed mode (visible browser)
npm run test:headed

# Run in debug mode
npm run test:debug
```

### Browser-Specific Execution

```bash
# Run tests in Chrome only
npm run test:chromium

# Run tests in Firefox only
npm run test:firefox

# Run tests in Safari only
npm run test:webkit
```

### Specific Test Suites

```bash
# Run only authentication tests
npm run test:auth

# Run tests in parallel
npm run test:parallel
```

### View Test Reports

```bash
# Open HTML report
npm run report
```

## Configuration

### Environment Variables

- `BASE_URL`: Base URL for the application (default: systest environment)
- `HEADLESS`: Run tests in headless mode (`true`/`false`)
- `SLOW_MO`: Slow down operations by milliseconds for debugging

### Test Data Configuration

Modify `test-data/reviewRequests.data.ts` to update:
- Login credentials
- Environment URLs
- Test data values
- Expected results

### Browser Configuration

Update `playwright.config.ts` to modify:
- Browser settings
- Viewport sizes
- Timeout values
- Reporting options

## Test Reports and Artifacts

The framework generates:
- **HTML Report**: `playwright-report/index.html`
- **JSON Report**: `test-results/results.json`
- **JUnit Report**: `test-results/junit.xml`
- **Screenshots**: `screenshots/` directory
- **Videos**: `test-results/` directory (on failure)
- **Traces**: Available for debugging failed tests

## Framework Features

### 1. Page Object Model (POM)
- Clean separation of test logic and page elements
- Reusable page methods and locators
- Easy maintenance and updates

### 2. Utility Functions
- Common helper functions for interactions
- Screenshot capture with timestamps
- Network wait utilities
- Authentication helpers

### 3. Test Data Management
- Centralized test data configuration
- Environment-specific settings
- Reusable test scenarios

### 4. Robust Error Handling
- Retry mechanisms for flaky elements
- Detailed logging and error reporting
- Graceful failure handling

### 5. Cross-Browser Testing
- Support for Chrome, Firefox, Safari
- Mobile browser testing
- Consistent test execution across browsers

## Debugging and Troubleshooting

### Debug Mode
```bash
npm run test:debug
```

### Headed Mode
```bash
npm run test:headed
```

### View Traces
- After a test failure, open the HTML report
- Click on the failed test to view detailed traces

### Common Issues

1. **Element Not Found**: Check locators in POM files
2. **Timeout Issues**: Increase timeouts in configuration
3. **Authentication Failures**: Verify credentials and SSO setup
4. **Network Issues**: Check environment URLs and connectivity

## CI/CD Integration

The framework is configured for CI/CD with:
- Automatic retry on failure
- Parallel execution support
- Multiple output formats
- Artifact collection

### GitLab CI Example

```yaml
test:
  stage: test
  script:
    - npm install
    - npm run install:browsers
    - npm test
  artifacts:
    when: always
    paths:
      - playwright-report/
      - screenshots/
    reports:
      junit: test-results/junit.xml
```

## Contributing

1. Follow the existing code structure
2. Add new test cases to appropriate test files
3. Update locators in POM files
4. Include proper error handling and logging
5. Add screenshots for test evidence

## Test Credentials

**Environment**: Systest
- **URL**: https://authoring.systest.cha.rbxd.ds/review-requests/
- **Username**: SptCmsTestEditor@cha.rbxd.ds
- **Password**: Passw0rd

## Support and Maintenance

For issues and questions:
1. Check the test reports for detailed error information
2. Review the framework documentation
3. Contact the QA Automation Team

---

**Framework Version**: 1.0.0  
**Last Updated**: August 29, 2025  
**Maintained By**: QA Automation Team
