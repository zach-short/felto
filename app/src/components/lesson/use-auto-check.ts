import { useEffect, useRef } from "react";

export function useAutoCheck(on: boolean, check: () => void) {
  const done = useRef(false);
  useEffect(() => {
    if (!on || done.current) return;
    done.current = true;
    check();
  }, [on, check]);
}
