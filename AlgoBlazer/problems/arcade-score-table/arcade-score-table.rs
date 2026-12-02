impl Solution {
    pub fn score_on_line(mut play_log: Vec<i32>, place: i32) -> i32 {
        play_log.sort();
        play_log.reverse();
        return play_log[place];
    }
}
