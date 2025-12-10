export function Finish({ finalScore, resetGame }: { finalScore: number, resetGame: () => void }) {
	return (
		<div className="h-screen w-screen flex items-center justify-center">
			<div className="bg-white rounded-lg shadow-xl overflow-hidden p-6 text-center">
				<h2 className="text-3xl font-bold mb-4 text-gray-800">Game Over!</h2>
				<p className="text-2xl mb-4 text-gray-600">Final Score: {finalScore}</p>
				<button
					onClick={resetGame}
					className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded text-xl"
				>
					Play Again
				</button>
			</div>
		</div>
	)
}

