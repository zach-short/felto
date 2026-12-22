import { FieldGroup, ListItem } from "@expo/ui";

import { Art } from "@/art/art";
import type { ProfileStat } from "@/components/profile/profile-view-model";
import { MIN_STAT_ICON } from "@/theme/tokens";

export function ProfileStatsSection({ stats }: { stats: ProfileStat[] }) {
  return (
    <FieldGroup.Section title="Your table">
      {stats.map((stat) => (
        <ListItem key={stat.art} leading={<Art name={stat.art} width={MIN_STAT_ICON} />} trailing={String(stat.value)}>
          {stat.label}
        </ListItem>
      ))}
    </FieldGroup.Section>
  );
}
