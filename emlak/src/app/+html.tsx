import { useServerDocumentContext } from 'expo-router/html';
import type { PropsWithChildren } from 'react';

const stil = `
html,body{height:100%;margin:0;background:#0a1f4d;-webkit-text-size-adjust:100%}
body{overflow:hidden;-webkit-tap-highlight-color:transparent}
#root{display:flex;height:100%;flex:1;transition:opacity .15s}
.js:not(.hazir) #root{opacity:0}
:focus-visible{outline:3px solid #d3ac57;outline-offset:2px}
input:focus-visible,textarea:focus-visible{outline:none}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
`;
// Yazı tipi ya da kod gecikirse sayfa yine de görünsün
const betik = `document.documentElement.classList.add('js');setTimeout(function(){document.documentElement.classList.add('hazir')},4000)`;

export default function Html({ children }: PropsWithChildren) {
  const { headNodes, bodyNodes, htmlAttributes, bodyAttributes } = useServerDocumentContext();
  return (
    <html lang="tr" {...htmlAttributes}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#0a1f4d" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="CB Safir" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <script dangerouslySetInnerHTML={{ __html: betik }} />
        <style dangerouslySetInnerHTML={{ __html: stil }} />
        {headNodes}
      </head>
      <body {...bodyAttributes}>
        {children}
        {bodyNodes}
      </body>
    </html>
  );
}
