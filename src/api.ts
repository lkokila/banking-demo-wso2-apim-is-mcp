import { API_CONFIG } from "./config";

/**
 * Account data structure
 * @property name - Account display name (e.g., "Savings Account")
 * @property balance - Account balance in account currency
 */
export interface Account { name: string; balance: number; }

/**
 * Fetch account details from APIM AccountDetails API
 *
 * Makes authenticated request to:
 * GET /accountDetails/1/getAccounts
 * Authorization: Bearer <access_token>
 *
 * Handles multiple response shapes (array, nested objects, single object)
 * to accommodate different API implementations.
 *
 * @param accessToken OAuth2 access_token from IS /token endpoint
 * @returns Array of Account objects with name and balance
 * @throws Error if API returns non-200 or response shape is unexpected
 */
export async function fetchAccounts(accessToken: string): Promise<Account[]> {
  const res = await fetch(API_CONFIG.GET_ACCOUNTS_URL, {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${accessToken}`,
      "Accept": "application/json"
    }
  });

  // 204 No Content is treated as empty list
  if (res.status === 204) return [];

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`APIM ${res.status} ${res.statusText}: ${text}`);
  }

  const data = await res.json().catch(() => null);
  if (!data) throw new Error("APIM response was not JSON");

  // Handle common API response shapes
  // Shape 1: Direct array
  if (Array.isArray(data)) return data as Account[];

  // Shape 2: Nested array under 'accounts' key
  if (Array.isArray(data.accounts)) return data.accounts as Account[];

  // Shape 3: Nested array under 'list' key
  if (data?.list && Array.isArray(data.list)) return data.list as Account[];

  // Shape 4: Single object (not an array) - normalize to array
  if (data?.name && typeof data.balance === "number") return [data as Account];

  // Unknown shape - throw error with hint for debugging
  throw new Error("Unexpected accounts response shape");
}
