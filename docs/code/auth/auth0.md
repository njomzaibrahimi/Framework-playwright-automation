# Auth0

Inside `data/auth/auth-auth0` you'll find the implementation of the Auth0 auth provider.

A special thing about this provider is that it uses its own context. This is why we need two components to make the provider work - one to configure the auth0 provider, and then one to pull the data from it and convert it to our internal `auth.context`.

Auth0 only works with redirect (or popup) logins, so we only react to the empty login / register request.

Configuring Auth0 is not always straightforward. To set up the provider on the backend, we recommend you watch [the following video](https://www.youtube.com/watch?v=EriSpFcArTg).

On the frontend, you will need to enter the environment variables with the prefix `NEXT_PUBLIC_AUTH_AUTH0` - consult `.config/${stage}.template.yml`. The information about how to get this information is in the video linked above.
