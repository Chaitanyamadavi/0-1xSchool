{
  "title": "Trapping Rain Water",
  "platform": "LeetCode",
  "link": "https://leetcode.com/problems/trapping-rain-water",
  "difficulty": "Hard",
  "tags": [
    "Two Pointers",
    "Arrays"
  ],
  "topics": [
    "Greedy Algorithms",
    "Two Pointers"
  ],
  "time": "O(n)",
  "space": "O(1)",
  "sample": true
}
---
Process the lower endpoint while moving inward. The other side already provides a barrier at least that high. Maintain the highest processed boundary and add the gap whenever the current bar is lower. Each position is processed once.

```cpp
#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    int trap(vector<int>& height) {
        int l = 0, r = (int)height.size()-1, level = 0, total = 0;
        while (l <= r) {
            int h = height[l] <= height[r] ? height[l++] : height[r--];
            level = max(level, h);
            total += level - h;
        }
        return total;
    }
};
```
