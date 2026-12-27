{
  "title": "Two Pointers",
  "topic": "Two Pointers",
  "order": 150,
  "description": "Discard impossible pairs in a sorted sequence.",
  "drive": ""
}
---
Start at opposite ends. When the sum is too small, even the largest remaining partner cannot rescue the left endpoint. Move it inward.

### Trace the example

The symmetric argument applies to a sum that is too large. Each step removes one candidate or returns the answer, giving a linear scan.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> a{1, 3, 5, 10};
    int l = 0, r = 3;
    while (l < r) {
        int sum = a[l] + a[r];
        if (sum == 8) { cout << l << " " << r; break; }
        if (sum < 8) ++l;
        else --r;
    }
}
```
