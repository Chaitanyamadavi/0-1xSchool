{
  "title": "Bit Manipulation",
  "topic": "Bit Manipulation",
  "order": 180,
  "description": "Use masks to test and change individual binary digits.",
  "drive": ""
}
---
An unsigned mask with one set bit isolates a position with `&`. Use `|` to set that bit and `^` to flip it. Count positions from zero on the right.

### Trace the example

Five is binary 101. Flipping the middle bit gives 111, or seven. Keep shift counts smaller than the width of the operand.

```cpp
#include <iostream>
using namespace std;

int main() {
    unsigned x = 5;
    unsigned mask = 1u << 1;
    cout << (x ^ mask);
}
```
