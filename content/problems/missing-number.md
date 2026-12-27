{
  "title": "Missing Number",
  "platform": "CSES",
  "link": "https://cses.fi/problemset/task/1083",
  "difficulty": "Easy",
  "tags": [
    "Math",
    "Arrays"
  ],
  "topics": [
    "Introduction to C++",
    "Variables and Data Types",
    "Loops",
    "Functions",
    "Arrays",
    "Time and Space Complexity"
  ],
  "time": "O(n)",
  "space": "O(1)",
  "sample": true,
  "featured": true
}
---
Start with the sum of the first n positive integers. Subtract each input as it arrives. Every present number cancels exactly once, leaving the missing value.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n; cin >> n;
    long long left = n * (n + 1) / 2;
    for (int i = 1; i < n; ++i) {
        int x; cin >> x;
        left -= x;
    }
    cout << left;
}
```
