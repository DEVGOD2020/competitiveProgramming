impl Solution {
    pub fn find_midpoint(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
        let mut fast = &head;
        let mut slow = &head;
        while let (Some(f), Some(s)) = (fast, slow) {
            if let Some(next_fast) = &f.next {
                fast = &next_fast.next;
                slow = &s.next;
            } else {
                break;
            }
        }
        slow.clone()
    }
}