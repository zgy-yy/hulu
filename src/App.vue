<script setup lang="ts">
import { reactive } from 'vue';
import type { Plate } from './types';
import { getModule, getPlate } from './api/apis';


const plateNav = reactive<Plate[]>([]);

// init 
getPlate().then((plates) => {
  plates.splice(12,1) // 删除第13个元素
  plateNav.push(...plates);
  console.log('获取到的板块数据:', plateNav);
}).catch((error) => {
  console.error('请求错误:', error);
});

</script>

<template>

  <nav class="navbar">
    <ul>
      <li v-for="plate in plateNav" :key="plate.plateId">{{ plate.plateName }}</li>
    </ul>
  </nav>



  <router-view v-slot="{ Component, route }">
    <component :is="Component" :key="route.fullPath"></component>
  </router-view>

</template>

<style scoped lang="less">
.navbar {
  background-color: #333;
  color: white;
  padding: 10px;
  ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  overflow-x: scroll;
  li{
    margin-right: 20px;
    cursor: pointer;
    &:hover {
      text-decoration: underline;
    }
  }
}
}

</style>
