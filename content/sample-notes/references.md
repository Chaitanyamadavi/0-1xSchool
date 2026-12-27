{
  "title": "Pointers and References",
  "topic": "Pointers and References",
  "order": 80,
  "description": "Use aliases for in-place updates without copying a container.",
  "drive": ""
}
---
A reference binds to an existing object. A pointer stores an address and may be null. Use `&` to obtain an address and `*` to access the object there.

### Trace the example

The alias and the pointer both refer to the same integer. Avoid keeping either past the lifetime of the object.

```cpp
#include <iostream>
using namespace std;

int main() {
    int score = 4;
    int& alias = score;
    int* ptr = &score;
    ++alias;
    cout << *ptr;
}
```
