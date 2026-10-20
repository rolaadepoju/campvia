import { useAuth } from "@clerk/expo";
import {
  createDevSmokeTest,
  DatabaseRequestError,
  deleteDevSmokeTest,
  listOwnDevSmokeTests,
  type DevSmokeTest,
} from "@campvia/database";
import { useCallback, useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";

import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { useSupabase } from "@/lib/use-supabase";

/**
 * DEVELOPMENT ONLY: verifies the Clerk → Supabase RLS path from the device.
 * Reachable only while signed in (Stack.Protected in _layout.tsx). Test data
 * only; never enter real student information.
 */
export default function DevCheckScreen() {
  const { userId } = useAuth();
  const supabase = useSupabase();
  const [rows, setRows] = useState<DevSmokeTest[]>([]);
  const [status, setStatus] = useState<"ready" | "loading" | "error">("loading");
  const [message, setMessage] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  // Load the caller's records; state is only set from the promise callbacks.
  useEffect(() => {
    if (!supabase) return;
    let active = true;
    listOwnDevSmokeTests(supabase).then(
      (data) => {
        if (!active) return;
        setRows(data);
        setMessage(null);
        setStatus("ready");
      },
      (error: unknown) => {
        if (!active) return;
        setStatus("error");
        setMessage(describe(error));
      },
    );
    return () => {
      active = false;
    };
  }, [supabase, refreshKey]);

  const reload = useCallback(() => {
    setStatus("loading");
    setRefreshKey((key) => key + 1);
  }, []);

  async function addRecord() {
    if (!supabase) return;
    try {
      await createDevSmokeTest(supabase, `mobile smoke test ${new Date().toISOString()}`);
      reload();
    } catch (error) {
      setStatus("error");
      setMessage(describe(error));
    }
  }

  async function removeRecord(id: string) {
    if (!supabase) return;
    try {
      await deleteDevSmokeTest(supabase, id);
      reload();
    } catch (error) {
      setStatus("error");
      setMessage(describe(error));
    }
  }

  return (
    <ScrollView
      className="flex-1 bg-background-light dark:bg-background-dark"
      contentContainerClassName="gap-4 p-4"
    >
      <Card title="Clerk session">
        <Text className="text-ink dark:text-ink-inverse">User: {userId}</Text>
      </Card>

      <Card title="Supabase RLS smoke test">
        {!supabase ? (
          <Text className="text-ink dark:text-ink-inverse">
            Supabase is not configured. Add the values to apps/mobile/.env.local.
          </Text>
        ) : (
          <>
            <Text className="text-sm text-ink-muted dark:text-ink-inverse-muted">
              Reads and writes the development-only dev_smoke_tests table as the signed-in user.
            </Text>
            <View className="flex-row gap-2">
              <View className="flex-1">
                <Button label="Add test record" onPress={addRecord} />
              </View>
              <View className="flex-1">
                <Button label="Refresh" variant="secondary" onPress={reload} />
              </View>
            </View>
            {status === "loading" ? (
              <Text className="text-ink-muted dark:text-ink-inverse-muted">Loading…</Text>
            ) : null}
            {message ? (
              <Text accessibilityRole="alert" className="text-sm text-red-600">
                {message}
              </Text>
            ) : null}
            {rows.length === 0 && status === "ready" ? (
              <Text className="text-ink-muted dark:text-ink-inverse-muted">No records yet.</Text>
            ) : null}
            {rows.map((row) => (
              <View
                key={row.id}
                className="flex-row items-center justify-between gap-3 border-t border-line-light pt-3 dark:border-line-dark"
              >
                <View className="flex-1">
                  <Text className="text-ink dark:text-ink-inverse">{row.note}</Text>
                  <Text className="text-xs text-ink-muted dark:text-ink-inverse-muted">
                    owner {row.user_id}
                  </Text>
                </View>
                <Button
                  label="Delete"
                  variant="secondary"
                  onPress={() => void removeRecord(row.id)}
                />
              </View>
            ))}
          </>
        )}
      </Card>
    </ScrollView>
  );
}

function describe(error: unknown): string {
  return error instanceof DatabaseRequestError ? error.message : "Unexpected database error.";
}
