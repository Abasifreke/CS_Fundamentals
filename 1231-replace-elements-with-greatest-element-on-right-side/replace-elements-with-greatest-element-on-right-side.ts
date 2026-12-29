function replaceElements(arr: number[]): number[] {
    const maxes = new Array(arr.length);
    maxes[arr.length - 1] = -1;

    for (let i = arr.length - 2; i > -1; i--) {
        maxes[i] = Math.max(arr[i + 1], maxes[i + 1]);
    }

    return maxes;
}