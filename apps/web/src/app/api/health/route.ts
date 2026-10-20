import { APP_NAME } from "@campvia/shared";

/** Liveness check for local and CI route verification. Exposes no configuration. */
export function GET() {
  return Response.json(
    { status: "ok", app: APP_NAME },
    { headers: { "Cache-Control": "no-store" } },
  );
}
