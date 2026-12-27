<div align="center">

# 🍪 Third-Party Cookies Check

**Know if third-party cookies work in your visitor's browser, before your embed breaks.**

[![Stars](https://img.shields.io/github/stars/VictorlBueno/third-party-cookies-check?style=flat-square)](https://github.com/VictorlBueno/third-party-cookies-check/stargazers)
![Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen?style=flat-square)
![JavaScript](https://img.shields.io/badge/vanilla-JavaScript-f7df1e?style=flat-square)

[Quick start](#quick-start) · [How it works](#how-it-works) · [API](#api) · [Browsers](#browsers) · [FAQ](#faq)

</div>

---

Logins, payments, chats and videos inside an iframe often need third-party cookies. When the browser blocks them, the visitor sees an error or an endless login.

This check tells you first, so you can show something that works instead.

- **Tests the real thing.** It writes a cookie from another site and asks the browser for access. It does not trust `navigator.cookieEnabled`, which can be `true` even when the cookie is blocked.
- **Always answers.** If the support page is down, you get `null` instead of waiting forever.
- **Yours from end to end.** Two small files that you host. No dependencies, no build and no outside service.

## Quick start

**1. Host the support page on another site.**

Upload [`support-page-code.html`](support-page-code.html) to a different domain, over HTTPS. A free static host works.

> [!IMPORTANT]
> A subdomain is not enough. `app.example.com` and `www.example.com` are the same site for cookies, so the test would not be a third-party one.

**2. Add the script to your page.**

Copy [`main-page-code.js`](main-page-code.js) to your project and load it inside `<body>`:

```html
<script src="main-page-code.js"></script>
```

**3. Ask before you load the embed.**

```js
cookieTest('https://your-other-site.example/support-page-code.html', (allowed) => {
  if (allowed) {
    // Load the embed.
  } else {
    // Show the alternative, such as a link that opens in a new tab.
  }
});
```

## How it works

```mermaid
sequenceDiagram
    participant Page as Your page
    participant Frame as Support page<br/>(another site)
    participant Browser

    Page->>Frame: Load and ask
    Frame->>Browser: Write a test cookie
    Browser-->>Frame: Saved or refused
    Frame->>Browser: hasStorageAccess()
    Browser-->>Frame: true or false
    Frame-->>Page: Allowed or blocked
    Note over Page: Remove the iframe,<br/>run your callback
```

## API

### `cookieTest(url, callback, timeout?)`

| Parameter | Type | Description |
| --- | --- | --- |
| `url` | `string` | Final address of your support page. It must not redirect to another domain. |
| `callback` | `(result) => void` | Runs once, with the result. |
| `timeout` | `number` | Time to wait for an answer, in milliseconds. Default: `5000`. |

| Result | Meaning |
| --- | --- |
| `true` | Third-party cookies work. |
| `false` | They are blocked, or kept separate for each site. |
| `null` | Unknown: the support page did not answer in time. |

## Browsers

What to expect with the default settings:

| Browser | Third-party cookies | Result |
| --- | --- | --- |
| Chrome | Allowed | `true` |
| Edge | Allowed, except for known trackers | `true` |
| Firefox | Kept separate for each site | `false` |
| Safari | Blocked | `false` |
| Brave | Blocked | `false` |

Visitors can change these settings, so check instead of guessing by browser name.

## FAQ

<details>
<summary><b>Why do I need a second site?</b></summary>
<br>

A cookie is third-party only when it belongs to a site other than the one in the address bar. A page cannot test that alone.

</details>

<details>
<summary><b>Why is the result <code>false</code> when the cookie was saved?</b></summary>
<br>

Firefox, for example, can save the cookie in a copy that only exists inside your site. The embed can remember things there, but it does not see the login that the visitor made on its own site.

</details>

<details>
<summary><b>I always get <code>null</code>. What is wrong?</b></summary>
<br>

The support page did not answer. Check that the address opens in the browser, that it does not redirect to another domain, and that its server allows iframes (`X-Frame-Options` and `Content-Security-Policy: frame-ancestors`). Your own page's `Content-Security-Policy` must allow it too, in `frame-src`.

</details>

<details>
<summary><b>Does it work on plain HTTP?</b></summary>
<br>

No. Use HTTPS on both pages. `localhost` is the exception, for development.

</details>

## Contributing

Found a browser that gives the wrong answer? [Open an issue](https://github.com/VictorlBueno/third-party-cookies-check/issues) with its name, version and cookie settings. Pull requests are welcome.

---

<div align="center">

Made by [Victor L. Bueno](https://github.com/VictorlBueno) · [LinkedIn](https://linkedin.com/in/victorlbueno/) · [Instagram](https://instagram.com/victorlbueno)

If this saved you some debugging, leave a ⭐

</div>
