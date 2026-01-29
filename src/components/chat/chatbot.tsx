'use client';

import { useState, useRef, useEffect, FormEvent } from 'react';
import { Bot, Loader2, Send, User } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { chatWithSubject } from '@/ai/flows/subject-chat-flow';
import { cn } from '@/lib/utils';

interface Message {
    role: 'user' | 'bot';
    text: string;
}

export default function Chatbot() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [subject, setSubject] = useState<string | undefined>(undefined);
    const viewportRef = useRef<HTMLDivElement>(null);

    // Ask for subject on initial load
    useEffect(() => {
        setMessages([{ role: 'bot', text: 'Which subject do you want to chat with me?' }]);
    }, []);

    useEffect(() => {
        if(viewportRef.current) {
            viewportRef.current.scrollTo({ top: viewportRef.current.scrollHeight, behavior: 'smooth' });
        }
    }, [messages]);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: Message = { role: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        const currentInput = input;
        setInput('');
        setIsLoading(true);

        const history = messages.map(msg => ({
            role: msg.role,
            text: msg.text,
        }));
        
        try {
            const result = await chatWithSubject({
                message: currentInput,
                subject: subject,
                history,
            });

            const botMessage: Message = { role: 'bot', text: result.reply };
            setMessages(prev => [...prev, botMessage]);
            setSubject(result.subject); // This will either set the subject or clear it
        } catch (error) {
            console.error("Chatbot error:", error);
            const errorMessage: Message = { role: 'bot', text: 'Sorry, I encountered an error. Please try again.' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <Card className="flex flex-col flex-1">
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <Bot /> 
                    <span>{subject ? `Chatting about: ${subject}` : 'AI Tutor'}</span>
                </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-hidden p-0">
                <ScrollArea className="h-full" viewportRef={viewportRef}>
                    <div className="space-y-6 p-6">
                        {messages.map((message, index) => (
                            <div
                                key={index}
                                className={cn(
                                    'flex items-start gap-4',
                                    message.role === 'user' ? 'justify-end' : ''
                                )}
                            >
                                {message.role === 'bot' && (
                                    <Avatar className="w-8 h-8 border">
                                        <AvatarFallback><Bot size={16} /></AvatarFallback>
                                    </Avatar>
                                )}
                                <div
                                    className={cn(
                                        'max-w-md rounded-lg px-4 py-3 text-sm',
                                        message.role === 'user'
                                            ? 'bg-primary text-primary-foreground'
                                            : 'bg-muted'
                                    )}
                                >
                                    <p className="whitespace-pre-wrap">{message.text}</p>
                                </div>
                                {message.role === 'user' && (
                                     <Avatar className="w-8 h-8 border">
                                        <AvatarFallback><User size={16} /></AvatarFallback>
                                    </Avatar>
                                )}
                            </div>
                        ))}
                         {isLoading && messages[messages.length-1]?.role === 'user' && (
                            <div className="flex items-start gap-4">
                                <Avatar className="w-8 h-8 border">
                                    <AvatarFallback><Bot size={16} /></AvatarFallback>
                                </Avatar>
                                <div className="max-w-md rounded-lg px-4 py-3 bg-muted flex items-center">
                                    <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                                </div>
                            </div>
                        )}
                    </div>
                </ScrollArea>
            </CardContent>
            <CardFooter className="pt-6">
                 <form onSubmit={handleSubmit} className="flex w-full items-center space-x-2">
                    <Input
                        type="text"
                        placeholder={subject ? `Ask about ${subject}...` : "Tell me a subject..."}
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        disabled={isLoading}
                        autoFocus
                    />
                    <Button type="submit" disabled={isLoading || !input.trim()}>
                        {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                        <span className="sr-only">Send</span>
                    </Button>
                </form>
            </CardFooter>
        </Card>
    );
}
