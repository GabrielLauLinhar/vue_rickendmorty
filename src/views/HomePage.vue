<template>
    <section class="container">
        <h1>Rick and Morty</h1>
        <p>Bem-vindo! Explore personagens e marque seus favoritos.</p>


    <nav class="nav">
        <router-link to="/personagens">Personagens</router-link>
        <router-link to="/favoritos">Favoritos ({{ favCount }})</router-link>
    </nav>
    </section>
</template>

<script setup>
import { computed } from 'vue'
import { useFavoritesStore } from '../stores/favoritesStore'
const store = useFavoritesStore()
const favCount = computed(() => store.favoritesCount)
</script>

<style scoped>
    .container{padding:1.5rem}
    .nav{margin-top:1rem; display:flex; gap:1rem}
</style>