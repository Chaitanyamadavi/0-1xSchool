{
  "title": "Counting Rooms",
  "platform": "CSES",
  "link": "https://cses.fi/problemset/task/1192",
  "difficulty": "Medium",
  "tags": [
    "Graphs",
    "BFS"
  ],
  "topics": [
    "Pointers and References",
    "Graph Algorithms"
  ],
  "time": "O(n × m)",
  "space": "O(n × m)",
  "sample": true
}
---
Every unvisited floor tile starts one new room. Flood its connected component with a queue and mark tiles on insertion. Each cell enters the queue at most once, even if several neighbors reach it.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m; cin >> n >> m;
    vector<string> a(n);
    for (auto& row : a) cin >> row;
    int rooms = 0, delta[] = {1,0,-1,0,1};
    queue<pair<int,int>> q;
    for (int i = 0; i < n; ++i) for (int j = 0; j < m; ++j) {
        if (a[i][j] != '.') continue;
        ++rooms;
        q.push({i,j});
        a[i][j] = '#';
        while (!q.empty()) {
            auto [x,y] = q.front(); q.pop();
            for (int k = 0; k < 4; ++k) {
                int r = x+delta[k], c = y+delta[k+1];
                if (r < 0 || r >= n || c < 0 || c >= m || a[r][c] != '.') continue;
                a[r][c] = '#';
                q.push({r,c});
            }
        }
    }
    cout << rooms;
}
```
