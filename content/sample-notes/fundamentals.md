{
  "title": "Competitive Programming Fundamentals",
  "topic": "Competitive Programming Fundamentals",
  "order": 120,
  "description": "Read test cases reliably and reset state between cases.",
  "drive": ""
}
---
Check the input format before writing a loop. A leading test count means each case needs its own state. A single-case judge may instead begin with the size of a sequence.

### Trace the example

Use fast streams before any input. For this example enter `3 1 2 3` to print the squares 1, 4 and 9 on separate lines.

```cpp
#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int tests;
    if (!(cin >> tests)) return 0;
    while (tests-- > 0) {
        int x;
        if (cin >> x) cout << 1LL*x*x << "\n";
    }
}
```
