import Chatbot from '@/components/chat/chatbot';

export default function ChatPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 flex h-[calc(100vh-8rem)] flex-col">
       <section className="text-center mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary-foreground tracking-tighter mb-4">
          Tutor Chat
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Your personal AI tutor. Ask me anything about your chosen subject.
        </p>
      </section>
      <Chatbot />
    </div>
  );
}
