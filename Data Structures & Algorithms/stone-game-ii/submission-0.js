
class Solution {
    /**
     * @param {number[]} piles
     * @return {number}
     */
    stoneGameII(piles) {
        let n = piles.length;

        // Memoization to avoid solving the same game state repeatedly.
        let dp = new Map();

        function solveForAlice(person, i, M) {

            // Base case: All piles have been taken.
            // No more stones can be collected.
            if (i >= n) return 0;

            // Game state is determined by:
            // person = 1 (Alice), 0 (Bob)
            // i = current pile index
            // M = maximum allowed number of piles is 2 * M
            let key = `${person}-${i}-${M}`;

            if (dp.has(key)) return dp.get(key);

            // Alice wants to maximize her score.
            // Bob wants to minimize Alice's score.
            let result = person === 1 ? -Infinity : Infinity;

            // Stores the total stones collected in the current move.
            let stones = 0;

            // Current player can take anywhere between
            // 1 and 2 * M piles, provided piles are available.
            for (let x = 1; x <= Math.min(2 * M, n - i); x++) {

                // Add the next pile to the current player's collection.
                // We incrementally calculate this instead of using
                // a separate loop for every possible x.
                stones += piles[i + x - 1];

                // Update M according to the game rule:
                // New M = max(previous M, number of piles taken).
                let nextM = Math.max(M, x);

                if (person === 1) {

                    // ALICE'S TURN:
                    // Alice wants to maximize the total stones she gets.
                    //
                    // She collects the current stones.
                    // Then Bob plays optimally.
                    //
                    // We add current stones to the future score
                    // returned by the recursive call.
                    result = Math.max(
                        result,
                        stones + solveForAlice(0, i + x, nextM)
                    );

                } else {

                    // BOB'S TURN:
                    // Bob wants to minimize Alice's final score.
                    //
                    // Bob collects stones for himself, so we DO NOT
                    // add his collected stones to Alice's score.
                    //
                    // Bob chooses the move that leaves Alice
                    // with the smallest possible future score.
                    result = Math.min(
                        result,
                        solveForAlice(1, i + x, nextM)
                    );
                }
            }

            // Cache the optimal result for this game state.
            dp.set(key, result);

            return result;
        }

        // Alice starts first:
        // person = 1 (Alice), starting index = 0, M = 1.
        return solveForAlice(1, 0, 1);
    }
}
