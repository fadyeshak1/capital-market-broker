import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';

interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type?: 'text' | 'quick-reply' | 'card';
  quickReplies?: string[];
}

@Component({
  selector: 'app-chatbot',
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.scss']
})
export class ChatbotComponent implements OnInit {
  messages: ChatMessage[] = [];
  messageInput = new FormControl('');
  isOpen = false;
  isLoading = false;

  // Predefined responses for different topics
  private responses = {
    greeting: [
      "Hello! I'm your Capital Market Broker assistant. How can I help you today?",
      "Welcome! I'm here to help you with trading, market information, and account support."
    ],
    registration: [
      "To register, you'll need to provide personal information, upload ID documents, and complete KYC verification. Would you like me to guide you through the process?",
      "Registration involves: 1) Personal details, 2) ID verification, 3) Account type selection, 4) KYC completion. Shall I explain each step?"
    ],
    login: [
      "Having trouble logging in? I can help with password reset, account recovery, or 2FA issues. What specific problem are you facing?",
      "For login issues, we can: reset your password, unlock your account, or help with 2FA setup. What do you need?"
    ],
    trading: [
      "Trading involves buying and selling securities. We support market orders, limit orders, and stop-loss orders. What type of trading are you interested in?",
      "Our platform offers various order types and real-time market data. Would you like to learn about specific order types or trading strategies?"
    ],
    market: [
      "I can provide real-time market data, stock prices, and market analysis. What specific information are you looking for?",
      "Our market data includes live prices, charts, and market indicators. Which market or stock would you like to explore?"
    ],
    portfolio: [
      "Your portfolio shows your current holdings, P&L, and trading history. Would you like to view your portfolio or get specific information?",
      "I can help you check your portfolio balance, recent trades, or performance metrics. What would you like to see?"
    ],
    education: [
      "We offer comprehensive educational resources for beginners and advanced traders. What would you like to learn about?",
      "Our education section covers: market basics, trading strategies, risk management, and advanced concepts. Which topic interests you?"
    ],
    support: [
      "I can help with technical issues, account problems, or connect you to human support. What type of support do you need?",
      "For immediate assistance, you can: chat with me, call our support line, or create a support ticket. How can I help?"
    ],
    funding: [
      "We support various funding methods: bank transfers, credit cards, and digital wallets. What funding method would you prefer?",
      "Deposits are typically processed within 1-3 business days. Withdrawals take 2-5 business days. Would you like to know more about specific methods?"
    ],
    default: [
      "I'm not sure I understood. Could you please rephrase your question or choose from the quick options below?",
      "I'm here to help with registration, login, trading, market data, portfolio, education, support, or funding. What would you like to know?"
    ]
  };

  private quickReplies = [
    "Registration Help",
    "Login Issues", 
    "Trading Support",
    "Market Data",
    "Portfolio Info",
    "Education",
    "Support Request",
    "Funding & Withdrawals"
  ];

  ngOnInit() {
    this.addBotMessage("Hello! I'm your Capital Market Broker assistant. How can I help you today?", this.quickReplies);
  }

  toggleChat() {
    this.isOpen = !this.isOpen;
  }

  sendMessage() {
    const text = this.messageInput.value?.trim();
    if (!text) return;

    this.addUserMessage(text);
    this.messageInput.setValue('');
    this.processUserMessage(text);
  }

  sendQuickReply(reply: string) {
    this.addUserMessage(reply);
    this.processUserMessage(reply);
  }

  private addUserMessage(text: string) {
    this.messages.push({
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: new Date()
    });
  }

  private addBotMessage(text: string, quickReplies?: string[]) {
    this.messages.push({
      id: Date.now().toString(),
      text,
      sender: 'bot',
      timestamp: new Date(),
      quickReplies
    });
  }

  private async processUserMessage(message: string) {
    this.isLoading = true;
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const lowerMessage = message.toLowerCase();
    let response: string;
    let quickReplies: string[] | undefined;

    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      response = this.getRandomResponse('greeting');
      quickReplies = this.quickReplies;
    } else if (lowerMessage.includes('register') || lowerMessage.includes('sign up')) {
      response = this.getRandomResponse('registration');
    } else if (lowerMessage.includes('login') || lowerMessage.includes('sign in') || lowerMessage.includes('password')) {
      response = this.getRandomResponse('login');
    } else if (lowerMessage.includes('trade') || lowerMessage.includes('buy') || lowerMessage.includes('sell')) {
      response = this.getRandomResponse('trading');
    } else if (lowerMessage.includes('market') || lowerMessage.includes('price') || lowerMessage.includes('stock')) {
      response = this.getRandomResponse('market');
    } else if (lowerMessage.includes('portfolio') || lowerMessage.includes('balance') || lowerMessage.includes('holdings')) {
      response = this.getRandomResponse('portfolio');
    } else if (lowerMessage.includes('learn') || lowerMessage.includes('education') || lowerMessage.includes('tutorial')) {
      response = this.getRandomResponse('education');
    } else if (lowerMessage.includes('help') || lowerMessage.includes('support') || lowerMessage.includes('issue')) {
      response = this.getRandomResponse('support');
    } else if (lowerMessage.includes('fund') || lowerMessage.includes('deposit') || lowerMessage.includes('withdraw')) {
      response = this.getRandomResponse('funding');
    } else {
      response = this.getRandomResponse('default');
      quickReplies = this.quickReplies;
    }

    this.addBotMessage(response, quickReplies);
    this.isLoading = false;
  }

  private getRandomResponse(category: keyof typeof this.responses): string {
    const categoryResponses = this.responses[category];
    return categoryResponses[Math.floor(Math.random() * categoryResponses.length)];
  }
} 