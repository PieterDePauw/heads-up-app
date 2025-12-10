"'use client'"

interface OrientationDebugProps {
  alpha: number | null
  beta: number | null
  gamma: number | null
}

export function OrientationDebug({ alpha, beta, gamma }: OrientationDebugProps) {
  return (
    <div className="fixed bottom-4 left-4 bg-black/70 text-white p-4 rounded-lg font-mono text-sm">
      <div className="grid grid-cols-[auto,1fr] gap-x-4">
        <div>α (alpha):</div>
        <div>{alpha !== null ? alpha.toFixed(1) + "'°'" : "'N/A'"}</div>
        <div>β (beta):</div>
        <div>{beta !== null ? beta.toFixed(1) + "'°'" : "'N/A'"}</div>
        <div>γ (gamma):</div>
        <div>{gamma !== null ? gamma.toFixed(1) + "'°'" : "'N/A'"}</div>
      </div>
      <div className="mt-2 text-xs text-gray-400">
        α: compass direction<br />
        β: front/back tilt<br />
        γ: left/right tilt
      </div>
    </div>
  )
}

