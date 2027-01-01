class Solution {
    public int maxProfit(int[] prices) {
        /**
        [7,1,5,3,6,4]
              \
        0,

        max = 7, 
        min = 7, 
        profit = 5
        
        iterate right to left
        keep track of max and min. 
        When we meet a new number, 
            if greater than max, reset max and min
            if less than min, reset min
        return delta
         */
        int l = prices.length;
        int max = 0, min = 0, profit = 0;

        for(int i = l-1; i > -1; i--){
            int pI = prices[i];
            if(pI > max){
            profit = Math.max(max-min, profit);
                max = pI;
                min = pI;
            }else if(pI < min){
                min = pI;
                profit = Math.max(max-min, profit);
            }
        }

        return profit;
    }
}