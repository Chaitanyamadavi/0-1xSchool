{
  "title": "Sliding Window",
  "topic": "Sliding Window",
  "order": 160,
  "description": "Reuse the previous sum when a fixed-width window moves.",
  "drive": ""
}
---
For a window of width `k`, the next sum adds the new rightmost value and subtracts the old leftmost one. The shared middle needs no further work.

### Trace the example

Track the maximum only after the first full window. Here the width is two and the window sums are 3, 5 and 7.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> a{1, 2, 3, 4};
    int sum = a[0] + a[1], best = sum;
    for (int i = 2; i < 4; ++i) {
        sum += a[i] - a[i-2];
        best = max(best, sum);
    }
    cout << best;
}
```
