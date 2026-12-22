import { ART_BOXES, type ArtName } from "@/art/sizes";

export type TabRoute = "index" | "practice" | "profile";

export type TabItem = {
  route: TabRoute;
  label: string;
  art: ArtName;
};

export const TAB_ITEMS: readonly TabItem[] = [
  { route: "index", label: "Learn", art: "tab_learn" },
  { route: "practice", label: "Practice", art: "tab_practice" },
  { route: "profile", label: "Profile", art: "tab_profile" },
];

export function tabItemFor(route: string): TabItem | undefined {
  return TAB_ITEMS.find((item) => item.route === route);
}

export function fitWidth(art: ArtName, side: number): number {
  const box = ART_BOXES[art];
  return side * Math.min(1, box.width / box.height);
}

export function pressMoves(focused: boolean, prevented: boolean): boolean {
  return !focused && !prevented;
}

export type TabSpeech = {
  role: "tab" | "button";
  label: string;
};

// VoiceOver does not read the "tab" role as a tab, so React Navigation's own bar gives an iOS tab
// the button role and a label that says it is a tab and where it sits (vendored bottom-tabs,
// views/BottomTabItem.js:107-108 and views/BottomTabBar.js:281-285). This bar does the same;
// TalkBack reads the tab role and the selected state itself.
export function tabSpeech(label: string, index: number, count: number, os: string): TabSpeech {
  if (os !== "ios") return { role: "tab", label };
  return { role: "button", label: `${label}, tab, ${index + 1} of ${count}` };
}
