function countNodesInRange(root, lo, hi) {
    if (!root) return 0;
    let LEFT = root.val > lo ? countNodesInRange(root.left,lo,hi) : 0;
    let RIGHT = root.val < hi ? countNodesInRange(root.right,lo,hi) : 0;
    if (root.val >= lo && root.val <= hi) return LEFT+RIGHT+1;
    return LEFT+RIGHT;
}