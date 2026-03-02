import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { ReservationService } from '../../reservations/reservation.service';
import { interval } from 'rxjs';
import { SharingService } from 'src/app/SharingService';
import Swal from 'sweetalert2';
import { DialogAlertComponent } from 'src/app/common/dialog-alert/dialog-alert.component';

@Component({
  selector: 'app-manage-genaral-reservation',
  standalone: true,
  imports: [SharedModule, RouterModule],
  templateUrl: './manage-genaral-reservation.component.html',
  styleUrls: ['./manage-genaral-reservation.component.css']
})
export default class ManageGenaralReservationComponent implements OnInit {

  constructor(private reservationCallService : ReservationService,
    private sharing : SharingService,
    private alert: DialogAlertComponent
  ) {
    this.sharing.intervalRev.subscribe(value => {
      if(!value){
        this.intervalCheckStatus();
      }else{
        this.ngOnDestroy()
      }
    });
  }

  ngOnInit() {
    this.getAllRevStatusWaiting()
  }

  revDataList : any = []
  MAX_CALL_REV_TIME : any = 10000 // 10 seconds
  subscription : any

  getAllRevStatusWaiting(){
    this.reservationCallService.getAllRevStatusWaiting().subscribe(res=>{
      if(res.data){
        this.revDataList = res.data
      }else{
        this.revDataList = []
      }
    })
  }

  intervalCheckStatus(){
    this.subscription = interval(this.MAX_CALL_REV_TIME).subscribe(x => {
      this.getAllRevStatusWaiting()
    });
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  onUpdate(revId : any, status : any){

    const data = {
      revStatus : status
    };
    this.reservationCallService.updateRev(data, revId).subscribe(res=>{
      if(res.data){
        this.alert.fire('success', 'รับจองคิวสำเร็จ!', 'ระบบได้ทำการรับจองคิวแล้ว');
        this.getAllRevStatusWaiting()
      }else{
        this.alert.fire('error', 'รับจองคิวไม่สำเร็จ!', 'กรุณาตรวจสอบข้อมูลให้ถูกต้อง หรือทำรายการใหม่อีกครั้ง');
      }
    })
  }
}
