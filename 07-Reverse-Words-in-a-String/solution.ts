function reverseWords(s: string): string {
    return s.trim().split(/\s+/).reverse().join(' ');
}
console.log(reverseWords(" Hello World "));
module.exports = reverseWords;

