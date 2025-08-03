import { Component, OnInit } from '@angular/core';
import { AccountData, mockData, mockData2 } from '../interfaces/account-data';
import { SharedUcidService } from '../services/shared.ucid.service';
import { ApiService } from '../services/client-profile-index';

@Component({
  selector: 'app-user-merge',
  templateUrl: './user-merge.component.html',
  styleUrls: ['./user-merge.component.scss']
})
export class UserMergeComponent {
  data: any;
  searchedUser: AccountData;
  searchedUser2: AccountData | null;
  dontShowMergeUcid = true;
  apiService: ApiService;

  sharedService: SharedUcidService;
  constructor(_sharedService: SharedUcidService, private _apiService: ApiService){
    this.searchedUser = mockData;
    this.searchedUser2 = null;
    this.sharedService = _sharedService
    this.apiService = _apiService
  }

  ngOnInit() {
    this.sharedService.ucid$.subscribe(ucid => {
      this.dontShowMergeUcid = false;
      this.populateData();
      console.log('Received UCID:', ucid);
    });
    this.apiService.getData().subscribe((data) => {
      this.data = data;
    });
  }

  populateData() {
    this.searchedUser2 = mockData2;
  }
  
  onClickRetainAccount1(ucid: string | null | undefined) {
    if(this.searchedUser2 && this.searchedUser2.ucid === ucid)
    {
      if (this.searchedUser2.transactions && this.searchedUser2.transactions.length > 0)
      {
        for(let transaction of this.searchedUser2?.transactions)
        {
            this.searchedUser.transactions?.push(transaction);
        }
      }
    }
    this.searchedUser2 = null;
    this.dontShowMergeUcid = true;
}

onClickRetainAccount2(ucid: string | null) {
  if(this.searchedUser && this.searchedUser.ucid === ucid)
    {
      if (this.searchedUser.transactions && this.searchedUser.transactions.length > 0)
      {
        if(this.searchedUser2 != null && this.searchedUser2.transactions != undefined && this.searchedUser2.transactions?.length > 0)
        {
          for(let transaction of this.searchedUser2?.transactions)
          {
              this.searchedUser.transactions?.push(transaction);
          }
        }
      }
    }
    if(this.searchedUser2)
    {
      this.searchedUser.ucid = this.searchedUser2.ucid;
      this.searchedUser.ssn = this.searchedUser2.ssn;
    }
    this.searchedUser2 = null;
    this.dontShowMergeUcid = true;
}

}

