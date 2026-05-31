import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * HotelsPage
 * Encapsulates all selectors and actions for the EaseMyTrip Hotels page.
 * Used by Scenario 3 tests (Room selector, Adult increment, value extraction).
 */
export class HotelsPage extends BasePage {
  // --- Locators ---
  readonly roomSelectorButton: Locator;
  readonly adultLabel: Locator;
  readonly adultCount: Locator;
  readonly adultPlusButton: Locator;

  constructor(page: Page) {
    super(page);

    this.roomSelectorButton = page.getByText('1 Room');
    this.adultLabel         = page.locator('#Label7');
    this.adultCount         = page.locator('#Adults_room_1_1');
    this.adultPlusButton    = page.locator('#Adults_room_1_1_plus');
  }

  // --- Actions ---

  async goto(): Promise<void> {
    await this.navigate('/hotels/');
    await this.waitForPageLoad();
  }

  async openRoomSelector(): Promise<void> {
    await this.roomSelectorButton.click();
  }

  async getCurrentAdultCount(): Promise<number> {
    const text = await this.adultCount.textContent();
    return parseInt(text || '0', 10);
  }

  async incrementAdults(): Promise<void> {
    await this.adultPlusButton.click();
  }

  /**
   * Clicks the + button repeatedly and collects every distinct adult count
   * until the counter stops increasing (i.e. max is reached).
   */
  async getAllAdultValues(): Promise<number[]> {
    const values: number[] = [];

    while (true) {
      const current = await this.getCurrentAdultCount();

      if (!values.includes(current)) {
        values.push(current);
      }

      await this.incrementAdults();
      const updated = await this.getCurrentAdultCount();

      if (updated === current) break; // reached maximum
    }

    return values;
  }
}
       