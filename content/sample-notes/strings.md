{
  "title": "Strings",
  "topic": "Strings",
  "order": 70,
  "description": "Access individual characters and build a frequency table.",
  "drive": ""
}
---
A `string` supports indexed access and range-based loops. For lowercase English letters, subtracting the code for `a` maps a character into a compact table on typical judge systems.

### Trace the example

This example assumes lowercase ASCII input. The table needs 26 counters even when the string has millions of characters.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    string s = "banana";
    int count[26]{};
    for (char c : s) ++count[c - 'a'];
    cout << count[0];
}
```
