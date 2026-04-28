**TASK: Execute Test Scenario from JIRA using MCP Tools**
 
**OBJECTIVE:** 
Execute a specific test scenario from the JIRA ticket and update the test status, using **only MCP tools** (no custom automation scripts).
 
**REQUIREMENTS:**
 
1. **Browser Navigation:**
   - Navigate to: https://authoring.systest.cha.rbxd.ds/review-requests/
   - Use credentials: 
     - Username: SptCmsTestEditor@cha.rbxd.ds
     - Password: Passw0rd
   - Mode: Headful (visible browser)
   - Tool: Use Playwright MCP

2. **Read the scenerio from JIRA**
   - JIRA ticket: https://icis-lnrs.atlassian.net/browse/DASHBOARD-15198
   - Tool: Use Atlassian MCP
   - Action: Read the description to understand the scenario
   - Output: Once executed, Write the status in the comment section of the JIRA ticket
 
3. **Execution Flow:**
   a. Access the JIRA ticket to analyze the requirement
   b. Open the browser in **headful** mode
   c. Navigate to the application using the provided credentials
   d. Analyze functionalities to be tested
   e. List down all possible test scenarios for the application
   f. Select the 3 most appropriate test scenarios for testing
   g. Write them to the comment section of the JIRA ticket
   h. Execute the specified test scenario from the JIRA ticket
   i. Update the execution status in front of the test scenario in the JIRA comment section
   j. Provide **detailed logs** of the test execution in the chat
   k. Take a **screenshot** of the application state during execution
   l. Close the browser after test execution

4. **Automation Script Reference:**
   - After completing all steps, Generate a typescript based playwright test only if asked in scenerio using project's test framework.
   - Use Page Object Model (POM) approach.
   - Structure your test like- 
      
      /playwright-tests
      │
      ├── 📁 tests
      │   └── 📄 userRegistration.test.ts       # Actual test cases written using Playwright
      │
      ├── 📁 locators
      │   └── 📄 userRegistration.locators.ts   # Page Object Model (POM) file containing locators
      │
      ├── 📁 test-data
      │   └── 📄 userRegistration.data.ts       # Test data such as input values, expected results
      │
      ├── 📁 utils
      │   └── 📄 helpers.ts                     # Utility functions shared across tests (optional)
      │
      ├── 📄 playwright.config.ts              # Playwright configuration file
      └── 📄 tsconfig.json                      # TypeScript configuration



5. **Run and iterate**
   - Save the generated file to the correct test directory.
   - Execute the test using playrwight runner.
   - Fix failures and re-run until the test passes reliably.

6. **Push to Github**
   - Commit and push the changes to the git repository. Use Github repo- https://github.com/LexisNexis-RBA/dsg-tasklist-mcp-test-repo.git

**CONSTRAINTS:**
   - Use **only** MCP tools (Playwright, Atlassian)
   - **Do not** use any custom automation scripts
   - Only write test scenarios when prompted to do so
   - Handle all errors gracefully and report them clearly
   - Document each step taken and its result
 
**DELIVERABLES:**
- Confirmation of successful navigation
- Screenshot of application state
- Updated JIRA ticket with test status
- Summary of actions performed