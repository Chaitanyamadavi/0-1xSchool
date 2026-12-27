{
  "title": "Way Too Long Words",
  "platform": "Codeforces",
  "link": "https://codeforces.com/problemset/problem/71/A",
  "difficulty": "Easy",
  "rating": 800,
  "tags": [
    "Strings",
    "Implementation"
  ],
  "topics": [
    "Loops",
    "Strings",
    "Competitive Programming Fundamentals"
  ],
  "time": "O(L)",
  "space": "O(m)",
  "sample": true
}
---
Process one word at a time. For a long word, the number of interior letters is its length minus two. Let L denote total input length and m the longest word.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int t; cin >> t;
    while (t--) {
        string s; cin >> s;
        if (s.size() > 10) cout << s.front() << s.size()-2 << s.back();
        else cout << s;
        cout << '\n';
    }
}
```
