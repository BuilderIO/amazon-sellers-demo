// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: MIT-0

/**
 * Common flashbar notification tests for E2E testing.
 * Provides reusable test cases to verify flashbar visibility and dismissal behavior
 * across different page types in the application.
 */

import Page from '../page/app-layout-page-object';
import TableFilteringPageObject from '../page/table-filtering-page-object';
import TablePropertyFilteringPageObject from '../page/table-property-filtering-page-object';
import { SetupTest } from './table/table-tests';

/**
 * Union type for pages that support flashbar notifications.
 * Allows the commonFlashTests function to work with any of these page object types.
 */
type PageWithFlash = TablePropertyFilteringPageObject | TableFilteringPageObject | Page;

/**
 * Factory function that creates common flashbar notification tests for a given page type.
 * This allows flashbar behavior to be tested consistently across different pages in the application.
 *
 * @param setupTest - Test setup function that initializes the page and handles test lifecycle
 * @returns Test suite containing flashbar-related test cases
 */
export default function commonFlashTests<T extends PageWithFlash>(setupTest: SetupTest<T>) {
  describe('Common Flash Test', () => {
    /**
     * Verifies that flash notification messages are visible on initial page load
     * and that they can be dismissed by the user.
     * This ensures the flashbar component is properly rendered and functional.
     */
    test(
      'Initial layout shows flash message and dismisses properly',
      setupTest(async page => {
        // Assert that the most recent flash notification is visible on page load
        await expect(page.isLastFlashVisible()).resolves.toBe(true);

        // Dismiss the flash notification
        await page.dismissLastFlash();

        // Verify the flash notification is no longer visible after dismissal
        await expect(page.isLastFlashVisible()).resolves.toBe(false);
      }),
    );
  });
}
