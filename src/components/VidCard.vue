<script setup lang="ts">
import { fetchImg } from '@/api/ajax';
import type { VideoInfo } from '@/types';
import { ref } from 'vue';


const props = defineProps<VideoInfo>();
const img = ref<string>('');
const imgUrl = props.vodImgRs.horizontalLarge ?? props.vodImgRs.verticalLarge;

fetchImg(imgUrl).then(imgBase64 => {
    img.value = imgBase64; // 将获取到的 Base64 字符串赋值给 img
}).catch(error => {
    console.error('Error fetching image:', error);
});


</script>

<template>
    <div class="vid-card">
        <img class="cover-img" :src="img" alt="Video Thumbnail" />
    </div>
</template>

<style scoped lang="less">
.cover-img {
    width: 100%;
    height: auto;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
</style>