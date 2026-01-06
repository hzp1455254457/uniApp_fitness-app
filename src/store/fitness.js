import { defineStore } from 'pinia';

export const useFitnessStore = defineStore('fitness', {
  state: () => ({
    userProfile: {
      level: 'beginner', // beginner, intermediate, advanced
      goal: 'muscle', // muscle, weight_loss, endurance
    },
    currentPlan: []
  }),
  actions: {
    generatePlan() {
      // Mock generation logic
      const days = ['Monday', 'Wednesday', 'Friday'];
      const exercises = {
        muscle: ['Push-ups', 'Squats', 'Lunges'],
        weight_loss: ['Running', 'Jumping Jacks', 'Burpees'],
        endurance: ['Plank', 'Cycling', 'Swimming']
      };
      
      this.currentPlan = days.map(day => ({
        day,
        exercises: exercises[this.userProfile.goal] || exercises.muscle
      }));
    },
    updateProfile(profile) {
      this.userProfile = { ...this.userProfile, ...profile };
    }
  }
});
