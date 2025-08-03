import { Injectable } from '@angular/core';
import { HttpClient, HttpEvent, HttpHandler, HttpInterceptor, HttpParams, HttpRequest } from '@angular/common/http';
import { Observable,throwError } from 'rxjs';



@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  private token: string = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsIng1dCI6IktRMnRBY3JFN2xCYVZWR0JtYzVGb2JnZEpvNCIsImtpZCI6IktRMnRBY3JFN2xCYVZWR0JtYzVGb2JnZEpvNCJ9.eyJhdWQiOiJodHRwczovL21hbmFnZW1lbnQuYXp1cmUuY29tIiwiaXNzIjoiaHR0cHM6Ly9zdHMud2luZG93cy5uZXQvM2VjNGVkYTEtYTVkMS00MzNkLTkwZGEtOGRjNzkxMjgzZDk1LyIsImlhdCI6MTcyNDc5NDczOCwibmJmIjoxNzI0Nzk0NzM4LCJleHAiOjE3MjQ3OTg2MzgsImFpbyI6IkUyZGdZSkM0Si9JOTVtaktnN2pJeGFLTHp2c3VBQUE9IiwiYXBwaWQiOiI5YWFmMzU0Ny02ODYzLTQ0N2QtOGZlNC0yYjA1NzQ5YjAxNzQiLCJhcHBpZGFjciI6IjEiLCJncm91cHMiOlsiOTQxOTlmMzAtNDg4Mi00ZGNmLTgwNzItYTk2NDQyNzY5NTFkIiwiZDI1NjUzYjUtMTc4NC00MTMxLTg1NzUtOGQ4MzE4OWU2NDI4IiwiMTk3ZWUyY2MtZThkOC00ODIxLTlhNGItYTFmYzE5Y2Y2ZGMyIl0sImlkcCI6Imh0dHBzOi8vc3RzLndpbmRvd3MubmV0LzNlYzRlZGExLWE1ZDEtNDMzZC05MGRhLThkYzc5MTI4M2Q5NS8iLCJpZHR5cCI6ImFwcCIsIm9pZCI6IjdhY2ZiMzE2LWIxZjItNGJiOC1hODM2LTNiYzA2N2I0MjAxMiIsInJoIjoiMC5BUklBb2UzRVB0R2xQVU9RMm8zSGtTZzlsVVpJZjNrQXV0ZFB1a1Bhd2ZqMk1CTVNBQUEuIiwic3ViIjoiN2FjZmIzMTYtYjFmMi00YmI4LWE4MzYtM2JjMDY3YjQyMDEyIiwidGlkIjoiM2VjNGVkYTEtYTVkMS00MzNkLTkwZGEtOGRjNzkxMjgzZDk1IiwidXRpIjoicDlTcDZjU3ZlazZKRTl6ZEVWYmtBQSIsInZlciI6IjEuMCIsInhtc19pZHJlbCI6IjcgMjgiLCJ4bXNfdGNkdCI6MTQyNjAyMzIzM30.l2wtAbA2Yi-D8E__KUC4yxz8OhpHTjc9UMt_VUq-bQdab55MpT3iD9X4UiKj16t4K0q49gQ0fC-ab0b_sKtdB_h8uO9N7pgyzftyWi52dkZQp8XyE0SVzSO-mG2I743NahKwiqSxUcUPlsYgk962M7VpSSQZ2xqBPazBihmL2-HdMDebdZSxq_7dS8flVTgdfCRGtNgtVgUT83vMlHh-sO6wEzB1uVY2U2p4yxyUT1j4AsjnsT_-rbM-bqytZwRgDNkVB2QtyS85eT59aDoxjCSLmivPl6CTaI3TS6if3rH1_AxOUzGolYtRSx4mXUcf8jPccr2fXQ35GLYB_ojb9w';

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Clone the request to add the new header and parameter
    const clonedRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${this.token}`
      },
      //may need this later -- params: req.params.set('parameter', this.parameter)
    });

    // Pass the cloned request instead of the original request
    return next.handle(clonedRequest);
  }
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
    private API_URL = 'https://localhost:4200/api/serviceB';

    constructor(private http: HttpClient) { }

    getData(): Observable<any> {
        let params = new HttpParams().set('ucId', '554055218');
        return this.http.post<any>(this.API_URL, {params:params});
    }
}