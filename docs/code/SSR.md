# SSR

This project also supports SSR if needed. The hydration for TanStack Query is already set-up and will work out of the box.
You have to change `RENDERING` value to `ssr` in `.config/*.template.yml` if you want to enable SSR.

## Remote patterns

If you're using next/image for displaying images, then you have to set remotePatterns for each URL where images are loaded from.
You can do this by adding hostnames to env `NEXT_IMAGE_REMOTE_PATTERNS` for each environment (in config template). Multiple hostnames have to be separated by a comma.

## Prefetching queries

If you want to prefetch a query on the server, you can use `getServerSideProps` (or `getStaticProps`).

First add a helper function to prefetch the query in the related namespace. As you might notice, the options for prefetchQuery are very similar to those of useQuery, but don't worry about duplicating that piece of code. A small trade off for better looking code.

### Query

```ts
import { QueryClient } from "@tanstack/react-query";

import { FlowersApi } from "./flowers.api";

export namespace FlowersQueries {
  export const keys = {
    all: ["flowers"] as const,
    count: () => [...keys.all, "count"] as const,
  };

  export const prefetchCount = (queryClient: QueryClient) => {
    return queryClient.prefetchQuery({
      queryKey: keys.count(),
      queryFn: () => FlowersApi.getCount(),
    });
  };
}
```

### Infinite query

```ts
import { QueryClient } from "@tanstack/react-query";

import { FlowersApi } from "./flowers.api";

export namespace FlowersQueries {
  export const keys = {
    all: ["flowers"] as const,
    list: () => [...keys.all, "list"] as const,
  };

  export const prefetchFlowerList = (queryClient: QueryClient) => {
    return queryClient.prefetchInfiniteQuery({
      initialPageParam: 1,
      queryKey: keys.list(),
      queryFn: (ctx) => FlowersApi.list(ctx.pageParam),
    });
  };
}
```

## getServerSideProps

Then in the page file add a `getServerSideProps` where you can call that helper function and pass the dehydratedState.

```ts
import { QueryClient, dehydrate } from "@tanstack/react-query";

import { FlowersQueries } from "@/data/flowers/flowers.queries";

export async function getServerSideProps() {
  const queryClient = new QueryClient();

  await FlowersQueries.prefetchFlowerList(queryClient);

  return {
    props: {
      dehydratedState: dehydrate(queryClient),
    },
  };
}
```

If you need to prefetch multiple queries, you can use the utility function `prefetchMultipleQueries`.

```ts
import { QueryClient, dehydrate } from "@tanstack/react-query";

import { FlowersQueries } from "@/data/flowers/flowers.queries";
import { QueriesUtils } from "@/util/queries.utils";

export async function getServerSideProps() {
  const queryClient = new QueryClient();

  await QueriesUtils.prefetchMultipleQueries(queryClient, [
    FlowersQueries.prefetchCount,
    FlowersQueries.prefetchFlowerList,
  ]);

  return {
    props: {
      dehydratedState: dehydrate(queryClient),
    },
  };
}
```

## Template instructions

If you are not using SSR, then remove:

- HydrationBoundary in `pages/_app.tsx`
- Remove `NEXT_IMAGE_REMOTE_PATTERNS` env variable in configs
- This `SSR.md` doc and the reference to it in `readme.md` in the same folder
