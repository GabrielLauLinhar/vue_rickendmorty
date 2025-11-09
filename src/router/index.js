import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import CharactersList from '../views/CharactersList.vue'
import FavoritesPage from '../views/FavoritesPage.vue'
import CharacterDetail from '../views/CharacterDetail.vue'


const routes = [
{ path: '/', name: 'Home', component: HomePage },
{ path: '/personagens', name: 'Characters', component: CharactersList },
{ path: '/favoritos', name: 'Favorites', component: FavoritesPage },
{ path: '/personagem/:id', name: 'CharacterDetail', component: CharacterDetail, props: true }
]


const router = createRouter({
history: createWebHistory(),
routes
})


export default router