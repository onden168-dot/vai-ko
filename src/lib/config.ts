/**
 * VAI KO shop configuration.
 *
 * This is a static website: every purchase happens on roblox.com (Game Passes,
 * Marketplace items). The site never takes payments and never handles Robux.
 */
export const APP_NAME = "VAI KO";

/** Browser key for the admin's unpublished draft. */
export const DRAFT_KEY = "vaiko_shop_draft_v1";
export const SESSION_KEY = "vaiko_admin_session_v1";

/**
 * SHA-256 of "vaiko-admin:<password>". Default password: VaiKo-Admin-2026!
 * Change it: set NEXT_PUBLIC_ADMIN_PASSWORD_HASH when deploying.
 *
 * Note: on a static site this only protects the editor screen. Admin edits are
 * stored in the admin's own browser until published, so visitors can't change the shop.
 */
export const ADMIN_PASSWORD_HASH =
  process.env.NEXT_PUBLIC_ADMIN_PASSWORD_HASH ||
  "ac7e96cba918e18417245085304b5e93570b2cb2214a5c2c10539237cc568367";

/**
 * Unlisted address of the admin editor. Nothing on the public site links here.
 * The folder src/app/studio-1e8c7c54 must use the same name.
 */
export const ADMIN_PATH = "/studio-1e8c7c54";
