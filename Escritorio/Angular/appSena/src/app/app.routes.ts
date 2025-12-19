import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Layout } from './admin/layout/layout';
import { CustomerManagement } from './admin/components/customerManagement/customerManagement';
import { Dashboard } from './admin/components/Dashboard/Dashboard';
import { UserManagement } from './admin/components/userManagement/userManagement';
import { Products } from './admin/components/products/products';
import { PurchaseRecord } from './admin/components/purchaseRecord/purchaseRecord';

export const routes: Routes = [

    {
        path: 'Auth',
        loadChildren:()=>import('./auth/auth.routes'),
        title:'Auth'
    },
    // {
    //     path:'admin',
    //     loadChildren:()=>import('./admin/admin.routes')
    // },
    {
        path: 'layout',
        component:Layout,
        children:[
            {path: '', component: Dashboard},
            {path: 'customer', component: CustomerManagement},
            {path: 'user', component: UserManagement},
            {path: 'products', component: Products},
            {path: 'purchases', component: PurchaseRecord},

        ]
        
    }
    ,{
        path:'',
        redirectTo:'Auth',
        pathMatch:'full'
    }




];
