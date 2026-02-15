import { Component, Input, OnInit } from '@angular/core';
import { Istd } from '../model/data';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { StdService } from '../service/std.service';
import { ConfirmComponent } from '../confirm/confirm.component';

@Component({
  selector: 'app-std-card',
  templateUrl: './std-card.component.html',
  styleUrls: ['./std-card.component.scss']
})
export class StdCardComponent implements OnInit {

  @Input() std!: Istd[]

  constructor(private _matDailog: MatDialog,
    private _service: StdService
  ) { }

  ngOnInit(): void {
  }


  onRemove(postId: string) {
    let Config = new MatDialogConfig()
    Config.data = `Are You With Id ${postId} Delete`
    Config.width = '400px'
    Config.disableClose = true

    let dailog = this._matDailog.open(ConfirmComponent, Config).afterClosed().subscribe((input: boolean) => {
      if (input) {
        this._service.onRemove(postId).subscribe(res => {
          this._service.removeSub$.next(postId)
        })
      }
    })
  }

  onEdit(blog: Istd) {
    this._service.onEdit$.next(blog)
  }

}
