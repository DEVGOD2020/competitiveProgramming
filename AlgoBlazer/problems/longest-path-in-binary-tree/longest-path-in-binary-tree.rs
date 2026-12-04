use std::cmp;
impl Solution {
    pub fn longest_path_in_binary_tree(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
        fn helper(root: &Option<Rc<RefCell<TreeNode>>>) -> [i32; 2]{
            if let Some(node) = root {
                let borrowed = node.borrow();
                let LEFT = helper(&borrowed.left);
                let RIGHT = helper(&borrowed.right);
                let MAX = LEFT[1].max(RIGHT[1]).max(LEFT[0]+RIGHT[0]);
                return [LEFT[0].max(RIGHT[0])+1,MAX];
            }
            [0,0]
        }
        return helper(&root)[1];
    }
}