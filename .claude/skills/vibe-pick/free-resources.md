# Free APIs and free hosting

## Need data or a service? Free APIs
| List | Note |
|---|---|
| [public-apis/public-apis](https://github.com/public-apis/public-apis) | The best known, grouped by topic, showing whether a key is needed. Sponsored by APILayer, whose own paid-plan products sit at the top: scroll to the index |
| [public-api-lists](https://github.com/public-api-lists/public-api-lists) | Another community list, an alternative without that front page |

## Need somewhere to host, or any free tier?
[ripienaar/free-for-dev](https://github.com/ripienaar/free-for-dev) ([searchable site](https://free-for.dev)) lists services with free tiers: hosting, databases, sign-in, email, storage, monitoring, domains and much more. Start at its "Web Hosting", "PaaS" and "BaaS" sections.

## Before you rely on one
- Open the provider's **own** page: free limits change, and lists go out of date
- Check: monthly limits, what happens at the limit, whether a card is needed, whether commercial use is allowed
- Call APIs that need a key **from your server**, never from the page. Keys go in `.env`
- Don't send people's personal details to a service they didn't agree to
- Plan for it being slow, down or gone: handle the failure
- An offline app may need none of this

## For the AI
Suggest two options with their limits and a date checked, and record the choice in `docs/stack.md`. Signing up, adding a card or deploying needs the person's own yes.

*Both lists confirmed on GitHub on 2026-12-05. The individual services were not tried.*
