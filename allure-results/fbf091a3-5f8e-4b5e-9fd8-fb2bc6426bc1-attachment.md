# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenario2.spec.ts >> Scenario 2 - Gift Card Purchase >> Test Case 1 - Navigation and Gift Card Form Fill
- Location: tests\scenario2.spec.ts:11:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('[title=\'New Year E-GiftCard\']')
    - locator resolved to <div class="sng_cbx flx clm" title="New Year E-GiftCard" ng-click="GetHomeData('new-year-gift-voucher')">…</div>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed

```

# Test source

```ts
  1   | import { Page, Locator } from '@playwright/test';
  2   | import { BasePage } from './BasePage';
  3   | 
  4   | /**
  5   |  * GiftCardPage
  6   |  * Encapsulates all selectors and actions for the EaseMyTrip Gift Card page.
  7   |  * Used by Scenario 2 tests (navigation, form fill, submit, error validation).
  8   |  */
  9   | export class GiftCardPage extends BasePage {
  10  |   // --- Locators ---
  11  |   readonly moreMenuIcon: Locator;
  12  |   readonly giftCardIcon: Locator;
  13  |   readonly newYearGiftCard: Locator;
  14  |   readonly amountInput: Locator;
  15  |   readonly quantityDropdown: Locator;
  16  |   readonly senderNameInput: Locator;
  17  |   readonly receiverNameInput: Locator;
  18  |   readonly senderEmailInput: Locator;
  19  |   readonly receiverEmailInput: Locator;
  20  |   readonly senderPhoneInput: Locator;
  21  |   readonly retypeEmailInput: Locator;
  22  |   readonly receiverPhoneInput: Locator;
  23  |   readonly termsCheckbox: Locator;
  24  |   readonly payNowButton: Locator;
  25  |   readonly emailErrorMessage: Locator;
  26  | 
  27  |   constructor(page: Page) {
  28  |     super(page);
  29  | 
  30  |     this.moreMenuIcon      = page.locator("span[class='meuicowidth moremenuico']");
  31  |     this.giftCardIcon      = page.locator("span[class='menuropos giftcard-roico']");
  32  |     this.newYearGiftCard   = page.locator("[title='New Year E-GiftCard']");
  33  |     this.amountInput       = page.locator("input[ng-model='User.Amount']");
  34  |     this.quantityDropdown  = page.locator("select[selected='selected']");
  35  |     this.senderNameInput   = page.locator("input[placeholder*='Sender']").first();
  36  |     this.receiverNameInput = page.locator("input[placeholder*='Receiver']").first();
  37  |     this.senderEmailInput  = page.locator("input[placeholder*='Sender']").nth(1);
  38  |     this.receiverEmailInput= page.locator("input[placeholder*='Receiver']").nth(1);
  39  |     this.senderPhoneInput  = page.locator("input[placeholder*='Sender']").nth(2);
  40  |     this.retypeEmailInput  = page.locator("input[placeholder*='Retype']");
  41  |     this.receiverPhoneInput= page.locator("input[placeholder*='Receiver']").nth(2);
  42  |     this.termsCheckbox     = page.locator("input[ng-model='User.Term']");
  43  |     this.payNowButton      = page.locator("text=Pay Now");
  44  |     this.emailErrorMessage = page.locator(".err_msg.ng-binding").filter({ hasText: "Email" }).first();
  45  |   }
  46  | 
  47  |   // --- Actions ---
  48  | 
  49  |   async goto(): Promise<void> {
  50  |     await this.navigate('/');
  51  |     await this.waitForPageLoad();
  52  |   }
  53  | 
  54  |   async navigateToGiftCard(): Promise<void> {
  55  |     await this.moreMenuIcon.hover();
  56  |     await this.giftCardIcon.click();
> 57  |     await this.newYearGiftCard.click();
      |                                ^ Error: locator.click: Test timeout of 30000ms exceeded.
  58  |   }
  59  | 
  60  |   async fillAmount(amount: string): Promise<void> {
  61  |     await this.amountInput.fill(amount);
  62  |   }
  63  | 
  64  |   async selectQuantity(value: string): Promise<void> {
  65  |     await this.quantityDropdown.selectOption({ value });
  66  |   }
  67  | 
  68  |   /**
  69  |    * Fields must be filled in DOM order (interleaved Sender/Receiver)
  70  |    * because the page renders: Sender Name → Receiver Name → Sender Email
  71  |    * → Receiver Email → Sender Phone → Retype → Receiver Phone.
  72  |    * Grouping all Sender fields together causes nth(2) to time out.
  73  |    */
  74  |   async fillFormDetails(
  75  |     senderName: string, receiverName: string,
  76  |     senderEmail: string, receiverEmail: string,
  77  |     senderPhone: string, retypeEmail: string, receiverPhone: string
  78  |   ): Promise<void> {
  79  |     await this.senderNameInput.scrollIntoViewIfNeeded();
  80  |     await this.senderNameInput.fill(senderName);
  81  |     await this.receiverNameInput.fill(receiverName);
  82  |     await this.senderEmailInput.fill(senderEmail);
  83  |     await this.receiverEmailInput.fill(receiverEmail);
  84  |     await this.senderPhoneInput.scrollIntoViewIfNeeded();
  85  |     await this.senderPhoneInput.fill(senderPhone);
  86  |     await this.retypeEmailInput.fill(retypeEmail);
  87  |     await this.receiverPhoneInput.fill(receiverPhone);
  88  |   }
  89  | 
  90  |   async acceptTermsAndPay(): Promise<void> {
  91  |     await this.termsCheckbox.check();
  92  |     await this.payNowButton.click();
  93  |     await this.page.waitForTimeout(2000);
  94  |   }
  95  | 
  96  |   async getEmailErrorMessage(): Promise<string> {
  97  |     return this.emailErrorMessage.innerText();
  98  |   }
  99  | }
  100 | 
```