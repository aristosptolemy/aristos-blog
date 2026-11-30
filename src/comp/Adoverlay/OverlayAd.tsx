import Script from 'next/script';

export default function OverlayAd() {
  return (
    <>
      <Script
        id="admax-overlay"
        strategy="afterInteractive"
      >
        {`
          (window.admaxads = window.admaxads || []).push({
            admax_id: "f7aba89fa8efce3f6ef9277357ac57db",
            type: "overlay"
          });
        `}
      </Script>

      <Script
        id="admax-script"
        src="https://adm.shinobi.jp/st/t.js"
        strategy="afterInteractive"
        charSet="utf-8"
        async
      />
    </>
  );
}