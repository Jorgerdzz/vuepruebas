import { createRouter, createWebHistory } from 'vue-router';
import AtletiComponent from './components/AtletiComponent.vue';
import BarsaComponent from './components/BarsaComponent.vue';
import HomeComponent from './components/HomeComponent.vue';

const rutas = [
    {path:"/", component: HomeComponent},
    {path: "/atleti", component: AtletiComponent},
    {path: "/barsa", component: BarsaComponent}
]

const router = createRouter({
    history: createWebHistory(),
    routes: rutas
})

export default router;