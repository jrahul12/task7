import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Istd } from '../model/data';
@Injectable({
  providedIn: 'root'
})
export class StdService {
  BASE_URL: string = environment.BASE_URL

  STUDENT_URL: string = `${this.BASE_URL}/student.json`

  constructor(private _http: HttpClient) { }

  fetchAll(): Observable<Istd[]> {
    return this._http.get<Istd[]>(this.STUDENT_URL).pipe(
      map((obj: any) => {
        const stdArr: Istd[] = []
        for (const key in obj) {
          stdArr.push({
            ...obj[key],
            postId: key
          })
        }
        return stdArr
      })
    )
  }

  addSub$: Subject<Istd> = new Subject<Istd>()

  onAdd(std: Istd): Observable<{ name: string }> {
    return this._http.post<{ name: string }>(this.STUDENT_URL, std)
  }

  removeSub$: Subject<string> = new Subject<string>()

  onRemove(id: string): Observable<any> {
    let URL = `${this.BASE_URL}/student/${id}.json`
    return this._http.delete<any>(URL)
  }

  onEdit$: Subject<Istd> = new Subject<Istd>()

  updateSub$: Subject<Istd> = new Subject<Istd>()

  onUpdate(std: Istd): Observable<Istd> {
    let URL = `${this.BASE_URL}/student/${std.id}.json`
    return this._http.patch<Istd>(URL, std)
  }

}
