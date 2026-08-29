// Google Identity Services (GIS) Integration for Client-Side Google Authentication

export interface GoogleUserProfile {
  sub: string;
  name: string;
  given_name?: string;
  family_name?: string;
  picture?: string;
  email: string;
  email_verified?: boolean;
}

declare global {
  interface Window {
    google?: {
      accounts: {
        oauth2: {
          initTokenClient: (config: {
            client_id: string;
            scope: string;
            callback: (response: { access_token?: string; error?: any }) => void;
            error_callback?: (error: any) => void;
          }) => {
            requestAccessToken: () => void;
          };
        };
        id: {
          initialize: (config: any) => void;
          prompt: (notification?: any) => void;
          renderButton: (parent: HTMLElement, options: any) => void;
        };
      };
    };
  }
}

// Load Google Identity Services script if not already present
export function loadGoogleIdentityScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window !== 'undefined' && window.google?.accounts) {
      resolve(true);
      return;
    }

    const existingScript = document.getElementById('google-gsi-client');
    if (existingScript) {
      existingScript.addEventListener('load', () => resolve(true));
      existingScript.addEventListener('error', () => resolve(false));
      return;
    }

    const script = document.createElement('script');
    script.id = 'google-gsi-client';
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.head.appendChild(script);
  });
}

// Get the Google Client ID from environment variables
export function getGoogleClientId(): string | null {
  const envId = (import.meta as any).env?.VITE_GOOGLE_CLIENT_ID;
  if (envId && typeof envId === 'string' && envId.trim().length > 0 && !envId.includes('YOUR_GOOGLE_CLIENT_ID')) {
    return envId.trim();
  }
  return null;
}

// Perform Google Sign-In popup with Google Identity Services Token Client
export async function triggerGoogleOAuthPopup(): Promise<GoogleUserProfile> {
  const clientId = getGoogleClientId();

  if (!clientId) {
    throw new Error('MISSING_CLIENT_ID');
  }

  const scriptLoaded = await loadGoogleIdentityScript();
  if (!scriptLoaded || !window.google?.accounts?.oauth2) {
    throw new Error('Failed to load Google Sign-In SDK. Please check your internet connection.');
  }

  return new Promise((resolve, reject) => {
    try {
      const client = window.google!.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: 'openid email profile',
        callback: async (response) => {
          if (response.error) {
            reject(new Error(response.error.message || response.error || 'Google authentication was cancelled or failed.'));
            return;
          }

          if (!response.access_token) {
            reject(new Error('No access token received from Google.'));
            return;
          }

          try {
            // Fetch the user's profile info from Google UserInfo endpoint
            const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
              headers: {
                Authorization: `Bearer ${response.access_token}`,
              },
            });

            if (!res.ok) {
              throw new Error('Failed to fetch user profile from Google.');
            }

            const profile: GoogleUserProfile = await res.json();
            resolve(profile);
          } catch (err: any) {
            reject(err);
          }
        },
        error_callback: (err: any) => {
          reject(new Error(err?.message || 'Google Sign-In popup failed or was closed.'));
        }
      });

      client.requestAccessToken();
    } catch (err: any) {
      reject(err);
    }
  });
}
