{
  "title": "Loops",
  "topic": "Loops",
  "order": 40,
  "description": "Trace a running sum and reason about loop boundaries.",
  "drive": ""
}
---
A `for` loop groups initialization, a continuation test and an update. Before each iteration here, `sum` contains all the integers from 1 through `i - 1`.

### Trace the example

The last included number is 5. Replace `<=` with `<` and predict the missing contribution before running the code.

```cpp
#include <iostream>
using namespace std;

int main() {
    int sum = 0;
    for (int i = 1; i <= 5; ++i) sum += i;
    cout << sum;
}
```
