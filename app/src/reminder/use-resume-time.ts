import { useEffect, useState } from "react";
import { AppState } from "react-native";

export function useResumeTime(): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const subscription = AppState.addEventListener("change", (status) => {
      if (status === "active") setNow(new Date());
    });
    return () => subscription.remove();
  }, []);
  return now;
}
