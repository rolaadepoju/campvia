import { formatCheckStatus, type FoundationCheck } from "@campvia/shared";
import { Text, View } from "react-native";

const BADGE_CLASS: Record<FoundationCheck["status"], string> = {
  pass: "bg-accent",
  fail: "bg-red-600",
  "not-configured": "bg-ink-muted",
};

export function CheckList({ checks }: { checks: readonly FoundationCheck[] }) {
  return (
    <View className="gap-3">
      {checks.map((check) => (
        <View key={check.id} className="flex-row items-start justify-between gap-3">
          <View className="flex-1">
            <Text className="font-semibold text-ink dark:text-ink-inverse">{check.label}</Text>
            <Text className="text-sm text-ink-muted dark:text-ink-inverse-muted">
              {check.detail}
            </Text>
          </View>
          <View className={`rounded-full px-2 py-0.5 ${BADGE_CLASS[check.status]}`}>
            <Text className="text-xs font-medium text-white">
              {formatCheckStatus(check.status)}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}
