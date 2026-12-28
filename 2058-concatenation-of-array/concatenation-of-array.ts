function getConcatenation(nums: number[]): number[] {
     const n = nums.length;
        const dNums = new Array(n*2);
        for(let i = 0; i< n; i++){
            dNums[i] = nums[i];
            dNums[n+i]= nums[i];
        }
        return dNums;
};