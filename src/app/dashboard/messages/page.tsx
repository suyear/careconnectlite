'use client'

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Paperclip, Search, Send, Smile } from "lucide-react";

const conversations = [
  { name: "张三", lastMessage: "谢谢您，医生！", time: "上午10:42", unread: 0, avatar: "https://placehold.co/40x40.png", hint: "patient portrait" },
  { name: "李四", lastMessage: "我下周会安排检查。", time: "昨天", unread: 2, avatar: "https://placehold.co/40x40.png", hint: "patient portrait" },
  { name: "王五", lastMessage: "这个药安全吗？", time: "3天前", unread: 0, avatar: "https://placehold.co/40x40.png", hint: "patient portrait" },
  { name: "销售助理小张", lastMessage: "这是访问的材料。", time: "4天前", unread: 0, avatar: "https://placehold.co/40x40.png", hint: "sales assistant portrait" },
];

const messages = [
  { sender: "李四", text: "医生，早上好。我有一个关于新处方的问题。", time: "上午9:15", fromMe: false },
  { sender: "我", text: "早上好，李四。当然，有什么问题吗？", time: "上午9:16", fromMe: true },
  { sender: "李四", text: "我开始服用后感觉有点头晕。这是常见的副作用吗？", time: "上午9:18", fromMe: false },
  { sender: "我", text: "头晕可能是一种副作用，但通常是轻微和暂时的。有多严重？", time: "上午9:20", fromMe: true },
  { sender: "我", text: "另外，请确保像我们讨论的那样随餐服用。", time: "上午9:20", fromMe: true },
  { sender: "李四", text: "不是很严重，只是有点不稳。我一直随餐服用。我会再观察一两天。", time: "上午9:25", fromMe: false },
  { sender: "我", text: "听起来是个好计划。如果情况恶化或几天内没有改善，请告诉我，我们可以探讨其他选择。", time: "上午9:26", fromMe: true },
  { sender: "李四", text: "谢谢您的建议，医生。知道这些我感觉好多了。", time: "上午9:30", fromMe: false },
  { sender: "我", text: "不客气。保重。", time: "上午9:31", fromMe: true },
  { sender: "李四", text: "我下周会安排检查。", time: "昨天", fromMe: false },
];

export default function MessagesPage() {
  return (
    <div className="h-[calc(100vh-112px)] grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-0 border rounded-lg overflow-hidden bg-card shadow-lg">
      <div className="md:col-span-1 lg:col-span-1 flex flex-col border-r">
        <div className="p-4 border-b">
            <h2 className="text-xl font-semibold">对话</h2>
            <div className="relative mt-4">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="搜索..." className="pl-8" />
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
            <p className="text-sm text-muted-foreground">在线</p>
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
            <Input placeholder="输入消息..." className="pr-24 h-12" />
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
