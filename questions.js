// 1 Write a program to print "Hello World" in the console.

// console.log('"Hello World"');

// 2 Find the sum of two numbers.
function sum(a, b) {
  return a + b;
};  
// console.log(sum(5, 10)); // 15

// 3 Swap two variables without using a third variable.
let x = 5, y = 10; 
[x, y] = [y, x];
// console.log(x, y); // 10 5  

// 4 Check if a number is even or odd.
function isEven(num) {
  return num % 2 === 0 ? "Even" : "Odd";
};

// 5 Find the largest of three numbers.
function largestOfThree(a, b, c) {
  return Math.max(a, b, c);
};  
// console.log(largestOfThree(5, 10, 3)); // 10    

// 6 calculate the factorial of a number

let num = 5;
let factorial = 1;
for(let i=1; i<=num; i++){
factorial *= i;
};
// console.log(`Factorial of ${num} is ${factorial}`);

// 7 check if a number is a prime or not

 const checkPrime =(num)=>{ 
  for(let i=2; i<num; i++){
    if(num%i==0) return false;
 };
  return true;
}
// console.log(checkPrime(8));

//  8 print fabonacci series upto a number
 const fabonacci = (num)=>{
  
  if (num<=0) return [];
  if (num==1) return [0];
  
  let nextTerm = 0;
  let series = [0,1];
  
  for(let i=2; i<num;i++){
    nextTerm = series[i-2]+series[i-1];
    series.push(nextTerm);
  }
  return series;
 }
//  console.log(fabonacci(5));

 // 9 reverse a string

 const reverseString =(str)=>{
  let i = str.length-1;
  let reversed ='';
  while(i>=0){
    reversed = reversed + str[i];
    i--;
  }
  return reversed;
 }
//  console.log(reverseString("hello"));

 // 10 check a string is a palindorme or not

 const checkPalindrome = (str) =>{
  if (str.split('').reverse().join('')==str){
    return true;
  }else return false;
 }

//  console.log(checkPalindrome("mam"));

 let str = 'hello';
 let [a,b,c]="hello";
//  console.log(a+b+c);

 // Reverse a number
 
 
 const reverseNum=(num)=>{
  return String(num).split('').reverse().join('');
  // let reverse = '';
  // while(num>0){
  //   let res = num%10;
  // reverse += res;
  // num=Math.floor(num/10);
  // }
  // return reverse;

 }
//  console.log(reverseNum(123));

// 11  sum of elements of array
const sumArray =arr=> {console.log( arr.reduce((acc,curr)=>acc+curr,0));}
// console.log(sumArray([1,2,3,4]));

// 12  maximam element in an array
const maxelement = arr =>{
  let max =0;
  arr.map((cur)=> {if(cur>max) max=cur})
  return max;
}
// console.log(maxelement([1,2,3,4,5]))

// 13 sort array in acending order
const sortarray = arr =>{
  return arr.sort((a,b)=>a-b);
}
// console.log(sortarray([5,4,3,2,1]))

// 14 count number of vowels
function countVowels(str) {
  const vowels = 'aeiouAEIOU';
  let count = 0;
  for (let char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }

  return count;
}

// 15 convert decimal number into binary
function deciToBinary(decimal) {
  let binary = '';
  let number = decimal;

  if (number === 0) return '0';

  while (number > 0) {
    binary = (number % 2) + binary;
    number = Math.floor(number / 2);
  }

  return binary;
}

// 16 check a sttring is a anagram or not

const anagramOrNot = (str1,str2)=>{
  let count=0;
  if(str1.length != str2.length) return false;
  for(let i=0; i<str1.length;i++){
    if(str2.includes(str1[i])){ count++;}
  }
  if (count==str1.length) return true;
}
// console.log(anagramOrNot("abc","bca")); // true

// 17 Find area of circle
const areaOfCircle = (radius)=>{ return (Math.floor(3.14*radius*radius));}
// console.log (areaOfCircle(5));//78

// 18 Find squareroot of a number
const findSqrt =(num)=>{return Math.sqrt(num);}
// console.log(findSqrt(81)); // 9 

// 19 check a year is leap year or not
const leapYearOrNot = (year)=>{
  if(year%4==0) console.log("Its a Leap Year")
  else console.log("It is not a leap year")
}
// console.log(leapYearOrNot(2004)) // leap year

// 20 print a table of numbers
const printTable =(num)=>{
  for(let i=1; i<=10; i++){
    console.log(`${num} * ${i} = ${num*i}`)
  }
}
// console.log(printTable(5))

// 21 Find the sum of digit in a number
const sumOfDigit = (num)=>{
  let sum = 0;
  for(let i=0; i<String(num).length;i++){
    sum += parseInt(String(num)[i]); 
  }
  return sum;
}
// console.log(sumOfDigit(123)); // 6 

// 22 convert calcius to fahrenheit
const celsiusToFahreheit = (celcius)=>{
  return (celcius*9/5) + 32;
}
// console.log(`Fahrenheit = ${celsiusToFahreheit(20)}`); //68

// 23 Find The Average of the element in an array
const averageOfArray = (arr)=>{
  return (arr.reduce((acc,cur)=>acc+cur,0))/arr.length;
}
// console.log(averageOfArray([1,2,3,4,5])); // 3

// 24 Remove duplicate from an array
const removeDuplicate=(arr)=>{
  for(let i=0; i<arr.length;i++){
    for(let j=i+1; j<arr.length; j++){
      if(arr[i]==arr[j]){
        arr.splice(i,1);
      }
    }
  }
  return arr;
}

// console.log(removeDuplicate([1,1,2,2,3,3,3,5,5,5,6]))

// 25 find a number is perfect square or not
const isPerfectSquare = (num) => {
  const sqrt = Math.sqrt(num);
  return sqrt * sqrt === num;
};  

// 26 find the second largest number in an array
const secondLargest = (arr) => {
  let largest = -Infinity;
  let secondLargest = -Infinity;

  for (let num of arr) {
    if (num > largest) {
      secondLargest = largest;
      largest = num;
    } else if (num > secondLargest && num < largest) {
      secondLargest = num;
    }
  }

  return secondLargest;
};
// console.log(secondLargest([1, 2, 3, 4, 5])); // 4

// 27 count the number of words in a string
const countWords = (str) => {
  return str.trim().split(/\s+/).length;
}
// console.log(countWords("Hello World! This is a test.")); // 7

// 28 Reverse an array
const reverseArray = (arr) => {
  return arr.reverse();
} 
// console.log(reverseArray([1, 2, 3, 4, 5])); // [5, 4, 3, 2, 1]

// 29 find the length of a string without using length property
const stringLength = (str) => {
  let count = 0;
  for (let char of str) {
    count++;
  }
  return count;
}
// console.log(stringLength("Hello World!")); // 12

//30 implement a binary search algorithm
const binarySearch = (arr, target) => {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid; 
    } else if (arr[mid] < target) {
      left = mid + 1; 
    } else {
      right = mid - 1;
    }
  }

  return -1;
}
// console.log(binarySearch([1, 2, 3, 4, 5], 3)); // 2 (index of 3 in the array)

// 31 implement linear search

const linearSearch=(arr,target)=>{
  for(let i=0; i<arr.length; i++){
    if(arr[i]==target) return `index of target element is ${i}`;
  }
  return -1;
}
// console.log(linearSearch([1,2,3,4,5,6,7,8,9],7)) // 6

// 32 find the first non-reapiting character in a string

const firstNonRepeatChar = (string)=>{
  const charCount = {};
  
  for (let char of string) {
    charCount[char] = (charCount[char] || 0) + 1;
  }
  console.log(charCount);
  for (let char of string) {
    if (charCount[char] === 1) {
      return char;
    }
  }
  
  return -1; 
}

//  console.log(firstNonRepeatChar('vviisshal')); // h

// 33 implement bubble sort
  
const bubbleSort = (arr) => {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        // Swap arr[j] and arr[j + 1]
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}

// console.log(bubbleSort([64, 34, 25, 12, 22, 11, 90])); // [11, 12, 22, 25, 34, 64, 90]

// 34 implement insertion sort
const insertionSort = (arr) => {
  const n = arr.length;
  for (let i = 1; i < n; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}

// console.log(insertionSort([64, 34, 25, 12, 22, 11, 90])); // [11, 12, 22, 25, 34, 64, 90]

//  35 implement selection sort
const selectionSort = (arr) => {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }
    
    [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
  }
  return arr;
}

// console.log(selectionSort([64, 34, 25, 12, 22, 11, 90])); // [11, 12, 22, 25, 34, 64, 90]

// 36 Find the longest substring without repeating characters
const longestSubstring = (str) => {
  let charMap = {};
  let left = 0;
  let maxLength = 0;

  for (let right = 0; right < str.length; right++) {
    if (charMap[str[right]]) {
      left = Math.max(left, charMap[str[right]]);
    }
    charMap[str[right]] = right + 1;
    maxLength = Math.max(maxLength, right - left + 1);
  }

  return maxLength;
}

// console.log(longestSubstring("abcabcbb")); // 3 ("abc")
// console.log(longestSubstring("bbbbb"));    // 1 ("b")
// console.log(longestSubstring("pwwkew"));   // 3 ("wke")


// 37 Find the majority element in an array.
const majorityElement = (arr) => {
  const count = {};
  const threshold = Math.floor(arr.length / 2);

  for (let num of arr) {
    count[num] = (count[num] || 0) + 1;
    if (count[num] > threshold) {
      return num;
    }
  }

  return -1;
}

// console.log(majorityElement([3, 2, 3])); // 3
// console.log(majorityElement([2, 2, 1, 1, 1, 2, 2])); // 2

// 38 Rotate an array by k steps
const rotateArray = (arr, k) => {
  const n = arr.length;
  k = k % n; 
  const rotated = arr.slice(n - k).concat(arr.slice(0, n - k));
  return rotated;
}

// console.log(rotateArray([1, 2, 3, 4, 5], 2)); // [4, 5, 1, 2, 3]
// console.log(rotateArray([1, 2, 3, 4, 5], 7)); // [4, 5, 1, 2, 3]

// 39 Find the missing number in an array of 1 to n.
const findMissingNumber = (arr, n) => {
  const expectedSum = (n * (n + 1)) / 2;
  const actualSum = arr.reduce((acc, cur) => acc + cur, 0);
  return expectedSum - actualSum;
}

// console.log(findMissingNumber([1, 2, 4, 5, 6], 6)); // 3
// console.log(findMissingNumber([1, 2, 3, 5], 5)); // 4

// 40 Find the first missing positive integer.
const firstMissingPositive = (arr) => {
  const n = arr.length;
  const set = new Set(arr);

  for (let i = 1; i <= n + 1; i++) {
    if (!set.has(i)) {
      return i;
    }
  }

  return -1; 
} 

// console.log(firstMissingPositive([3, 4, -1, 1])); // 2

// 41 Check if a string is a valid parentheses sequence.
const isValidParentheses = (s) => {
  const stack = [];
  const mapping = {
    '(': ')',
    '{': '}',
    '[': ']'
  };

  for (let char of s) {
    if (mapping[char]) {
      stack.push(mapping[char]);
    } else if (stack.pop() !== char) {
      return false;
    }
  }

  return stack.length === 0;
}

// console.log(isValidParentheses("()")); // true
// console.log(isValidParentheses("()[]{}")); // true
// console.log(isValidParentheses("(]")); // false

// 42 Find the kth largest element in an array
const kthLargestElement = (arr, k) => {
  arr.sort((a, b) => b - a); 
  return arr[k - 1]; 
}
// console.log(kthLargestElement([3, 2, 1, 5, 6, 4], 2)); // 5
// console.log(kthLargestElement([3, 2, 3, 1, 2, 4, 5, 5], 4)); // 3

//43.Find the median of two sorted arrays.
const findMedianSortedArrays = (nums1, nums2) => {
  const merged = [...nums1, ...nums2].sort((a, b) => a - b);
  const n = merged.length;

  if (n % 2 === 0) {
    return (merged[n / 2 - 1] + merged[n / 2]) / 2;
  } else {
    return merged[Math.floor(n / 2)];
  }
}
// console.log(findMedianSortedArrays([1, 3], [2])); // 2.0

//44.Find the longest common prefix in an array of strings.
const longestCommonPrefix = (strs) => {
  if (strs.length === 0) return "";
  let prefix = strs[0];

  for (let i = 1; i < strs.length; i++) {
    while (strs[i].indexOf(prefix) !== 0) {
      prefix = prefix.slice(0, -1);
      if (prefix === "") return "";
    }
  }

  return prefix;
}

// console.log(longestCommonPrefix(["flower", "flow", "flight"])); // "fl"

//45.Find the longest increasing subsequence.
const lengthOfLIS = (nums) => {
  if (nums.length === 0) return 0;
  const dp = Array(nums.length).fill(1);

  for (let i = 1; i < nums.length; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[i] > nums[j]) {
        dp[i] = Math.max(dp[i], dp[j] + 1);
      }
    }
  }

  return Math.max(...dp);
}

// console.log(lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18])); // 4 (the LIS is [2, 3, 7, 101])

//46. Find the smallest positive integer missing from an array.
const smallestMissingPositive = (arr) => {
  const n = arr.length;
  const set = new Set(arr);

  for (let i = 1; i <= n + 1; i++) {
    if (!set.has(i)) {
      return i;
    }
  }

  return -1; 
}
// console.log(smallestMissingPositive([1, 2, 0])); // 3

// 47.Implement a basic calculator (+, -, *, /).
  const calculator = (a, b, op) => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '*': return a * b;
      case '/': return a / b;
    } }

console.log(calculator(3,5,'+')); // 8

// 48.Find the longest palindromic substring.
const longestPalindromicSubstring = (s) => {
  let start = 0;
  let maxLength = 1;

  for (let i = 0; i < s.length; i++) {
    
    // Check for odd-length palindromes
      let left = i;
    let right = i;
    while (left >= 0 && right < s.length && s[left] === s[right]) {
      if (right - left + 1 > maxLength) {
        start = left;
        maxLength = right - left + 1;
      }
      left--;
      right++;
    }

    // Check for even-length palindromes
    left = i;
    right = i + 1;
    while (left >= 0 && right < s.length && s[left] === s[right]) {
      if (right - left + 1 > maxLength) {
        start = left;
        maxLength = right - left + 1;
      }
      left--;
      right++;
    }
  }

  return s.slice(start, start + maxLength);
}

// console.log(longestPalindromicSubstring("babad")); // "bab" or "aba"
// console.log(longestPalindromicSubstring("cbbd")); // "bb"

// 49.Flatten a Nested Array [([1, [2, 3], [4, [5]]]) => [1, 2, 3, 4, 5]]
// const flattenArray = (arr) => {
//   const result = [];
//   const flatten = (item) => {
//     if (Array.isArray(item)) {
//       item.forEach(flatten);
//     } else {
//       result.push(item);
//     }
//   };
//   flatten(arr);
//   return result;
// }

const flattenArray = (arr) => {
  return arr.flat(Infinity);
}

console.log(flattenArray([1, [2, 3], [4, [5]]])); // [1, 2, 3, 4, 5]

// 50. Find Most Frequent Element in Array
const mostFrequentElement = (arr) => {
  const frequencyMap = {};
  let maxFreq = 0;
  let mostFreqElem = null;

  for (const num of arr) {
    frequencyMap[num] = (frequencyMap[num] || 0) + 1;
    if (frequencyMap[num] > maxFreq) {
      maxFreq = frequencyMap[num];
      mostFreqElem = num;
    }
  }

  return mostFreqElem;
}

// console.log(mostFrequentElement([1, 2, 3, 1, 2, 1])); // 1
