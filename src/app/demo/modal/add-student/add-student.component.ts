import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { StudentService } from '../../student/student.service';
import { SharedModule } from 'src/app/theme/shared/shared.module';
declare let $: any;
@Component({
  selector: 'app-add-student',
  templateUrl: './add-student.component.html',
  styleUrls: ['./add-student.component.css'],
  standalone: true,
  imports: [SharedModule, RouterModule],
})
export class AddStudentComponent implements OnInit {

    constructor(private callService : StudentService,
      private formBuilder : FormBuilder,
      private route: ActivatedRoute,
    ) { }

  ngOnInit() {
  }

  submitted = false;

  @ViewChild('addStudent') modal?: ElementRef;

  form = this.formBuilder.group({
    fristName : new FormControl('' , Validators.required),
    lastName : new FormControl('' , Validators.required),
    age : new FormControl(null),
  })

  openModal() {
    this.submitted = false
    $(this.modal?.nativeElement).modal({show : true, backdrop: 'static', keyboard: false});
  }

  closeModal() {
    $(this.modal?.nativeElement).modal('hide');
  }

  onSave(){
    this.submitted = true;
    if(this.form.valid){
      let data = this.form.value;
    }
  }
}
