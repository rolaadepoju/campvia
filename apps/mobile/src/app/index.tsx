import { useAuth } from "@clerk/expo";
import { useHostedAuth } from "@clerk/expo/hosted-auth";
import { APP_NAME, APP_TAGLINE } from "@campvia/shared";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";

import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { CheckList } from "@/components/check-list";
import { buildConfigChecks } from "@/lib/config-checks";
import { clerkEnv, supabaseEnv } from "@/lib/env";

/**
 * Phase 0 development status screen. Not the product home screen; the real
 * navigation shell is designed in Phase 1.
 */
export default function StatusScreen() {
  return (
    <ScrollView
      className="flex-1 bg-background-light dark:bg-background-dark"
      contentContainerClassName="gap-4 p-4"
    >
      <View className="gap-1">
        <Text className="text-3xl font-bold text-primary">{APP_NAME}</Text>
        <Text className="text-base text-ink-muted dark:text-ink-inverse-muted">{APP_TAGLINE}</Text>
      </View>

      <Card title="Phase 0 foundation status">
        <Text className="text-sm text-ink-muted dark:text-ink-inverse-muted">
          Development diagnostics only. No keys are shown.
        </Text>
        <CheckList checks={buildConfigChecks(clerkEnv, supabaseEnv)} />
      </Card>

      {clerkEnv.success ? (
        <AuthCard />
      ) : (
        <Card title="Authentication">
          <Text className="text-ink dark:text-ink-inverse">
            Add the Clerk Development publishable key to apps/mobile/.env.local and restart Expo.
          </Text>
        </Card>
      )}
    </ScrollView>
  );
}

function AuthCard() {
  const { isSignedIn, userId, signOut } = useAuth();
  const { startHostedAuth } = useHostedAuth();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function signIn() {
    setBusy(true);
    setError(null);
    try {
      // Opens Clerk's hosted Account Portal in a secure system browser session
      // (email, Google, Apple). Works in Expo Go; no native modules required.
      await startHostedAuth({ mode: "sign-in" });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Sign-in failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card title="Authentication">
      {isSignedIn ? (
        <>
          <Text className="text-ink dark:text-ink-inverse">Signed in as {userId}</Text>
          <Button label="Open dev check" onPress={() => router.push("/dev-check")} />
          <Button label="Sign out" variant="secondary" onPress={() => void signOut()} />
        </>
      ) : (
        <>
          <Text className="text-ink dark:text-ink-inverse">Signed out.</Text>
          <Button label={busy ? "Opening…" : "Sign in"} disabled={busy} onPress={signIn} />
        </>
      )}
      {error ? (
        <Text accessibilityRole="alert" className="text-sm text-red-600">
          {error}
        </Text>
      ) : null}
    </Card>
  );
}
