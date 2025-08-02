<script setup lang="ts">
import type { ModuleInfo } from '@/types';
import VidCard from './VidCard.vue';


const props = defineProps<ModuleInfo>()

</script>

<template>
    <div class="modu-card">
        <h2>{{ moduleName }}</h2>
        <div class="modu-content">
            <VidCard class="vid-card" v-for="vid in contentList" :key="vid.id" v-bind="vid" />
        </div>
    </div>

</template>

<style scoped lang="less">
.modu-content {
    display: grid;
    grid-template-areas:
        "top top"
        "left right";

    .vid-card {
        &:first-child {
            grid-area: top;
        }
    }

}
</style>