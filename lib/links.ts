export const APP_STORE_URL = "https://apps.apple.com/app/sweezy/id6759244315";
export const TELEGRAM_URL = "https://t.me/sweezyxswiss";
export const FACEBOOK_COMMUNITY_URL = "https://www.facebook.com/groups/1682658272463856";
export const INSTAGRAM_URL = "https://www.instagram.com/sweezy.app/";

/**
 * App Store link that App Store Connect can count by button (App Analytics → Campaigns).
 * Apple needs the provider token of the account; without it the plain link is used.
 */
export function appStoreLink(campaign: string) {
  const provider = process.env.NEXT_PUBLIC_APP_STORE_PROVIDER;
  if (!provider || !/^\d+$/.test(provider)) return APP_STORE_URL;
  return `${APP_STORE_URL}?${new URLSearchParams({ pt: provider, ct: campaign.slice(0, 40), mt: "8" })}`;
}
