{
  "title": "Recursion",
  "topic": "Recursion",
  "order": 90,
  "description": "Identify a stopping case and reduce the remaining work.",
  "drive": ""
}
---
Euclid’s algorithm replaces `(a, b)` with `(b, a % b)`. The common divisors are unchanged because the remainder is the difference between `a` and a multiple of `b`.

### Trace the example

For positive inputs the second value strictly decreases until it reaches zero. Trace 18 and 12 through 12 and 6 to 6 and 0.

```cpp
#include <iostream>
using namespace std;

int gcdOf(int a, int b) {
    if (b == 0) return a;
    return gcdOf(b, a % b);
}

int main() {
    cout << gcdOf(18, 12);
}
```
