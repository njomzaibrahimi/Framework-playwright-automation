/* eslint-disable n/no-process-env */
import { Page, Locator } from "@playwright/test";

import { classSelector, nameSelector, TestClass, TestNames, TestXPath, } from "@/tests/cucumber/support/selectors";

export class MainPage {
  private page: Page;

  public loginButton: Locator;
  public emailField: Locator;
  public passwordField: Locator;
  // public userName: Locator;
  public emailError: Locator;
  public passwordError: Locator;


  constructor(page: Page) {
    this.page = page;
    this.loginButton = page.locator(classSelector(TestClass.mainPage.loginButton));
    this.emailField = page.locator(nameSelector(TestNames.mainPage.emailField));
    this.passwordField = page.locator(nameSelector(TestNames.mainPage.passwordField));
    // this.userName = page.locator(xpathSelector(TestXPath.mainPage.userName));
    this.emailError = page.locator(TestXPath.mainPage.emailError);
    this.passwordError = page.locator(TestXPath.mainPage.passwordError);

  
  }



  async goToMainPage() {
    const baseUrl = process.env.URL;

    await this.page.goto(baseUrl!);
  }
}
