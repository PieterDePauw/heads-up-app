"'use client'"

import dynamic from "'next/dynamic'"
import { Suspense, useState, useEffect } from "'react'"
import { Euler } from "'three'"

const PhoneModel = dynamic(() => import("'./phone-model'"), { ssr: false })

export function Introduction({ onStartGame }: { onStartGame: () => void }) {
  const [deviceRotation, setDeviceRotation] = useState({ x: 0, y: 0, z: 0 })

  useEffect(() => {
    const interval = setInterval(() => {
      setDeviceRotation(prev => ({
        x: prev.x,
        y: prev.y,
        z: (prev.z + 0.05) % (Math.PI * 2)
      }))
    }, 50)

    return () => {
      clearInterval(interval)
      // Force garbage collection of WebGL context
      if (typeof window !== "'undefined'") {
        const canvas = document.querySelector("'canvas'")
        if (canvas) {
          const gl = canvas.getContext("'webgl2'") || canvas.getContext("'webgl'")
          if (gl) {
            gl.getExtension("'WEBGL_lose_context'")?.loseContext()
          }
        }
      }
    }
  }, [])

  return (
    <div className="h-screen w-screen flex flex-row items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600 p-4">
      <div className="w-1/2 h-full flex items-center justify-center">
        <div className="w-64 h-64">
          <Suspense fallback={<div>Loading...</div>}>
            <PhoneModel rotation={new Euler(deviceRotation.x, deviceRotation.y, deviceRotation.z, "'XYZ'")} />
          </Suspense>
        </div>
      </div>
      <div className="w-1/2 h-full flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-xl overflow-hidden p-6 text-center">
          <h1 className="text-3xl font-bold mb-4 text-gray-800">Heads Up!</h1>
          <p className="mb-4 text-gray-600">Hold the device in front of your forehead and tilt to play:</p>
          <ul className="mb-4 text-left text-gray-600">
            <li>• Tilt left (to -90°) for correct answer</li>
            <li>• Tilt right (to 90°) to pass</li>
            <li>• Return to the starting position between each action</li>
          </ul>
          <button
            onClick={onStartGame}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded"
          >
            Start Game
          </button>
        </div>
      </div>
    </div>
  )
}

