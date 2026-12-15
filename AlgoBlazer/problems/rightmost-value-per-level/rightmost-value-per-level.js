function rightmostValuePerLevel(root) {
    let ans = [];
    let helper = function(root,D=0){
        if(!root){return 0;}
        ans[D] = root.val;
        helper(root.left,D+1);
        helper(root.right,D+1);
        return 1;
    }
    helper(root);
    return ans;
}