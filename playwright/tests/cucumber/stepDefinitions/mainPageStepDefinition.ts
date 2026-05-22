/* eslint-disable func-names */
import { Given, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { MainPage } from "playwright/tests/pages/MainPage/MainPage";

Given("User navigates to the Dashboaord main page", async function () {
  const mainPage: MainPage = new MainPage(this.page);
  await mainPage.goToMainPage();
});

Then("User should click the login button", async function () {
  const mainPage: MainPage = new MainPage(this.page);
  await mainPage.loginButton.click();
});

Then("User enters {string} in the email field", async function (email: string) {
  const mainPage: MainPage = new MainPage(this.page);
  await mainPage.emailField.fill(email);
});

Then("User enters {string} in the password field", async function (password: string) {
  const mainPage: MainPage = new MainPage(this.page);
  await mainPage.passwordField.fill(password);
});

Then(
  "The error messages for {string} and {string} should be displayed",
  async function (emailMessage: string, passwordMessage: string) {
    const mainPage: MainPage = new MainPage(this.page);

    if (emailMessage) {
      const emailErrorText = await mainPage.emailError.textContent();
      expect(emailErrorText?.trim()).toBe(emailMessage);
    }

    if (passwordMessage) {
      const passwordErrorText = await mainPage.passwordError.textContent();
      expect(passwordErrorText?.trim()).toBe(passwordMessage);
    }
  },
);

// Then("User should click the user name", async function () {
//   const mainPage: MainPage = new MainPage(this.page);
//   await mainPage.userName.click();
// });
