'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Inter } from 'next/font/google';
import { initGA, initYM, sendPageView, GA_MEASUREMENT_ID, YM_COUNTER_ID } from '@/lib/analytics';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Toast from '@/components/Toast';
import './globals.css';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
});

export default function RootLayout({
                                     children,
                                   }: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  useEffect(() => {
    //initSentry();

    //const handleError = (event: ErrorEvent) => {
      //captureError(event.error || event.message, {
        //filename: event.filename,
        //lineno: event.lineno,
        //colno: event.colno,
        //url: window.location.href,
      //});
    //};

    //const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      //captureError(event.reason || 'Unhandled Promise Rejection', {
        //url: window.location.href,
      //});
   // };

    //window.addEventListener('error', handleError);
    //window.addEventListener('unhandledrejection', handleUnhandledRejection);

    if (GA_MEASUREMENT_ID) initGA();
    if (YM_COUNTER_ID) initYM();

    //return () => {
      //window.removeEventListener('error', handleError);
      //window.removeEventListener('unhandledrejection', handleUnhandledRejection);
    //};
  }, []);

  useEffect(() => {
    if (pathname && GA_MEASUREMENT_ID) {
      sendPageView(pathname);
    }
  }, [pathname]);

  return (
    <html lang="ru" className={inter.className}>
    <head>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Чертежи мебели с 3D-визуализацией | МебельПроект</title>
      <meta
        name="description"
        content="Готовые чертежи комодов, столов и тумб с 3D-моделями. Скачивайте PDF и собирайте мебель своими руками."
      />
      <link rel="icon" href="/favicon.ico" sizes="any" />

      {GA_MEASUREMENT_ID && (
        <>
          <script
            async
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          />
          <script
            dangerouslySetInnerHTML={{
              __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_MEASUREMENT_ID}', {
                    page_path: window.location.pathname,
                    send_page_view: true,
                  });
                `,
            }}
          />
        </>
      )}

      {YM_COUNTER_ID && (
        <script
          dangerouslySetInnerHTML={{
            __html: `
                (function(m,e,t,r,i,k,a){
                  m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
                  m[i].l=1*new Date();
                  for (var j = 0; j < document.scripts.length; j++) {
                    if (document.scripts[j].src === r) { return; }
                  }
                  k=e.createElement(t),a=e.getElementsByTagName(t)[0],
                  k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
                })
                (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");

                ym(${YM_COUNTER_ID}, "init", {
                  clickmap: true,
                  trackLinks: true,
                  accurateTrackBounce: true,
                  webvisor: true
                });
              `,
          }}
        />
      )}
    </head>
    <body>
    <div className="container">
      <Header />
      {children}
      <Footer />
    </div>
    <Toast />
    </body>
    </html>
  );
}