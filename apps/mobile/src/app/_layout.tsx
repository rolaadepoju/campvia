import "../global.css";

import { ClerkProvider, useAuth } from "@clerk/expo";
import { tokenCache } from "@clerk/expo/token-cache";
import { BRAND_COLORS } from "@campvia/shared";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ActivityIndicator, View } from "react-native";

import { clerkEnv } from "@/lib/env";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="auto" />
      {clerkEnv.success ? (
        // tokenCache persists the Clerk session in expo-secure-store
        // (iOS Keychain / Android Keystore), not AsyncStorage.
        <ClerkProvider
          publishableKey={clerkEnv.data.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY}
          tokenCache={tokenCache}
        >
          <AuthenticatedStack />
        </ClerkProvider>
      ) : (
        <AppStack signedIn={false} />
      )}
    </>
  );
}

function AuthenticatedStack() {
  const { isLoaded, isSignedIn } = useAuth();
  if (!isLoaded) {
    return (
      <View className="flex-1 items-center justify-center bg-background-light dark:bg-background-dark">
        <ActivityIndicator color={BRAND_COLORS.primary} accessibilityLabel="Loading session" />
      </View>
    );
  }
  return <AppStack signedIn={isSignedIn === true} />;
}

function AppStack({ signedIn }: { signedIn: boolean }) {
  return (
    <Stack screenOptions={{ headerTintColor: BRAND_COLORS.primary }}>
      <Stack.Screen name="index" options={{ title: "Campvia" }} />
      {/* Protected route: unreachable unless a Clerk session is active. */}
      <Stack.Protected guard={signedIn}>
        <Stack.Screen name="dev-check" options={{ title: "Dev check" }} />
      </Stack.Protected>
    </Stack>
  );
}
