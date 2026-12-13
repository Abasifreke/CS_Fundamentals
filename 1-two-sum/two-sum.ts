function twoSum(nums: number[], target: number): number[] {
    const indexMap: Record<number, number> = {};

    for (const [i, n] of nums.entries()) {
        const complement = target - n;

        if (indexMap[complement] !== undefined) {
            return [indexMap[complement], i];
        }

        indexMap[n] = i;
    }

    return [];
}
