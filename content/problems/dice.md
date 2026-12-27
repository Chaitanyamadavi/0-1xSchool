{
  "title": "Dice Combinations",
  "platform": "CSES",
  "link": "https://cses.fi/problemset/task/1633",
  "difficulty": "Medium",
  "tags": [
    "Dynamic Programming",
    "Recursion"
  ],
  "topics": [
    "Functions",
    "Recursion",
    "Dynamic Programming"
  ],
  "time": "O(n)",
  "space": "O(n)",
  "sample": true
}
---
Group sequences by their final roll. For each target sum add the counts for all reachable preceding sums. The empty sequence supplies one way to make zero. Reduce after every addition to keep values in range.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n; cin >> n;
    vector<int> dp(n+1);
    dp[0] = 1;
    for (int i = 1; i <= n; ++i)
        for (int d = 1; d <= min(i,6); ++d)
            dp[i] = (dp[i] + dp[i-d]) % 1000000007;
    cout << dp[n];
}
```
