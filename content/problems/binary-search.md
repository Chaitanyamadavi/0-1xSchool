{
  "title": "Binary Search",
  "platform": "LeetCode",
  "link": "https://leetcode.com/problems/binary-search",
  "difficulty": "Easy",
  "tags": [
    "Arrays",
    "Binary Search"
  ],
  "topics": [
    "Pointers and References",
    "Binary Search"
  ],
  "time": "O(log n)",
  "space": "O(1)",
  "sample": true
}
---
Keep a half-open search range. If the midpoint is below the target, discard the entire left half including that midpoint. Otherwise keep it as a candidate. Check the final position before indexing.

```cpp
#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    int search(vector<int>& nums, int target) {
        int l = 0, r = nums.size();
        while (l < r) {
            int m = l + (r-l)/2;
            if (nums[m] < target) l = m + 1;
            else r = m;
        }
        return l < (int)nums.size() && nums[l] == target ? l : -1;
    }
};
```
