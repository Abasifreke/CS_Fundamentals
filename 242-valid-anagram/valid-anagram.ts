function isAnagram(s: string, t: string): boolean {
    const counter = new Array(26).fill(0);
    const sSplit = s.split("");
    const tSplit = t.split("");

    sSplit.forEach((c) => {
        counter[c.charCodeAt(0) - "a".charCodeAt(0)]++;
    })
    tSplit.forEach((c) => {
        counter[c.charCodeAt(0) - "a".charCodeAt(0)]--;
    })

    for(let i = 0; i < 26; i++){
        if(counter[i] !== 0) return false;
    }

    return true;
};