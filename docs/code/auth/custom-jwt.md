# Custom JWT

Inside `data/auth/auth-custom-jwt` you'll find the implementation of the Custom JWT auth provider.

This provider supports custom JWT authentication, but we recommend using an external auth provider (Auth0, Cognito), as rolling our own auth is usually more trouble than it's worth.

Understanding how the provider works is a good way to understand how the auth system works in general.

Structurally, the provider stores two JWTs in local storage manually (access and refresh token).

Upon load, it reads local storage and deduces if the user is logged in or not.

## Endpoints

Custom backend endpoints are supported for auth actions:

- Register
- Login
- Forgot Password
- Reset Password
- Refresh Token
- Social Login

These are also mocked in the template.

### Social Login

The template currently supports Google and Facebook login via our own backend. Both social providers are implemented in a similar way.

There is a four step process to authenticating a user with a social provider:

1. Add the config for the social provider redirect url, which is needed, since the provider redirects back to the app after giving consent to use their service to log in (`NEXT_PUBLIC_AUTH_CUSTOM_JWT_FACEBOOK_REDIRECT_URL` in an example of an environment variable for Facebook redirect url). `/social-redirect/facebook` url scheme can be used.
2. We call the BE method to get the social provider credentials, which are then used to generate Login with a provider url and redirect there on Social Button click (`useSocialCredentials` query).
3. We get `code` query param from the social provider and we use it to call our BE (`useSocialLogin` query).
4. The backend will return us `accessToken` and `refreshToken`, which we save to local storage in a same way as with a email/password login.
