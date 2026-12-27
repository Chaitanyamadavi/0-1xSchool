{
  "title": "Variables and Data Types",
  "topic": "Variables and Data Types",
  "order": 20,
  "description": "Choose a type that can hold every intermediate result.",
  "drive": "",
  "featured": true
}
---
An `int` is often 32 bits. Even if each input fits, a product can exceed that range. Use `long long` for large integers and `double` for fractional values.

### Trace the example

Start the multiplication with `1LL` to promote the operands before multiplying. Assigning an overflowing result to a wider variable afterward is too late.

```cpp
#include <iostream>
using namespace std;

int main() {
    int side = 100000;
    long long area = 1LL * side * side;
    cout << area;
}
```
