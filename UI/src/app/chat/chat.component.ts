
import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.scss']
})
export class ChatComponent {
  messages = [
    { sender: 'bot', text: 'Hi! How can I help you today?' }
  ];

  showChat: boolean = false;
  newMessage = '';
  isTyping: boolean = false; 

  showChatWindow(){
    this.showChat = !this.showChat;
  }
  apiUrl: string = 'http://localhost:5213/api/save/inquiries'; // Define the apiUrl property

  constructor(private http: HttpClient) {}

  sendData(payload: any): Observable<any> {
    return this.http.post(this.apiUrl, payload);
  }

  sendMessage() {
    if (!this.newMessage.trim()) return;

    this.messages.push({ sender: 'user', text: this.newMessage });
  
    
    const data = {message: this.newMessage};

        
      this.http.post(this.apiUrl, data).subscribe(
              (response: any) => { // Explicitly define the type of response
                this.messages.push({ sender: 'bot', text: response.answer });
              },
              (error: any) => { // Explicitly define the type of error
                this.messages.push({ sender: 'bot', text: "error" });
              }
            );
  
    this.newMessage = '';
  }
  


 } 
