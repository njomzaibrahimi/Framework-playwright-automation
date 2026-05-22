# Linting and formatting

It is recommended that you set up your IDE so that it reports linting errors and formats the code on save. This will prevent you from having to fix these issues when committing the code - there's a CI check in the repo that checks all the files for code style validity when creating a PR on the Github.

If using VSCode, install the recommended extensions (`.vscode/extensions.json`).

## Formatting

We are using classical Prettier configuration.

## Linting

We are using ESLint. The main plugin is the Airbnb plugin, but some rules are overwritten or disabled to enforce code style and disable rules that appear too strict.

## Why no pre-commit hook?

It's a common practice to introduce a pre-commit hook (using something like Husky) to check for code validity before a commit is made. This is a valid practice, but we believe it is too intrusive and often discourages people to commit regularly. So instead we only check the code on the server, once the PR is ready - this is when it matters that the code looks good.

## Template instructions

- Feel free to change linting or formatting rules to your liking, but unless you have a specific reason to do so, we suggest you stick with the defaults.
- If you aren't using Github, make sure to apply the CI script (inside `.github` folder) so that the code checks will be done. Then, remove `.github` folder.
