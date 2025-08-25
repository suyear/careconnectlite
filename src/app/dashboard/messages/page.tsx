'use client'

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Paperclip, Search, Send, Smile } from "lucide-react";

const conversations = [
  { name: "John Doe", lastMessage: "Thank you, doctor!", time: "10:42 AM", unread: 0, avatar: "https://placehold.co/40x40.png", hint: "patient portrait" },
  { name: "Jane Smith", lastMessage: "I'll schedule the test for next week.", time: "Yesterday", unread: 2, avatar: "https://placehold.co/40x40.png", hint: "patient portrait" },
  { name: "Peter Jones", lastMessage: "Is this medication safe?", time: "3 days ago", unread: 0, avatar: "https://placehold.co/40x40.png", hint: "patient portrait" },
  { name: "Sales Assistant Alex", lastMessage: "Here are the materials from the visit.", time: "4 days ago", unread: 0, avatar: "https://placehold.co/40x40.png", hint: "sales assistant portrait" },
];

const messages = [
  { sender: "Jane Smith", text: "Good morning, doctor. I have a question about my new prescription.", time: "9:15 AM", fromMe: false },
  { sender: "Me", text: "Good morning, Jane. Of course, what's on your mind?", time: "9:16 AM", fromMe: true },
  { sender: "Jane Smith", text: "I've been feeling a bit dizzy since I started taking it. Is that a common side effect?", time: "9:18 AM", fromMe: false },
  { sender: "Me", text: "Dizziness can be a side effect, though it's usually mild and temporary. How severe is it?", time: "9:20 AM", fromMe: true },
  { sender: "Me", text: "Also, make sure you are taking it with food as we discussed.", time: "9:20 AM", fromMe: true },
  { sender: "Jane Smith", text: "It's not too bad, just a little unsteady. I have been taking it with meals. I'll monitor it for another day or two.", time: "9:25 AM", fromMe: false },
  { sender: "Me", text: "Sounds like a good plan. If it gets worse or doesn't improve in a couple of days, let me know, and we can explore other options.", time: "9:26 AM", fromMe: true },
  { sender: "Jane Smith", text: "Thank you for the advice, doctor. I feel much better knowing that.", time: "9:30 AM", fromMe: false },
  { sender: "Me", text: "You're welcome. Take care.", time: "9:31 AM", fromMe: true },
   { sender: "Jane Smith", text: "I'll schedule the test for next week.", time: "Yesterday", fromMe: false },
];

export default function MessagesPage() {
  return (
    <div className="h-[calc(100vh-112px)] grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-0 border rounded-lg overflow-hidden bg-card shadow-lg">
      <div className="md:col-span-1 lg:col-span-1 flex flex-col border-r">
        <div className="p-4 border-b">
            <h2 className="text-xl font-semibold">Conversations</h2>
            <div className="relative mt-4">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search..." className="pl-8" />
            </div>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-2">
            {conversations.map((convo, i) => (
              <button key={i} className={`flex items-center gap-3 p-3 rounded-lg w-full text-left transition-colors ${i === 1 ? 'bg-primary/10' : 'hover:bg-muted'}`}>
                <Avatar>
                  <AvatarImage src={convo.avatar} data-ai-hint={convo.hint} />
                  <AvatarFallback>{convo.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 overflow-hidden">
                  <p className="font-semibold truncate">{convo.name}</p>
                  <p className="text-sm text-muted-foreground truncate">{convo.lastMessage}</p>
                </div>
                <div className="text-xs text-muted-foreground text-right space-y-1">
                  <p>{convo.time}</p>
                  {convo.unread > 0 && <span className="bg-primary text-primary-foreground text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">{convo.unread}</span>}
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      </div>

      <div className="md:col-span-2 lg:col-span-3 flex flex-col h-full">
        <div className="p-4 border-b flex items-center gap-4">
          <Avatar>
            <AvatarImage src={conversations[1].avatar} data-ai-hint={conversations[1].hint} />
            <AvatarFallback>{conversations[1].name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">{conversations[1].name}</p>
            <p className="text-sm text-muted-foreground">Active now</p>
          </div>
        </div>

        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex items-end gap-2 ${msg.fromMe ? 'justify-end' : 'justify-start'}`}>
                {!msg.fromMe && <Avatar className="h-8 w-8"><AvatarImage src={conversations[1].avatar} data-ai-hint={conversations[1].hint}/><AvatarFallback>{conversations[1].name.charAt(0)}</AvatarFallback></Avatar>}
                <div className={`rounded-2xl p-3 max-w-xs lg:max-w-md ${msg.fromMe ? 'bg-primary text-primary-foreground rounded-br-none' : 'bg-muted rounded-bl-none'}`}>
                  <p>{msg.text}</p>
                  <p className={`text-xs mt-1 ${msg.fromMe ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>{msg.time}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        <div className="p-4 border-t bg-background rounded-b-lg">
          <div className="relative">
            <Input placeholder="Type a message..." className="pr-24 h-12" />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                <Button variant="ghost" size="icon"><Smile className="h-5 w-5" /></Button>
                <Button variant="ghost" size="icon"><Paperclip className="h-5 w-5" /></Button>
                <Button size="icon"><Send className="h-5 w-5" /></Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
