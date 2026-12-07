
class Solution {
    insertIntoBST(root, val) {

        function dfs(node) {

            // 1. Found an empty position.
            // Create a new node and return it.
            if (node === null) {
                return new TreeNode(val);
            }

            // 2. If value is smaller, insert into left subtree.
            if (val < node.val) {
                node.left = dfs(node.left);
            }

            // 3. If value is greater, insert into right subtree.
            else if (val > node.val) {
                node.right = dfs(node.right);
            }

            // 4. Return the current node.
            // This preserves the existing tree structure.
            return node;
        }

        // Start recursion from root.
        return dfs(root);
    }
}
