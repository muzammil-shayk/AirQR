// Pages Router on purpose: app/layout.tsx (analytics, fonts, SEO) does not wrap this page.
// The data in the hash is secret: keep it out of requests, logs, storage and the title.
import Head from 'next/head';
import { useEffect, useState } from 'react';
import { renderEmbed, type EmbedQr } from '@/lib/qr-svg';

export default function Embed() {
  const [qr, setQr] = useState<EmbedQr>();

  useEffect(() => {
    let latest = 0;
    const draw = () => {
      const id = ++latest;
      renderEmbed(location.hash).then((result) => {
        if (id === latest) setQr(result);
      });
    };
    draw();
    window.addEventListener('hashchange', draw);
    return () => window.removeEventListener('hashchange', draw);
  }, []);

  return (
    <>
      <Head>
        <title>AirQR</title>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <style>{`
          html, body, #__next { margin: 0; height: 100%; overflow: hidden; }
          img { display: block; width: 100%; height: 100%; object-fit: contain; }
          p { margin: 0; padding: 8px; font: 14px system-ui, sans-serif; text-align: center; color: #000; background: #fff; }
        `}</style>
      </Head>
      {qr?.svg && (
        // An <img> never runs script inside the SVG.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`data:image/svg+xml,${encodeURIComponent(qr.svg)}`} alt="QR code" style={{ background: qr.bg }} />
      )}
      {qr?.error && <p role="status">{qr.error}</p>}
    </>
  );
}
