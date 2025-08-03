import { BrowserModule } from '@angular/platform-browser'
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core'
import { defineCustomElements, applyPolyfills } from '@bds/bds-core/loader'
import { AppRoutingModule } from './app-routing.module'
import { AppComponent } from './app.component'
import { BdsNgModule } from '@bds/bds-ng'
import { FormsModule } from '@angular/forms';
import { UserMergeComponent } from './user-merge/user-merge.component';
import { SimilarAccountListComponent } from './similar-account-list/similar-account-list.component'
import { SharedUcidService } from './services/shared.ucid.service'
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http'
import { ApiService, AuthInterceptor } from './services/client-profile-index';
import { MyBlockComponent } from './myblock/myblock.component';
import { CommonModule } from '@angular/common';
import { ChatComponent } from './chat/chat.component';
import { TaxTipsComponent } from './tax-tips/tax-tips.component';




@NgModule({
  declarations: [
    AppComponent,
    UserMergeComponent,
    SimilarAccountListComponent,
    MyBlockComponent,
    ChatComponent,
    TaxTipsComponent
  ],
  imports: [BrowserModule, AppRoutingModule, BdsNgModule, FormsModule, HttpClientModule, CommonModule],
  providers: [{ provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },SharedUcidService, ApiService],
  bootstrap: [AppComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppModule { 
  constructor() {
    applyPolyfills().then(() => {
      defineCustomElements(window)
    })
  }
}
