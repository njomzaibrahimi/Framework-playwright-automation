export namespace StringUtils {
  export const containsCaseInsensitive = (str: string, substr: string) => {
    return str.toLowerCase().includes(substr.toLowerCase());
  };
}
