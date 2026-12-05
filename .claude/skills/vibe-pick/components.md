# Libraries for each part

Offer **two or three** for the part that is needed, say which fits and why, and wait for a yes. Check the built-in choice first: it costs nothing.

## Start with one family
A whole set keeps parts looking alike. Pick one, then add single libraries only for what it lacks.

| For | Families |
|---|---|
| React | [ui](https://github.com/shadcn-ui/ui) (copies code into your project) · [mantine](https://github.com/mantinedev/mantine) · [material-ui](https://github.com/mui/material-ui) (Material look) · [ant-design](https://github.com/ant-design/ant-design) (dense business screens) |
| Any web page, including Python or PHP apps | [bootstrap](https://github.com/twbs/bootstrap) · [daisyui](https://github.com/saadeghi/daisyui) (needs Tailwind) · [webawesome](https://github.com/shoelace-style/webawesome) with [htmx](https://github.com/bigskysoftware/htmx) (updates parts of a page) · [alpine](https://github.com/alpinejs/alpine) (small behaviors) |
| Phone | [react-native-paper](https://github.com/callstack/react-native-paper) (React Native) · Flutter's built-in widgets |

## Choosing and typing

| Part | React | Any web page |
|---|---|---|
| Dropdown, search-as-you-type | [react-select](https://github.com/JedWatson/react-select) · [downshift](https://github.com/downshift-js/downshift) (bring your own look) · [primitives](https://github.com/radix-ui/primitives) | Built into the browser: `<select>` · [tom-select](https://github.com/orchidjs/tom-select) · [Choices](https://github.com/Choices-js/Choices) |
| Date picker | [react-day-picker](https://github.com/gpbl/react-day-picker) · [react-datepicker](https://github.com/Hacker0x01/react-datepicker) | Built into the browser: `<input type=date>` · [flatpickr](https://github.com/flatpickr/flatpickr) (quiet since 2024) |
| Date formatting | [date-fns](https://github.com/date-fns/date-fns) | Built into the browser: `Intl.DateTimeFormat` |
| Forms and checking input | [react-hook-form](https://github.com/react-hook-form/react-hook-form) · [zod](https://github.com/colinhacks/zod) | Built into the browser: form rules, checked again on the server |
| Code and phone boxes | [input-otp](https://github.com/guilhermerodz/input-otp) (one-time codes) · [react-phone-number-input](https://github.com/catamphetamine/react-phone-number-input) | Built into the browser: `inputmode` and `autocomplete` |
| File upload | [filepond](https://github.com/pqina/filepond) · [uppy](https://github.com/transloadit/uppy) | [filepond](https://github.com/pqina/filepond) · [uppy](https://github.com/transloadit/uppy) |
| Writing with formatting | [tiptap](https://github.com/ueberdosis/tiptap) | [quill](https://github.com/slab/quill) (quiet since 2025) |

## Menus and pop-ups

| Part | React | Any web page |
|---|---|---|
| Three-dot menu, popover | [primitives](https://github.com/radix-ui/primitives) · [base-ui](https://github.com/mui/base-ui) · [headlessui](https://github.com/tailwindlabs/headlessui) | Built into the browser: `popover` attribute · [webawesome](https://github.com/shoelace-style/webawesome) |
| Tooltip | [primitives](https://github.com/radix-ui/primitives) · [floating-ui](https://github.com/floating-ui/floating-ui) | [floating-ui](https://github.com/floating-ui/floating-ui) |
| Dialog and confirm | [primitives](https://github.com/radix-ui/primitives) · [react-spectrum](https://github.com/adobe/react-spectrum) (React Aria) | Built into the browser: `<dialog>` · [sweetalert2](https://github.com/sweetalert2/sweetalert2) |
| Bottom sheet, side panel | [vaul](https://github.com/emilkowalski/vaul) (quiet since 2025) · [primitives](https://github.com/radix-ui/primitives) | Built into the browser: `<dialog>` placed at the side |
| Command search (Ctrl+K) | [cmdk](https://github.com/dip/cmdk) (quiet since 2025) | - |

## Showing data

| Part | React | Any web page |
|---|---|---|
| Table with sort and filter | [table](https://github.com/TanStack/table) (bring your own look) · [ag-grid](https://github.com/ag-grid/ag-grid) (heavy; spreadsheet-like) | [tabulator](https://github.com/tabulator-tables/tabulator) · [gridjs](https://github.com/grid-js/gridjs) |
| Very long lists | [virtual](https://github.com/TanStack/virtual) | Built into the browser: pages |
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

## Before installing
- Read the license and current docs. Give it the colors and sizes from `DESIGN.md`, not its own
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

</details>

Listed from their repositories; none was installed or tried for this page.
