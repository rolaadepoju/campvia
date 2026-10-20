// Route checks against a running Campvia web server (dev or `next start`).
// Usage: BASE_URL=http://localhost:3000 pnpm --filter @campvia/web test:routes
//
// Set EXPECT_AUTH=configured when Clerk keys are present, or EXPECT_AUTH=missing
// when they are not; the protected-route expectation differs.

const baseUrl = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const expectAuth = process.env.EXPECT_AUTH ?? "configured";

const results = [];

async function check(name, path, assert) {
  try {
    const response = await fetch(`${baseUrl}${path}`, { redirect: "manual" });
    const body = await response.text();
    const problem = assert(response, body);
    results.push({ name, ok: !problem, detail: problem ?? `${response.status}` });
  } catch (error) {
    results.push({ name, ok: false, detail: String(error) });
  }
}

await check("home renders", "/", (res, body) => {
  if (res.status !== 200) return `expected 200, got ${res.status}`;
  if (!body.includes("Campvia")) return "missing Campvia branding";
  if (!body.includes("Your college life, figured out.")) return "missing tagline";
  return null;
});

await check("security headers", "/", (res) => {
  for (const header of ["x-content-type-options", "x-frame-options", "referrer-policy"]) {
    if (!res.headers.get(header)) return `missing ${header}`;
  }
  if (res.headers.get("x-powered-by")) return "x-powered-by should be disabled";
  return null;
});

await check("health endpoint", "/api/health", (res, body) => {
  if (res.status !== 200) return `expected 200, got ${res.status}`;
  const json = JSON.parse(body);
  if (json.status !== "ok") return "unexpected health payload";
  return null;
});

await check("unknown route returns 404", "/this-route-does-not-exist", (res) =>
  res.status === 404 ? null : `expected 404, got ${res.status}`,
);

await check("protected /dev denies signed-out users", "/dev", (res, body) => {
  if (body.includes("Clerk session") || body.includes("RLS smoke test")) {
    return "protected content was served";
  }
  if (expectAuth === "missing") {
    // Production prerenders a 404; dev streaming may send the 404 fallback with status 200.
    if (res.status === 404) return null;
    if (res.status === 200 && body.includes("NEXT_HTTP_ERROR_FALLBACK;404")) return null;
    return `expected 404 without Clerk keys, got ${res.status}`;
  }
  // Clerk redirects document requests to sign-in, or returns 401/404 for non-documents.
  if (res.status >= 300 && res.status < 400) {
    const location = res.headers.get("location") ?? "";
    return location.includes("sign-in") ? null : `redirected to unexpected location ${location}`;
  }
  if ([401, 404].includes(res.status)) return null;
  // With streaming, a signed-out redirect may arrive inside a 200 response.
  if (res.status === 200 && body.includes("sign-in")) return null;
  return `unexpected status ${res.status}`;
});

if (expectAuth === "configured") {
  await check("sign-in page renders", "/sign-in", (res) =>
    res.status === 200 ? null : `expected 200, got ${res.status}`,
  );
}

let failed = 0;
for (const result of results) {
  if (!result.ok) failed += 1;
  console.log(`${result.ok ? "PASS" : "FAIL"}  ${result.name}  (${result.detail})`);
}
console.log(
  `\n${results.length - failed}/${results.length} route checks passed against ${baseUrl}`,
);
process.exit(failed ? 1 : 0);
