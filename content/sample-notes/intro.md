{
  "title": "Introduction to C++",
  "topic": "Introduction to C++",
  "order": 10,
  "description": "Compile a first program and trace how input becomes output.",
  "drive": "",
  "featured": true
}
---
A program starts in `main`. Include `<iostream>` for the standard streams. The extraction operator skips leading whitespace and reads one value at a time.

Save the example as `main.cpp`. With GCC installed, compile it in a terminal using `g++ -std=c++17 main.cpp -o main`. Run `./main` on macOS or Linux, or `.\main.exe` in Windows PowerShell.

### Trace the example

Try entering `4 9` on one line and then on two lines. Both print 13. Online judges compare the output, so leave out prompts.

```cpp
#include <iostream>
using namespace std;

int main() {
    int a, b;
    if (cin >> a >> b) cout << a + b << "\n";
}
```
