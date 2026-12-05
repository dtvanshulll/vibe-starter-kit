# How we know it works

**Command that runs the tests:**

## Check these for every feature
- [ ] The normal case works
- [ ] Empty input
- [ ] Wrong input
- [ ] Very long input
- [ ] Clicking twice quickly
- [ ] Slow or no internet
- [ ] Someone who is not logged in
- [ ] Someone trying to open another person's data

## Kinds of tests, in plain words
| Kind | Checks |
|---|---|
| Small (unit) | One piece of code on its own |
| Joined (integration) | Pieces working together |
| Full journey (end to end) | A robot clicks through like a person |

## When a bug appears
1. Write down how to make it happen
2. Add a test that fails because of it
3. Fix it
4. Run all tests
