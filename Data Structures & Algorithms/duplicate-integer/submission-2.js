class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const isDuplicate = new Set();

        for(const num of nums){
            if(isDuplicate.has(num))return true;

            isDuplicate.add(num)
        }

        return false;
    
    }
}
