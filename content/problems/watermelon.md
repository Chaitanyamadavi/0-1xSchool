{
  "title": "Watermelon",
  "platform": "Codeforces",
  "link": "https://codeforces.com/problemset/problem/4/A",
  "difficulty": "Easy",
  "rating": 800,
  "tags": [
    "Math",
    "Conditionals"
  ],
  "topics": [
    "Introduction to C++",
    "Variables and Data Types",
    "Operators and Conditionals",
    "Competitive Programming Fundamentals"
  ],
  "time": "O(1)",
  "space": "O(1)",
  "sample": true,
  "featured": true
}
---
The smallest valid split is two plus two. Every larger even weight works by taking two first and leaving an even remainder. This rules out two itself.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int w; cin >> w;
    cout << (w > 2 && w % 2 == 0 ? "YES" : "NO");
}
```
