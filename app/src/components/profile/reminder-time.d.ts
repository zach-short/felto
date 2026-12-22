import type { JSX } from "react";

export type ReminderTimeRowProps = {
  time: Date;
  label: string;
  disabled: boolean;
  onChange: (time: Date) => void;
  onOpen: () => void;
};

export type ReminderTimeDialogProps = {
  time: Date;
  open: boolean;
  onChange: (time: Date) => void;
  onClose: () => void;
};

export declare function ReminderTimeRow(props: ReminderTimeRowProps): JSX.Element;
export declare function ReminderTimeDialog(props: ReminderTimeDialogProps): JSX.Element | null;
