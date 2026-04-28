# Test Scenarios for Review Requests - Bundling Analysis

## Document Information
- **Created Date:** August 5, 2025
- **Application:** Review Requests Application
- **Feature:** Bundling Analysis Implementation
- **Requirements Source:** [Confluence - Review Requests - Bundling Analysis](https://icis-lnrs.atlassian.net/wiki/spaces/DASH/pages/344818457/Review+Requests+-+Bundling+Analysis)
- **Application URL:** https://authoring.systest.cha.rbxd.ds/review-requests/

---

## Requirements Summary

Based on the Confluence documentation, the new bundling feature includes:

### Core Bundling Rules
- Bundle formation based on **Market** and **Location** (same values)
- Minimum 2 records required to form a bundle
- Bundle persists even if only 1 record remains later
- Only "Ready for Review" and "In Review" status records are bundled
- Correction records are NOT bundled
- Records with null Market or Location appear individually

### UI Changes
- Remove "All" tab and "Correction Status" tab
- Correction records appear in respective status tabs (Ready for Review/In Review)
- Bundles display as single expandable rows
- Lock mechanism for bundles with radio buttons

---

## Test Scenarios

### **Category 1: Bundle Formation and Display**

#### **TC-001: Basic Bundle Formation**
**Objective:** Verify bundles are created when 2+ records have same Market and Location
**Preconditions:** 
- Login to review requests application
- Have at least 2 records with same Market and Location in Ready for Review status

**Test Steps:**
1. Navigate to Review Requests page
2. Click on "Ready for Review" tab
3. Observe records with same Market and Location

**Expected Results:**
- Records with identical Market and Location are grouped into a single bundle row
- Bundle row shows expand/collapse icon on the left
- Bundle appears as one row in the main table

**Priority:** High

---

#### **TC-002: Bundle Field Population**
**Objective:** Verify bundle row displays aggregated data from child records correctly
**Preconditions:** Bundle exists with multiple child records

**Test Steps:**
1. Navigate to a bundle in Ready for Review tab
2. Note the bundle row field values
3. Expand the bundle to see child records
4. Compare bundle fields with child record data

**Expected Results:**
- **Date Submitted:** Shows earliest submission date from bundled records
- **Content:** Shows comma-separated list of record titles
- **Content Type:** Shows "multiple" if different types, else shows shared type
- **Market/Location:** Shows the grouping key values
- **Schedule Publish:** Shows nearest future schedule publish date
- **Author:** Shows single name if same author, else comma-separated list
- **Status:** Same across all records in bundle

**Priority:** High

---

#### **TC-003: Bundle Persistence**
**Objective:** Verify bundle remains even when only 1 record is left
**Preconditions:** Bundle exists with 2+ records

**Test Steps:**
1. Create a bundle with 2 records
2. Move one record to different status
3. Verify remaining record still appears as bundle

**Expected Results:**
- Single remaining record still displays as bundle (not standalone)
- Expand icon remains visible
- Bundle structure is maintained

**Priority:** Medium

---

#### **TC-004: Null Market/Location Handling**
**Objective:** Verify records with null Market or Location appear individually
**Preconditions:** Records exist with null Market or Location values

**Test Steps:**
1. Navigate to records with null Market or Location
2. Verify these records don't bundle with others
3. Check individual record display

**Expected Results:**
- Records with null Market or Location appear as individual records
- No bundling occurs for null value records
- Individual records display without expand icon

**Priority:** Medium

---

### **Category 2: Status-Based Navigation Changes**

#### **TC-005: Tab Structure Verification**
**Objective:** Verify "All" and "Correction Status" tabs are removed
**Preconditions:** Access to review requests application

**Test Steps:**
1. Navigate to Review Requests page
2. Observe available tabs
3. Count and verify tab names

**Expected Results:**
- "All" tab is not visible
- "Correction Status" tab is not visible
- Only status-specific tabs remain: Ready for Review, In Review, Ready to Publish
- Correction ready for review and correction in review tabs are removed

**Priority:** High

---

#### **TC-006: Correction Records in Status Tabs**
**Objective:** Verify correction records appear in appropriate status tabs
**Preconditions:** Correction records exist in different statuses

**Test Steps:**
1. Create correction records in "Ready for Review" status
2. Create correction records in "In Review" status
3. Navigate to respective tabs
4. Verify correction records are visible

**Expected Results:**
- Correction "Ready for Review" records appear under "Ready for Review" tab
- Correction "In Review" records appear under "In Review" tab
- Correction records display as standalone entries (not bundled)

**Priority:** High

---

### **Category 3: Status-Based Bundling Rules**

#### **TC-007: Bundling Only in Specific Statuses**
**Objective:** Verify bundling only occurs in Ready for Review and In Review statuses
**Preconditions:** Records with same Market/Location in different statuses

**Test Steps:**
1. Create records with same Market/Location in "Ready to Publish" status
2. Create records with same Market/Location in "Ready for Review" status
3. Create records with same Market/Location in "In Review" status
4. Navigate to each status tab

**Expected Results:**
- Records in "Ready for Review" status are bundled if Market/Location match
- Records in "In Review" status are bundled if Market/Location match
- Records in "Ready to Publish" status appear individually (no bundling)

**Priority:** High

---

#### **TC-008: Correction Records No Bundling**
**Objective:** Verify correction records are not bundled even with matching Market/Location
**Preconditions:** Correction records with same Market/Location exist

**Test Steps:**
1. Create correction records with identical Market and Location
2. Navigate to appropriate status tab
3. Verify correction records display

**Expected Results:**
- Correction records with same Market/Location appear as individual records
- No bundling occurs for correction records
- Each correction record has separate row

**Priority:** High

---

### **Category 4: Bundle Expand/Collapse Functionality**

#### **TC-009: Bundle Expansion**
**Objective:** Verify bundle can be expanded to show child records
**Preconditions:** Bundle exists with multiple child records

**Test Steps:**
1. Navigate to a collapsed bundle
2. Click on expand icon
3. Observe child records display
4. Verify child record details

**Expected Results:**
- Bundle expands to show all child records
- Child records display with full details
- Expand icon changes to collapse icon
- All child records are visible within the bundle

**Priority:** High

---

#### **TC-010: Bundle Collapse**
**Objective:** Verify expanded bundle can be collapsed
**Preconditions:** Bundle is in expanded state

**Test Steps:**
1. Navigate to an expanded bundle
2. Click on collapse icon
3. Observe bundle collapse

**Expected Results:**
- Bundle collapses to single row
- Child records are hidden
- Collapse icon changes to expand icon
- Bundle summary row remains visible

**Priority:** High

---

### **Category 5: Pagination with Bundles**

#### **TC-011: Bundle Pagination Count**
**Objective:** Verify bundles count as single rows for pagination
**Preconditions:** Multiple bundles and individual records exist

**Test Steps:**
1. Navigate to page with pagination enabled
2. Set page size to 10
3. Count visible rows (bundles + individual records)
4. Expand some bundles

**Expected Results:**
- Each collapsed bundle counts as 1 row for pagination
- Page shows maximum 10 top-level rows (bundles + individuals)
- Expanding bundles doesn't affect pagination count
- Expanded content remains on same page

**Priority:** Medium

---

#### **TC-012: Pagination Navigation with Expanded Bundles**
**Objective:** Verify pagination works correctly with expanded bundles
**Preconditions:** Multiple pages of data with expanded bundles

**Test Steps:**
1. Expand bundles on current page
2. Navigate to next page
3. Return to previous page
4. Verify bundle states

**Expected Results:**
- Pagination navigation works correctly with expanded bundles
- Bundle expansion state may reset on page navigation
- Content remains properly paginated

**Priority:** Medium

---

### **Category 6: Filtering with Bundles**

#### **TC-013: Bundle Filtering - Partial Match**
**Objective:** Verify bundle appears when at least one child record matches filter
**Preconditions:** Bundle with mixed content types exists

**Test Steps:**
1. Create bundle with child records having different content types
2. Apply content type filter matching only some child records
3. Observe bundle and expansion behavior

**Expected Results:**
- Bundle appears in filtered results if at least one child matches
- When expanded, only matching child records are shown
- Non-matching child records are hidden

**Priority:** High

---

#### **TC-014: Bundle Filtering - No Match**
**Objective:** Verify bundle is hidden when no child records match filter
**Preconditions:** Bundle exists with specific content types

**Test Steps:**
1. Apply filter that doesn't match any child records in bundle
2. Observe bundle visibility

**Expected Results:**
- Bundle is completely hidden from results
- Bundle doesn't appear in filtered view
- Other matching individual records remain visible

**Priority:** High

---

#### **TC-015: Multiple Filter Application**
**Objective:** Verify multiple filters work correctly with bundles
**Preconditions:** Bundles with various Market, Location, Content Type combinations

**Test Steps:**
1. Apply multiple filters (Market + Content Type)
2. Verify bundle visibility and child record filtering
3. Clear filters and verify full bundle restoration

**Expected Results:**
- Bundles appear only if children match ALL active filters
- Expanded view shows only matching child records
- Filter clearing restores full bundle visibility

**Priority:** Medium

---

### **Category 7: Sorting with Bundles**

#### **TC-016: Bundle Sorting by Date**
**Objective:** Verify bundles sort correctly by aggregated date fields
**Preconditions:** Multiple bundles with different date ranges

**Test Steps:**
1. Sort by "Date Submitted" column
2. Verify bundle order
3. Expand bundles to verify aggregation logic

**Expected Results:**
- Bundles sort based on earliest submission date among child records
- Sort order is maintained between bundles and individual records
- Bundle internal order is not affected by external sort

**Priority:** Medium

---

#### **TC-017: Bundle Sorting by Schedule Publish**
**Objective:** Verify bundles sort correctly by schedule publish date
**Preconditions:** Bundles with different schedule publish dates

**Test Steps:**
1. Sort by "Scheduled publish" column
2. Verify bundle order
3. Confirm aggregation uses nearest future date

**Expected Results:**
- Bundles sort based on nearest future schedule publish date
- Mixed sorting works correctly with individual records
- Sort reflects proper date aggregation logic

**Priority:** Medium

---

### **Category 8: Collaborative Locking Mechanism**

#### **TC-018: Bundle Lock Acquisition**
**Objective:** Verify user can lock entire bundle
**Preconditions:** Bundle exists in Ready for Review status, user has lock permissions

**Test Steps:**
1. Navigate to bundle in Ready for Review
2. Click lock radio button for bundle
3. Verify lock status display
4. Check child record access

**Expected Results:**
- Bundle lock is acquired successfully
- Lock status shows current user as owner
- All child records in bundle are locked
- Lock icon/indicator is visible

**Priority:** High

---

#### **TC-019: Bundle Lock Inheritance**
**Objective:** Verify locking bundle locks all child records
**Preconditions:** Bundle with multiple child records

**Test Steps:**
1. Lock the bundle
2. Expand bundle to view child records
3. Attempt to access child records individually
4. Verify Review button states

**Expected Results:**
- All child records show locked status
- Review buttons are disabled for locked child records
- Lock applies to entire bundle contents
- Individual child records cannot be accessed while bundle is locked

**Priority:** High

---

#### **TC-020: Bundle Lock by Another User**
**Objective:** Verify behavior when bundle is locked by different user
**Preconditions:** Bundle locked by User A, accessing as User B

**Test Steps:**
1. User A locks a bundle
2. Login as User B
3. Navigate to the same bundle
4. Verify access restrictions

**Expected Results:**
- Bundle shows locked status with User A as owner
- Review button is disabled for User B
- Child records are visible but Review buttons disabled
- Lock status clearly indicates locking user

**Priority:** High

---

#### **TC-021: Bundle Lock Transfer**
**Objective:** Verify another user can take ownership of locked bundle
**Preconditions:** Bundle locked by User A, accessing as User B

**Test Steps:**
1. User A locks bundle
2. User B clicks on locked bundle
3. Verify lock transfer functionality
4. Check Camunda task claiming

**Expected Results:**
- User B can take ownership by clicking locked bundle
- Lock transfers from User A to User B
- Camunda tasks are unclaimed from User A and claimed by User B
- Lock status updates to show User B as owner

**Priority:** High

---

#### **TC-022: Bundle Unlock**
**Objective:** Verify bundle can be unlocked by owner
**Preconditions:** User has locked a bundle

**Test Steps:**
1. Lock a bundle
2. Unlock the same bundle
3. Verify unlock status and access restoration

**Expected Results:**
- Bundle unlock is successful
- All child records become accessible
- Review buttons are enabled
- Camunda tasks are released

**Priority:** High

---

### **Category 9: Workflow Integration (Camunda)**

#### **TC-023: Bundle Lock and Camunda Task Claiming**
**Objective:** Verify bundle locking claims all associated Camunda tasks
**Preconditions:** Bundle with multiple records having Camunda tasks

**Test Steps:**
1. Verify Camunda tasks exist for bundle child records
2. Lock the bundle
3. Check Camunda task assignments
4. Verify task claiming for current user

**Expected Results:**
- All Camunda tasks associated with bundle records are claimed
- Tasks are assigned to user who locked bundle
- Task claiming is automatic upon bundle lock
- Task status reflects proper assignment

**Priority:** High

---

#### **TC-024: Status Transition with Locked Bundle**
**Objective:** Verify lock persists during status transitions
**Preconditions:** Locked bundle in Ready for Review status

**Test Steps:**
1. Lock bundle in Ready for Review
2. Move bundle to In Review status
3. Verify lock persistence
4. Check Camunda task handling

**Expected Results:**
- Lock persists through Ready for Review ↔ In Review transitions
- Camunda tasks are properly transitioned with lock maintained
- New tasks created during transition are auto-claimed
- Lock ownership remains with original user

**Priority:** High

---

#### **TC-025: Bundle Lock and Individual Record Review**
**Objective:** Verify individual records can be reviewed before bundle lock
**Preconditions:** Unlocked bundle with multiple child records

**Test Steps:**
1. Review individual child record from unlocked bundle
2. Attempt to lock bundle while child record is under review
3. Verify lock acquisition behavior

**Expected Results:**
- Individual records can be reviewed before bundle is locked
- Bundle lock may be restricted if child record is actively under review
- Proper conflict resolution between individual and bundle locks
- Clear error messages for lock conflicts

**Priority:** Medium

---

### **Category 10: Edge Cases and Error Scenarios**

#### **TC-026: Bundle with Mixed Statuses**
**Objective:** Verify bundle behavior when child records have different statuses
**Preconditions:** Records with same Market/Location but different statuses

**Test Steps:**
1. Create records with same Market/Location
2. Move one record to different status
3. Verify bundle behavior in each status tab

**Expected Results:**
- Bundle appears only in status tabs where applicable records exist
- Bundle splits if child records move to non-bundling statuses
- Bundle reformation occurs if records return to bundling statuses

**Priority:** Medium

---

#### **TC-027: Large Bundle Performance**
**Objective:** Verify performance with bundles containing many records
**Preconditions:** Bundle with 50+ child records

**Test Steps:**
1. Create bundle with large number of child records
2. Expand and collapse bundle
3. Apply filters and sorting
4. Monitor performance

**Expected Results:**
- Bundle operations remain responsive with large child count
- Expansion/collapse performs within acceptable time limits
- Filtering and sorting work correctly regardless of bundle size
- No performance degradation in UI

**Priority:** Low

---

#### **TC-028: Bundle with Special Characters in Market/Location**
**Objective:** Verify bundle formation with special characters in grouping fields
**Preconditions:** Records with special characters in Market/Location

**Test Steps:**
1. Create records with special characters in Market/Location values
2. Verify bundle formation
3. Test expansion and filtering

**Expected Results:**
- Bundle formation works correctly with special characters
- No encoding issues in bundle display
- Filtering and sorting handle special characters properly
- Bundle persistence maintained with special character data

**Priority:** Low

---

#### **TC-029: Concurrent Bundle Operations**
**Objective:** Verify bundle behavior with concurrent user operations
**Preconditions:** Multiple users accessing same bundle

**Test Steps:**
1. User A expands bundle
2. User B locks the same bundle
3. User A attempts to interact with expanded records
4. Verify conflict resolution

**Expected Results:**
- Proper conflict resolution between concurrent operations
- Lock takes precedence over expansion states
- Clear user feedback for conflicting operations
- Data consistency maintained across user sessions

**Priority:** Medium

---

#### **TC-030: Bundle Auto-refresh Functionality**
**Objective:** Verify bundle behavior with auto-refresh when new records added
**Preconditions:** Existing bundle with auto-refresh enabled

**Test Steps:**
1. Monitor existing bundle
2. Add new record matching bundle's Market/Location
3. Verify auto-refresh behavior
4. Check bundle expansion and new record integration

**Expected Results:**
- New matching records are automatically added to existing bundle
- Auto-refresh updates bundle display without user intervention
- Bundle count and content update correctly
- Expansion state may be preserved or reset based on implementation

**Priority:** Medium

---

## Test Environment Setup

### Prerequisites
- Access to https://authoring.systest.cha.rbxd.ds/review-requests/
- Test user credentials: SptCmsTestEditor@cha.rbxd.ds / Passw0rd
- Browser: Chrome/Firefox latest versions
- Test data with various Market/Location combinations

### Test Data Requirements
- Records with identical Market/Location for bundling
- Records with null Market or Location values
- Correction records in different statuses
- Records with different content types, authors, and dates
- Large datasets for performance testing

---

## Acceptance Criteria Summary

✅ **Bundle Formation:** Records bundle correctly based on Market + Location
✅ **Status Restrictions:** Bundling only in Ready for Review and In Review
✅ **UI Changes:** All and Correction Status tabs removed
✅ **Expand/Collapse:** Bundles can be expanded and collapsed
✅ **Pagination:** Bundles count as single rows
✅ **Filtering:** Works with bundle child records
✅ **Sorting:** Uses aggregated bundle values
✅ **Locking:** Bundle locking with Camunda integration
✅ **Performance:** Acceptable performance with large bundles
✅ **Edge Cases:** Proper handling of special scenarios

---

## Risk Assessment

| Risk Level | Scenario | Mitigation |
|------------|----------|------------|
| High | Bundle lock conflicts | Implement clear conflict resolution |
| Medium | Performance with large bundles | Optimize expansion/collapse operations |
| Medium | Data consistency in concurrent access | Implement proper synchronization |
| Low | Special character handling | Thorough encoding validation |

---

*Document created: August 5, 2025*
*Total Test Scenarios: 30*
*Coverage: Functional, Integration, Performance, Edge Cases*
