import { Pressable, Text } from "react-native";

export function Button({
  label,
  onPress,
  disabled = false,
  variant = "primary",
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: "primary" | "secondary";
}) {
  const base = "items-center rounded-xl px-4 py-3";
  const tone =
    variant === "primary"
      ? "bg-primary active:bg-primary-hover"
      : "border border-line-light bg-surface-light dark:border-line-dark dark:bg-surface-dark";
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      className={`${base} ${tone} ${disabled ? "opacity-50" : ""}`}
    >
      <Text
        className={
          variant === "primary" ? "font-semibold text-white" : "font-semibold text-primary"
        }
      >
        {label}
      </Text>
    </Pressable>
  );
}
