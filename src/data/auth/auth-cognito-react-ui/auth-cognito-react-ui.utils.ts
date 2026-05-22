import { AppConfig } from "@/config/app.config";

export namespace AuthCognitoReactUIUtils {
  export const getAmplifyConfig = () => {
    return {
      Auth: {
        Cognito: {
          userPoolId: AppConfig.authCognito.userPoolId,
          userPoolClientId: AppConfig.authCognito.userPoolWebClientId,
        },
      },
    };
  };

  export const shouldUse = () => {
    return AppConfig.auth.provider === "cognito" && AppConfig.auth.method === "react-ui";
  };
}
