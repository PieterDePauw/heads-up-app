export function deepClone<T>(item: T): T {
  return JSON.parse(JSON.stringify(item));
}

// Helper function to shuffle the elements in an array
export function shuffleArray<T>(array: readonly T[]): T[] {
  // > Deep clone the input array
  const shuffled = deepClone(array); 
  
  // > Iterate over every element from the right and and swap it randomly with one of the remain indexes
  for (let currentIndex = shuffled.length - 1; currentIndex > 0; currentIndex--) {
    // >> Generate a random index in the range [0, currentIndex]
    const randomIndex = Math.floor(Math.random() * (currentIndex + 1));

    // >> Swap the elements at currentIndex and randomIndex
    [shuffled[currentIndex], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[currentIndex]];
  }
  
  // > Return the shuffled array
  return shuffled;
}

