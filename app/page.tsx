'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { Introduction } from '@/components/introduction'
import { Finish } from '@/components/finish'
import { PermissionRequest } from '@/components/permission-request'
import { Game } from '@/components/game'
import { RotationMessage } from '@/components/rotation-message'
import { useScreenOrientation } from '@/hooks/useOrientation'
import { useFullscreen } from '@/hooks/useFullscreen'
import { useGameSounds } from '@/hooks/useGameSounds'
import { DeviceOrientationProvider } from '@/components/DeviceOrientationContext' //This line is updated

type GameState = 'intro' | 'permission' | 'playing' | 'finished'

export default function HeadsUpGame() {
	const [gameState, setGameState] = useState<GameState>('intro')
	const [finalScore, setFinalScore] = useState(0)
	const containerRef = useRef<HTMLDivElement>(null)

	const { isLandscape } = useScreenOrientation()
	const { startFullscreen, endFullscreen } = useFullscreen(containerRef, isLandscape, gameState)
	const { cleanupSounds } = useGameSounds()

	const startGame = useCallback(() => {
		setGameState('permission')
		startFullscreen()
	}, [startFullscreen])

	const handlePermissionGranted = useCallback(() => {
		setGameState('playing')
		startFullscreen()
	}, [startFullscreen])

	const endGame = useCallback((score: number) => {
		setFinalScore(score)
		setGameState('finished')
		endFullscreen()
	}, [endFullscreen])

	useEffect(() => {
		return () => {
			cleanupSounds()
		}
	}, [cleanupSounds])

	if (!isLandscape) {
		return (
			<RotationMessage />
		)
	}

	return (
		<DeviceOrientationProvider>
		<div ref= { containerRef } className = "h-screen w-screen bg-gradient-to-r from-blue-500 to-purple-600" >
			{ gameState === 'intro' && <Introduction onStartGame={ startGame } />
}
{ gameState === 'permission' && <PermissionRequest onPermissionGranted={ handlePermissionGranted } /> }
{ gameState === 'playing' && <Game onGameEnd={ endGame } /> }
{ gameState === 'finished' && <Finish finalScore={ finalScore } resetGame = {() => setGameState('intro') } />}
</div>
	</DeviceOrientationProvider>
  )
}
