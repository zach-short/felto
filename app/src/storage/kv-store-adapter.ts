import Storage from "expo-sqlite/kv-store";

import type { KeyValueStore } from "@/storage/player-store";

export const kvStore: KeyValueStore = {
  getItem: (key) => Storage.getItemSync(key),
  setItem: (key, value) => Storage.setItemSync(key, value),
};
