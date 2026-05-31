import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * CabsPage
 * Encapsulates all selectors and actions for the EaseMyTrip Cabs page.
 * Used by Scenario 1 tests (Outstation tab, From/To, Date, Search, Filters).
 */
export class CabsPage extends BasePage {
  // --- Locators ---
  readonly outstationTab: Locator;
  readonly fromContainer: Locator;
  readonly fromInput: Locator;
  readonly toContainer: Locator;
  readonly toInput: Locator;
  readonly pickupCalendar: Locator;
  readonly datepickerDiv: Locator;
  readonly hoursList: Locator;
  readonly minutesList: Locator;
  readonly doneButton: Locator;
  readonly searchButton: Locator;
  readonly suvCheckbox: Locator;
  readonly cabFare: Locator;
  readonly autoSuggestion: Locator;

  constructor(page: Page) {
    super(page);

    this.outstationTab      = page.getByText('Outstation').first();
    this.fromContainer      = page.locator("//div[@id='hrlysrc']");
    this.fromInput          = page.getByPlaceholder('From').first();
    this.toContainer        = page.locator("//div[@id='to']").first();
    this.toInput            = page.getByPlaceholder('To').first();
    this.pickupCalendar     = page.locator('#pickCalender').getByText('Pick-Up Date & Time');
    this.datepickerDiv      = page.getByRole('link', { name: '30',exact:true });
    this.hoursList          = page.locator('#hr').getByText('2 Hr.', { exact: true });
    this.minutesList        = page.locator('#min').getByText('00 Min.', { exact: true });
    this.doneButton         = page.locator('#timepicker').getByText('Done');
    this.searchButton       = page.locator("//div[@onclick='GetList()']");
    this.suvCheckbox        = page.locator('input#suv');
    this.cabFare            = page.locator('//div[@class="cabFare _f25 "]');
    this.autoSuggestion     = page.locator('//div[@class="auto_sugg_tttl"]').first();
  }

  // --- Actions ---

  async goto(): Promise<void> {
    await this.navigate('/cabs/');
    await this.waitForPageLoad();
  }

  async selectOutstationTab(): Promise<void> {
    await this.outstationTab.click();
  }

  async enterFromLocation(location: string): Promise<void> {
    await this.fromContainer.click();
    await this.fromInput.click();
    await this.fromInput.pressSequentially(location);
    await this.autoSuggestion.click();
  }

  async enterToLocation(location: string): Promise<void> {
    await this.toContainer.click();
    await this.toInput.click();
    await this.toInput.pressSequentially(location);
    await this.autoSuggestion.click();
  }

  async selectDate(day: string): Promise<void> {
    await this.pickupCalendar.click();
    await this.datepickerDiv.click();
    await this.hoursList.click();
    await this.minutesList.click();
    await this.doneButton.click();
  }

  async clickSearch(): Promise<void> {
    await this.searchButton.click();
  }

  async applySuvFilter(): Promise<void> {
    await this.suvCheckbox.check();
  }

  async getCabFareText(): Promise<string | null> {
    return this.cabFare.textContent();
  }
}
