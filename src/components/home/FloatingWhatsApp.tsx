
"use client";

export function FloatingWhatsApp() {
  const phoneNumber = "919678343296";
  const message = encodeURIComponent(
    "Hello MONARK, I would like to know more about your services."
  );

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with MONARK on WhatsApp"
      title="Chat with MONARK on WhatsApp"
      className="fixed bottom-6 right-6 z-[100] flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#25D366] shadow-[0_8px_25px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-110"
    >
      <svg
        viewBox="0 0 32 32"
        width="31"
        height="31"
        fill="white"
        aria-hidden="true"
      >
        <path d="M16.02 3C8.86 3 3.04 8.8 3.04 15.94c0 2.28.6 4.5 1.74 6.45L3 29l6.79-1.77a13.04 13.04 0 0 0 6.23 1.58h.01C23.17 28.81 29 23 29 15.86A12.86 12.86 0 0 0 16.02 3Zm.01 23.6h-.01a10.8 10.8 0 0 1-5.5-1.51l-.4-.24-4.03 1.05 1.07-3.92-.26-.41a10.65 10.65 0 0 1-1.64-5.63c0-5.92 4.83-10.74 10.78-10.74 2.88 0 5.58 1.12 7.62 3.15a10.65 10.65 0 0 1 3.16 7.58c0 5.92-4.84 10.74-10.79 10.74Zm5.9-8.05c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.52-.16-.74.16-.22.32-.84 1.05-1.03 1.26-.19.22-.38.24-.7.08-.33-.16-1.37-.5-2.6-1.58-.96-.85-1.6-1.9-1.79-2.22-.19-.32-.02-.5.14-.66.15-.14.33-.38.49-.57.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.73-1.74-1-2.38-.27-.62-.54-.54-.73-.55h-.62c-.22 0-.57.08-.87.4-.3.32-1.14 1.1-1.14 2.67s1.17 3.1 1.33 3.31c.16.22 2.3 3.51 5.57 4.92.78.34 1.39.55 1.86.7.78.24 1.49.2 2.05.12.63-.1 1.9-.78 2.17-1.53.27-.76.27-1.4.19-1.53-.08-.14-.3-.22-.62-.38Z" />
      </svg>
    </a>
  );
}
