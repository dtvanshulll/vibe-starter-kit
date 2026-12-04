# Safety

- `.env` is ignored by Git before it exists. `.env.example` holds fake values only.
- No secret keys in browser code or in variables that get sent to the browser.
- Private routes check login before doing anything.
- Every request for an item also checks that this person owns it.
- Check all input on the server. Never build database queries by gluing in user text.
- Hash passwords with bcrypt, Argon2 or scrypt.
- Limit repeated login, sign-up and password reset attempts.
- Users see simple error messages; details go to server logs.
- Check a package exists and is maintained before installing; pin its version and commit the lock file.
- Verify signatures on payment notices and ignore repeats.

## Read more

- [OWASP Cheat Sheets](https://cheatsheetseries.owasp.org)
- [OWASP ASVS](https://github.com/OWASP/ASVS)
- [MDN web security](https://developer.mozilla.org/en-US/docs/Web/Security)
