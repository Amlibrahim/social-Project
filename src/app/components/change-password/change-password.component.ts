import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { UsersService } from '../../core/services/users.service';
import { NgClass, NgIf } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-change-password',
  standalone: true,
  imports: [ReactiveFormsModule , NgIf , NgClass ],
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.scss'
})
export class ChangePasswordComponent {
private readonly _fb = inject(FormBuilder);
private readonly _UsersService = inject(UsersService);
private readonly _ToastrService = inject(ToastrService);

private readonly _Router = inject(Router)
ChangePassForm : FormGroup = this._fb.group({
  password :[null , [Validators.required , Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]],
  newPassword :[null , [Validators.required , Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]],
})
ChangepassSubmit(){
if(this.ChangePassForm.valid){
  this._UsersService.GetchangePassword(this.ChangePassForm.value).subscribe({
    next:(res)=>{
console.log(res);
if(res.message == "success"){
  localStorage.setItem('SocialToken' , res.token);
  this._UsersService.SavaDataUser();
  this._ToastrService.success('change password .');
  setTimeout(() => {
    this._Router.navigate(['/login'])
  }, 2000);

} 
    }, error :(err : HttpErrorResponse)=>{
    console.log(err);
    this._ToastrService.error(err.message)
        }
  })
}
else{
  this.ChangePassForm.markAllAsTouched();
  console.log('validation')
}
  
}
}
