# Security Policy

## Supported versions

Only the latest version on the `main` branch (deployed at https://voicemath.vercel.app) receives security fixes.

## Reporting a vulnerability

Please **do not open a public issue** for security problems.

Report it privately through GitHub's
[private vulnerability reporting](https://github.com/aniruddhaadak9/VoiceMath/security/advisories/new)
("Security" tab → "Report a vulnerability"). Include:

- what the issue is and where it lives (file, route, or header),
- steps to reproduce or a proof of concept,
- the impact you expect.

You can expect an acknowledgement within 7 days. Once a fix ships, you'll be credited in the advisory unless you'd rather stay anonymous.

## Scope notes

- VoiceMath is a static, client-side app. It has no backend, accounts, or database, and stores progress only in the browser's `localStorage`.
- Voice input uses the browser's built-in Web Speech API. VoiceMath never receives or stores audio; depending on the browser, the browser vendor's speech service may process it.
- Dependencies are monitored by Dependabot, and code is scanned with CodeQL on every pull request.
