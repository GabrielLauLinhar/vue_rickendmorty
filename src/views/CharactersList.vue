<template>
<section class="container">
<header class="header">
<h2>Personagens</h2>
<div>
<button @click="prevPage" :disabled="page===1">Anterior</button>
<span>Página {{ page }}</span>
<button @click="nextPage" :disabled="!info?.next">Próxima</button>
</div>
</header>

<div v-if="loading">Carregando...</div>
<div v-if="error" class="error">{{ error }}</div>

<div class="grid">
<CharacterCard
v-for="p in characters"
:key="p.id"
:character="p"
@view="goToDetail"
/>
</div>
</section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import CharacterCard from '../components/CharacterCard.vue'

const characters = ref([])
const loading = ref(false)
const error = ref(null)
const page = ref(1)
const info = ref(null)

async function fetchCharacters(p = 1) {
loading.value = true
error.value = null
try {
const res = await fetch(`https://rickandmortyapi.com/api/character?page=${p}`)
if (!res.ok) throw new Error('Falha ao buscar personagens')
const data = await res.json()
characters.value = data.results
info.value = data.info
} catch (e) {
error.value = e.message
} finally {
loading.value = false
}
}

function nextPage() { if (info.value?.next) { page.value++; fetchCharacters(page.value) } }
function prevPage() { if (page.value>1) { page.value--; fetchCharacters(page.value) } }
function goToDetail(id) { router.push({ name: 'CharacterDetail', params: { id }}) }


import router from '../router'


onMounted(() => fetchCharacters(page.value))
</script>


<style scoped>
    .container{padding:1rem}
    .header{display:flex; justify-content:space-between; align-items:center}
    .grid{display:grid; grid-template-columns:repeat(auto-fill,minmax(200px,1fr)); gap:1rem; margin-top:1rem}
    .error{color:red}
</style>