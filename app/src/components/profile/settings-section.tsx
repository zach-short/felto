import { FieldGroup, Switch, Text } from "@expo/ui";

import { reminderLine } from "@/components/profile/profile-view-model";
import { ReminderTimeRow } from "@/components/profile/reminder-time";
import type { ReminderSetting } from "@/game/player-state";
import { formatClockTime } from "@/reminder/clock-format";
import type { PermissionState } from "@/reminder/reminder-device";

type SettingsSectionProps = {
  sound: boolean;
  haptics: boolean;
  loganMode: boolean;
  reminder: ReminderSetting;
  reminderTime: Date;
  permission: PermissionState | null;
  playedToday: boolean;
  onSound: (on: boolean) => void;
  onHaptics: (on: boolean) => void;
  onLoganMode: (on: boolean) => void;
  onReminder: (on: boolean) => void;
  onTime: (time: Date) => void;
  onOpenTime: () => void;
};

const HAPTICS_HELP = "Little taps as you answer and press.";

export function SettingsSection(props: SettingsSectionProps) {
  const { sound, haptics, loganMode, reminder, reminderTime, permission, playedToday } = props;
  const reminderWords = reminderLine(reminder.on, permission, formatClockTime(reminderTime), playedToday);
  return (
    <FieldGroup.Section title="Settings">
      <Switch label="Sound effects" value={sound} onValueChange={props.onSound} />
      <Switch label="Haptics" value={haptics} onValueChange={props.onHaptics} />
      <Switch label="Logan Mode" value={loganMode} onValueChange={props.onLoganMode} />
      <Switch label="Daily reminder" value={reminder.on} onValueChange={props.onReminder} />
      <ReminderTimeRow
        time={reminderTime}
        label="Reminder time"
        disabled={!reminder.on}
        onChange={props.onTime}
        onOpen={props.onOpenTime}
      />
      <FieldGroup.SectionFooter>
        <Text>{`${HAPTICS_HELP}\n${reminderWords}`}</Text>
      </FieldGroup.SectionFooter>
    </FieldGroup.Section>
  );
}
