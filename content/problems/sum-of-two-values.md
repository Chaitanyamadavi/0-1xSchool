{
  "title": "Sum of Two Values",
  "platform": "CSES",
  "link": "https://cses.fi/problemset/task/1640",
  "difficulty": "Medium",
  "tags": [
    "Sorting",
    "Two Pointers"
  ],
  "topics": [
    "STL",
    "Binary Search",
    "Two Pointers"
  ],
  "time": "O(n log n)",
  "space": "O(n)",
  "sample": true,
  "featured": true
}
---
Sort pairs of values and original indices. Move the smaller endpoint up for a low sum and the larger endpoint down for a high one. Each move eliminates an endpoint that cannot have a valid partner.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, target; cin >> n >> target;
    vector<pair<int,int>> a(n);
    for (int i = 0; i < n; ++i) {
        cin >> a[i].first;
        a[i].second = i+1;
    }
    sort(a.begin(), a.end());
    int l = 0, r = n-1;
    while (l < r) {
        int sum = a[l].first + a[r].first;
        if (sum == target) {
            cout << a[l].second << ' ' << a[r].second;
            return 0;
        }
        if (sum < target) ++l;
        else --r;
    }
    cout << "IMPOSSIBLE";
}
```
