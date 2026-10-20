import { describe, expect, it } from "vitest";

import { createCampviaSupabaseClient } from "./client.js";
import {
  createDevSmokeTest,
  DatabaseRequestError,
  deleteDevSmokeTest,
  listOwnDevSmokeTests,
} from "./dev-smoke-tests.js";

// Fake, format-valid placeholders. No network requests leave this test.
const SUPABASE_URL = "https://example-project.supabase.co";
const PUBLISHABLE_KEY = "sb_publishable_placeholder_value";

interface CapturedRequest {
  url: string;
  method: string;
  headers: Headers;
  body: string | undefined;
}

function fakeFetch(responseBody: unknown, status = 200) {
  const requests: CapturedRequest[] = [];
  const fetchImpl: typeof fetch = async (input, init) => {
    const request = new Request(input, init);
    requests.push({
      url: request.url,
      method: request.method,
      headers: request.headers,
      body: init?.body ? String(init.body) : undefined,
    });
    return new Response(JSON.stringify(responseBody), {
      status,
      headers: { "Content-Type": "application/json" },
    });
  };
  return { fetchImpl, requests };
}

describe("createCampviaSupabaseClient", () => {
  it("sends the Clerk session token as the bearer token", async () => {
    const { fetchImpl, requests } = fakeFetch([]);
    const client = createCampviaSupabaseClient({
      supabaseUrl: SUPABASE_URL,
      supabasePublishableKey: PUBLISHABLE_KEY,
      getAccessToken: async () => "clerk-session-token",
      fetch: fetchImpl,
    });

    await listOwnDevSmokeTests(client);

    expect(requests).toHaveLength(1);
    const [request] = requests;
    expect(request?.url).toContain(`${SUPABASE_URL}/rest/v1/dev_smoke_tests`);
    expect(request?.headers.get("authorization")).toBe("Bearer clerk-session-token");
    expect(request?.headers.get("apikey")).toBe(PUBLISHABLE_KEY);
  });

  it("falls back to the publishable key (anon role) when signed out", async () => {
    const { fetchImpl, requests } = fakeFetch([]);
    const client = createCampviaSupabaseClient({
      supabaseUrl: SUPABASE_URL,
      supabasePublishableKey: PUBLISHABLE_KEY,
      getAccessToken: async () => null,
      fetch: fetchImpl,
    });

    await listOwnDevSmokeTests(client);

    const authorization = requests[0]?.headers.get("authorization") ?? "";
    expect(authorization).not.toContain("clerk-session-token");
  });

  it("disables Supabase Auth in favor of Clerk", () => {
    const client = createCampviaSupabaseClient({
      supabaseUrl: SUPABASE_URL,
      supabasePublishableKey: PUBLISHABLE_KEY,
      getAccessToken: async () => null,
    });
    expect(() => client.auth.getUser()).toThrow();
  });
});

describe("dev smoke test helpers", () => {
  const clientWith = (fetchImpl: typeof fetch) =>
    createCampviaSupabaseClient({
      supabaseUrl: SUPABASE_URL,
      supabasePublishableKey: PUBLISHABLE_KEY,
      getAccessToken: async () => "token",
      fetch: fetchImpl,
    });

  it("never sends a user_id when creating a record", async () => {
    const row = {
      id: "0b3c5d1e-8f4a-4b6c-9d2e-1f3a5b7c9d0e",
      user_id: "user_test",
      note: "hello",
      created_at: "2026-10-20T00:00:00Z",
    };
    const { fetchImpl, requests } = fakeFetch(row, 201);

    const created = await createDevSmokeTest(clientWith(fetchImpl), "  hello  ");

    expect(created).toEqual(row);
    expect(requests[0]?.method).toBe("POST");
    const body = JSON.parse(requests[0]?.body ?? "{}") as Record<string, unknown>;
    expect(body).toEqual({ note: "hello" });
  });

  it("rejects invalid notes before any request", async () => {
    const { fetchImpl, requests } = fakeFetch({});
    await expect(createDevSmokeTest(clientWith(fetchImpl), "   ")).rejects.toThrow();
    expect(requests).toHaveLength(0);
  });

  it("rejects non-UUID ids before any request", async () => {
    const { fetchImpl, requests } = fakeFetch([]);
    await expect(deleteDevSmokeTest(clientWith(fetchImpl), "1 or 1=1")).rejects.toThrow();
    expect(requests).toHaveLength(0);
  });

  it("wraps PostgREST errors with their code", async () => {
    const { fetchImpl } = fakeFetch(
      { code: "42501", message: "permission denied for table dev_smoke_tests" },
      401,
    );
    const error = await listOwnDevSmokeTests(clientWith(fetchImpl)).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(DatabaseRequestError);
    expect((error as DatabaseRequestError).code).toBe("42501");
  });
});
