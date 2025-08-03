import { Component } from '@angular/core';

@Component({
  selector: 'app-tax-tips',
  templateUrl: './tax-tips.component.html',
  styleUrls: ['./tax-tips.component.scss']
})
export class TaxTipsComponent {
  messages = [
    { sender: 'bot', text: 'Hi! How can I help you today?' }
  ];

  showChat: boolean = false;
  newMessage = '';

  showChatWindow(){
    this.showChat = !this.showChat;
  }

  sendMessage() {
    if (!this.newMessage.trim()) return;

    this.messages.push({ sender: 'user', text: this.newMessage });
    
    // Simulate bot response
    setTimeout(() => {
      this.messages.push({ sender: 'bot', text: 'Thanks for your message!' });
    }, 1000);

    this.newMessage = '';
  }
}
