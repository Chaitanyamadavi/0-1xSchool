{
  "title": "Increasing Array",
  "platform": "CSES",
  "link": "https://cses.fi/problemset/task/1094",
  "difficulty": "Easy",
  "tags": [
    "Arrays",
    "Greedy"
  ],
  "topics": [
    "Loops",
    "Arrays",
    "Greedy Algorithms"
  ],
  "time": "O(n)",
  "space": "O(1)",
  "sample": true
}
---
Keep the largest value seen. Any smaller value must reach at least this height. Raising it further would only increase the lower bound for future elements.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n; cin >> n;
    long long high = 0, cost = 0;
    while (n--) {
        long long x; cin >> x;
        high = max(high, x);
        cost += high - x;
    }
    cout << cost;
}
```
