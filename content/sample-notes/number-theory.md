{
  "title": "Number Theory",
  "topic": "Number Theory",
  "order": 190,
  "description": "Enumerate factors in pairs up to the square root.",
  "drive": ""
}
---
If `d` divides `n`, then `n / d` is also a divisor. At least one member of every pair is at most the square root.

### Trace the example

Count the square root only once for perfect squares. The division in the loop condition also avoids overflowing a squared loop index.

```cpp
#include <iostream>
using namespace std;

int main() {
    int n = 36, count = 0;
    for (int d = 1; d <= n / d; ++d)
        if (n % d == 0) count += (d == n/d ? 1 : 2);
    cout << count;
}
```
