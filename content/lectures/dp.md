{
  "title": "Dynamic Programming",
  "topic": "Dynamic Programming",
  "order": 200,
  "description": "Build larger answers from smaller states without repeating work.",
  "drive": ""
}
---
Let `ways[i]` count ordered sequences of one- and two-step jumps reaching step `i`. The final jump uniquely determines whether the previous step was `i-1` or `i-2`.

### Trace the example

There is one empty path to step zero. Fill the table in increasing order so every dependency is ready. For larger inputs consider overflow or a specified modulus.

```cpp
#include <iostream>
using namespace std;

int main() {
    int ways[6]{1, 1};
    for (int i = 2; i <= 5; ++i)
        ways[i] = ways[i-1] + ways[i-2];
    cout << ways[5];
}
```
