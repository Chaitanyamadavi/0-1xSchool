{
  "title": "Operators and Conditionals",
  "topic": "Operators and Conditionals",
  "order": 30,
  "description": "Turn constraints into precise yes or no decisions.",
  "drive": "",
  "featured": true
}
---
Remainder `%` tests divisibility. Combine checks with `&&` when both must pass and `||` when either is enough.

### Trace the example

Logical operators short-circuit. Here the first comparison protects the remainder expression from division by zero. Try changing the divisor to zero.

```cpp
#include <iostream>
using namespace std;

int main() {
    int value = 18, divisor = 3;
    if (divisor != 0 && value % divisor == 0)
        cout << "Divisible";
    else
        cout << "No";
}
```
