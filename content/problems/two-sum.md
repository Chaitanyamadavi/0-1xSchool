{
  "title": "Two Sum",
  "platform": "LeetCode",
  "link": "https://leetcode.com/problems/two-sum",
  "difficulty": "Easy",
  "tags": [
    "Arrays",
    "Hash Table"
  ],
  "topics": [
    "Arrays",
    "STL",
    "Time and Space Complexity"
  ],
  "time": "O(n)",
  "space": "O(n)",
  "sample": true,
  "featured": true
}
---
Store each earlier value with its index. Look up the complement before inserting the current element so it cannot be paired with itself. Hash lookups take constant time on average, so the time bound below is expected.

```cpp
#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> index;
        for (int i = 0; i < (int)nums.size(); ++i) {
            int want = target - nums[i];
            if (index.count(want)) return {index[want], i};
            index[nums[i]] = i;
        }
        return {};
    }
};
```
