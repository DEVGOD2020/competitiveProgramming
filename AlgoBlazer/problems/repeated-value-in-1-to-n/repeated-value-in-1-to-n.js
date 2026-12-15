function findRepeatedValue(nums) {
    let slow = nums[0];
    let fast = nums[nums[0]];
    while(fast!=slow){
        fast = nums[nums[fast]];
        slow = nums[slow];
    }

    slow = 0;
    while(fast!=slow){
        fast = nums[fast];
        slow = nums[slow];
    }
    return fast;
}
