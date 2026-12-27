{
  "title": "Graph Algorithms",
  "topic": "Graph Algorithms",
  "order": 210,
  "description": "Explore an unweighted graph in increasing order of distance.",
  "drive": ""
}
---
Breadth-first search keeps a queue of discovered vertices. Mark each vertex when it enters the queue so multiple edges cannot enqueue it twice.

### Trace the example

The first visit gives the shortest distance in edges. An unreachable vertex retains distance -1. With adjacency lists the total work is proportional to vertices plus edges.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<vector<int>> g{{1}, {0,2}, {1}};
    vector<int> dist(3, -1);
    queue<int> q;
    q.push(0); dist[0] = 0;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : g[u]) if (dist[v] == -1) {
            dist[v] = dist[u]+1;
            q.push(v);
        }
    }
    cout << dist[2];
}
```
