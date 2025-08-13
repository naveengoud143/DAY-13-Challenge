function longestProductiveStreak(days, k) {
    let maxLen = 0;

    for (let start = 0; start < days.length; start++) {
        let zeroCount = 0;

        for (let end = start; end < days.length; end++) {
            if (days[end] === 0) {
                zeroCount++;
            }

            if (zeroCount <= k) {
                let length = end - start + 1;
                if (length > maxLen) {
                    maxLen = length;
                }
            }
        }
    }

    return maxLen;
}
let days = [1, 0, 1, 1, 0, 0, 1, 1, 1, 0];
let k = 2;
console.log(longestProductiveStreak(days, k)); 
