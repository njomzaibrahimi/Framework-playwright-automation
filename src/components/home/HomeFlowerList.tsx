import { useTranslation } from "react-i18next";

import { TestIds } from "@/../playwright/tests/cucumber/support/selectors";
import { FlowerList } from "@/components/shared/flowers/flowerList/FlowerList";
import { ErrorState } from "@/components/shared/layout/ErrorState";
import { LoadingState } from "@/components/shared/layout/LoadingState";
import { Button } from "@/components/ui/buttons/Button/Button";
import { FlowersQueries } from "@/data/flowers/flowers.queries";

export const HomeFlowerList = () => {
  const { data, isLoading, isFetching, hasNextPage, error, refetch, fetchNextPage } = FlowersQueries.useFlowerList();

  const { t } = useTranslation();

  if (isLoading) {
    return <LoadingState />;
  }

  if (error || !data) {
    return <ErrorState error={error} onRetry={refetch} />;
  }

  return (
    <section className="flex flex-col gap-4 px-4 py-6">
      <FlowerList flowers={data} />
      {hasNextPage && (
        <div className="mt-2 text-center">
          <Button
            isLoading={isFetching}
            onPress={() => fetchNextPage()}
            variant="outlined"
            data-testid={TestIds.mainPage.loadMoreButton}
          >
            {isFetching ? t("shared.loadingState.text") : t("shared.pagination.loadMore")}
          </Button>
        </div>
      )}
    </section>
  );
};
