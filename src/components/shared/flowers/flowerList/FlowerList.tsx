import { InfiniteData } from "@tanstack/react-query";
import { Fragment } from "react";

import { FlowersModels } from "@/data/flowers/flowers.models";

import { FlowerListItem } from "./FlowerListItem";

interface IProps {
  flowers: InfiniteData<FlowersModels.FlowerList>;
}

export const FlowerList = ({ flowers }: IProps) => {
  return (
    <div className="grid grid-cols-flower-grid justify-center gap-5">
      {flowers.pages.map((page) => (
        <Fragment key={page.meta.pagination.current_page}>
          {page.flowers.map((flower) => (
            <FlowerListItem key={flower.id} flower={flower} />
          ))}
        </Fragment>
      ))}
    </div>
  );
};
