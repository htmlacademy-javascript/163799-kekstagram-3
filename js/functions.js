function checkMaxStringLength(str, len) {
  return str.length <= len;
}

function isPalindrome(str) {
  let reversedStr = '';
  str = str.toLowerCase().replaceAll(' ', '');
  for(let i = str.length - 1; i >= 0; i--) {
    reversedStr += str[i];
  }
  return reversedStr === str;
}

console.log(isPalindrome('l oL'));
