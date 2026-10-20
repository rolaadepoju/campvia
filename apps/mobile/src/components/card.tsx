import type { ReactNode } from "react";
import { Text, View } from "react-native";

export function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View className="gap-3 rounded-2xl border border-line-light bg-surface-light p-4 dark:border-line-dark dark:bg-surface-dark">
      <Text className="text-lg font-bold text-ink dark:text-ink-inverse">{title}</Text>
      {children}
    </View>
  );
}
