# Setup for Tests

After cloning the project, follow these steps to set up and run the tests:

### Prerequisites

- Node.js installed
- Yarn (Package Manager) installed
- Playwright installed

### Steps

1. Install Playwright browser by running: `yarn playwright install`
2. Configure your test environment by updating the configuration files, such as `playwright.tsconfig.json`. Ensure that you have the necessary browser configurations and other settings.
3. Create your feature files under a designated directory (e.g., `playwright/tests/cucumber/features/`). Write Cucumber scenarios in Gherkin syntax within these files.
4. Write your step definitions in JavaScript (or a language of your choice) to map the Gherkin steps to actual test code. Place these files in a directory (e.g., `playwright/tests/cucumber/step-definitions/`).
5. Run the tests using the specified script: `yarn test:e2e`. Make sure that your application is running on the specified URL (if local, then you need to run `yarn dev`).

## When to Write Playwright with Cucumber Tests vs Regular Unit Tests

### Use Playwright with Cucumber Tests When

- Testing end-to-end scenarios that involve multiple components or services.
- Emulating user interactions in a real browser environment.
- Verifying user journeys and workflows.

### Use Regular Unit Tests When

- Testing isolated units of code (functions, methods, classes).
- Focusing on specific functionalities without involving the entire application stack.
- Needing fast and lightweight tests for small code units.

Choose the appropriate testing approach based on the scope and requirements of your testing scenario.

## How to Run Tests

Make sure the FE is running locally on: `http://localhost:3000/`

To execute the tests, use the following command: <br /><br />
`yarn test-e2e`

This will trigger the execution of Cucumber scenarios using Playwright.<br />
Adjust the command or configuration as needed based on your project structure and requirements.<br />
Feel free to customize the steps and details based on your specific project setup and needs.

## Technologies Used

Our project utilizes the following technologies:

- Playwright: A Node library for browser automation. It provides a high-level API to interact with browsers (Chrome, Firefox, WebKit) for end-to-end testing.

- Cucumber: A testing tool that supports Behavior-Driven Development (BDD). It uses Gherkin syntax for writing scenarios, and step definitions in a programming language of your choice.

- Node.js: A JavaScript runtime that allows the execution of JavaScript code outside a web browser. It's used for running our tests and managing project dependencies.

## Folder Structure Overview

1. `playwright/tests/cucumber/features/`:

This directory contains Gherkin syntax feature files that describe the behavior of the application from a user's perspective. Each file typically represents a specific feature or user story.

2. `playwright/tests/cucumber/step-definitions/`:

Here, you'll find the step definition files. These files contain the actual code implementation for each step defined in the feature files. They bridge the gap between the Gherkin syntax and the test code.

3. `playwright.tsconfig.json`:

Configuration file for Playwright. It specifies settings like browsers to use, context options, and other configurations needed for running the tests.

4. `package.json`:

The package.json file holds metadata about the project, as well as configuration details. It includes dependencies, scripts, and other project-related information. The "scripts" section, in particular, contains commands for running tests and other tasks.

5. `node_modules/`:

This directory is created by yarn and contains the project's dependencies. It is generated automatically when you run yarn install.

6. `playwright/pages/`:

This is a dedicated directory for test-related files. This can include utility functions, selectors, values, or other test-specific resources.

7. `playwright/tests/cucumber/support`:

The support folder typically contains utility files that provide support for the test framework.<br />

- `hooks.ts`: This file may include hooks that allow you to run code at various points in the test lifecycle, such as before or after scenarios.
- `World.ts`: The World file is used to share state between steps in Cucumber. It may contain global variables or functions that can be accessed across different step definitions.

- `cucumber.js`:

This file is the Cucumber configuration file. It may include settings for Cucumber such as specifying the location of feature files, step definitions, and other configuration options.

## High-Level Overview for Non-End-to-End Developers

- `Feature Files`:

These are written in Gherkin syntax and describe the desired behavior of the application. Non-end-to-end developers can understand the high-level functionality by reading these files.

- `Step Definitions`:

These files contain the code that implements the steps defined in the feature files. Developers may find these useful for understanding the logic and flow of the tests.

- `Configuration Files`:

Developers might need to modify the playwright.config.js file to adjust browser configurations or other settings.

- `Support Folder`:

Developers may need to explore the support folder, specifically hooks.ts and World.ts, for additional configurations and shared state management during test execution.

- `Package.json`:

Developers can refer to the scripts defined in package.json to understand how to run tests and other project-related tasks.
