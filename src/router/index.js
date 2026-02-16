import { createRouter, createWebHistory } from 'vue-router'
import LoginPage from '../views/loginpage.vue'
import customerHome from '@/views/customerHome.vue'
import admindashboard from '@/views/admindashboard.vue'
import checkoutview from '@/views/checkoutview.vue'
import Cartview from '@/views/cartview.vue'
import orderviewpage from '@/views/orderviewpage.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
  path:"/home",
  component:customerHome
},
{
  path:"/cart",
  component:Cartview
},
{
  path:"/admin",
  component:admindashboard
},
{
  path:"/checkout",
  component:checkoutview
},
{
  path:"/login",
  component:LoginPage
},{
  path: "/orders",
  component: orderviewpage
}


  ],
})

export default router
