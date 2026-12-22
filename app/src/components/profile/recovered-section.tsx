import { FieldGroup, Text } from "@expo/ui";

export function RecoveredSection() {
  return (
    <FieldGroup.Section>
      <Text>
        We could not read your saved progress, so you are starting fresh. Your old save is kept safe on this phone.
      </Text>
    </FieldGroup.Section>
  );
}
