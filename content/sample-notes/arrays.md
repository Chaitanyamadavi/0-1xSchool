{
  "title": "Arrays",
  "topic": "Arrays",
  "order": 60,
  "description": "Scan a sequence while remembering its largest value.",
  "drive": ""
}
---
A vector holds elements in consecutive memory locations. With `n` elements, valid indices run from 0 to `n - 1`.

### Trace the example

For a nonempty sequence, initialize the largest value from the first element. Starting at zero gives a wrong answer when every element is negative.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> a{-5, -9, -2};
    int best = a.front();
    for (int x : a) best = max(best, x);
    cout << best;
}
```
