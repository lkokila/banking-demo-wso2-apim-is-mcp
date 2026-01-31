/**
 * OIDC Configuration for WSO2 Identity Server
 *
 * These endpoints are used for:
 * 1. /authorize - Initiate OAuth2 authorization code flow (PKCE)
 * 2. /token - Exchange authorization code for tokens
 * 3. /userinfo - Fetch authenticated user profile claims
 * 4. /oidc/logout - RP-initiated logout (clear server session)
 *
 * CLIENT_ID: Primary client for login & account API calls (supports MFA/Branding)
 * CLIENT_ID2: Secondary client dedicated to email OTP transaction flows
 *
 * Note: IS must run on port 9444 (use -Dport.offset=1).
 *       If running on 9443 directly, update port numbers below.
 */
export const OIDC_CONFIG = {
  AUTHORIZATION_ENDPOINT: "https://localhost:9444/oauth2/authorize",
  TOKEN_ENDPOINT: "https://localhost:9444/oauth2/token",
  USERINFO_ENDPOINT: "https://localhost:9444/oauth2/userinfo",
  ENDSESSION_ENDPOINT: "https://localhost:9444/oidc/logout",
  CLIENT_ID: "HpfVbYONf5MwRREA12p14vNQfJAa",        // Login + account API client
  CLIENT_ID2: "E0bqe3TldZqJ3befDzav0OQkPtIa",      // Email OTP transaction client
  REDIRECT_URI: "http://localhost:5173",            // Where IS redirects after auth
  SCOPE: "openid profile email",                    // Requested claims
  BANK_NAME: "Bitwave Bank"                         // Displayed in UI
};

/**
 * APIM Configuration for Bank APIs
 *
 * These endpoints (published in WSO2 API Manager) handle:
 * 1. GET_ACCOUNTS_URL - Fetch user account balances (requires bearer token)
 * 2. ADD_TRANSACTION_URL - Submit secure transaction (requires OTP-authenticated token)
 * 3. RECENT_TRANSACTIONS_URL - Fetch transaction history (requires bearer token)
 *
 * APIM runs on https://localhost:8243 by default.
 * Each API must be published with OAuth2 security policy and CORS enabled.
 * Tokens from IS /token endpoint are validated by APIM's Key Manager (IS).
 */
export const API_CONFIG = {
  GET_ACCOUNTS_URL: "https://localhost:8243/accountDetails/1/getAccounts",
  ADD_TRANSACTION_URL: "https://localhost:8243/internalTransfer/1/addTransaction",
  RECENT_TRANSACTIONS_URL: "https://localhost:8243/RecentTransactions/1/recentTransactions"
};
