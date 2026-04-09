tion
1
function tidyNumber(n){
2
  //your code here
3
   const digits = String(n);
4
​
5
  for (let i = 0; i < digits.length - 1; i++) {
6
    if (digits[i] > digits[i + 1]) {
7
      return false;
8
    }
9
  }
10
​
11
  return true;
12
}