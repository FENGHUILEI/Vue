import{ createRouter, createWebHashHistory } from 'vue-router'
import Panel from './components/Panel.vue'
import Student from './components/Student.vue'
import Setting from './components/Setting.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes:[
    {path:'/panel', component:Panel},
    {path:'/student', component:Student}, 
    {path:'/setting', component:Setting}
  ]
})
export default router