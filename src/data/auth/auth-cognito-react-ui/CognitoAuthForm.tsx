import { Authenticator } from "@aws-amplify/ui-react";
import "@aws-amplify/ui-react/styles.css";

import i18n from "@/config/i18n";

const formFields = {
  signUp: {
    given_name: {
      label: i18n.t("auth.register.firstName.label"),
    },
    family_name: {
      label: i18n.t("auth.register.lastName.label"),
    },
  },
};

export const CognitoAuthForm = () => {
  return (
    <Authenticator
      formFields={formFields}
      loginMechanisms={["email"]}
      signUpAttributes={["email", "given_name", "family_name"]}
    />
  );
};
