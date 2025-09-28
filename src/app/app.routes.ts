import { ResetPasswordComponent } from './components/reset-password/reset-password.component';
import { UserProfileComponent } from './components/user-profile/user-profile.component';
import { Routes } from '@angular/router';
import { register } from 'module';
import { RegisterComponent } from './components/register/register.component';
import { LoginComponent } from './components/login/login.component';
import { TimeLineComponent } from './components/time-line/time-line.component';
import { DetailsPostComponent } from './components/details-post/details-post.component';
import { AuthLayoutComponent } from './layout/auth-layout/auth-layout.component';
import { BlankLayoutComponent } from './layout/blank-layout/blank-layout.component';
import { logoutGuard } from './core/guard/logout.guard';
import { authGuard } from './core/guard/auth.guard';
import { MyProfileComponent } from './components/my-profile/my-profile.component';
import { ChangePasswordComponent } from './components/change-password/change-password.component';

export const routes: Routes = [
    {path :'' , component:BlankLayoutComponent ,  canActivate :[logoutGuard] , children:[
    {path : '' , redirectTo:'login' , pathMatch:'full'},
    {path : 'register' , component : RegisterComponent , title : 'Register'},
    {path : 'login' , component : LoginComponent , title : 'login'},
    

    ]},
    {path : '' , component:AuthLayoutComponent , canActivate :[authGuard] ,children :[
        {path : '' , redirectTo:'timeLine' , pathMatch:'full'},
        {path : 'timeLine' , component : TimeLineComponent , title : 'Home'},
        {path : 'detailsPost/:id' , component : DetailsPostComponent , title : 'TimeLine - details'},
        {path : 'profile/:id' , component : UserProfileComponent , title : 'Profile'},
        {path : 'MyProfile' , component : MyProfileComponent , title : 'My - Profile'},
        {path : 'ResetPass' , component : ResetPasswordComponent , title : 'Change - password'},
    ]}
];
