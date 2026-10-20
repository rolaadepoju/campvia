export function AuthNotConfigured() {
  return (
    <div role="status" className="flex flex-col gap-2">
      <h1 className="font-heading text-2xl font-bold">Authentication is not configured</h1>
      <p className="text-muted-foreground">
        Add the Clerk Development keys to <code>apps/web/.env.local</code> (see{" "}
        <code>apps/web/.env.example</code>) and restart the server.
      </p>
    </div>
  );
}
