import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { AddStudentComponent } from '../modal/add-student/add-student.component';
import { StudentService } from './student.service';
import { SharingService } from 'src/app/SharingService';

@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.scss'],
  standalone: true,
  imports: [SharedModule, RouterModule, AddStudentComponent],
})
export default class StudentComponent implements OnInit {

  constructor(private callService : StudentService,
  ) {

  }

  dataList : any = []

  @ViewChild(AddStudentComponent) modal?: AddStudentComponent;

  ngOnInit() {

  }

  openModal(){
    this.modal?.openModal();
  }

}
