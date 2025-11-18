<template>
  <div class="header" style=""><h1>学生管理系统</h1></div>
  <div class="body">
    <div class="left">
      <router-link to="/panel">系统面板</router-link>
      <br />
      <router-link to="/student">学生管理</router-link>
      <br />
      <router-link to="/setting">系统设置</router-link>
    </div>
    <div class="right">
      <router-view></router-view>
    </div>
  </div>
  <div class="footer">版权所有...</div>
</template>

<script setup>




</script>

<style scoped>
.header{
  background-color: rgb(216, 215, 214);
  height: 60px;
  line-height: 60px;
}

.body{
  width: 100%;
  height: 500px; 
  display: flex; 
}

.left{
  text-align: center;
  width: 20%;
  height: 500px;
  background-color: rgb(148, 146, 144);
}

.right{
  width: 80%;
  height: 500px;
  background-color: rgb(255, 255, 255);
}

.footer{
  background-color: rgb(216, 215, 214);
  height: 40px;
  text-align: center;
}
</style>
