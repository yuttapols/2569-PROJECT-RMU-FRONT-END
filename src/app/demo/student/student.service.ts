import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { APP, CALL_SERVICE } from 'src/app/util/Constants';
import { environment } from 'src/environments/environment';

const apiUrl = environment.apiUrl;
const httpOptions = { headers: new HttpHeaders({'Content-Type': 'application/json', 'accept': '*/*' }) };

@Injectable({
  providedIn: 'root'
})
export class StudentService {


constructor(private http: HttpClient) { }

  getAll() : Observable<any> {
    let url = apiUrl.concat(APP.API_VERSION.concat(CALL_SERVICE.STUDENT.GETALL));
    return this.http.get(url)
  }

  getById(id : any) : Observable<any> {
    let url = apiUrl.concat(APP.API_VERSION.concat(CALL_SERVICE.STUDENT.GET_BYID)).concat('?id=' + id);
    return this.http.get(url)
  }

  save(data : any) : Observable<any> {
    const body = JSON.stringify(data);
    let url = apiUrl.concat(APP.API_VERSION.concat(CALL_SERVICE.STUDENT.SAVE_STUDENT));
    return this.http.post<any>(url, body, httpOptions)
  }

  update(data : any, studentId : any) : Observable<any> {
    const body = JSON.stringify(data);
    let url = apiUrl.concat(APP.API_VERSION.concat(CALL_SERVICE.STUDENT.UPDATE_STUDENT)).concat("/" + studentId);
    return this.http.put<any>(url, body, httpOptions)
  }

  deleteStudent(studentId : any) : Observable<any> {
    let url = apiUrl.concat(APP.API_VERSION.concat(CALL_SERVICE.STUDENT.DEL_STUDENT)).concat("/" + studentId);
    return this.http.delete(url)
  }
}
