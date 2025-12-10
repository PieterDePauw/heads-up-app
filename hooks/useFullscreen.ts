/* eslint-disable @typescript-eslint/no-explicit-any */

import { useCallback, useEffect, useRef } from "react";

export const useFullscreen = (containerRef: React.RefObject<HTMLDivElement | null>, isLandscape: boolean, gameState: string) => {
	const isFullscreenRef = useRef(false);

	const enterFullscreen = useCallback((element: HTMLElement) => {
		if (element.requestFullscreen) {
			element.requestFullscreen().catch(err => {
				console.error("Error attempting to enable fullscreen:", err);
				// Log additional information
				console.log("Fullscreen API support:", document.fullscreenEnabled);
				console.log("Current fullscreen element:", document.fullscreenElement);
			});
		} else if ((element as any).mozRequestFullScreen) { // Firefox
			(element as any).mozRequestFullScreen();
		} else if ((element as any).webkitRequestFullscreen) { // Chrome, Safari and Opera
			(element as any).webkitRequestFullscreen();
		} else if ((element as any).msRequestFullscreen) { // IE/Edge
			(element as any).msRequestFullscreen();
		} else {
			console.warn("Fullscreen API is not supported in this browser");
		}
	}, []);

	const exitFullscreen = useCallback(() => {
		if (document.exitFullscreen) {
			document.exitFullscreen().catch(err => console.error("Error attempting to exit fullscreen:", err));
		} else if ((document as any).mozCancelFullScreen) { // Firefox
			(document as any).mozCancelFullScreen();
		} else if ((document as any).webkitExitFullscreen) { // Chrome, Safari and Opera
			(document as any).webkitExitFullscreen();
		} else if ((document as any).msExitFullscreen) { // IE/Edge
			(document as any).msExitFullscreen();
		}
	}, []);

	const isFullscreen = useCallback((): boolean => {
		return !!(
			document.fullscreenElement ||
			(document as any).mozFullScreenElement ||
			(document as any).webkitFullscreenElement ||
			(document as any).msFullscreenElement
		);
	}, []);

	const handleFullscreenChange = useCallback(() => {
		isFullscreenRef.current = isFullscreen();
		if (!isFullscreenRef.current && isLandscape && gameState === "playing") {
			if (containerRef.current) {
				enterFullscreen(containerRef.current);
			} else {
				console.warn("Container reference is not available");
			}
		}
	}, [containerRef, isLandscape, gameState, enterFullscreen, isFullscreen]);

	useEffect(() => {
		const fullscreenEvents = [
			"fullscreenchange",
			"webkitfullscreenchange",
			"mozfullscreenchange",
			"MSFullscreenChange"
		];

		fullscreenEvents.forEach(eventName => {
			document.addEventListener(eventName, handleFullscreenChange);
		});

		return () => {
			fullscreenEvents.forEach(eventName => {
				document.removeEventListener(eventName, handleFullscreenChange);
			});
		};
	}, [handleFullscreenChange]);

	const startFullscreen = useCallback(() => {
		if (containerRef.current && isLandscape) {
			enterFullscreen(containerRef.current);
		} else if (!containerRef.current) {
			console.warn("Unable to start fullscreen: Container reference is not available");
		} else if (!isLandscape) {
			console.warn("Unable to start fullscreen: Device is not in landscape mode");
		}
	}, [containerRef, isLandscape, enterFullscreen]);

	const endFullscreen = useCallback(() => {
		if (isFullscreenRef.current) {
			exitFullscreen();
		}
	}, [exitFullscreen]);

	return { startFullscreen, endFullscreen };
};
