export namespace DomUtils {
  const KEYBOARD_INPUTS = ["button", "submit", "checkbox", "file", "image"];

  export const isKeyboardInput = (elem: Element) => {
    return (
      (elem.tagName === "INPUT" && !KEYBOARD_INPUTS.includes((elem as HTMLInputElement).type)) ||
      elem.hasAttribute("contenteditable")
    );
  };

  export const isKeyboardEvent = (event: React.SyntheticEvent): event is React.KeyboardEvent => {
    return event.nativeEvent instanceof KeyboardEvent;
  };
}
