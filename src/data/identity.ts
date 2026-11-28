import { site } from "virtual:mrbogomips-seo/config";

/** The owner's public profiles: the shared identity's, plus LinkedIn, which only the blog lists. */
export const PROFILES: readonly { readonly name: string; readonly url: string }[] = [
  ...site.identity.profiles,
  { name: "LinkedIn", url: "https://linkedin.com/in/giovannicostagliola" },
];
