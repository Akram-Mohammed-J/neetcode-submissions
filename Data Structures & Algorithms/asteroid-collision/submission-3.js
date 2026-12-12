
class Solution {
    /**
     * @param {number[]} asteroids
     * @return {number[]}
     */
    asteroidCollision(asteroids) {
        let stk = [];

        for (let asteroid of asteroids) {
            if (asteroid > 0) {
                stk.push(asteroid);
                continue;
            }

            let survied = true;

            while (stk.length > 0 && asteroid < 0) {
                let top = stk[stk.length - 1];

                if (top < 0) {
                    break;
                }

                if (Math.abs(asteroid) === top) {
                    stk.pop();
                    survied = false;
                    break;
                } 
                else if (Math.abs(asteroid) > top) {
                    stk.pop();
                    // Don't break. Check the next asteroid.
                } 
                else {
                    survied = false;
                    break;
                }
            }

            if (survied) {
                stk.push(asteroid);
            }
        }

        return stk;
    }
}
