{
  "title": "Subarray Sum Equals K",
  "platform": "LeetCode",
  "link": "https://leetcode.com/problems/subarray-sum-equals-k",
  "difficulty": "Medium",
  "tags": [
    "Prefix Sums",
    "Hash Table"
  ],
  "topics": [
    "Arrays",
    "STL",
    "Prefix Sums"
  ],
  "time": "O(n)",
  "space": "O(n)",
  "sample": true
}
---
For each prefix sum s, count earlier prefixes equal to s minus k. Include the empty prefix once. Record the new sum after counting to exclude empty ranges. The time bound assumes average hash table performance.

```cpp
#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    int subarraySum(vector<int>& nums, int k) {
        unordered_map<int,int> freq{{0,1}};
        int s = 0, count = 0;
        for (int x : nums) {
            s += x;
            count += freq[s-k];
            ++freq[s];
        }
        return count;
    }
};
```
