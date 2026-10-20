import {
  formatCheckStatus,
  type FoundationCheck,
  type FoundationCheckStatus,
} from "@campvia/shared";

import { Badge } from "@/components/ui/badge";

const BADGE_VARIANT: Record<FoundationCheckStatus, "default" | "destructive" | "secondary"> = {
  pass: "default",
  fail: "destructive",
  "not-configured": "secondary",
};

export function CheckList({ checks }: { checks: readonly FoundationCheck[] }) {
  return (
    <ul className="flex flex-col divide-y">
      {checks.map((check) => (
        <li key={check.id} className="flex items-start justify-between gap-4 py-3">
          <div className="min-w-0">
            <p className="font-medium">{check.label}</p>
            <p className="text-sm break-words text-muted-foreground">{check.detail}</p>
          </div>
          <Badge variant={BADGE_VARIANT[check.status]}>{formatCheckStatus(check.status)}</Badge>
        </li>
      ))}
    </ul>
  );
}
