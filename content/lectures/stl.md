{
  "title": "STL",
  "topic": "STL",
  "order": 100,
  "description": "Combine standard containers with generic algorithms.",
  "drive": ""
}
---
Standard algorithms often accept a half-open iterator range. The first iterator is included and the second points one past the end.

### Trace the example

After sorting, equal values sit together. `unique` moves the distinct values to the front and returns their logical end. Use `erase` to shrink the vector.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> a{3, 1, 3, 2};
    sort(a.begin(), a.end());
    a.erase(unique(a.begin(), a.end()), a.end());
    cout << a.size();
}
```
