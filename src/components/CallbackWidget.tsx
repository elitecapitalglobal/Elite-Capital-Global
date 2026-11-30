"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import "./callback-widget.css";

/**
 * Zadarma call-back widget (client instruction, 10 November 2026). The
 * script draws its own floating button; its position (bottom right) and look
 * are set in the Zadarma dashboard, not here.
 *
 * Kept off /signup: its strict nonce CSP (`src/proxy.ts`) would block it, and
 * no third-party script should run beside the sign-up form. That page is
 * reached by a full page load (`SiteLink`), so the widget is never carried
 * onto it from another page.
 *
 * The snippet is Zadarma's own, pasted verbatim — replace it whole when
 * Zadarma issues a new one. It loads after
 * the page is idle so it never delays the first paint.
 */
const AUTH_PAGES = new Set(["/signup"]);

export function CallbackWidget() {
  const pathname = usePathname();
  if (AUTH_PAGES.has(pathname)) return null;

  return (
    <Script id="zadarma-callback" strategy="lazyOnload">
      {`var ZCallbackWidgetLinkId  = '055eac4e2a40a393ef3def4b922fe47d';var ZCallbackWidgetDomain  = 'my.zadarma.com';(function(){    var lt = document.createElement('script');    lt.type ='text/javascript';    lt.charset = 'utf-8';    lt.async = true;    lt.src = 'https://' + ZCallbackWidgetDomain + '/callbackWidget/js/main.min.js?v=1.15.4';    var sc = document.getElementsByTagName('script')[0];    if (sc) sc.parentNode.insertBefore(lt, sc);    else document.documentElement.firstChild.appendChild(lt);})();`}
    </Script>
  );
}
