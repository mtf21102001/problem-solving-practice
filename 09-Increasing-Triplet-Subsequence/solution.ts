function increasingTriplet(nums: number[]): boolean {
    let first = Infinity, second = Infinity
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] <= first)
            first = nums[i]
        else if (nums[i] <= second)
            second = nums[i]
        else return true
    }
    return false
};

console.log(increasingTriplet([2, 1, 5, 0, 0, 4, 6]));  // true
console.log(increasingTriplet([5, 4, 3, 2, 1]));     // false

module.exports = increasingTriplet