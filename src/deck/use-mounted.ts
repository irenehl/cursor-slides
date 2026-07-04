import { useEffect, useState } from "react";

/** Client-mount guard so theme-dependent UI renders only after hydration. */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-shot mount flag
    setMounted(true);
  }, []);
  return mounted;
}
