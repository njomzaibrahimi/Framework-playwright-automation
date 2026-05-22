import { RoutingUtils } from "@/util/routing.utils";

// make sure that every path has a trailing slash! Consult docs/code/routing.md for more information
export const RouteConfig = {
  home: "/",
  fileUpload: "/file-upload/",
  login: "/login/",
  register: "/register/",
  profile: "/profile/",
  forgotPassword: (params: { emailHint?: string } = {}) => RoutingUtils.addQueryParams("/forgot-password/", params),
  resetPassword: (params: { code: string }) => RoutingUtils.addQueryParams("/reset-password/", params),
  confirmAccount: (params: { email: string; send?: boolean }) =>
    RoutingUtils.addQueryParams("/confirm-account/", params),
};
