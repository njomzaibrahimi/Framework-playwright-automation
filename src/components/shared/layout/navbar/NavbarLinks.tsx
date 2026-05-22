import { useTranslation } from "react-i18next";

import { Link } from "@/components/ui/text/Link/Link";
import { RouteConfig } from "@/config/route.config";
import { AuthContext } from "@/data/auth/auth.context";

import { NavbarAuth } from "./auth/NavbarAuth";
import { NavbarLinkData } from "./navbar.types";

export const NavbarLinks = () => {
  const { isLoggedIn } = AuthContext.useAuth();
  const { t } = useTranslation();

  const links: NavbarLinkData[] = [
    {
      href: RouteConfig.home,
      label: t("navbar.links.flowers"),
    },
    {
      href: RouteConfig.home,
      label: t("navbar.links.favorites"),
      isPrivate: true,
    },
    {
      href: RouteConfig.fileUpload,
      label: t("navbar.links.fileUpload"),
      isPrivate: true,
    },
  ];

  return (
    <nav className="flex items-center gap-8 text-desktop-body-2">
      {links
        .filter((link) => !link.isPrivate || isLoggedIn)
        .map((data) => (
          <Link key={data.label} href={data.href}>
            {data.label}
          </Link>
        ))}
      <NavbarAuth />
    </nav>
  );
};
