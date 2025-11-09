<template>
  <section class="container">
    <button @click="goBack">← Voltar</button>
    <div v-if="loading">Carregando...</div>
    <div v-if="error" class="error">{{ error }}</div>

    <div v-if="character" class="detail">
      <img :src="character.image" :alt="character.name" />
      <div class="info">
        <h2>{{ character.name }}</h2>
        <p><strong>Status:</strong> {{ character.status }}</p>
        <p><strong>Espécie:</strong> {{ character.species }}</p>
        <p><strong>Gênero:</strong> {{ character.gender }}</p>
        <p><strong>Localização:</strong> {{ character.location.name }}</p>
        <p><strong>Origem:</strong> {{ character.origin.name }}</p>

        <div class="episodes">
          <h4>Episódios ({{ episodes.length }})</h4>
          <ul>
            <li v-for="ep of episodes" :key="ep">{{ ep }}</li>
          </ul>
        </div>

        <div class="fav">
          <button @click="toggleFav">
            <span v-if="isFav">★ Remover dos favoritos</span>
            <span v-else>☆ Adicionar aos favoritos</span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useFavoritesStore } from '../stores/favoritesStore'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const id = route.params.id

const character = ref(null)
const loading = ref(false)
const error = ref(null)
const episodes = ref([])

const store = useFavoritesStore()
const isFav = computed(() => store.isFavorite(Number(id)))

async function fetchCharacter() {
  loading.value = true
  error.value = null
  try {
    const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`)
    if (!res.ok) throw new Error('Falha ao buscar personagem')
    const data = await res.json()
    character.value = data
    episodes.value = data.episode.map(url => url.split('/').pop())
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

function goBack() {
  router.back()
}

function toggleFav() {
  store.toggleFavorite(Number(id))
}

onMounted(fetchCharacter)
</script>

<style scoped>
.container {
  padding: 1rem;
}
.detail {
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
}
.detail img {
  width: 250px;
  border-radius: 8px;
}
.info {
  max-width: 600px;
}
.episodes ul {
  max-height: 150px;
  overflow: auto;
}
.error {
  color: red;
}
</style>
