{
  "title": "Prefix Sums",
  "topic": "Prefix Sums",
  "order": 170,
  "description": "Answer range sums with a single subtraction.",
  "drive": ""
}
---
Define `p[i]` as the sum of the first `i` values. The empty prefix at index zero makes queries starting at the first element work without a special case.

### Trace the example

Subtract `p[l]` from `p[r]` to keep precisely the half-open interval `[l, r)`. Preprocessing costs linear time and space. Each query then costs constant time.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> a{2, 7, 1, 4};
    vector<long long> p(a.size()+1);
    for (size_t i = 0; i < a.size(); ++i)
        p[i+1] = p[i] + a[i];
    cout << p[3] - p[1];
}
```
