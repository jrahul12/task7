import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { StdService } from '../service/std.service';
import { Istd } from '../model/data';

@Component({
  selector: 'app-std-form',
  templateUrl: './std-form.component.html',
  styleUrls: ['./std-form.component.scss']
})
export class StdFormComponent implements OnInit {

  isInEdit: boolean = false
  editId!: string
  stdForm!: FormGroup

  constructor(private _std: StdService) { }

  ngOnInit(): void {
    this.createForm()
    this.patchData()
  }

  createForm() {
    this.stdForm = new FormGroup({
      name: new FormControl(null, [Validators.required]),
      email: new FormControl(null, [Validators.required]),
      city: new FormControl(null, [Validators.required]),
      class: new FormControl(null, [Validators.required]),
    })
  }

  patchData() {
    this._std.onEdit$.subscribe(res => {
      this.stdForm.patchValue(res)
      this.isInEdit = true
      this.editId = res.id
    })
  }

  onAdd() {
    if (this.stdForm.valid) {
      let createObj: Istd = this.stdForm.value
      this._std.onAdd(createObj).subscribe(res => {
        let newObj: Istd = {
          ...createObj,
          id: res.name
        }
        this._std.addSub$.next(newObj)
        this.stdForm.reset()
      })
    }
  }

  onUpdate() {
    if (this.stdForm.valid) {
      let createObj: Istd = {
        ...this.stdForm.value,
        id: this.editId
      }
      this._std.onUpdate(createObj).subscribe(res => {
        this._std.updateSub$.next(createObj)
        this.isInEdit = false
        this.stdForm.reset()
      })
    }
  }
}
