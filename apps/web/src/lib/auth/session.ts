import Keycloak from "keycloak-js";

// Public values, inlined at build time. The defaults are the local realm.
const ISSUER = process.env.NEXT_PUBLIC_OIDC_ISSUER ?? "http://localhost:8081/realms/expense-bot";
const CLIENT_ID = process.env.NEXT_PUBLIC_OIDC_CLIENT_ID ?? "expense-bot-web";

// keycloak-js keeps the tokens on this object, in memory only: a reload drops them.
// It uses localStorage just for the state, nonce and PKCE verifier of a login in progress.
let keycloak: Keycloak | undefined;
let initialized: Promise<boolean> | undefined;

/** Reads the login response in the URL, if any. The instance can only be initialized once. */
function initialize() {
  if (!initialized) {
    keycloak = new Keycloak({ oidcProvider: ISSUER, clientId: CLIENT_ID });
    // No hidden iframes, so it works with third-party cookies blocked.
    initialized = keycloak.init({ pkceMethod: "S256", checkLoginIframe: false });
  }
  return initialized;
}

/**
 * Resolves to true with a session. Without one it leaves for Keycloak's login and resolves
 * to false; Keycloak returns at once when its own session (SSO cookie) is still alive, which
 * is how a session survives a reload.
 */
export async function ensureSession(): Promise<boolean> {
  if (await initialize()) return true;

  await redirectToLogin(keycloak!);
  return false;
}

async function redirectToLogin(client: Keycloak) {
  const redirectUri = window.location.origin + window.location.pathname + window.location.search;
  // replace, so "back" from the login goes to the previous page instead of looping through here.
  window.location.replace(await client.createLoginUrl({ redirectUri }));
}

/**
 * The access token for an API call, refreshed when it is about to expire. Rejects when there
 * is no session; if Keycloak ended it, the user is sent to the login first.
 */
export async function getAccessToken(): Promise<string> {
  if (!keycloak?.authenticated) throw new Error("No session");
  try {
    await keycloak.updateToken(30);
  } catch (error) {
    // keycloak-js drops the tokens only when Keycloak rejected the refresh, not on a network error.
    if (!keycloak.authenticated) await redirectToLogin(keycloak);
    throw error;
  }
  if (!keycloak.token) throw new Error("No session");
  return keycloak.token;
}

export interface Account {
  name: string;
  email: string;
}

/** Name and email from the access token. Call it only under a session. */
export function getAccount(): Account {
  const claims = keycloak?.tokenParsed;
  const email: string = claims?.email ?? "";
  return { name: claims?.name || email, email };
}

/** Leaves for Keycloak's "update profile" page, which returns to the given panel path. */
export async function updateProfile(returnPath: string) {
  await keycloak?.login({ action: "UPDATE_PROFILE", redirectUri: window.location.origin + returnPath });
}

/**
 * Leaves for Keycloak's "update password" page, which returns to the given panel path.
 * The password is typed into Keycloak only, never into the panel.
 */
export async function changePassword(returnPath: string) {
  await keycloak?.login({ action: "UPDATE_PASSWORD", redirectUri: window.location.origin + returnPath });
}

/** Ends the Keycloak session too, then returns to the landing. */
export async function signOut() {
  await keycloak?.logout({ redirectUri: `${window.location.origin}/` });
}
