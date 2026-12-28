import { MessageCircle } from 'lucide-react';
import { BRAND } from '../data/site';

export function WhatsAppFloat() {
  return (
    <a
      href={BRAND.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Madhu Kunj on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-[#1F9D55] text-white shadow-[0_10px_24px_-8px_rgba(1,30,80,0.45)] transition-transform duration-150 hover:scale-105 hover:bg-[#198346] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#011E50]"
    >
      <MessageCircle className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
    </a>
  );
}
