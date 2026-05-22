# Data flow

This doc describes how the data flows from the backend to the frontend and into UI components, and how errors are handled on the way. This is a large topic, but the most important one to understand.

## High-level overview

Inside the `data` folder there are folders grouped by domains (for example `auth`, `user`, ...). Each of these domains has the following modules:

- Api: here's where the backend request is made. The functions in here only care about endpoint names and calling them with the right parameters. The response is validated and error handling is performed.
- Model: here we declare all models that are used by the BE and FE. This is the only place where we define the shape of the data. The data is not defined explicitly (through `interface` declarations), but rather it is inferred from Zod schemas and transformations. This way everything is schema-driven.
- Error: here all the errors that can happen with each endpoint are declared, and conditions are given for when they happen. If there are no special errors, then the shared error handler is used and this module can be omitted.
- Queries: TanStack Query hooks that act as a touching point between api calls and UI components.
- Utils: various utils that belong to this domain, like getting full name of a user, etc.

All modules are namespaces so that no name collisions happen, and the function names can be simplified.

## Data flow

### Api

Inside the `api` module, there is a function for each endpoint. The function takes in the parameters needed for the request, and returns a promise that resolves with the response data. The `AppRestClient` object is used to make calls. Inside the calls, you should pass:

- `resSchema` - a Zod schema that will be used to validate the response data
- `errorHandler` - for type safe errors - if there are no special errors, then the shared error handler is used and this module can be omitted

### Query

A query is a GET method without a request body (optionally with parameters) that retrieves data. Here's the flow:

1. The UI calls the query hook with the parameters it needs.
2. The query hook calls the `api` function with the parameters it needs.
3. The data is returned and used in the UI.
4. If an error occurs, it is wrapped in a type-safe error object and returned to the UI, so it can be accessed via a code.

### Mutation

A mutation is a POST method with a request body that creates or updates data. Here's the flow:

1. The UI calls the mutation hook with the parameters it needs.
2. The mutation hook calls the `api` function with the parameters it needs.

The rest is the same as in queries.

## Plugging into the flow

1. Inside the `models` for your domain create schemas and transformations needed for your endpoint (request and response)
2. Inside the `errors` create an error handler for your endpoint (if not using the shared one)
3. Inside the `api` for your domain create a function that calls an endpoint using the rest client (most likely `AppRestClient`), passing in the `resSchema` and `errorHandler` for your endpoint.
4. Inside the `queries` create a query or mutation hook, calling your api function. If you are using a non-default error handler, make sure to type the query error.
5. When calling the query in your code, you will notice that the data returned will be determined by the `resSchema` you plugged in, and the `error` object will be of type `ApplicationException`, with the exact error `code` that you specified in your error handler.

In your UI; make sure to handle the loading state and the error state. You can use built in `LoadingState` and `ErrorState` components for this (customize them to match your design).

### Data directory generator

Run `data:gen` command to generate data directory boilerplate, with example code.

Command accepts the following params:

- `domain` (required) - directory, files, and all building blocks will be named based on it
- `dir` (optional) - generated code will be placed in this directory. Default value is `data`, it can be modified by `DEFAULT_DATA_DIRECTORY` env variable.

```sh
yarn run data:gen example
```

## Configuration

We're overriding the default configuration of TanStack Query. Check the file `src/config/query.config.ts` to see the default configuration.

## Template instructions

Delete this section after you've read through the doc.
