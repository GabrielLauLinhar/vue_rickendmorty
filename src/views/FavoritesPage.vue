<template>
<section class="container">
<h2>Favoritos</h2>
<div v-if="loading">Carregando...</div>
<div v-if="!favorites.length && !loading">Nenhum favorito ainda.</div>


<div class="grid">
<CharacterCard
v-for="c in favCharacters"
:key="c.id"
:character="c"
@view="goToDetail"
/>
</div>
</section>
</template>


<script setup>
import { ref, onMounted } from 'vue'
import CharacterCard from '../components/CharacterCard.vue'
import { useFavoritesStore } from '../stores/favoritesStore'
import router from '../router'

const store = useFavoritesStore()
const favorites = store.favorites
const favCharacters = ref([])
const loading = ref(false)

async function fetchFavs() {
if (!favorites.length) { favCharacters.value = []; return }
loading.value = true
try {
// The API supports multiple ids: /character/[1,2,3]
const ids = favorites.join(',')
const res = await fetch(`https://rickandmortyapi.com/api/character/${ids}`)
if (!res.ok) throw new Error('Falha ao buscar personagens favoritos')
const data = await res.json()
// When array of ids >1, API returns an array; for single id returns object
favCharacters.value = Array.isArray(data) ? data : [data]
} catch (e) {
console.error(e)
} finally {
loading.value = false
}
}

function goToDetail(id) { router.push({ name: 'CharacterDetail', params: { id }}) }

onMounted(fetchFavs)
</script>

<style scoped>
    .container{padding:1rem}
    .grid{display:grid; grid-template-columns:repeat(auto-fill,minmax(200px,1fr)); gap:1rem; margin-top:1rem}
</style>