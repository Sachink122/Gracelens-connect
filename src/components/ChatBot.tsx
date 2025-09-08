import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hi! I'm here to help with your wedding photography questions. Ask me about packages, availability, or booking process!",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [webhookUrl, setWebhookUrl] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const { toast } = useToast();

  const quickQuestions = [
    "What packages do you offer?",
    "Are you available on my date?",
    "What's included in coverage?",
    "Can you travel for weddings?"
  ];

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Send to n8n if webhook is configured
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          mode: "no-cors",
          body: JSON.stringify({
            type: "chatbot_message",
            timestamp: new Date().toISOString(),
            message: text,
            source: "GraceLens Wedding Portfolio Chatbot"
          }),
        });
      } catch (error) {
        console.error("Webhook error:", error);
      }
    }

    // Simulate bot response (replace with actual n8n response handling)
    setTimeout(() => {
      const botResponse = getBotResponse(text);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const getBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    if (message.includes("package") || message.includes("price")) {
      return "We offer 3 main packages:\n\n• Essentials (6 hrs) - ₹35,000\n• Signature (Full day) - ₹85,000\n• Destination (Custom pricing)\n\nWould you like details about any specific package?";
    }
    
    if (message.includes("available") || message.includes("date")) {
      return "I'd be happy to check availability for you! Please share your wedding date and I'll let you know. We're typically booked 2-6 months in advance.";
    }
    
    if (message.includes("include") || message.includes("coverage")) {
      return "Our coverage includes:\n\n• Professional photography throughout your event\n• High-resolution edited photos\n• Online gallery for sharing\n• Multiple photographers for full coverage\n\nSpecific inclusions vary by package. What would you like to know more about?";
    }
    
    if (message.includes("travel") || message.includes("destination")) {
      return "Yes! We love destination weddings and travel worldwide. We've covered weddings in India, UAE, and the UK. Travel and accommodation costs are additional to the photography package.";
    }
    
    if (message.includes("book") || message.includes("contact")) {
      return "To book or get more details:\n\n📧 pankajguwalani0@gmail.com\n📞 +91 89835 83558\n\nYou can also use the contact form below. We'll schedule a consultation call to discuss your vision!";
    }
    
    return "Thanks for your question! For detailed information about our services, packages, or to schedule a consultation, please contact us at pankajguwalani0@gmail.com or +91 89835 83558. We'd love to hear about your special day!";
  };

  const handleQuickQuestion = (question: string) => {
    sendMessage(question);
  };

  return (
    <>
      {/* Chat Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        size="icon"
      >
        {isOpen ? "✕" : "💬"}
      </Button>

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-24 right-6 w-80 h-96 z-40 glass-card flex flex-col">
          <div className="p-4 border-b border-border">
            <h3 className="font-semibold text-accent">GraceLens Chat Assistant</h3>
            <p className="text-xs text-muted-foreground">Ask about our wedding photography services</p>
            
            {/* Webhook Configuration */}
            <Input
              placeholder="n8n webhook URL (optional)"
              value={webhookUrl}
              onChange={(e) => setWebhookUrl(e.target.value)}
              className="mt-2 text-xs h-8"
            />
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg text-sm ${
                    message.isUser
                      ? 'bg-accent text-accent-foreground'
                      : 'bg-card border border-border text-card-foreground'
                  }`}
                >
                  <div className="whitespace-pre-line">{message.text}</div>
                  <div className={`text-xs mt-1 opacity-70 ${
                    message.isUser ? 'text-accent-foreground/70' : 'text-muted-foreground'
                  }`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-card border border-border p-3 rounded-lg text-sm">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse delay-75"></div>
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse delay-150"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick Questions */}
          {messages.length === 1 && (
            <div className="p-2 border-t border-border">
              <div className="text-xs text-muted-foreground mb-2">Quick questions:</div>
              <div className="grid grid-cols-1 gap-1">
                {quickQuestions.map((question, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    size="sm"
                    className="text-xs h-auto p-2 justify-start text-left"
                    onClick={() => handleQuickQuestion(question)}
                  >
                    {question}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about packages, availability..."
                className="text-sm"
                onKeyPress={(e) => e.key === 'Enter' && sendMessage(inputValue)}
              />
              <Button
                size="sm"
                onClick={() => sendMessage(inputValue)}
                disabled={!inputValue.trim() || isTyping}
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                Send
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  );
};

export default ChatBot;