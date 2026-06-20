import CssUtil, { ClassValue } from "clsx";
import _ from "lodash";
//====================================================================

interface TLodashMixin extends _.LoDashStatic {
  cn: (...inputs: ClassValue[]) => string;
}

function clsx(...inputs: ClassValue[]): string {
  return CssUtil(inputs);
}

_.mixin({
  cn: clsx,
});
export default _ as TLodashMixin;
