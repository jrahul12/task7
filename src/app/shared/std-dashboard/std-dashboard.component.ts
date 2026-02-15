import { Component, OnInit } from '@angular/core';
import { StdService } from '../service/std.service';
import { SnackbarService } from '../service/snackbar.service';
import { Istd } from '../model/data';

@Component({
  selector: 'app-std-dashboard',
  templateUrl: './std-dashboard.component.html',
  styleUrls: ['./std-dashboard.component.scss']
})
export class StdDashboardComponent implements OnInit {


  stdArr: Istd[] = []

  constructor(private _std: StdService,
    private _snackBar: SnackbarService
  ) { }

  ngOnInit(): void {
    this.fetchAll()
    this.onAdd()
    this.onRemove()
    this.onUpdate()
  }

  fetchAll() {
    this._std.fetchAll().subscribe(res => {
      this.stdArr = res
      this._snackBar.snackBar(`student Fetched SuccessFully`)
    })
  }

  onAdd() {
    this._std.addSub$.subscribe(res => {
      this.stdArr.unshift(res)
      this._snackBar.snackBar(`student Added SuccessFully`)
    })
  }

  onRemove() {
    this._std.removeSub$.subscribe(res => {
      let value = this.stdArr.findIndex(b => b.id === res)
      if (value > -1) {
        this.stdArr.splice(value, 1)
        this._snackBar.snackBar(`student Removed SuccessFully`)
      }
    })
  }

  onUpdate() {
    this._std.updateSub$.subscribe(res => {
      let value = this.stdArr.findIndex(b => b.id === res.id)
      this.stdArr[value] = res
      this._snackBar.snackBar(`student Updated SuccessFully`)
    })
  }


}
