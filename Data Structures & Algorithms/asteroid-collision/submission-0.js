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

            // negative asteroid -- it needs to fight its way through
            // whatever's on top of the stack
            let survived = true;

            while (stk.length > 0 && asteroid < 0) {
                let top = stk[stk.length - 1];

                if (top < 0) {
                    // top is also moving left -- no collision possible, stop fighting
                    break;
                }

                if (Math.abs(asteroid) > top) {
                    stk.pop();          // top gets destroyed, keep fighting whatever's next underneath
                } else if (Math.abs(asteroid) === top) {
                    stk.pop();          // BOTH get destroyed
                    survived = false;
                    break;
                } else {
                    survived = false;    // top is bigger -- the asteroid itself gets destroyed
                    break;
                }
            }

            if (survived) {
                stk.push(asteroid);     // destroyed everything in its path (or stack was empty) -- it lives on
            }
        }

        return stk;
    }
}