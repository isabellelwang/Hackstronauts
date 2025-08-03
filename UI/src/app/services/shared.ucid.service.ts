import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SharedUcidService {
  private ucidSource = new Subject<number>();
  ucid$ = this.ucidSource.asObservable();
  displayHtml = false;
  sendUcid(ucid: number) {
    this.ucidSource.next(ucid);
  }
}


