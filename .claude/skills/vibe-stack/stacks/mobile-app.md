# Phone app

iPhone and Android.

**Pick:** **Expo (React Native)**

**Alternative:** Flutter if you prefer Dart and a custom look. A mobile-friendly website if you don't need phone features.

## Folders

```text
app/           screens
components/
features/
assets/
```

## Start

```bash
npx create-expo-app@latest
npx expo start
```

## Best repos for this stack

| Repo | Used for | License | Last update |
|---|---|---|---|
| [expo/expo](https://github.com/expo/expo) | React Native with the hard parts handled | MIT | 2026-12-04 |
| [callstack/react-native-paper](https://github.com/callstack/react-native-paper) | Ready components | MIT | 2026-12-04 |
| [flutter/flutter](https://github.com/flutter/flutter) | Alternative toolkit | BSD-3-Clause | 2026-12-04 |
| [supabase/supabase-js](https://github.com/supabase/supabase-js) | Connect to saved data | MIT | 2026-12-04 |

## Do

- Test on a real phone
- Handle no internet
- Ask for permissions only when needed
- Plan for store review

## Don't

- Put secret keys inside the app
- Assume one screen size
- Leave store accounts to the last day

## Cost

Apple and Google developer accounts cost money.

---

*Repo health (exists, not archived, license, last update) checked on GitHub on 2026-12-05. This is not a code or security audit of those repos, and the setup commands were not run. Check current official docs.*
