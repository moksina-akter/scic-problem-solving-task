//Problem 1: Reverse a String
function reverseString(str) {
  let reversed = "";

  for (let i = str.length - 1; i >= 0; i--) {
    reversed = reversed + str[i];
  }

  return reversed;
}

console.log(reverseString("hello")); // olleh

//Explain:“First I take an empty string. Then I loop from the last index of the string to the first. Each time I add the character to the new string. Finally, I return the reversed string.”;

//Problem 2: Count Vowels in a String
function countVowels(str) {
  let count = 0;
  let vowels = "aeiou";

  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i].toLowerCase())) {
      count++;
    }
  }

  return count;
}

console.log(countVowels("programming")); // 3

//Explain:“I create a count variable. Then I loop through the string. If the character is a vowel, I increase the count. Finally, I return the count.”
//Problem 3: Check for Palindrome
function isPalindrome(str) {
  let reversed = "";

  for (let i = str.length - 1; i >= 0; i--) {
    reversed = reversed + str[i];
  }

  if (str === reversed) {
    return true;
  } else {
    return false;
  }
}

console.log(isPalindrome("madam")); // true
console.log(isPalindrome("hello")); // false

//Explain:“I reverse the string first. Then I compare the original string with the reversed one. If they are equal, it is a palindrome.”

// Problem 4: Find the Maximum Number
function findMax(arr) {
  let max = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }

  return max;
}

console.log(findMax([5, 1, 9, 3])); // 9

//Explain:“First I assume the first element is the largest. Then I loop through the array. If I find a bigger number, I update the max. Finally, I return the max value.”

// Problem 5: Remove Duplicates from an Array
function removeDuplicates(arr) {
  let unique = [];

  for (let i = 0; i < arr.length; i++) {
    if (!unique.includes(arr[i])) {
      unique.push(arr[i]);
    }
  }

  return unique;
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4])); // [1,2,3,4]

//Explain:“I create a new empty array. Then I loop through the original array. If the element is not already in the new array, I push it.”

// Problem 6: Sum of All Numbers in an Array
function sumArray(arr) {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum = sum + arr[i];
  }

  return sum;
}

console.log(sumArray([1, 2, 3, 4])); // 10

//Explain:“I create a sum variable and initialize it with 0. Then I loop through the array and add each number to sum.”

// Problem 7: Find Even Numbers in an Array
function findEvenNumbers(arr) {
  let evens = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      evens.push(arr[i]);
    }
  }

  return evens;
}

console.log(findEvenNumbers([1, 2, 3, 4, 5, 6])); // [2,4,6]

//Explain:“I create an empty array. Then I loop through the array. If the number is divisible by 2, I push it into the new array.”

// Problem 8: Capitalize First Letter of Each Word
function capitalizeWords(str) {
  let words = str.split(" ");
  let result = [];

  for (let i = 0; i < words.length; i++) {
    let word = words[i];
    let capitalized = word[0].toUpperCase() + word.slice(1);
    result.push(capitalized);
  }

  return result.join(" ");
}

console.log(capitalizeWords("hello world")); // Hello World

//Explain:“First I split the string into words. Then I capitalize the first letter of each word. Then I join them back.”

// Problem 9: Find the Factorial of a Number
function factorial(num) {
  let result = 1;

  for (let i = 1; i <= num; i++) {
    result = result * i;
  }

  return result;
}

console.log(factorial(5)); // 120

//Explain:“I start from 1. Then I multiply each number up to the given number using a loop.”

// Problem 10: PingPong Challenge
function pingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
}

pingPong(); //1, 2, Ping, 4, Pong, Ping, 7, 8, Ping, Pong, 11, Ping, 13, 14, PingPong, 16 …

//Explain:“I loop from 1 to 20. If number is divisible by both 3 and 5, print PingPong. If only by 3, print Ping. If only by 5, print Pong. Otherwise print the number.”
