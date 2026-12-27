{
  "title": "Time and Space Complexity",
  "topic": "Time and Space Complexity",
  "order": 110,
  "description": "Compare running time and extra storage as input grows.",
  "drive": ""
}
---
Counting loop iterations helps separate linear work from logarithmic work. Halving a positive integer repeatedly takes about log₂(n) iterations.

### Trace the example

Only the counter and the current number change here, so the auxiliary space is constant. Doubling the starting number adds just one iteration.

```cpp
#include <iostream>
using namespace std;

int main() {
    int steps = 0;
    for (int n = 1024; n > 0; n /= 2) ++steps;
    cout << steps;
}
```
