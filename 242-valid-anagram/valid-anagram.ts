function isAnagram(s: string, t: string): boolean {
    const counter = new Array(26).fill(0);

    for (let c of s) {
        counter[c.charCodeAt(0) - "a".charCodeAt(0)]++;
    };
    for (let c of t) {
        counter[c.charCodeAt(0) - "a".charCodeAt(0)]--;
    };

    for (let i = 0; i < 26; i++) {
        if (counter[i] !== 0) return false;
    }

    return true;
}