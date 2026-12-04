function longestPathInBinaryTree(root) {
    function helper(root){
        if(!root){return [0,0];}
        let LEFT = helper(root.left);
        let RIGHT = helper(root.right);
        MAX = Math.max(LEFT[1],RIGHT[1], LEFT[0]+RIGHT[0]);
        return [Math.max(LEFT[0],RIGHT[0])+1,MAX];
    }
    return helper(root)[1];
}