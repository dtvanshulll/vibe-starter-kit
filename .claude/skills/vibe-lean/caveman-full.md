# Caveman, the full program

The kit already includes caveman's **talking style**. Its program also shrinks what the AI **reads** (logs, files, test output) before it is sent. It does that as a **proxy**: a go-between on your computer that your AI's messages pass through.

## Know this before saying yes
| Point | Detail ([their security page](https://github.com/JuliusBrussee/caveman/blob/main/SECURITY.md)) |
|---|---|
| What passes through it | Your requests, code and the key or login for your AI provider, on your computer, then on to the provider |
| Usage statistics | **On unless you turn them off**: commands, token counts, an install ID, system type and IP address |
| "Auto" model picking | Needs an account and **sends your latest messages to Caveman Cloud**. Don't sign in unless you want that |
| Cache warming | May resend a request to your provider to keep it cached |
| It changes | Your AI tool's settings, for **every project** on the computer, not just this one |
| Needs | Node.js 22.13 or newer |

## Install, after a yes
The person runs these in their own terminal. Turn statistics off **first** (Windows PowerShell; on Mac or Linux use `export DO_NOT_TRACK=1`):

```powershell
$env:DO_NOT_TRACK = "1"
npm install -g @caveman-ai/cli@5.1.0
caveman telemetry off
caveman setup
```

`caveman setup` shows what it will change before you confirm. Then restart the AI tool.

## Check, limit, remove
```bash
caveman status             # what is on
caveman telemetry status   # should say off
caveman off waste-fixes    # stop cache warming
caveman off browse         # stop web page shrinking
npx -y github:JuliusBrussee/caveman#v5.1.0 -- --uninstall
```

If the AI stops answering after install, remove it with the last command (npm 12 or newer needs `--allow-git=root` after `npx`).

*Written from the project's documents for version 5.1.0, checked 2026-12-05. This kit has not installed or tested it, and its savings figures are the authors' own.*
