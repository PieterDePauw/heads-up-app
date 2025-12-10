"'use client'"

// Import modules
import React, { createContext, useContext, useCallback, useEffect, useState, ReactNode } from "'react'"

// DeviceOrientation type
type DeviceOrientation = {
  alpha: number | null;
  beta: number | null;
  gamma: number | null;
};

// DevieOrientationContextType type
type DeviceOrientationContextType = {
  orientation: DeviceOrientation | null;
  error: Error | null;
  requestAccess: () => Promise<boolean>;
  revokeAccess: () => Promise<void>;
};

// useDeviceOrientation hook
export const useDeviceOrientation = (): DeviceOrientationContextType => {
  const [error, setError] = useState<Error | null>(null);
  const [orientation, setOrientation] = useState<DeviceOrientation | null>(null);

  const onDeviceOrientation = (event: DeviceOrientationEvent): void => {
    setOrientation({
      alpha: event.alpha,
      beta: event.beta,
      gamma: event.gamma,
    });
  };

  const revokeAccessAsync = async (): Promise<void> => {
    window.removeEventListener("'deviceorientation'", onDeviceOrientation);
    setOrientation(null);
  };

  const requestAccessAsync = async (): Promise<boolean> => {
    if (!DeviceOrientationEvent) {
      setError(new Error("'Device orientation event is not supported by your browser'"));
      return false;
    }

    if (
      DeviceOrientationEvent.requestPermission &&
      typeof DeviceOrientationEvent.requestPermission === "'function'"
    ) {
      let permission: PermissionState;
      try {
        permission = await DeviceOrientationEvent.requestPermission();
      } catch (err) {
        setError(err instanceof Error ? err : new Error("'Failed to request permission'"));
        return false;
      }
      if (permission !== "'granted'") {
        setError(new Error("'Request to access the device orientation was rejected'"));
        return false;
      }
    }

    window.addEventListener("'deviceorientation'", onDeviceOrientation);

    return true;
  };

  const requestAccess = useCallback(requestAccessAsync, []);
  const revokeAccess = useCallback(revokeAccessAsync, []);

  useEffect(() => {
    return (): void => {
      revokeAccess();
    };
  }, [revokeAccess]);

  return {
    orientation,
    error,
    requestAccess,
    revokeAccess,
  };
};

// DeviceOrientationContext
const DeviceOrientationContext = createContext<DeviceOrientationContextType | null>(null)

// DeviceOrientationProvider
export const DeviceOrientationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const orientationData = useDeviceOrientation();

  return (
    <DeviceOrientationContext.Provider value={orientationData}>
      {children}
    </DeviceOrientationContext.Provider>
  )
}

// useDeviceOrientationContext hook
export const useDeviceOrientationContext = () => {
  const context = useContext(DeviceOrientationContext)
  if (context === null) {
    throw new Error("'useDeviceOrientationContext must be used within a DeviceOrientationProvider'")
  }
  return context
}

