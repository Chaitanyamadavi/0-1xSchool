{
  "title": "Longest Substring Without Repeating Characters",
  "platform": "LeetCode",
  "link": "https://leetcode.com/problems/longest-substring-without-repeating-characters",
  "difficulty": "Medium",
  "tags": [
    "Sliding Window",
    "Strings"
  ],
  "topics": [
    "Strings",
    "Two Pointers",
    "Sliding Window"
  ],
  "time": "O(n)",
  "space": "O(1)",
  "sample": true
}
---
Remember the index just after the latest occurrence of each byte. When extending the window, move the left boundary forward only if the repeated byte lies inside it. The table size is independent of input length.

```cpp
#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        int after[256]{}, left = 0, best = 0;
        for (int i = 0; i < (int)s.size(); ++i) {
            unsigned char c = s[i];
            left = max(left, after[c]);
            after[c] = i+1;
            best = max(best, i-left+1);
        }
        return best;
    }
};
```
