<script setup lang='ts'>
import localforage from 'localforage'
import { onMounted, onUnmounted, ref } from 'vue'

const props = defineProps({
    homeBackground: {
        type: Object,
        default: () => ({
            id: '',
            name: '',
            url: '',
        }),
    },
})
const imageDbStore = localforage.createInstance({
    name: 'imgStore',
})
const imgUrl = ref('')
async function getImageStoreItem(item: any): Promise<string> {
    let image = ''
    if (item.url === 'Storage') {
        const key = item.id
        const imageData = await imageDbStore.getItem(key) as any
        image = URL.createObjectURL(imageData.data)
    }
    else {
        image = item.url
    }

    return image
}
onMounted(() => {
    getImageStoreItem(props.homeBackground).then((image) => {
        imgUrl.value = image
    })
})
onUnmounted(() => {
    if (imgUrl.value.startsWith('blob:')) {
        URL.revokeObjectURL(imgUrl.value)
    }
})
</script>

<template>
  <div v-if="homeBackground.url" class="home-background w-screen h-screen overflow-hidden">
    <img :src="imgUrl" class="w-full h-full object-cover" alt="">
  </div>
  <div v-else class="stage-backdrop" aria-hidden="true" />
</template>

<style scoped>
.stage-backdrop {
  width: 100%;
  height: 100dvh;
  background:
    radial-gradient(ellipse at 50% 108%, #f4d3923d, transparent 43%),
    radial-gradient(ellipse at 50% 45%, #175357, transparent 63%),
    linear-gradient(155deg, #101a29 5%, #0a2630 53%, #080f18 100%);
}

.stage-backdrop::before {
  content: '';
  position: absolute;
  inset: clamp(.75rem, 2vw, 2rem);
  border: 1px solid #f4d39238;
  border-radius: .75rem;
  pointer-events: none;
}
</style>
