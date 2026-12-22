import { useEffect, useRef } from "react";

export function useTalking(talking: boolean, onTalking?: (talking: boolean) => void) {
  const latest = useRef(onTalking);
  useEffect(() => {
    latest.current = onTalking;
  });
  useEffect(() => {
    latest.current?.(talking);
  }, [talking]);
  useEffect(() => () => latest.current?.(false), []);
}
