# Wireframe: mobile (375 px)

Low-fidelity layout. One column, no horizontal scrolling. Language buttons stay visible outside the menu.

```
+-----------------------------+
| AIBAR N.    RU EN KK  [=]   |  <- sticky header; [=] = data-testid="menu"
+-----------------------------+
| (menu open)                 |
|  01 Projects                |  full-width list,
|  02 Activities              |  closes after a tap
|  03 Education               |
|  04 Plans                   |
|  05 Contact                 |
+-----------------------------+
| 00 / INTRO                  |
| AIBAR                       |  large type, wraps
| NAIMANKHAN                  |
| Positioning line            |
| [OPEN TO INTERNSHIPS]       |
| [ Contact ]                 |  full-width buttons,
| [ See projects ]            |  44 px touch targets
+-----------------------------+
| 01 / PROJECTS               |
| +-------------------------+ |
| | Title                   | |  cards stack
| | stack tags (wrap)       | |
| | Role / outcome          | |
| | -> GitHub               | |
| +-------------------------+ |
+-----------------------------+
| 02 / ACTIVITIES             |
| [105 LeetCode]              |
| [CTF] [30 days]             |
+-----------------------------+
| 03 / EDUCATION              |
| 2024-2028 KBTU              |
| 2023-2024 School            |
| Subjects (one per row)      |
+-----------------------------+
| 04 / PLANS                  |
+-----------------------------+
| 05 / CONTACT                |
| Telegram                    |  one link per row
| LinkedIn                    |
| GitHub                      |
| LeetCode                    |
| PRIVACY  short statement    |
+-----------------------------+
```
