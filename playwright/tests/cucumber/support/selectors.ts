export const TestClass = {
  mainPage: {
    loginButton: "btn-primary",
  },
};

  export function classSelector(className: string): string {
  return `.${className}`;
}

export const TestNames = {
  mainPage: {
    emailField: "username",
    passwordField: "password",
  },
};

export function nameSelector(name: string): string {
  return `[name="${name}"]`;
}

export const TestXPath = {
  mainPage: {
    emailError: "//div[contains(@class, 'input-wrap') and .//input[@name='username']]//p[contains(@class, 'error')]",
    passwordError: "//div[contains(@class, 'input-wrap') and .//input[@name='password']]//p[contains(@class, 'error')]",
  },
};

export function xpathSelector(attribute: string, value: string): string {
  return `//*[@${attribute}='${value}']`;
}



// export const TestIds = {
//   mainPage: {
//     userName: "nav_user_menu_button",

//   },
// };

// export function idSelector(id: string): string {
//   return `#${id}`;
// }


// ;