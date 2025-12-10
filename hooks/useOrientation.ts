import { useState, useEffect, useMemo } from "react"

// useScreenOrientation hook
export function useScreenOrientation() {
	// > Use the `useState` hook to store the screen orientation state
	const [isLandscape, setIsLandscape] = useState<boolean>(true)

	// > Create a derived state to check if the screen is in portrait mode
	const isPortrait = useMemo(() => !isLandscape, [isLandscape])

	// > Use the `useEffect` hook to check the screen orientation
	useEffect(() => {
		// >> Define a function to check the orientation
		const checkOrientation = () => setIsLandscape(window.innerWidth > window.innerHeight)

		// >> Call the function to check the orientation initially on mount
		checkOrientation()

		// >> Add an event listener to check the orientation on resize
		window.addEventListener("resize", checkOrientation)

		// >> Return a cleanup function to remove the event listener on unmount
		return () => window.removeEventListener("resize", checkOrientation)
	}, [window.innerWidth, window.innerHeight, setIsLandscape])

	// > Return the `isLandscape` and `isPortrait` values
	return { isLandscape, isPortrait }
}

