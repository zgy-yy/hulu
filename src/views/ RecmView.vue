<script setup lang="ts">
import { getModule } from '@/api/apis';
import ModuCard from '@/components/ModuCard.vue';
import type { ModuleInfo } from '@/types';
import { reactive, ref, watch } from 'vue';


const plateId = ref(1);
const modules = reactive<ModuleInfo[]>([]);

watch(() => plateId.value, (newPlateId) => {
    getModule(newPlateId, {
        fetchAll: true,
        pageSize: 10,
        currentPage: 1
    }).then((data) => {
        console.log('获取到的模块数据:', data);
        modules.push(...data);

    }).catch((error) => {
        console.error('请求错误:', error);
    });
}, {
    immediate: true
});


</script>
<template>
    <div class="recommend">
        <div class="module-list">
            <ModuCard v-for="module in modules" :key="module.moduleId" v-bind="module" />
        </div>
    </div>
</template>
<style scoped lang="less"></style>