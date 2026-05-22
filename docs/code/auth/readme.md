# Auth

This template supports multiple auth options:

- [Custom JWT](./custom-jwt.md)
- [Auth0](./auth0.md)
- [Cognito](./cognito.md)

Each of these providers is plugged into the system using a common interface.

## How it works

The auth system is based on the `data/auth/auth.context.tsx`. This context accepts certain methods and data that every auth provider needs (login, register, logout, is the user logged in, ...).

The context has a couple of responsibilities:

- It provides its children a context that can be accessed via `AuthContext.useAuth` hook
- It only renders the children once the auth is successful
- It performs a sync to the backend when the user logs in. This is required so that the user's profile gets synced from the auth provider.
- It logs the user out if the access token expires.
- It applies axios middleware to the backend client, so that the access token is automatically added to every request.

All of the actual auth providers (like cognito, auth0, ...) need to use this context in their code. For example, open `auth-cognito.provider.tsx`. You will notice that the provider declares all needed properties for the auth context, and then renders it along with its children.

The last piece of the puzzle is the used auth provider. The template allows seamless switching between providers using an environment variable. There's a function `getAuthProvider` in `auth.context.tsx` that does this. This is mainly meant for testing the template, as real-world apps will only use one auth provider.

## Auth providers

Auth providers are isolated from one another, so that they can be easily removed by removing the corresponding folder.

You can add a new provider by copying the folder of an existing provider and then implementing it to satisfy the auth context interface. Do not import or declare anything about your auth provider outside of these files to keep the logic isolated, but make sure to add the provider to the `AuthModels.Provider` type and to `getAuthProvider`.

## Auth methods

There are two methods the template supports (configurable with an environment variable, check `.config/${stage}.template.yml` and `AuthModels.Method`):

- On site: this kind of method keeps the user on the website as they login or register. Custom forms are used to collect user's information (username / password for login and personal info for registration). The user is never redirected away.
- Redirect: the site redirects the user to an external site, where they login / register, and then they get redirected back.

Not every provider supports every method. For example, auth0 only supports redirect, while cognito supports both. The providers are implemented in a way that they can react to different inputs. For example, the login function either receives the username / password combination (on site login attempt), or `undefined` (redirect login attempt). Then, the provider can react accordingly.

## Consuming the auth context

Use the `AuthContext.useAuth` hook to access the auth context. This hook contains all the functions and information that you will need to implement auth, such as the login / register mutations, whether or not the user is logged in, etc. The hook doesn't have the knowledge regarding the provider that is being used behind the scenes, so it is written in general language.

## Backend template intro

If you are using our backend template, watch this video for an introduction to the authentication: [Authentication introduction](https://www.youtube.com/watch?v=ALQpjejom1c).

## Template instructions

Choose the auth option you want to use and follow the instructions in the corresponding folder. Remove other auth providers.

If using some other auth provider, implement it's interface, and then consider making a PR to the template to share the provider with rest of the company.
