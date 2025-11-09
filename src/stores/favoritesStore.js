import { defineStore } from 'pinia'


export const useFavoritesStore = defineStore('favorites', {
state: () => ({
favorites: JSON.parse(localStorage.getItem('rm_favorites') || '[]') // array of character IDs
}),
getters: {
isFavorite: (state) => {
return (id) => state.favorites.includes(id)
},
favoritesCount: (state) => state.favorites.length
},
actions: {
addFavorite(id) {
if (!this.favorites.includes(id)) {
this.favorites.push(id)
this._save()
}
},
removeFavorite(id) {
const idx = this.favorites.indexOf(id)
if (idx !== -1) {
this.favorites.splice(idx, 1)
this._save()
}
},
toggleFavorite(id) {
if (this.favorites.includes(id)) this.removeFavorite(id)
else this.addFavorite(id)
},

_save() {
try {
localStorage.setItem('rm_favorites', JSON.stringify(this.favorites))
} catch (e) {
console.error('Erro ao salvar favoritos no localStorage', e)
}
}
}
})