class MyQueue {
    constructor() {
        this.stk = [];
    }

    /**
     * @param {number} x
     * @return {void}
     */
    push(x) {
        this.stk.push(x);
        return null;
    }

    /**
     * @return {number}
     */
    pop() {
        if (this.empty()) return null;
        let ele = this.stk.shift();
        return ele;
    }

    /**
     * @return {number}
     */
    peek() {
        if (this.empty()) return null;
        return this.stk[0];
    }

    /**
     * @return {boolean}
     */
    empty() {
        return this.stk.length === 0;
    }
}

/**
 * Your MyQueue object will be instantiated and called as such:
 * var obj = new MyQueue()
 * obj.push(x)
 * var param_2 = obj.pop()
 * var param_3 = obj.peek()
 * var param_4 = obj.empty()
 */
