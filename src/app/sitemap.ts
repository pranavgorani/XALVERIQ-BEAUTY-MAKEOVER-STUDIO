import { siteOrigin } from "@/studio/site";
import { pages, menus } from "@/studio/catalog";
export default function sitemap() {
  return ["", ...pages]
    .filter(
      (p) =>
        !Object.hasOwn(menus, p.split("/")[0]) &&
        !["login", "register", "booking-success"].includes(p),
    )
    .map((p) => ({
      url: siteOrigin() + "/" + p,
    }));
}
