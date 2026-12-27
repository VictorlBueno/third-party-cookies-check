// Asks a page hosted on another site, loaded in a hidden iframe, whether third-party cookies work in this browser.
//
// url:      the address of your support page (support-page-code.html).
// callback: receives true (allowed), false (blocked) or null (the support page did not answer in time).
// timeout:  how long to wait for the answer, in milliseconds.
const cookieTest = (url, callback, timeout = 5000) => {
  const { href, origin } = new URL(url, location.href);
  const frame = document.createElement('iframe');

  const finish = (result) => {
    clearTimeout(timer);
    window.removeEventListener('message', onMessage);
    frame.remove();
    callback(result);
  };

  const onMessage = (event) => {
    // Pages receive messages from extensions, widgets and other iframes. Only the support page counts.
    if (event.source !== frame.contentWindow || event.origin !== origin) return;
    if (typeof event.data?.thirdPartyCookies !== 'boolean') return;
    finish(event.data.thirdPartyCookies);
  };

  const timer = setTimeout(() => finish(null), timeout);
  window.addEventListener('message', onMessage);

  frame.src = href;
  frame.style.display = 'none';
  frame.setAttribute('sandbox', 'allow-scripts allow-same-origin');
  frame.onload = () => frame.contentWindow.postMessage('third-party-cookies-check', origin);
  document.body.appendChild(frame);
};
