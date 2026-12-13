use std::collections::HashSet;
impl Solution {
    pub fn has_repeated_tag(tag_numbers: Vec<i32>) -> bool {
        let set: HashSet<&i32> = tag_numbers.iter().collect();
        set.len() != tag_numbers.len()
    }
}