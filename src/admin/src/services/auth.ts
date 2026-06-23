import { AuthClient } from "@dfinity/auth-client";
import type { Identity } from "@dfinity/agent";

const II_URL = (import.meta.env.II_URL as string) ?? "https://identity.internetcomputer.org/";

let authClient: AuthClient | null = null;

async function getAuthClient(): Promise<AuthClient> {
  if (!authClient) {
    authClient = await AuthClient.create();
  }
  return authClient;
}

export async function login(): Promise<void> {
  const client = await getAuthClient();
  return new Promise((resolve, reject) => {
    client.login({
      identityProvider: II_URL,
      onSuccess: () => resolve(),
      onError: (err) => reject(new Error(err ?? "Login failed")),
    });
  });
}

export async function logout(): Promise<void> {
  const client = await getAuthClient();
  await client.logout();
  authClient = null;
}

export async function isAuthenticated(): Promise<boolean> {
  const client = await getAuthClient();
  return client.isAuthenticated();
}

export async function getIdentity(): Promise<Identity> {
  const client = await getAuthClient();
  return client.getIdentity();
}

export async function getPrincipalText(): Promise<string> {
  const identity = await getIdentity();
  return identity.getPrincipal().toText();
}
