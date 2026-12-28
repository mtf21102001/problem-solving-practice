function reverseVowels(s: string): string {
    const vowels = new Set(['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U']);
    const arr = s.split('');
    let left = 0;
    let right = arr.length - 1;
    while (left < right) {
        if (!vowels.has(arr[left])) {
            left++;
        } else if (!vowels.has(arr[right])) {
            right--;
        } else {
            [arr[left], arr[right]] = [arr[right], arr[left]];
            left++;
            right--;
        }
    }
    return arr.join('');
};



module.exports = reverseVowels;



function reverseVowels2(s: string): string {
    const vowels:string[] =s.match(/[aeiou]/gi) || []
return s.replace(/[aeiou]/gi, () => vowels.pop() || '');
}
console.log(reverseVowels2("xyz"));

module.exports = reverseVowels2;


