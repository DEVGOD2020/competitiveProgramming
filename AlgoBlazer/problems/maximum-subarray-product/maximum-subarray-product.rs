impl Solution {
    pub fn maximum_subarray_product(nums: Vec<i32>) -> i32 {
        let mut ans = -i32::MAX;
        let mut max = 1;
        let mut min = 1;
        for num in nums{
            let tempMax = max;
            max = num.max(min*num).max(max*num);
            min = num.min(min*num).min(tempMax*num);
            ans = ans.max(max);
        }
        ans
    }
}