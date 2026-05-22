import { ResourcesConfig } from "aws-amplify";

import { AppConfig } from "@/config/app.config";
import { RoutingUtils } from "@/util/routing.utils";

export namespace AuthCognitoUtils {
  export const getAmplifyConfig = (): ResourcesConfig => {
    return {
      Auth: {
        Cognito: {
          userPoolId: AppConfig.authCognito.userPoolId,
          userPoolClientId: AppConfig.authCognito.userPoolWebClientId,
          signUpVerificationMethod: "code",
          loginWith: {
            oauth: {
              domain: AppConfig.authCognito.domain,
              scopes: AppConfig.authCognito.scope,
              redirectSignIn: [
                RoutingUtils.getCompleteUrlFromPath(AppConfig.auth.loginRedirectPath, { noTrailingSlash: true }),
              ],
              redirectSignOut: [
                RoutingUtils.getCompleteUrlFromPath(AppConfig.auth.logoutRedirectPath, { noTrailingSlash: true }),
              ],
              responseType: "code",
            },
          },
        },
      },
    };
  };
}
