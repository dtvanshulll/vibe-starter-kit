# Backend plan

Written by the AI from the idea, **not asked**. The person reads it in plain words and changes whatever feels off. If the project has no server, write "No server: nothing to plan" and delete the rest.

Tools and versions are **not** written here. Say "the database", "the email service" and link to the row in `docs/stack.md`.

## What the server does
Plain sentences, one per job (saves a lead, sends an email, books a seat, takes a payment).

## Who gets in and who stays out
| Who | Can do | Cannot do | How we know who they are |
|---|---|---|---|
| Visitor (not signed in) | | | nothing needed |
| Member / user | | | login |
| Owner / admin | | | login + admin role |

Each private action also checks that the item belongs to the person. Failed logins and repeated sends are limited.

## What the server sends back
The reply for each case in a sentence: success, wrong input, not signed in, not yours, too many tries, server problem. Errors are always our own plain sentences.

## Security measures
List what applies and say "not needed, because ..." for the rest, using [backend-checklist.md](../../vibe-build/backend-checklist.md): input checks on the server, limits on public forms and logins, who-owns-this checks, database rules, secrets only on the server, headers on every reply, safe error replies, logs without private data, pinned and audited packages.

## How it is organised
Folders and files for routes, rules, database access and outside services, so one change has one place. Name them here and in `docs/structure.md`.

## What I decided for you
Every choice made without asking (limits, where data lives, what happens when email fails), each in one line with the reason. The person can say "change this one".
