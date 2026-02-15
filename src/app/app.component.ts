import { Component } from '@angular/core';
import { SnackbarService } from './shared/service/snackbar.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  isLoad: boolean = false

  constructor(private _snackBar: SnackbarService) { }

  ngOnInit(): void {

    this._snackBar.Spinner$.subscribe(res => {
      this.isLoad = res
    })

  }

}
