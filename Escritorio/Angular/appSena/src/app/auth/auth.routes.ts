
import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Register } from './register/register';



export const authRoutes: Routes = [

    {
        path: '',
        children: [
            {
                path: 'login',
                component: Login
            },

            {
                path: 'register',
                component: Register,
                title:'register'
            },


             {
                 path: '',
                    redirectTo: 'login',
                 pathMatch: 'full'

             }

        ]
    }
];

export default authRoutes;