declare module "*.css" {
  import type { CSSResult } from "lit";
  const styles: CSSResult;
  export default styles;
}

declare module "*.css?inline" {
  const cssText: string;
  export default cssText;
}
