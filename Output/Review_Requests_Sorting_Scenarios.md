# Review Requests Sorting Scenarios

**JIRA Ticket:** DASHBOARD-15313 - Sorting in review request with urgent records (dev only)  
**Date Created:** October 3, 2025  
**Based on Requirements:** Canvas Core - Review Requests - Bundling - Phase 1  
**Application URL:** https://authoring.systest.cha.rbxd.ds/review-requests

## Overview

This document contains detailed test scenarios for the sorting functionality in the Review Requests page when urgent records are present. The scenarios are based on actual application analysis and JIRA ticket requirements.

## Current Application Structure Analysis

### Observed UI Elements:
- **Table with columns:** Date submitted, Content, Content type, Scheduled publish, Market, Location, Author, Status
- **Sortable columns:** Date submitted (currently sorted with indicator), Scheduled publish
- **Bundle indicators:** "Expand" buttons for bundled items
- **Individual records:** Single entries without expand functionality
- **Content types:** Multiple, Pricing, Content, Forecast
- **Urgent indicators:** Observed "TestHarness - Urgent", "pricing urgent" entries
- **Action buttons:** Review button, Lock checkbox

### Current Data Examples:
```
- Bundle: "TestHarness - Melamine Asia-Pacific, TestHarness - Melamine Asia-Pacific - Trades, mEL" (Expandable)
- Urgent Pricing: "Styrene, Styrene China - MRP series, Test-Abhishek-marketReported, pricing urgent" 
- Urgent Bundle: "TestHarness - Urgent, TestHarness - urgent story"
- Individual Record: "Polyvinyl Chloride Europe"
```

## Sorting Logic Requirements

### Urgent Records Priority Sorting:
1. **Primary:** Scheduled publish date time (oldest date on top, ascending)
2. **Secondary:** Publish frequency of grids (higher frequency first - Daily > Weekly > Monthly > Quarterly)
3. **Tertiary:** Date Submitted for the grid (oldest date on top, ascending)

### Non-Urgent Records:
- Maintain existing sorting by submitted date time and scheduled publish columns
- Follow current column sorting behavior
- Publish frequency criteria does not apply to non-urgent records

---

## Detailed Test Scenarios

### Scenario 1: Single Urgent Record Outside Bundle

**Test Case ID:** TC_RR_SORT_001  
**Priority:** High  
**Type:** Functional

#### Test Objective:
Verify that a single urgent record outside any bundle moves to the top of the review request list while maintaining the existing order of other records and bundles.

#### Pre-conditions:
- User is logged into https://authoring.systest.cha.rbxd.ds/review-requests
- Review request page displays current mix of bundled and individual records
- No urgent records are currently at the top of the list
- Current sorting is by "Date submitted" (as observed with sort indicator)

#### Test Steps:
1. Navigate to Review Requests page
2. Note current sorting order and record positions
3. Identify the current sort column (Date submitted with indicator)
4. Add/create a new urgent individual record with:
   - Content: "Test Urgent Single Record"
   - Scheduled publish date: 2025-10-05 10:00
   - Date submitted: 2025-10-03 14:00
5. Refresh/reload the page to see updated sorting
6. Verify the urgent record positioning

#### Expected Results:
- Urgent record appears at the top of the table (position 1)
- All existing bundled records (with "Expand" buttons) maintain their relative order below urgent section
- Individual non-urgent records maintain their relative order
- Sort indicators remain functional for non-urgent section
- Lock/Review buttons functionality preserved

#### Test Data:
**Current Bundle Example:** "TestHarness - Melamine Asia-Pacific" (position preserved)  
**Current Individual Record:** "Polyvinyl Chloride Europe" (position preserved)  
**New Urgent Record:** Should appear above all existing records

---

### Scenario 2: Multiple Urgent Records Outside Bundles

**Test Case ID:** TC_RR_SORT_002  
**Priority:** High  
**Type:** Functional

#### Test Objective:
Verify correct sorting of multiple urgent individual records at the top according to priority rules.

#### Pre-conditions:
- User has access to Review Requests page
- Existing non-urgent records and bundles are present
- User can create/modify records to set urgent priority

#### Test Steps:
1. Navigate to Review Requests page
2. Create multiple urgent individual records with varying dates:

**Urgent Record A:**
- Content: "Pricing Grid - Steel Asia-Pacific Daily"
- Scheduled publish: 2025-10-05 08:00
- Date submitted: 2025-10-03 12:00
- Publish Frequency: Daily

**Urgent Record B:**
- Content: "Market Report - Aluminum Europe Weekly"
- Scheduled publish: 2025-10-09 15:00
- Date submitted: 2025-10-06 09:00
- Publish Frequency: Weekly

**Urgent Record C:**
- Content: "Pricing Grid - Polymer Global Daily"  
- Scheduled publish: 2025-10-09 15:00
- Date submitted: 2025-10-07 11:00
- Publish Frequency: Daily

3. Verify sorting order in urgent section
4. Confirm non-urgent records maintain position

#### Expected Results:
**Expected Order in Urgent Section:**
1. Urgent Record A (earliest scheduled publish: 2025-10-05, Daily frequency)
2. Urgent Record C (same scheduled date/time as B, but Daily > Weekly frequency)
3. Urgent Record B (same scheduled date/time as C, but Weekly frequency, later submission)

**Below Urgent Section:**
- Existing bundles like "TestHarness - Melamine Asia-Pacific" maintain relative order
- Individual records like "Polyvinyl Chloride Europe" maintain relative order
- Current sort indicator on "Date submitted" applies to non-urgent section

#### Validation Points:
- All urgent records have scheduled dates ≤ 2025-10-09 (past/current dates only)
- Publish frequency applied as secondary sort: Daily grids appear before Weekly grids
- Submission date acts as tertiary tiebreaker for same frequency
- Future dated records remain in non-urgent section with regular sorting

---

**Expected Order:** Record 3, Record 2, Record 1

---

### Scenario 2.1: Specific AC Example - Complex Date/Time Sorting

**Test Case ID:** TC_RR_SORT_002A  
**Priority:** High  
**Type:** Functional - AC Validation

#### Test Objective:
Validate the exact sorting behavior with specific date/time combinations as per AC requirements.

#### Pre-conditions:
- User has access to Review Requests page
- Ability to create urgent records with specific timestamps

#### Test Data - AC Example with Publish Frequency:
**Record A:** 
- Scheduled: 2025-10-05 04:00
- Submitted: 2025-10-04 12:00
- Publish Frequency: Daily
- Content: "Pricing Grid - Steel Asia-Pacific"

**Record B:** 
- Scheduled: 2025-10-07 07:00
- Submitted: 2025-10-03 12:00  
- Publish Frequency: Weekly
- Content: "Forecast Grid - Aluminum Europe"

**Record C:** 
- Scheduled: 2025-10-05 06:00
- Submitted: 2025-10-04 12:00
- Publish Frequency: Monthly
- Content: "Market Report - Copper Americas"

**Record D:** 
- Scheduled: 2025-10-07 07:00
- Submitted: 2025-10-04 12:00
- Publish Frequency: Daily
- Content: "Pricing Grid - Polymer Global"

#### Sorting Analysis:
1. **Primary Sort:** Scheduled publish date (ascending)
   - Group 1: Records A & C (2025-10-05 - past date)
   - Group 2: Records B & D (2025-10-07 - past date)

2. **Secondary Sort:** Within same date, by publish frequency (Daily > Weekly > Monthly > Quarterly)
   - Record A: Daily (higher priority) → Position 1
   - Record C: Monthly (lower priority) → Position 2

3. **Tertiary Sort:** Same scheduled date/time + frequency, by submission date
   - Record D: Daily + submitted 2025-10-04 (later) → Position 3
   - Record B: Weekly + submitted 2025-10-03 (earlier) → Position 4

#### Expected Results - Final Order:
1. **Record A** (2025-10-05 04:00, Daily, submitted 2025-10-04) - *Past date urgent, daily frequency*
2. **Record C** (2025-10-05 06:00, Monthly, submitted 2025-10-04) - *Past date urgent, monthly frequency*
3. **Record D** (2025-10-07 07:00, Daily, submitted 2025-10-04) - *Past date urgent, daily frequency*
4. **Record B** (2025-10-07 07:00, Weekly, submitted 2025-10-03) - *Past date urgent, weekly frequency*

#### Validation Points:
- All urgent records have past/current scheduled dates (≤ 2025-10-09)
- Scheduled date takes primary priority over all other criteria
- Publish frequency determines order within same scheduled date (Daily > Weekly > Monthly > Quarterly)
- Submission date used as tiebreaker for identical scheduled date and frequency
- All urgent records appear above any non-urgent records
- Frequency hierarchy correctly applied: Daily grids prioritized over Weekly/Monthly/Quarterly grids

---

### Scenario 3: Single Urgent Record Inside Bundle

**Test Case ID:** TC_RR_SORT_003  
**Priority:** High  
**Type:** Functional

#### Test Objective:
Verify that a bundle containing an urgent record moves to the top while maintaining internal bundle structure.

#### Pre-conditions:
- User has access to Review Requests page
- Existing bundles are visible (e.g., "TestHarness - Melamine Asia-Pacific" with Expand button)
- User can modify records within bundles

#### Test Steps:
1. Navigate to Review Requests page
2. Identify an existing bundle (e.g., one currently showing "Expand" button)
3. Click "Expand" to view bundle contents
4. Add an urgent record to this bundle:
   - Content: "Urgent Bundle Content"
   - Scheduled publish: 2025-10-05 14:00
   - Date submitted: 2025-10-03 13:00
5. Collapse bundle and refresh page
6. Verify bundle positioning

#### Expected Results:
- The entire bundle containing the urgent record moves to position 1
- Bundle still shows "Expand" button functionality
- When expanded, urgent record within bundle follows internal sorting
- Other bundles without urgent records maintain their relative positions
- Individual non-urgent records remain below urgent bundles
- Lock checkbox functionality preserved for the urgent bundle

#### Validation Points:
- Bundle header shows updated content including urgent record
- Expand/collapse functionality works correctly
- Bundle appears as single row in top position when collapsed

---

### Scenario 4: Multiple Bundles with Urgent Records

**Test Case ID:** TC_RR_SORT_004  
**Priority:** High  
**Type:** Functional

#### Test Objective:
Verify correct sorting when multiple bundles contain urgent records.

#### Pre-conditions:
- Multiple bundles exist in Review Requests page
- User can modify bundle contents to add urgent records

#### Test Steps:
1. Navigate to Review Requests page
2. Identify multiple existing bundles
3. Add urgent records to different bundles:

**Bundle 1 - Urgent Content:**
- Scheduled publish: 2025-10-07 10:00
- Date submitted: 2025-10-03 15:00

**Bundle 2 - Urgent Content:**
- Scheduled publish: 2025-10-05 12:00  
- Date submitted: 2025-10-03 14:00

**Bundle 3 - Urgent Content:**
- Scheduled publish: 2025-10-05 12:00
- Date submitted: 2025-10-03 10:00

4. Refresh page and verify bundle ordering

#### Expected Results:
**Urgent Bundles Section (Top):**
1. Bundle 3 (earliest submit time for same publish date)
2. Bundle 2 (same publish date as Bundle 3, later submit)
3. Bundle 1 (latest publish date)

**Below Urgent Bundles:**
- Non-urgent bundles maintain original relative order
- Individual non-urgent records maintain positions
- Original column sorting applies to non-urgent section

#### Validation:
- Each urgent bundle shows as single collapsed row
- Expand functionality works for all urgent bundles
- Lock/Review actions available for urgent bundles

---

### Scenario 5: Mixed Urgent Records and Urgent Bundles

**Test Case ID:** TC_RR_SORT_005  
**Priority:** High  
**Type:** Functional

#### Test Objective:
Verify correct sorting when both individual urgent records and bundles with urgent records coexist.

#### Pre-conditions:
- Mix of individual records and bundles in Review Requests page
- User can create urgent individual records and add urgent content to bundles

#### Test Steps:
1. Navigate to Review Requests page
2. Create mixed urgent scenario:

**Individual Urgent Record:**
- Content: "Single Urgent Item"
- Scheduled publish: 2025-10-06 09:00
- Date submitted: 2025-10-03 12:00

**Bundle with Urgent Record:**
- Bundle name: "Urgent Bundle Content Set"
- Urgent item scheduled publish: 2025-10-04 16:00
- Urgent item date submitted: 2025-10-03 11:00

**Individual Urgent Record 2:**
- Content: "Another Single Urgent"
- Scheduled publish: 2025-10-04 16:00
- Date submitted: 2025-10-03 13:00

3. Refresh and verify complete ordering

#### Expected Results:
**Urgent Section (Mixed Types):**
1. Bundle with Urgent Record (earliest publish date: Oct 4)
2. Individual Urgent Record 2 (same publish as bundle, later submit)
3. Individual Urgent Record (latest publish date: Oct 6)

**Non-Urgent Section:**
- Existing bundles like "TestHarness - Melamine Asia-Pacific" in original order
- Individual records like "Polyvinyl Chloride Europe" in original order

#### Key Validations:
- Urgent bundles and individual records intermix correctly based on sorting criteria
- Expand functionality preserved for urgent bundles
- Review/Lock actions work for both urgent individual records and bundles
- Visual distinction between bundle rows and individual rows maintained

---

### Scenario 6: Date and Time Edge Cases

**Test Case ID:** TC_RR_SORT_006  
**Priority:** Medium  
**Type:** Boundary Testing

#### Test Objective:
Verify sorting behavior with edge cases involving dates and times in the Review Requests table.

#### Pre-conditions:
- Access to Review Requests page with table structure
- Ability to create records with specific date/time values

#### Test Steps:
1. Create urgent records with edge case scenarios:

**Same Date, Different Times:**
- Record A: Scheduled: 2025-10-05 00:00, Submitted: 2025-10-03 12:00
- Record B: Scheduled: 2025-10-05 23:59, Submitted: 2025-10-03 12:00  
- Record C: Scheduled: 2025-10-05 12:00, Submitted: 2025-10-03 12:00

**Same Date and Time, Different Submit:**
- Record D: Scheduled: 2025-10-06 15:30, Submitted: 2025-10-03 08:00
- Record E: Scheduled: 2025-10-06 15:30, Submitted: 2025-10-03 16:00

2. Verify sorting in table display

#### Expected Results:
**Time-based Sorting:**
1. Record A (00:00 - earliest time)
2. Record C (12:00 - middle time)  
3. Record B (23:59 - latest time)
4. Record D (earlier submit time)
5. Record E (later submit time)

#### Edge Case Validations:
- Midnight times (00:00) sort correctly
- Date format consistency in table display
- Time zone handling (if applicable)
- Submit date secondary sorting accuracy

---

### Scenario 7: Column Sorting Interaction with Urgent Records

**Test Case ID:** TC_RR_SORT_007  
**Priority:** Medium  
**Type:** Functional

#### Test Objective:
Verify that column sorting functionality works correctly with urgent records prioritization.

#### Pre-conditions:
- Review Requests page with mix of urgent and non-urgent records
- Column headers are clickable for sorting (observed: Date submitted, Scheduled publish)

#### Test Steps:
1. Navigate to Review Requests page with urgent and non-urgent records
2. Note current "Date submitted" sort indicator (arrow showing current sort)
3. Click on "Scheduled publish" column header to sort by that column
4. Click on "Date submitted" column header to reverse sort
5. Verify urgent records behavior during column sorting

#### Expected Results:
- **Urgent records always remain at top** regardless of column sorting
- Column sorting applies only to non-urgent section below urgent records
- Sort indicators (arrows) appear on appropriate column headers
- Urgent section maintains its internal priority-based sorting
- Non-urgent section sorts according to selected column

#### Validation Points:
- Sort indicator arrows update correctly on column headers
- Urgent records never move below non-urgent records
- Bundle expand/collapse functionality preserved during sorting
- Lock and Review buttons remain functional

---

### Scenario 8: Real-time Updates and Dynamic Changes

**Test Case ID:** TC_RR_SORT_008  
**Priority:** Medium  
**Type:** Functional

#### Test Objective:
Verify that sorting updates correctly when urgent status changes during an active session.

#### Pre-conditions:
- Active Review Requests session
- Ability to modify record urgency status
- Mix of urgent and non-urgent records present

#### Test Steps:
1. Open Review Requests page and note current arrangement
2. Change a non-urgent record to urgent status
3. Refresh/reload page to see changes
4. Change an urgent record to non-urgent status  
5. Add new urgent record with specific dates
6. Modify scheduled publish date of existing urgent record
7. Verify sorting updates after each change

#### Expected Results:
- **Non-urgent to urgent:** Record moves to urgent section in correct position
- **Urgent to non-urgent:** Record moves to non-urgent section, follows column sorting
- **New urgent record:** Appears in correct position in urgent section
- **Date modification:** Urgent record repositions based on new publish date
- **Page refreshes:** Show updated sorting immediately

#### Dynamic Change Validations:
- No visual glitches during status changes
- Correct position calculation for modified records
- Bundle status changes handled correctly
- Lock/Review state preserved during changes

---

### Scenario 8.1: Non-Urgent Record Becomes Urgent - Detailed Test Data

**Test Case ID:** TC_RR_SORT_008A  
**Priority:** High  
**Type:** Functional - Status Change Validation

#### Test Objective:
Verify correct repositioning and sorting when a non-urgent record is changed to urgent status.

#### Pre-conditions:
- Review Requests page with established sorting order
- Mix of urgent and non-urgent records present
- User has permission to modify record urgency status

#### Initial Test Data Setup:

**Existing Urgent Records (Top Section):**
1. **Urgent Record 1:** 
   - Content: "TestHarness - Existing Urgent A"
   - Scheduled: 2025-10-06 09:00
   - Submitted: 2025-10-05 14:00
   - Position: 1

2. **Urgent Record 2:**
   - Content: "TestHarness - Existing Urgent B" 
   - Scheduled: 2025-10-08 15:00
   - Submitted: 2025-10-07 10:00
   - Position: 2

**Existing Non-Urgent Records (Bottom Section):**
3. **Non-Urgent Record A:**
   - Content: "Polyethylene Europe Standard"
   - Scheduled: 2025-10-12 08:00
   - Submitted: 2025-10-07 16:00
   - Position: 3 (first in non-urgent section)

4. **Non-Urgent Record B (Target for Status Change):**
   - Content: "Styrene Asia-Pacific Regular"
   - Scheduled: 2025-10-15 14:00
   - Submitted: 2025-10-08 09:00
   - Position: 4

5. **Non-Urgent Record C:**
   - Content: "Melamine Americas Normal"
   - Scheduled: 2025-10-18 11:00
   - Submitted: 2025-10-07 12:00
   - Position: 5

#### Test Steps:
1. **Initial State Verification:**
   - Navigate to Review Requests page
   - Verify current sorting order (positions 1-5 as above)
   - Note "Date submitted" sort indicator on non-urgent section

2. **Change Non-Urgent Record B to Urgent:**
   - Select "Styrene Asia-Pacific Regular" (currently position 4)
   - Modify scheduled publish date from 2025-10-15 to 2025-10-07 11:00
   - This change moves the record from future-dated (non-urgent) to past-dated (urgent)
   - Save changes

3. **Verify Immediate Repositioning:**
   - Refresh page or wait for auto-refresh
   - Check new positions of all records

#### Expected Results After Status Change:

**New Urgent Section (Top):**
1. **Urgent Record 1** - 2025-10-06 09:00 *(unchanged position 1)*
2. **Newly Urgent Record B** - 2025-10-07 11:00 *(moved from position 4 to position 2)*
3. **Previous Urgent Record 2** - 2025-10-08 15:00 *(moved from position 2 to position 3)*

**Remaining Non-Urgent Section:**
4. **Non-Urgent Record A** - 2025-10-12 08:00 *(moved up from position 3 to position 4)*
5. **Non-Urgent Record C** - 2025-10-18 11:00 *(moved up from position 5 to position 5)*

#### Detailed Sorting Logic Verification:

**Why "Newly Urgent Record B" goes to position 2:**
- Scheduled: 2025-10-11 14:00 (later than existing urgent record 1: 2025-10-10)
- Scheduled: 2025-10-11 14:00 (earlier than existing urgent record 2: 2025-10-12)
- **Result:** Fits between existing urgent records based on scheduled publish date

#### Test Data Variations:

**Variation A - Early Scheduled Date:**
- Change Non-Urgent Record A (2025-10-09 08:00) to urgent
- **Expected:** Moves to position 1 (earliest scheduled date)

**Variation B - Same Scheduled Date:**
- Add Non-Urgent Record with scheduled: 2025-10-10 09:00, submitted: 2025-10-08 12:00
- Change to urgent
- **Expected:** Goes to position 2 (same scheduled as position 1, but later submission)

**Variation C - Latest Scheduled Date:**
- Change Non-Urgent Record C (2025-10-13 11:00) to urgent  
- **Expected:** Moves to last position in urgent section

#### Bundle Test Data:

**Existing Non-Urgent Bundle:**
- **Bundle Name:** "TestHarness - Standard Bundle"
- **Contents:** "Content A, Content B, Content C"
- **Bundle Scheduled:** 2025-10-11 10:00
- **Bundle Submitted:** 2025-10-08 11:00
- **Current Position:** 6

**Test Action:** Change entire bundle to urgent
**Expected Result:** Bundle moves to position 2 in urgent section (between existing urgent records)

#### Validation Points:

**UI Behavior:**
- Record visually moves from non-urgent section to urgent section
- Sort indicators remain functional on non-urgent section
- Expand/Review/Lock buttons maintain functionality
- No visual glitches during transition

**Data Integrity:**
- All record metadata preserved during status change
- Timestamps remain accurate
- Content and author information unchanged
- Market/Location data maintained

**Performance:**
- Status change completes within 2 seconds
- Page refresh shows immediate updated positioning
- No browser lag during repositioning

#### Edge Cases to Test:

**Multiple Simultaneous Changes:**
1. Change 2 non-urgent records to urgent simultaneously
2. Verify both position correctly in urgent section
3. Check relative order based on scheduled dates

**Bundle with Mixed Content:**
1. Bundle contains both urgent and non-urgent items
2. Change bundle status to urgent
3. Verify bundle positioning based on earliest urgent item

**Status Reversion:**
1. Change urgent record back to non-urgent
2. Verify moves to appropriate position in non-urgent section
3. Check column sorting applies correctly

#### Test Environment:
- **Browser:** Chrome/Firefox/Safari
- **Screen Resolution:** 1920x1080
- **Page Size:** 10 rows per page
- **Network:** Stable connection for real-time updates

#### Success Criteria:
✅ Non-urgent record moves to correct position in urgent section  
✅ Existing urgent records reposition appropriately  
✅ Non-urgent section maintains column sorting  
✅ All UI elements remain functional  
✅ Data integrity preserved throughout change  
✅ Performance meets acceptable thresholds

---

### Scenario 8.2: Comprehensive Non-Urgent to Urgent Conversion Test Data

**Test Case ID:** TC_RR_SORT_008B  
**Priority:** High  
**Type:** Functional - Date-Based Urgency Rules

#### Test Objective:
Validate different scenarios where records become urgent based on scheduled publish date relative to current date (2025-10-08).

#### Pre-conditions:
- Current date is October 9, 2025
- Test records can be created with specific scheduled dates
- User has permission to modify scheduled publish dates
- Publish frequency field is available for urgent records

#### Test Data Scenarios:

**Scenario A: Manual Date Change (Past Date) with Frequency**
- **Initial Record:**
  - Content: "Daily Pricing Grid - Manual Change Test"
  - Scheduled: 2025-10-15 10:00 (future - non-urgent)
  - Submitted: 2025-10-07 14:00
  - Frequency: Daily
- **Action:** Change scheduled date to 2025-10-05 10:00
- **Result:** Moves to urgent section (past date)
- **Position:** Based on date (2025-10-05) + Daily frequency priority

**Scenario B: Manual Date Change (Current Date) with Frequency**
- **Initial Record:**
  - Content: "Weekly Market Report - Current Day Test"
  - Scheduled: 2025-10-20 16:00 (future - non-urgent)
  - Submitted: 2025-10-07 11:30
  - Frequency: Weekly
- **Action:** Change scheduled date to 2025-10-09 16:00
- **Result:** Moves to urgent section (current date)
- **Position:** Sorts by frequency within current day urgent records

**Scenario C: Frequency-Based Urgency on Current Date**
- **Test Records created on 2025-10-09:**
  
  **Record C1:**
  - Content: "Daily Pricing - Morning Current Day"
  - Scheduled: 2025-10-09 08:00 (past time today)
  - Submitted: 2025-10-09 07:30
  - Frequency: Daily
  - Status: Urgent (current date, Daily frequency)
  
  **Record C2:**
  - Content: "Monthly Report - Afternoon Current Day"
  - Scheduled: 2025-10-09 08:00 (same time as C1)
  - Submitted: 2025-10-09 09:00
  - Frequency: Monthly
  - Status: Urgent (current date, Monthly frequency)
  
  **Expected Order:** C1 before C2 (Daily > Monthly frequency)

**Scenario D: Bundle Status Change with Frequency**
- **Initial Bundle:**
  - Bundle Name: "Mixed Frequency Bundle"
  - Earliest item scheduled: 2025-10-25 12:00 (future - non-urgent)
  - Earliest item frequency: Weekly
  - Bundle position: Non-urgent section
- **Action:** Modify earliest item to 2025-10-06 12:00
- **Result:** Entire bundle moves to urgent section
- **Position:** Sorted by date (2025-10-06) + Weekly frequency

**Scenario E: Multiple Records with Different Frequencies**
- **Batch Change Test:**
  - Select 3 non-urgent records with future dates
  - Change all to same past date: 2025-10-07 15:00
  - Record E1: Daily frequency
  - Record E2: Weekly frequency  
  - Record E3: Quarterly frequency
  - Verify all move to urgent section in frequency order: E1, E2, E3

#### Expected Results for Each Scenario:

**Scenario A Expected Result:**
- Record appears in urgent section
- Positioned according to 2025-10-05 date (primary sort)
- Daily frequency priority applies within that date
- Appears before Weekly/Monthly/Quarterly records with same date

**Scenario B Expected Result:**
- Record appears in urgent section  
- Positioned with other current-date (2025-10-09) records
- Weekly frequency determines position relative to other current-date records
- Sorted after Daily but before Monthly/Quarterly records

**Scenario C Expected Result:**
- Both records in urgent section with same scheduled date/time
- C1 (Daily) appears before C2 (Monthly) due to frequency priority
- Frequency hierarchy overrides submission date order

**Scenario D Expected Result:**
- Bundle moves from non-urgent to urgent section
- Bundle header reflects urgent status
- Bundle positioned based on earliest urgent item (2025-10-06) + Weekly frequency
- Expand functionality shows internal urgent sorting

**Scenario E Expected Result:**
- All 3 records move to urgent section on same date (2025-10-07)
- Order by frequency: E1 (Daily) → E2 (Weekly) → E3 (Quarterly)
- Frequency sort applied within same scheduled date/time group

**Scenario D Expected Result:**
- Bundle moves from non-urgent to urgent section
- Bundle header reflects urgent status
- Expand functionality shows internal urgent sorting

**Scenario E Expected Result:**
- All 3 records move to urgent section
- Order: 2025-10-04 → 2025-10-05 → 2025-10-07
- Original non-urgent records move up to fill gaps

#### Validation Points:
- ✅ Past dates (< 2025-10-09) automatically marked urgent
- ✅ Current date (= 2025-10-09) marked urgent regardless of time
- ✅ Future dates (> 2025-10-09) remain non-urgent
- ✅ Publish frequency sorting applies as secondary criteria within same-date urgent records
- ✅ Frequency hierarchy: Daily > Weekly > Monthly > Quarterly
- ✅ Bundle urgency determined by earliest urgent item + frequency
- ✅ Multiple simultaneous changes processed correctly with frequency consideration
- ✅ Real-time status updates without page refresh
- ✅ Position calculations account for all existing urgent records and their frequencies
- ✅ Submission date acts as tertiary tiebreaker for identical date + frequency

#### Business Rule Confirmation:
**Urgent Status Criteria:** Scheduled publish date ≤ current date (2025-10-09)
**Non-Urgent Status Criteria:** Scheduled publish date > current date (2025-10-09)
**Sorting Priority for Urgent Records:**
1. Primary: Scheduled publish date (ascending)
2. Secondary: Publish frequency (Daily > Weekly > Monthly > Quarterly)
3. Tertiary: Date submitted (ascending)

---

### Scenario 9: Performance and Large Dataset Handling

**Test Case ID:** TC_RR_SORT_009  
**Priority:** Medium  
**Type:** Performance

#### Test Objective:
Verify sorting performance with larger datasets typical of production environment.

#### Pre-conditions:
- Review Requests page with pagination controls (observed: "Rows per page: 10")
- Access to create multiple test records
- Performance monitoring capabilities

#### Test Steps:
1. Note current pagination settings (10 rows per page observed)
2. Create test dataset:
   - 50+ total records across multiple pages
   - Mix of 10-15 urgent records with varying dates
   - Multiple bundles with urgent content
   - Various content types (Multiple, Pricing, Content, Forecast)
3. Navigate between pages using pagination controls
4. Apply different column sorts
5. Monitor page load times and responsiveness

#### Expected Results:
- **Page load:** < 3 seconds for each page
- **Sorting operations:** < 1 second response time
- **Pagination:** Urgent records distributed across pages maintain priority
- **Memory usage:** No significant browser performance degradation

#### Performance Metrics:
- Table rendering time with large datasets
- Sort operation response time
- Pagination navigation speed
- Browser memory usage stability

---

### Scenario 9.1: Publish Frequency Priority Sorting

**Test Case ID:** TC_RR_SORT_009A  
**Priority:** High  
**Type:** Functional - Publish Frequency Validation

#### Test Objective:
Validate that urgent records are sorted correctly by publish frequency as secondary criteria when scheduled dates are identical.

#### Pre-conditions:
- User has access to Review Requests page with urgent records
- All test records have same scheduled publish date to test frequency sorting
- Current date is October 9, 2025

#### Test Data Setup:

**All Records Scheduled for Same Date/Time: 2025-10-09 10:00**

**Record F1 - Daily Frequency:**
- Content: "Steel Pricing Grid - Asia Pacific Daily"
- Scheduled: 2025-10-09 10:00
- Submitted: 2025-10-08 12:00
- Frequency: Daily
- Expected Position: 1

**Record F2 - Quarterly Frequency:**
- Content: "Market Analysis - Europe Quarterly"
- Scheduled: 2025-10-09 10:00
- Submitted: 2025-10-08 09:00
- Frequency: Quarterly
- Expected Position: 4

**Record F3 - Weekly Frequency:**
- Content: "Forecast Update - Americas Weekly"
- Scheduled: 2025-10-09 10:00
- Submitted: 2025-10-08 11:00
- Frequency: Weekly
- Expected Position: 2

**Record F4 - Monthly Frequency:**
- Content: "Trend Report - Global Monthly"
- Scheduled: 2025-10-09 10:00
- Submitted: 2025-10-08 08:00
- Frequency: Monthly
- Expected Position: 3

#### Test Steps:
1. Navigate to Review Requests page
2. Create all four test records with identical scheduled date/time
3. Verify they all appear in urgent section (current date)
4. Confirm sorting order based on frequency hierarchy
5. Test frequency priority overrides submission date priority

#### Expected Results:

**Urgent Section Order (by Frequency Priority):**
1. **Record F1** - Daily (highest frequency priority)
2. **Record F3** - Weekly (second priority) 
3. **Record F4** - Monthly (third priority)
4. **Record F2** - Quarterly (lowest frequency priority)

#### Validation Points:
- ✅ Daily frequency grids appear first among same-date records
- ✅ Weekly frequency grids appear after Daily but before Monthly
- ✅ Monthly frequency grids appear after Weekly but before Quarterly  
- ✅ Quarterly frequency grids appear last among same-date records
- ✅ Frequency priority overrides submission date order
- ✅ Frequency hierarchy: Daily > Weekly > Monthly > Quarterly
- ✅ All records marked urgent due to current date (2025-10-09)

#### Frequency Sort Algorithm Validation:
```
Primary: Scheduled Date (2025-10-09) - All equal
Secondary: Frequency Priority
  - Daily (1st priority) → Position 1
  - Weekly (2nd priority) → Position 2  
  - Monthly (3rd priority) → Position 3
  - Quarterly (4th priority) → Position 4
Tertiary: Submission Date (only applies if frequency also equal)
```

#### Edge Case Testing:
**Same Frequency + Same Schedule:**
- Create 2 Daily records with same scheduled date/time
- Verify submission date acts as tiebreaker
- Earlier submission should appear first

---

### Scenario 10: Integration with Existing Features

**Test Case ID:** TC_RR_SORT_010  
**Priority:** Low  
**Type:** Integration

#### Test Objective:
Verify that urgent record sorting integrates correctly with existing Review Requests features.

#### Pre-conditions:
- Review Requests page with all observed features
- Mix of urgent and non-urgent records with different statuses

#### Test Steps:
1. Test integration with existing features:

**Status Filters:** Use status tabs (Ready for review: 18, In review: 12, etc.)
2. **Content Filters:** Test dropdown filters (Content, Content type, Market, Location)
3. **Lock Functionality:** Test lock checkbox on urgent records
4. **Review Actions:** Click Review button on urgent items
5. **Bundle Expansion:** Expand urgent bundles to view contents
6. **Pagination:** Navigate pages with urgent records

#### Expected Results:
**Filter Integration:**
- Status filters work correctly with urgent records in filtered results
- Dropdown filters maintain urgent priority in filtered views
- "Reset Filters" button preserves urgent sorting

**Action Integration:**
- Lock checkboxes function normally on urgent records
- Review buttons navigate correctly for urgent items
- Bundle expansion shows internal urgent record priority

**Navigation Integration:**
- Pagination preserves urgent record priority across pages
- Page size changes (10 rows per page) maintain sorting
- Browser back/forward maintains urgent record positions

---

## Application-Specific Validation Points

### UI Element Verification:
- **Table Structure:** All 8 columns render correctly with urgent records
- **Sort Indicators:** Arrow icons appear on sortable columns
- **Bundle Indicators:** "Expand" buttons visible only on bundle rows
- **Action Buttons:** "Review" buttons and "Lock" checkboxes functional
- **Status Display:** Status icons and text display correctly
- **Content Display:** Long content names wrap appropriately

### Data Integrity Checks:
- **Date Formats:** Consistent "DD MMM YYYY HH:MM" format throughout
- **Content Types:** "Multiple", "Pricing", "Content", "Forecast" display correctly
- **Market/Location:** Geographic data displays properly
- **Author Information:** Multiple author names comma-separated

### Browser Compatibility:
- **Chrome:** Full functionality with urgent record sorting
- **Firefox:** Consistent behavior across browser types
- **Safari:** Table rendering and sorting accuracy
- **Edge:** Performance and visual consistency

---

## Test Environment Setup

### Required Test Data:
- **Existing Records:** Current production-like data (18 ready for review, 12 in review)
- **Bundle Examples:** "TestHarness" bundles with multiple items
- **Content Variety:** Mix of Pricing, Content, Forecast types
- **Geographic Spread:** Asia-Pacific, Americas, Europe, US locations
- **Date Range:** Past, current, and future dates for comprehensive testing

### User Permissions:
- **Standard User:** Review and lock permissions
- **Editor User:** Create and modify record urgency
- **Admin User:** Full access for comprehensive testing

### Browser Setup:
- **Screen Resolution:** 1920x1080 minimum for full table visibility
- **Zoom Level:** 100% for accurate element interaction
- **Cache:** Clear cache between test runs for accurate performance

---

## Acceptance Criteria Verification

Based on JIRA ticket DASHBOARD-15313 and application analysis:

✅ **Urgent Record Priority Sorting:**
1. Scheduled publish date time (oldest on top, ascending) ✓
2. Publish frequency of grids (not available yet) ⏳
3. Date Submitted for the grid (oldest on top, ascending) ✓

✅ **Non-urgent Record Behavior:**
- Sorted by submitted date time and scheduled publish columns ✓
- Maintain existing column sorting functionality ✓

✅ **Bundle Integration:**
- Bundles with urgent records move to top ✓
- Multiple urgent bundles sorted by earliest urgent record criteria ✓
- Expand/collapse functionality preserved ✓

✅ **UI Consistency:**
- Table structure maintained (8 columns) ✓
- Sort indicators functional ✓
- Action buttons operational ✓
- Pagination integration ✓

---

## References

- **JIRA Ticket:** [DASHBOARD-15313](https://icis-lnrs.atlassian.net/browse/DASHBOARD-15313)
- **Epic:** CC-132 - Canvas Core - Review Requests - Bundling - Phase 1
- **Application URL:** https://authoring.systest.cha.rbxd.ds/review-requests
- **Test Environment:** systest.cha.rbxd.ds
- **Documentation:** Referenced in JIRA ticket (Confluence link)

---

**Document Version:** 2.0  
**Last Updated:** October 3, 2025  
**Application Analysis Date:** October 3, 2025  
**Review Status:** Ready for Implementation Testing