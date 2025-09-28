import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { UsersService } from '../../core/services/users.service';
import { escape } from 'querystring';
import { Router } from '@angular/router';
import { NgClass } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule,FormsModule , NgClass ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
private readonly _fb = inject(FormBuilder);
private readonly _UsersService = inject(UsersService);
private readonly _Router = inject(Router);
private readonly _ToastrService = inject(ToastrService);
RegisterForm : FormGroup = this._fb.group({
  name :[null , [Validators.required]],
  email :[null , [Validators.required , Validators.email]],
  password :[null , [Validators.required , Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]],
  rePassword :[null], // Bahnasy@123
  dateOfBirth :[null , [Validators.required]],
  gender :['male' ],
} , {validators : [this.confirmpassword]}  )
RegisterSubmit(){
if(this.RegisterForm.valid){
  this._UsersService.Getsignup(this.RegisterForm.value).subscribe({
    next:(res)=>{
console.log(res);
if(res.message == "success"){
  this._ToastrService.success('The account has been created successfully.');

setTimeout(() => {
  this._Router.navigate(['/login'])
}, 2000);
}
    },
    error :(err : HttpErrorResponse)=>{
console.log(err);
this._ToastrService.error(err.message)
    }
  })
}
else{
  this.RegisterForm.setErrors({mismatch : true}) ;
  this.RegisterForm.markAllAsTouched();
}
  
}
confirmpassword (g: AbstractControl){  // g contain on all registerForm form
  if(g.get('password')?.value === g.get('rePassword')?.value){
  return null
  }else{
  return {mismatch : true}
  }
  }
  
}
