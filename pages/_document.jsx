import { Head, Html, Main, NextScript } from 'next/document'

// sketchy sync script that tries to copy the user's theme from the main site to the docs site automatically
const THEME_SYNC_SCRIPT = `(function(){try{
var s=localStorage,m=s.getItem('theme');
if(m===null){var c=document.cookie.match(/(?:^|; )theme=([^;]*)/);m=c?decodeURIComponent(c[1]):null}
var t={dark:'dark',gray:'dark',light:'light',auto:'system'}[m];
if(t&&(s.getItem('docs-theme')===null||s.getItem('docs-theme-source')!==m)){s.setItem('docs-theme',t);s.setItem('docs-theme-source',m)}
}catch(e){}})()`

export default function Document() {
  return (
    <Html lang='en'>
      <Head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SYNC_SCRIPT }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
