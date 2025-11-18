<template>
  <div class="container">
    <h3>百度热搜></h3>
    <br>
    <div class="tab">
      <button @click="currentComponent = HotSearchList">热搜榜</button>
      <button @click="currentComponent = PeopleList">民生榜</button>
      <button @click="currentComponent = FinanceList">财经榜</button>
    </div>
    <div class="content">
      <KeepAlive>
        <component :is="currentComponent"></component>
      </KeepAlive>
    </div>
  </div>
</template>

<script setup>
import { shallowRef } from 'vue'
// 导入各分类组件
import HotSearchList from './components/HotSearchList.vue'
import PeopleList from './components/PeopleList.vue'
import FinanceList from './components/FinanceList.vue'

// 当前激活的标签
const currentComponent = shallowRef(HotSearchList)
</script>

<style>
  .container {
    margin: 20px 20px;
  }
  button {
    margin-right: 10px;
    padding: 5px 10px;
    background-color: #f0f0f0;
    cursor: pointer;
    color:  rgb(22, 76, 225);
    border: none;
    border-radius: 4px;
  }
  img {
    width: 16px;
    height: 16px;
    vertical-align: middle;
  }
  li:nth-child(1)::marker {
   color: #e4393c; /* 红色 */
    font-weight: bold;
  }
  li:nth-child(2)::marker {
    color: #ff7d20; /* 橙色 */
  }
  li:nth-child(3)::marker {
    color: #ffbf00; /* 黄色 */
  }
  /* 第4项及以后序号设为灰色 */
  li:nth-child(n+4)::marker {
    color: #666; /* 灰色 */
  }
  button:hover {
    background-color: #b6e8f5;
  }
</style>