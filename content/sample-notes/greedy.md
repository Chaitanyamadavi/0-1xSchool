{
  "title": "Greedy Algorithms",
  "topic": "Greedy Algorithms",
  "order": 130,
  "description": "Prove a local choice leaves the best opportunity for later steps.",
  "drive": ""
}
---
To schedule the most non-overlapping meetings, take the one that finishes earliest. Any optimal schedule can exchange its first meeting for that choice without delaying the rest.

### Trace the example

Store each pair as finish time followed by start time. Sorting then puts the earliest finish first. Here times start at zero and adjacent meetings are allowed.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<pair<int,int>> meetings{{4,0},{2,0},{3,2}};
    sort(meetings.begin(), meetings.end());
    int end = 0, count = 0;
    for (auto [finish,start] : meetings)
        if (start >= end) { ++count; end = finish; }
    cout << count;
}
```
