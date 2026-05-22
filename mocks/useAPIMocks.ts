import { useEffect, useRef, useState } from "react";

import { initMocks } from "./initMocks";

export const useAPIMocks = () => {
  const hasTriggeredInitialization = useRef(false);
  const [mocksInitialized, setMocksInitialized] = useState(false);

  useEffect(() => {
    if (hasTriggeredInitialization.current) {
      return;
    }

    hasTriggeredInitialization.current = true;

    async function initialize() {
      try {
        await initMocks();
      } finally {
        setMocksInitialized(true);
      }
    }

    initialize();
  }, []);

  return mocksInitialized;
};
