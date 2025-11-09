<template>
<div class="card">
<img :src="character.image" :alt="character.name" />
<div class="card-body">
<h3>{{ character.name }}</h3>
<p class="status">{{ character.status }} — {{ character.species }}</p>
<div class="actions">
<button @click="$emit('view', character.id)">Ver</button>
<button @click="toggleFav">
<span v-if="isFav">★ Remover</span>
<span v-else>☆ Favoritar</span>
</button>
</div>
</div>
</div>
</template>


<script setup>
import { computed } from 'vue'
import { useFavoritesStore } from '../stores/favoritesStore'


const props = defineProps({ character: Object })
const emits = defineEmits(['view'])


const store = useFavoritesStore()
const isFav = computed(() => store.isFavorite(props.character.id))


function toggleFav() {
store.toggleFavorite(props.character.id)
}
</script>


<style scoped>
.card { display:flex; flex-direction:column; border-radius:8px; box-shadow:0 2px 6px rgba(0,0,0,0.12); overflow:hidden }
.card img { width:100%; height:200px; object-fit:cover }
.card-body { padding:0.5rem }
.status { font-size:0.9rem; color:#555 }
.actions { display:flex; gap:0.5rem; margin-top:0.5rem }
button { padding:0.4rem .6rem; border-radius:6px; border:1px solid #ccc; background:white; cursor:pointer }
</style>