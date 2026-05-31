import { Page } from '@playwright/test';

/**
 * BasePage
 * All Page Object classes extend this. Provides common helpers
 * (navigate, waitForPageLoad) and holds the `page` reference.
 */
export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigate(path: string = ''): Promise<void> {
    await this.page.goto(path);
  }

  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }

  async getTitle(): Promise<string> {
    return this.page.title();
  }
}
