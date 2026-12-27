{
  "title": "Single Number",
  "platform": "LeetCode",
  "link": "https://leetcode.com/problems/single-number",
  "difficulty": "Easy",
  "tags": [
    "Bit Manipulation",
    "Arrays"
  ],
  "topics": [
    "Pointers and References",
    "Bit Manipulation"
  ],
  "time": "O(n)",
  "space": "O(1)",
  "sample": true
}
---
XOR is associative and commutative. Equal pairs cancel to zero, so a single accumulator retains the unpaired value.

```cpp
#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    int singleNumber(vector<int>& nums) {
        int answer = 0;
        for (int x : nums) answer ^= x;
        return answer;
    }
};
```
