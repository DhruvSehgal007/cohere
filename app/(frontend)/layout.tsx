import { FaWhatsapp } from "react-icons/fa";

const enquiry =
  "Hello, I would like to connect with Cohere Consultants regarding an enquiry. Kindly assist.";

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  const number = (process.env.WHATSAPP_NUMBER ?? "918904447004").replace(/\D/g, "");

  return (
    <>
      {children}
      {number && (
        <a
          href={`https://wa.me/${number}?text=${encodeURIComponent(enquiry)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Cohere Consultants on WhatsApp"
          className="whatsapp-float fixed bottom-4 right-4 z-40 grid size-13 place-items-center rounded-full bg-[#128C47] text-white shadow-lg transition-colors hover:bg-[#096936] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-800 sm:bottom-6 sm:right-6 sm:size-14"
        >
          <FaWhatsapp size={32} aria-hidden="true" />
        </a>
      )}
    </>
  );
}
