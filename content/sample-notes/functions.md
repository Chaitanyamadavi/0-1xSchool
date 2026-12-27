{
  "title": "Functions",
  "topic": "Functions",
  "order": 50,
  "description": "Separate a calculation from the input and output code.",
  "drive": ""
}
---
Parameters specify what a helper needs. Returning a value lets the caller decide how to use it. Ordinary integer parameters are copies.

### Trace the example

Test helpers independently on zero, small inputs and the largest allowed values. Here the sum of the first four positive integers is 10.

```cpp
#include <iostream>
using namespace std;

long long triangle(int n) {
    return 1LL * n * (n + 1LL) / 2;
}

int main() {
    cout << triangle(4);
}
```
