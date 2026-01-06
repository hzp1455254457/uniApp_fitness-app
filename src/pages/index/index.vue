<template>
  <view class="content">
    <image class="logo" src="/static/logo.png"></image>
    <view class="text-area">
      <text class="title">Fitness App Base</text>
    </view>
    <button class="btn" @click="goToPlan">Go to Training Plan</button>
  </view>
</template>

<script setup>
const goToPlan = () => {
  uni.navigateTo({
    url: '/pages/fitness/plan'
  });
};
</script>

<style>
.content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.logo {
  height: 200rpx;
  width: 200rpx;
  margin-top: 200rpx;
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 50rpx;
}

.text-area {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}

.title {
  font-size: 36rpx;
  color: #8f8f94;
}

.btn {
  margin-top: 20px;
  background-color: #007aff;
  color: white;
}
</style>
