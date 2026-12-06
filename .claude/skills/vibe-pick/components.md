# Libraries for each part

Offer **two or three** for the part that is needed, say which fits and why, and wait for a yes. Check the built-in choice first: it costs nothing.

## Search first, with one command
The shadcn command line searches several catalogs at once, with no MCP needed (checked 2026-12-06 with `shadcn@4.24.1`):

```bash
npx shadcn@4.24.1 search @react-bits -q aurora      # 454 matches; animated backgrounds, text, pointer effects
npx shadcn@4.24.1 search @magicui -q grid           # 82 matches
npx shadcn@4.24.1 search @shadcn -q accordion       # the base components
npx shadcn@4.24.1 view @react-bits/Aurora-TS-TW     # read the code before adding it
npx shadcn@4.24.1 add @react-bits/Aurora-TS-TW      # copy it into the project
```

The ending of a React Bits name picks the language and styling (`TS-TW` = TypeScript and Tailwind). It needs the one-time `npx shadcn@4.24.1 init` and a `components.json` first. With the `shadcn` MCP server on ([.mcp.json.example](../../../.mcp.json.example)) the same search happens inside the AI; without it, run the commands. **Either way, search before writing any visible part.** The catalogs above are React and Tailwind. For plain HTML, Vue, Svelte or similar, use [transitions.dev](../vibe-polish/micro-interactions.md) and the plain CSS in [backgrounds](../vibe-design/backgrounds.md), or the framework's own registry (`shadcn-vue`, `shadcn-svelte` below).

## Fetch before you write
A ready part costs a few words to fetch. Writing the same date picker by hand costs thousands of tokens, then more to fix it.

1. **At planning,** list every part and animation the screens need
2. For each: built into the browser or platform → from the chosen family → one single library → **write it yourself only if nothing fits**, and say why
3. Ask **one** yes for the whole install list, with versions and licenses. Then fetch without asking again for things on the list
4. Don't paste a library's code into the chat, and don't rewrite what you fetched; change colors and sizes through `DESIGN.md` names

| Stack | Fetch command (check the current version first) |
|---|---|
| React | `npx shadcn@4.24.1 add button dialog dropdown-menu` |
| React, animated pieces | `npx shadcn@4.24.1 add @magicui/globe` |
| Vue | `npx shadcn-vue@2.9.0 add button` |
| Svelte | `npx shadcn-svelte@1.8.2 add button` |
| React Native | `npx @react-native-reusables/cli@0.7.1 add button` |
| Flutter | `flutter pub add flutter_animate` |

The `shadcn` tools copy code into your project and need their one-time `init` first. With the shadcn MCP server (in `.mcp.json.example`) the AI can search the parts itself. These commands were not run for this page.

## Start with one family
A whole set keeps parts looking alike. Pick one, then add single libraries only for what it lacks.

| For | Families |
|---|---|
| React | [shadcn/ui](https://github.com/shadcn-ui/ui) (copies code into your project) · [Mantine](https://github.com/mantinedev/mantine) · [Material UI](https://github.com/mui/material-ui) (Material look) · [Ant Design](https://github.com/ant-design/ant-design) (dense business screens) |
| Any web page, including Python or PHP apps | [bootstrap](https://github.com/twbs/bootstrap) · [daisyui](https://github.com/saadeghi/daisyui) (needs Tailwind) · [webawesome](https://github.com/shoelace-style/webawesome) with [htmx](https://github.com/bigskysoftware/htmx) (updates parts of a page) · [alpine](https://github.com/alpinejs/alpine) (small behaviors) |
| Phone | [react-native-paper](https://github.com/callstack/react-native-paper) (React Native) · Flutter's built-in widgets |

## Choosing and typing

| Part | React | Any web page |
|---|---|---|
| Dropdown, search-as-you-type | [react-select](https://github.com/JedWatson/react-select) · [downshift](https://github.com/downshift-js/downshift) (bring your own look) · [Radix](https://github.com/radix-ui/primitives) | Built into the browser: `<select>` · [tom-select](https://github.com/orchidjs/tom-select) · [Choices](https://github.com/Choices-js/Choices) |
| Date picker | [react-day-picker](https://github.com/gpbl/react-day-picker) · [react-datepicker](https://github.com/Hacker0x01/react-datepicker) | Built into the browser: `<input type=date>` · [flatpickr](https://github.com/flatpickr/flatpickr) (quiet since 2024) |
| Date formatting | [date-fns](https://github.com/date-fns/date-fns) | Built into the browser: `Intl.DateTimeFormat` |
| Forms and checking input | [react-hook-form](https://github.com/react-hook-form/react-hook-form) · [zod](https://github.com/colinhacks/zod) | Built into the browser: form rules, checked again on the server |
| Code and phone boxes | [input-otp](https://github.com/guilhermerodz/input-otp) (one-time codes) · [react-phone-number-input](https://github.com/catamphetamine/react-phone-number-input) | Built into the browser: `inputmode` and `autocomplete` |
| File upload | [filepond](https://github.com/pqina/filepond) · [uppy](https://github.com/transloadit/uppy) | [filepond](https://github.com/pqina/filepond) · [uppy](https://github.com/transloadit/uppy) |
| Writing with formatting | [tiptap](https://github.com/ueberdosis/tiptap) | [quill](https://github.com/slab/quill) (quiet since 2025) |

## Menus and pop-ups

| Part | React | Any web page |
|---|---|---|
| Three-dot menu, popover | [Radix](https://github.com/radix-ui/primitives) · [base-ui](https://github.com/mui/base-ui) · [headlessui](https://github.com/tailwindlabs/headlessui) | Built into the browser: `popover` attribute · [webawesome](https://github.com/shoelace-style/webawesome) |
| Tooltip | [Radix](https://github.com/radix-ui/primitives) · [floating-ui](https://github.com/floating-ui/floating-ui) | [floating-ui](https://github.com/floating-ui/floating-ui) |
| Dialog and confirm | [Radix](https://github.com/radix-ui/primitives) · [React Aria](https://github.com/adobe/react-spectrum) | Built into the browser: `<dialog>` · [sweetalert2](https://github.com/sweetalert2/sweetalert2) |
| Bottom sheet, side panel | [vaul](https://github.com/emilkowalski/vaul) (quiet since 2025) · [Radix](https://github.com/radix-ui/primitives) | Built into the browser: `<dialog>` placed at the side |
| Command search (Ctrl+K) | [cmdk](https://github.com/dip/cmdk) (quiet since 2025) | - |

## Showing data

| Part | React | Any web page |
|---|---|---|
| Table with sort and filter | [TanStack Table](https://github.com/TanStack/table) (bring your own look) · [ag-grid](https://github.com/ag-grid/ag-grid) (heavy; spreadsheet-like) | [tabulator](https://github.com/tabulator-tables/tabulator) · [gridjs](https://github.com/grid-js/gridjs) |
| Very long lists | [TanStack Virtual](https://github.com/TanStack/virtual) | Built into the browser: pages |
| Charts | [recharts](https://github.com/recharts/recharts) | [Chart.js](https://github.com/chartjs/Chart.js) · [echarts](https://github.com/apache/echarts) |
| Calendar and schedule | [fullcalendar](https://github.com/fullcalendar/fullcalendar) (some views are paid) | [fullcalendar](https://github.com/fullcalendar/fullcalendar) (some views are paid) |
| Image slider | [embla-carousel](https://github.com/davidjerleke/embla-carousel) · [swiper](https://github.com/nolimits4web/swiper) | [embla-carousel](https://github.com/davidjerleke/embla-carousel) · [swiper](https://github.com/nolimits4web/swiper) |

## Feedback and movement

| Part | React | Any web page |
|---|---|---|
| Toast | [sonner](https://github.com/emilkowalski/sonner) | [notyf](https://github.com/caroso1222/notyf) (quiet since 2023) · [toastify-js](https://github.com/apvarun/toastify-js) (quiet since 2024) |
| Loading skeleton | [react-loading-skeleton](https://github.com/dvtng/react-loading-skeleton) | A few lines of CSS |
| Movement | [motion](https://github.com/motiondivision/motion) · [auto-animate](https://github.com/formkit/auto-animate) | Built into the browser: CSS transitions · [auto-animate](https://github.com/formkit/auto-animate) |
| Drag and drop | [dnd-kit](https://github.com/clauderic/dnd-kit) | [Sortable](https://github.com/SortableJS/Sortable) |

## More stacks

| Stack | Ready parts |
|---|---|
| Vue | [shadcn-vue](https://github.com/unovue/shadcn-vue) · [PrimeVue](https://github.com/primefaces/primevue) · [Vuetify](https://github.com/vuetifyjs/vuetify) (Material look) |
| Svelte | [shadcn-svelte](https://github.com/huntabyte/shadcn-svelte) · [Skeleton](https://github.com/skeletonlabs/skeleton) · [Flowbite](https://github.com/themesberg/flowbite) |
| Angular | [Angular Material](https://github.com/angular/components) · [spartan](https://github.com/spartan-ng/spartan) · [PrimeNG](https://github.com/primefaces/primeng) (read its license) |
| React Native | [react-native-reusables](https://github.com/founded-labs/react-native-reusables) · [React Native Paper](https://github.com/callstack/react-native-paper) · [NativeWind](https://github.com/nativewind/nativewind) (styling) |
| Flutter | Built-in widgets · [Forui](https://github.com/duobaseio/forui) · [skeletonizer](https://github.com/Milad-Akarie/skeletonizer) (loading shapes) |
| Server pages (Flask, Django, PHP, Rails) | [daisyUI](https://github.com/saadeghi/daisyui) · [Flowbite](https://github.com/themesberg/flowbite) · Bootstrap with htmx or Alpine (above) |
| Python desktop | [CustomTkinter](https://github.com/TomSchimansky/CustomTkinter) · [Flet](https://github.com/flet-dev/flet) · [Sun Valley theme](https://github.com/rdbende/Sun-Valley-ttk-theme) (quiet since 2025) · [PyQt-Fluent-Widgets](https://github.com/zhiyiYo/PyQt-Fluent-Widgets) (GPL: your app may have to be GPL too) |

## Ready-made animations

Small effects such as copy-to-tick: [micro-interactions](../vibe-polish/micro-interactions.md).

Small movements (hover, fade, slide) need only CSS. Fetch when it's more than that.

| Need | Options |
|---|---|
| React effects | [Magic UI](https://github.com/magicuidesign/magicui) · [motion-primitives](https://github.com/ibelick/motion-primitives) · [React Bits](https://github.com/DavidHDev/react-bits) (use in your app; don't resell the parts) |
| Any web page | [auto-animate](https://github.com/formkit/auto-animate) (lists that rearrange) · [anime.js](https://github.com/juliangarnier/anime) · [GSAP](https://github.com/greensock/GSAP) (read its license) |
| Copy-paste CSS pieces | [Uiverse](https://github.com/uiverse-io/galaxy) (quiet since 2024) · [AOS](https://github.com/michalsnik/aos) (on scroll, quiet since 2024) · [animate.css](https://github.com/animate-css/animate.css) (unusual ethics license; read it, quiet since 2024) |
| Drawn animations | [dotLottie](https://github.com/LottieFiles/dotlottie-web) · [lottie-web](https://github.com/airbnb/lottie-web) (quiet since 2025) (each animation file has its own license) |
| Flutter | [flutter_animate](https://github.com/gskinner/flutter_animate) (quiet since 2024) |

Business tools need little of this. Movement should answer what a person did; see [kind of site](../vibe-polish/slop-checks.md).

## Before installing
- Read the license and current docs. Give it the colors and sizes from `docs/design/DESIGN.md`, not its own
- One library per job. Never two toast or two dialog systems
- Offline apps and strict safety headers: install it into the project and serve the files yourself, no outside links
- Record the choice and exact version in `docs/stack.md`

<details><summary>Licenses and last activity (checked 2026-12-05)</summary>

| Repo | License | Last change |
|---|---|---|
| adobe/react-spectrum | Apache-2.0 | 2026-12-04 |
| ag-grid/ag-grid | MIT community edition; paid extras | 2026-12-05 |
| alpinejs/alpine | MIT | 2026-12-01 |
| ant-design/ant-design | MIT | 2026-12-05 |
| apache/echarts | Apache-2.0 | 2026-12-05 |
| apvarun/toastify-js | MIT | 2024-08-19 |
| bigskysoftware/htmx | 0BSD | 2026-11-20 |
| callstack/react-native-paper | MIT | 2026-12-04 |
| caroso1222/notyf | MIT | 2023-01-07 |
| catamphetamine/react-phone-number-input | MIT | 2026-05-29 |
| chartjs/Chart.js | MIT | 2026-11-29 |
| Choices-js/Choices | MIT | 2026-12-05 |
| clauderic/dnd-kit | MIT | 2026-12-01 |
| colinhacks/zod | MIT | 2026-12-02 |
| date-fns/date-fns | MIT | 2026-10-26 |
| davidjerleke/embla-carousel | MIT | 2026-11-01 |
| dip/cmdk | MIT | 2025-10-29 |
| downshift-js/downshift | MIT | 2026-11-24 |
| dvtng/react-loading-skeleton | MIT | 2026-03-05 |
| emilkowalski/sonner | MIT | 2026-08-10 |
| emilkowalski/vaul | MIT | 2025-10-03 |
| flatpickr/flatpickr | MIT | 2024-08-02 |
| floating-ui/floating-ui | MIT | 2026-11-12 |
| formkit/auto-animate | MIT | 2026-11-24 |
| fullcalendar/fullcalendar | MIT | 2026-11-12 |
| gpbl/react-day-picker | MIT | 2026-12-02 |
| grid-js/gridjs | MIT | 2026-01-29 |
| guilhermerodz/input-otp | MIT | 2026-09-10 |
| Hacker0x01/react-datepicker | MIT | 2026-04-02 |
| JedWatson/react-select | MIT | 2026-07-16 |
| mantinedev/mantine | MIT | 2026-12-04 |
| motiondivision/motion | MIT | 2026-12-05 |
| mui/base-ui | MIT | 2026-12-05 |
| mui/material-ui | MIT | 2026-12-05 |
| nolimits4web/swiper | MIT | 2026-12-02 |
| tabulator-tables/tabulator | MIT | 2026-11-19 |
| orchidjs/tom-select | Apache-2.0 | 2026-12-01 |
| pqina/filepond | MIT | 2026-12-04 |
| radix-ui/primitives | MIT | 2026-12-04 |
| react-hook-form/react-hook-form | MIT | 2026-12-05 |
| recharts/recharts | MIT | 2026-12-05 |
| saadeghi/daisyui | MIT | 2026-11-26 |
| shadcn-ui/ui | MIT | 2026-12-05 |
| shoelace-style/webawesome | MIT | 2026-12-03 |
| slab/quill | BSD-3-Clause | 2025-07-25 |
| SortableJS/Sortable | MIT | 2026-03-24 |
| sweetalert2/sweetalert2 | MIT | 2026-11-24 |
| tailwindlabs/headlessui | MIT | 2026-04-13 |
| TanStack/table | MIT | 2026-12-04 |
| TanStack/virtual | MIT | 2026-12-03 |
| transloadit/uppy | MIT | 2026-12-03 |
| twbs/bootstrap | MIT | 2026-12-05 |
| ueberdosis/tiptap | MIT | 2026-12-04 |
| airbnb/lottie-web | MIT | 2025-09-01 |
| angular/components | MIT | 2026-12-05 |
| animate-css/animate.css | Hippocratic 2.1 | 2024-07-29 |
| DavidHDev/react-bits | MIT with Commons Clause | 2026-12-03 |
| duobaseio/forui | MIT | 2026-12-05 |
| flet-dev/flet | Apache-2.0 | 2026-12-04 |
| founded-labs/react-native-reusables | MIT | 2026-11-17 |
| greensock/GSAP | own free license | 2026-11-04 |
| gskinner/flutter_animate | BSD-3-Clause | 2024-11-25 |
| huntabyte/shadcn-svelte | MIT | 2026-11-30 |
| ibelick/motion-primitives | MIT | 2026-09-28 |
| juliangarnier/anime | MIT | 2026-12-01 |
| LottieFiles/dotlottie-web | MIT | 2026-12-04 |
| magicuidesign/magicui | MIT | 2026-12-01 |
| michalsnik/aos | MIT | 2024-03-26 |
| Milad-Akarie/skeletonizer | MIT | 2026-09-11 |
| nativewind/nativewind | MIT | 2026-12-04 |
| primefaces/primeng | MIT community; paid LTS | 2026-12-03 |
| primefaces/primevue | MIT | 2026-12-03 |
| rdbende/Sun-Valley-ttk-theme | MIT | 2025-06-08 |
| skeletonlabs/skeleton | MIT | 2026-12-01 |
| spartan-ng/spartan | MIT | 2026-12-04 |
| themesberg/flowbite | MIT | 2026-12-05 |
| TomSchimansky/CustomTkinter | MIT | 2026-11-15 |
| uiverse-io/galaxy | MIT | 2024-09-02 |
| unovue/shadcn-vue | MIT | 2026-12-03 |
| vuetifyjs/vuetify | MIT | 2026-12-05 |
| zhiyiYo/PyQt-Fluent-Widgets | GPL-3.0 | 2026-11-01 |

</details>

Listed from their repositories; none was installed or tried for this page.
