import { FieldGroup } from "@expo/ui";

import { FORM_MODIFIERS } from "@/components/profile/form-modifiers";
import { FreezeShopSection } from "@/components/profile/freeze-shop-section";
import { ProfileFrame } from "@/components/profile/profile-frame";
import { ProfileStatsSection } from "@/components/profile/profile-stats-section";
import { freezeShop, profileStats } from "@/components/profile/profile-view-model";
import { RecoveredSection } from "@/components/profile/recovered-section";
import { ReminderTimeDialog } from "@/components/profile/reminder-time";
import { ResetSection } from "@/components/profile/reset-section";
import { SettingsSection } from "@/components/profile/settings-section";
import { useProfileControls } from "@/components/profile/use-profile-controls";
import { useTimeDialog } from "@/components/profile/use-time-dialog";
import { dayKey } from "@/game/day-key";
import { finishedToday } from "@/game/streak";
import { atLocalTime } from "@/reminder/plan";
import { usePlayer } from "@/storage/use-player";
import { useTheme } from "@/theme/use-theme";

export function ProfileScreen() {
  const { status, state } = usePlayer();
  const { colours } = useTheme();
  const controls = useProfileControls();
  const dialog = useTimeDialog();
  const now = new Date();
  const { reminder } = state.settings;
  const reminderTime = atLocalTime(dayKey(now), reminder.hour, reminder.minute);
  const outside = (
    <ReminderTimeDialog time={reminderTime} open={dialog.open} onChange={controls.setReminderTime} onClose={dialog.hide} />
  );
  return (
    <ProfileFrame outside={outside}>
      <FieldGroup style={{ backgroundColor: colours.page }} modifiers={FORM_MODIFIERS}>
        {status === "recovered" ? <RecoveredSection /> : null}
        <ProfileStatsSection stats={profileStats(state, now)} />
        <FreezeShopSection shop={freezeShop(state, now)} gems={state.gems} onBuy={controls.buyFreeze} />
        <SettingsSection
          sound={state.settings.sound}
          haptics={state.settings.haptics}
          loganMode={state.settings.loganMode}
          reminder={reminder}
          reminderTime={reminderTime}
          permission={controls.permission}
          playedToday={finishedToday(state, now)}
          onSound={controls.setSound}
          onHaptics={controls.setHaptics}
          onLoganMode={controls.setLoganMode}
          onReminder={controls.setReminderOn}
          onTime={controls.setReminderTime}
          onOpenTime={dialog.show}
        />
        <ResetSection onReset={controls.confirmReset} />
      </FieldGroup>
    </ProfileFrame>
  );
}
