import { Link as AriaLink } from "react-aria-components";
import { useTranslation } from "react-i18next";

import { LogoIcon } from "@/assets/icons/navbar/Logo";
import { Typography } from "@/components/ui/text/Typography/Typography";
import { RouteConfig } from "@/config/route.config";

import { NavbarLanguageSwitcher } from "./NavbarLanguageSwitcher";
import { NavbarLinks } from "./NavbarLinks";

export const Navbar = () => {
  const { t } = useTranslation();

  return (
    <header className="flex items-center justify-between bg-elevation-surface-1 p-5">
      <Typography size="title-4" as="h1">
        <AriaLink href={RouteConfig.home} className="flex items-center gap-2-5">
          <LogoIcon className="size-7" />
          {t("appName")}
        </AriaLink>
      </Typography>
      <div className="flex items-center gap-2">
        <NavbarLinks />
        <NavbarLanguageSwitcher />
      </div>
    </header>
  );
};
