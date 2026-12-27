{
  "title": "Trailing Zeros",
  "platform": "CSES",
  "link": "https://cses.fi/problemset/task/1618",
  "difficulty": "Easy",
  "tags": [
    "Number Theory",
    "Math"
  ],
  "topics": [
    "Loops",
    "Number Theory"
  ],
  "time": "O(log n)",
  "space": "O(1)",
  "sample": true
}
---
Each factor of ten consumes one two and one five. Fives are scarcer in a factorial. Repeatedly divide by five to count contributions from multiples of five, twenty-five and higher powers.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n; cin >> n;
    int answer = 0;
    while (n > 0) {
        n /= 5;
        answer += n;
    }
    cout << answer;
}
```
