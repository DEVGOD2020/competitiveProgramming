use std::collections::HashMap;
impl Solution {
    pub fn best_digit_sum_pair(nums: Vec<i32>) -> i32 {
        fn ds(mut n: i32) -> i32 {
            let mut sum = 0;
            while n > 0 {
                sum += n % 10;
                n /= 10;
            }
            sum
        }
        let mut map1: HashMap<i32,i32> = HashMap::new();
        let mut map2: HashMap<i32,i32> = HashMap::new();
        let mut ans = -1;
        for num in &nums{
            let DS = ds(*num);
            if num >= map1.get(&DS).unwrap_or(&0){
                map2.insert(DS, map1.get(&DS).copied().unwrap_or(-1e9 as i32));
                map1.insert(DS, *num);
            }
            else if num >= map2.get(&DS).unwrap_or(&0){
                map2.insert(DS,*num);
            }
            ans = ans.max( 
                *map1.get(&DS).unwrap_or(&(-1e9 as i32)) + *map2.get(&DS).unwrap_or(&(-1e9 as i32))
            );
        }
        ans
    }
}