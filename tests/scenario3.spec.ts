import { test, expect } from '../fixtures';

/**
 * Scenario 3 — EaseMyTrip Hotels (Room & Guest Selector)
 * Tests: open room selector + verify adult label, extract all adult values
 */

test.describe('Scenario 3 - Hotel Room Selector', () => {

  test('Test Case 1 - Navigate, Open Room Selector and Verify Adult Label', async ({ hotelsPage }) => {
    await hotelsPage.goto();
    await hotelsPage.openRoomSelector();
    await expect(hotelsPage.adultLabel).toBeVisible();
  });

  test('Test Case 2 - Extract All Adult Values by Incrementing', async ({ hotelsPage }) => {
    await hotelsPage.goto();
    await hotelsPage.openRoomSelector();
    await expect(hotelsPage.adultLabel).toBeVisible();

    const adultValues = await hotelsPage.getAllAdultValues();
    console.log('Adult Values:', adultValues);

    expect(adultValues.length).toBeGreaterThan(0);
    expect(adultValues[0]).toBeGreaterThanOrEqual(1);
  });

});
