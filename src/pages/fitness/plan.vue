<template>
  <view class="container">
    <view class="header">
      <text class="title">Fitness Training Plan</text>
    </view>
    
    <view class="controls">
      <view class="control-item">
        <text>Goal:</text>
        <picker :range="goals" @change="onGoalChange">
          <view class="picker">{{ fitnessStore.userProfile.goal }}</view>
        </picker>
      </view>
      <button type="primary" @click="generatePlan">Generate Plan</button>
    </view>

    <view class="plan-list" v-if="fitnessStore.currentPlan.length">
      <view class="plan-item" v-for="(item, index) in fitnessStore.currentPlan" :key="index">
        <text class="day">{{ item.day }}</text>
        <view class="exercises">
          <text v-for="(ex, i) in item.exercises" :key="i" class="exercise">{{ ex }}</text>
        </view>
      </view>
    </view>
    <view v-else class="empty-state">
      <text>No plan generated yet. Select a goal and click generate.</text>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue';
import { useFitnessStore } from '@/store/fitness';

const fitnessStore = useFitnessStore();
const goals = ['muscle', 'weight_loss', 'endurance'];

const onGoalChange = (e) => {
  const index = e.detail.value;
  fitnessStore.updateProfile({ goal: goals[index] });
};

const generatePlan = () => {
  fitnessStore.generatePlan();
};
</script>

<style>
.container {
  padding: 20px;
}
.header {
  margin-bottom: 20px;
}
.title {
  font-size: 24px;
  font-weight: bold;
}
.controls {
  margin-bottom: 20px;
  padding: 10px;
  background-color: #f5f5f5;
  border-radius: 8px;
}
.control-item {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}
.picker {
  margin-left: 10px;
  padding: 5px 10px;
  background-color: #fff;
  border: 1px solid #ddd;
}
.plan-item {
  margin-bottom: 15px;
  padding: 15px;
  background-color: #fff;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  border-radius: 8px;
}
.day {
  font-weight: bold;
  font-size: 18px;
  margin-bottom: 5px;
  display: block;
}
.exercise {
  display: block;
  margin-left: 10px;
  color: #666;
}
.empty-state {
  text-align: center;
  color: #999;
  margin-top: 50px;
}
</style>
