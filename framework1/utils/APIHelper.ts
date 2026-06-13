import { APIRequestContext, request } from '@playwright/test';
import { Logger } from './Logger';

/**
 * APIHelper — lightweight REST API client using Playwright's built-in APIRequestContext.
 * Used to create/clean test data via API instead of UI (faster + more reliable).
 *
 * Companies use this pattern extensively:
 *   - Create user via API → verify via UI
 *   - Clean test data after test via API DELETE
 *   - Check health endpoints before running tests
 */
export class APIHelper {
  private context: APIRequestContext;
  private baseURL: string;
  private headers: Record<string, string>;

  constructor(context: APIRequestContext, baseURL: string) {
    this.context = context;
    this.baseURL  = baseURL;
    this.headers  = { 'Content-Type': 'application/json' };
  }

  /** Create an APIHelper from a base URL (no existing context required) */
  static async create(baseURL: string, extraHeaders?: Record<string, string>): Promise<APIHelper> {
    const ctx = await request.newContext({
      baseURL,
      extraHTTPHeaders: extraHeaders || {},
    });
    return new APIHelper(ctx, baseURL);
  }

  setAuthToken(token: string): void {
    this.headers['Authorization'] = `Bearer ${token}`;
  }

  setBasicAuth(username: string, password: string): void {
    const encoded = Buffer.from(`${username}:${password}`).toString('base64');
    this.headers['Authorization'] = `Basic ${encoded}`;
  }

  async get(endpoint: string): Promise<{ status: number; body: unknown }> {
    Logger.info(`API GET: ${this.baseURL}${endpoint}`);
    const res = await this.context.get(endpoint, { headers: this.headers });
    const body = await res.json().catch(() => res.text());
    Logger.info(`API GET response: ${res.status()}`);
    return { status: res.status(), body };
  }

  async post(endpoint: string, data: unknown): Promise<{ status: number; body: unknown }> {
    Logger.info(`API POST: ${this.baseURL}${endpoint}`);
    const res = await this.context.post(endpoint, {
      headers: this.headers,
      data: JSON.stringify(data),
    });
    const body = await res.json().catch(() => res.text());
    Logger.info(`API POST response: ${res.status()}`);
    return { status: res.status(), body };
  }

  async put(endpoint: string, data: unknown): Promise<{ status: number; body: unknown }> {
    Logger.info(`API PUT: ${this.baseURL}${endpoint}`);
    const res = await this.context.put(endpoint, {
      headers: this.headers,
      data: JSON.stringify(data),
    });
    const body = await res.json().catch(() => res.text());
    return { status: res.status(), body };
  }

  async delete(endpoint: string): Promise<{ status: number; body: unknown }> {
    Logger.info(`API DELETE: ${this.baseURL}${endpoint}`);
    const res = await this.context.delete(endpoint, { headers: this.headers });
    const body = await res.json().catch(() => res.text());
    return { status: res.status(), body };
  }

  async dispose(): Promise<void> {
    await this.context.dispose();
  }
}
