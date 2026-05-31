# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenario2.spec.ts >> Scenario 2 - Gift Card Purchase >> Test Case 2 - Submit and Error Message Validation
- Location: tests\scenario2.spec.ts:25:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://www.easemytrip.com/", waiting until "load"

```

# Test source

```ts
  1  | import { Page } from '@playwright/test';
  2  | 
  3  | /**
  4  |  * BasePage
  5  |  * All Page Object classes extend this. Provides common helpers
  6  |  * (navigate, waitForPageLoad) and holds the `page` reference.
  7  |  */
  8  | export class BasePage {
  9  |   protected page: Page;
  10 | 
  11 |   constructor(page: Page) {
  12 |     this.page = page;
  13 |   }
  14 | 
  15 |   async navigate(path: string = ''): Promise<void> {
> 16 |     await this.page.goto(path);
     |                     ^ Error: page.goto: Test timeout of 30000ms exceeded.
  17 |   }
  18 | 
  19 |   async waitForPageLoad(): Promise<void> {
  20 |     await this.page.waitForLoadState('domcontentloaded');
  21 |   }
  22 | 
  23 |   async getTitle(): Promise<string> {
  24 |     return this.page.title();
  25 |   }
  26 | }
  27 | 
```