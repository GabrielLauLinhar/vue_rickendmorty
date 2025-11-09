<template>
  <div id="app">
    <header class="app-header">
      <router-link to="/">Home</router-link>
      <router-link to="/personagens">Personagens</router-link>
      <router-link to="/favoritos">Favoritos</router-link>
    </header>
  <main>
    <router-view />
  </main>
  </div>
</template>

<script setup>
</script>

<style>
  body{font-family:system-ui,Segoe UI,Roboto,Helvetica,Arial,sans-serif;margin:0}
  .app-header{display:flex; gap:1rem; padding:1rem; background:#0b3d91; color:white}
  .app-header a{color:white; text-decoration:none}
  main{padding:1rem}
</style>