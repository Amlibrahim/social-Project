import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { UsersService } from '../../core/services/users.service';
import { escape } from 'querystring';
import { Router, RouterLink } from '@angular/router';
import { NgClass } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule , NgClass , RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
private readonly _fb = inject(FormBuilder);
private readonly _UsersService = inject(UsersService);
private readonly _ToastrService = inject(ToastrService);

private readonly _Router = inject(Router)
LoginForm : FormGroup = this._fb.group({
  email :['amlmossad20@gmail.com' , [Validators.required , Validators.email]],
  password :['Aml@1234' , [Validators.required , Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]],
 
})
LoginSubmit(){
if(this.LoginForm.valid){
  this._UsersService.GetsignIn(this.LoginForm.value).subscribe({
    next:(res)=>{
console.log(res);
if(res.message == "success"){
  localStorage.setItem('SocialToken' , res.token);
  this._UsersService.SavaDataUser();
  this._ToastrService.success('Login Sucess .');
  setTimeout(() => {
    this._Router.navigate(['/timeLine'])
  }, 2000);

} 
    }, error :(err : HttpErrorResponse)=>{
    console.log(err);
    this._ToastrService.error(err.message)
        }
  })
}
else{
  this.LoginForm.markAllAsTouched();
  console.log('validation')
}
  
}
}
