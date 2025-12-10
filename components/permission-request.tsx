"'use client'"

import { useState } from "'react'"
import { useDeviceOrientationContext } from "'../contexts/DeviceOrientationContext'" // Updated import path

interface PermissionRequestProps {
  onPermissionGranted: () => void
}

export function PermissionRequest({ onPermissionGranted }: PermissionRequestProps) {
  const [isRequesting, setIsRequesting] = useState(false)
  const { requestAccess, error } = useDeviceOrientationContext()

  const handleRequestPermission = async () => {
    setIsRequesting(true)
    const result = await requestAccess()
    setIsRequesting(false)
    if (result) {
      onPermissionGranted()
    }
  }

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600 p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-xl overflow-hidden">
        <div className="p-6 text-center">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Permission Required</h2>
          <p className="mb-4 text-gray-600">
            This game needs access to your device's orientation to function properly. Please grant permission to continue.
          </p>
          {error && (
            <p className="mb-4 text-red-500">{error.message}</p>
          )}
          <button
            onClick={handleRequestPermission}
            disabled={isRequesting}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
          >
            {isRequesting ? "'Requesting...'" : "'Grant Permission'"}
          </button>
        </div>
      </div>
    </div>
  )
}

