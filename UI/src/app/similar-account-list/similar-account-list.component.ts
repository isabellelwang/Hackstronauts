import { Component, Input, OnInit } from '@angular/core';
import { UserData } from '../interfaces/userdata-interface';
import { GetSimilarAccountList } from '../services/get-similar-account-list';
import { SharedUcidService } from '../services/shared.ucid.service';

@Component({
  selector: 'app-similar-account-list',
  templateUrl: './similar-account-list.component.html',
  styleUrls: ['./similar-account-list.component.scss']
})

export class SimilarAccountListComponent implements OnInit {
  @Input() useruid!: string
  users!: UserData[];

  constructor(private sharedUcidService: SharedUcidService) {}

  ngOnInit() {
    const data = GetSimilarAccountList(this.useruid);
    this.users = data as UserData[];
  }

  onButtonClick(ucid: number) {
    this.sharedUcidService.sendUcid(ucid);
    console.log("button Click")
    this.sharedUcidService.displayHtml = true;
    //this.event.publish('someEvent', {name: 'a name'})
  }
}
