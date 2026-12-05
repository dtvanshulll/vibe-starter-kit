# Screens that feel like real software

A screen can follow every color rule and still look machine-made: everything spread out, every action a button, no icons. **This is general guidance, not law.** Not every site needs these: first see [what fits this kind of site](slop-checks.md), then use each where it helps.

## Space: put related details together
| Instead of | Do |
|---|---|
| Columns for name, phone and batch | One column: name large, "batch · phone" small beneath |
| Columns for total, paid and due | One column: amount due large, "of 1,500" beneath |
| A date column and a status column | A status chip with the date beside it |
| A card for every number | One slim summary row |
| A whole page to edit one thing | A side panel or small dialog |

**Test each column:** do people compare or sort by it? If not, fold it into another. Four or five columns is usually enough.

## What stays open, what hides
**Don't put everything on show.** Ask how often it is used:

| Used | Where it goes | Example |
|---|---|---|
| All the time | Always visible | Search, the main action, the one switch people flip all day |
| Sometimes | A dropdown beside the list | Batch, month |
| Rarely | Three-dot menu, or "More filters" | Edit, export, settings, remove |
| Only for detail | Open on click: row panel or expandable section | History, notes, address |

**Filters:** anything with a fixed set of values (group, status, month, type) can be a filter. Show only the one or two used most; put the rest under "More filters". Show what is filtered, with a way to clear it.

Hidden must still be easy to find: menus open by mouse, touch **and keyboard**, close with Escape, and name the row they act on. Never hide the main task or a warning.

## Which control?
| Need | Use |
|---|---|
| One main action on a row | A visible button |
| Two or more other actions on a row | **Three-dot menu** (⋮); removing goes last, in the danger color |
| Pick one of 2 to 4 | Segmented buttons or radios, all visible |
| Pick one of 5 to about 15 | **Dropdown** |
| Pick from a long list | Search-as-you-type box |
| Pick several to filter | Filter chips, or a dropdown with checkboxes |
| On or off, applies at once | Switch |
| A date | Date picker that also accepts typing |
| Narrow a list | Search box first, then filters beside it |
| Act on many rows | Checkboxes, and a bar that appears with the actions |
| Switch between views of the same thing | Tabs |
| Details of a row | Click the row: side panel |
| A long list | Pages or "show more", with a count |

Don't hide the main action in a menu. Don't use a menu for a single item. Don't use a dropdown for two choices.

Libraries for each of these: [by part](../vibe-pick/components.md).

## Icons
- Navigation, search, add, menus and row actions get an icon from the app's one set ([icons](../vibe-design/icons.md))
- Icon **with words** for anything unfamiliar. Icon alone only for well-known ones (copy, search, close, ⋮), with a tooltip and a name for screen readers
- No icon just to decorate a heading

## Signs of a real working app
- A search box where there is a list
- Counts ("12 of 80"), sort order, and what is filtered
- Initials or a small mark beside people's names
- Realistic made-up data: long names, zero, large amounts, an overdue one
- The current page marked in the navigation
- Keyboard focus and a hover look on rows

## Before showing any screen
Look at a picture of it and answer:
1. Which columns can merge, and what is on show that could hide in a dropdown or menu?
2. Is there empty width that could hold something useful, or should the content be narrower?
3. Is any row crowded with buttons that belong in a menu?
4. Is any choice shown the wrong way (see the table)?
5. Where are icons missing, and where are they only noise?
6. Would the person find their most common task in one click, and does it [stand out most](space-and-focus.md)?

Also check spacing against the same page.

Fix, then show, and say what you changed.

**Compare:** open [screen-patterns.html](assets/screen-patterns.html). Same data, before and after.

## More
[Material components](https://m3.material.io/components) · [GOV.UK components](https://design-system.service.gov.uk/components/) · [Apple: menus](https://developer.apple.com/design/human-interface-guidelines/menus) · [Component gallery](https://component.gallery)
