/**
 * class TreeNode {
 *     constructor(val, left, right) { this.val = val; this.left = left; this.right = right; }
 * }
 */
function flipGardenPlan(root) {
    if(!root){return null;}
    let LEFT = flipGardenPlan(root.left);
    let RIGHT = flipGardenPlan(root.right);
    root.left = RIGHT;
    root.right = LEFT;
    return root;
}