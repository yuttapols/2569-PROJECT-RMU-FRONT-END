import { Component, Injectable, OnInit } from '@angular/core';
import Swal, { SweetAlertIcon } from 'sweetalert2';

export type AlertType =
  | 'success'
  | 'error'
  | 'warning'
  | 'info'
  | 'confirm'
  | 'toast-success'
  |  'loading'
  | 'toast-success'
  | 'toast-error'
  | 'toast-warning'
  | 'error-logout'
  | 'confirm_cancel';

@Injectable({
  providedIn: 'root'
})
export class DialogAlertComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

  fire(type: AlertType, title: string, text?: string) {
    const config = this.getConfig(type, title, text);
    return Swal.fire(config);
  }

  show(type: AlertType, title: string, text?: string) {
    const config = this.getConfig(type, title, text);
    return Swal.fire(config);
  }

  private getConfig(type: AlertType, title: string, text?: string) {
    const base = {
      title,
      text,
      background: '#1a1a1a',
      color: '#fff',
      confirmButtonColor: '#ff6a00',
      cancelButtonColor: '#444',
    };

    const commonFix = {
      heightAuto: false,
      scrollbarPadding: false,
    };

    const toastBase = {
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 2000,
      timerProgressBar: true,
      background: '#1a1a1a',
      color: '#fff'
    };

    const map: Record<AlertType, any> = {

      success: {
        ...base,
        ...commonFix,
        icon: 'success' as SweetAlertIcon
      },

      error: {
        ...base,
        ...commonFix,
        icon: 'error' as SweetAlertIcon,
        confirmButtonColor: '#ff3c00'
      },

      warning: {
        ...base,
        ...commonFix,
        icon: 'warning' as SweetAlertIcon
      },

      info: {
        ...base,
        ...commonFix,
        icon: 'info' as SweetAlertIcon
      },

      confirm: {
        ...base,
        ...commonFix,
        icon: 'question' as SweetAlertIcon,
        showCancelButton: true,
        confirmButtonText: 'Confirm',
        cancelButtonText: 'Cancel'
      },

      confirm_cancel: {
        ...base,
        icon: 'warning' as SweetAlertIcon,
        showCancelButton: true,
        confirmButtonText: 'Confirm',
        cancelButtonText: 'Cancel'
      },


      loading: {
        title,
        html: text || 'กรุณารอสักครู่...',
        allowOutsideClick: false,
        showConfirmButton: false,
        timer: 2000,
        timerProgressBar: true,
        background: '#1a1a1a',
        color: '#fff',
        didOpen: () => {
          Swal.showLoading();
        }
      },

       /* 🔥 TOAST */
      'toast-success': {
        ...toastBase,
        icon: 'success' as SweetAlertIcon,
        title
      },

      'toast-error': {
        ...toastBase,
        icon: 'error' as SweetAlertIcon,
        title
      },

      'toast-warning': {
        ...toastBase,
        icon: 'warning' as SweetAlertIcon,
        title
      },
      'error-logout': {
        title: "<strong>เกิดข้อผิดพลาด!</strong>",
        icon: 'error' as SweetAlertIcon,
        html: text || '<b>TokenExpire กรุณาเข้าสู่ระบบใหม่อีกครั้ง!</b>',
        allowOutsideClick: false,
        showCancelButton: false,
        showConfirmButton: true,
        confirmButtonText: 'ตกลง',
        confirmButtonColor: '#ff3c00',
        background: '#1a1a1a',
        color: '#fff',
        heightAuto: false,
      }
    };

    return map[type];
  }

  async confirmCancelWithSelect(
    title: string,
    text: string,
    options: { id: number | string; label: string }[]
  ): Promise<string | null> {

  const baseStyle = {
    background: '#1a1a1a',
    color: '#fff',
    confirmButtonColor: '#ff6a00',
    cancelButtonColor: '#444',
    heightAuto: false,
    scrollbarPadding: false,
  };
  const inputOptions = options.reduce((acc, item) => {
    acc[item.id] = item.label;
    return acc;
  }, {} as Record<string, string>);

  const result = await Swal.fire({
    ...baseStyle,
    icon: 'warning',
    title,
    text,
    input: 'select',
    inputOptions,
    inputPlaceholder: 'เลือกเหตุผล',
    showCancelButton: true,
    confirmButtonText: 'ยืนยัน',
    cancelButtonText: 'ปิด',
    confirmButtonColor: '#dc3545',
    cancelButtonColor: '#444',

    didOpen: () => {
      const confirmBtn = Swal.getConfirmButton();
      if (confirmBtn) confirmBtn.disabled = true;

      const inputEl = Swal.getInput();

      if (inputEl instanceof HTMLSelectElement) {

        inputEl.classList.add('custom-swal-select');

        inputEl.addEventListener('change', () => {
          if (confirmBtn) {
            confirmBtn.disabled = !inputEl.value;
          }
        });
      }
    }
  });
    return result.isConfirmed ? result.value : null;
  }

}
