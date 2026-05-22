import { useEffect, useRef } from "react";

export const useLongPressRepeat = ({
  onPress,
  enabled = true,
  interval = 85,
  timeout = 500,
}: {
  onPress: (long?: boolean) => void;
  enabled?: boolean;
  interval?: number;
  timeout?: number;
}) => {
  const intervalRef = useRef<NodeJS.Timeout>(undefined);

  useEffect(() => {
    return () => {
      clearInterval(intervalRef.current);
    };
  }, []);

  const onPressStart = () => {
    onPress(false);
    if (!enabled) {
      return;
    }
    intervalRef.current = setTimeout(() => {
      onPress(true);
      intervalRef.current = setInterval(() => {
        onPress(true);
      }, interval);
    }, timeout);
  };

  const onPressEnd = () => {
    clearInterval(intervalRef.current);
  };

  return { onPressStart, onPressEnd };
};
