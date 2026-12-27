{
  "title": "Binary Search",
  "topic": "Binary Search",
  "order": 140,
  "description": "Find the first position where a sorted sequence reaches a target.",
  "drive": ""
}
---
Maintain a half-open interval `[lo, hi)`. Everything before `lo` is smaller than the target. Everything from `hi` onward is large enough.

### Trace the example

Only discard the midpoint when it is too small. For a target above every element, the result equals the sequence length and cannot be dereferenced.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> a{1, 4, 4, 8};
    int lo = 0, hi = a.size();
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < 4) lo = mid + 1;
        else hi = mid;
    }
    cout << lo;
}
```
