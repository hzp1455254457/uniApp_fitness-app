### Requirement: Training Plan Generation
The system SHALL generate a weekly training plan based on user goals.

#### Scenario: Generate Plan for Muscle Gain
- **WHEN** user selects "muscle" goal and clicks generate
- **THEN** a weekly plan with strength exercises (Push-ups, Squats) is created

#### Scenario: Generate Plan for Weight Loss
- **WHEN** user selects "weight_loss" goal
- **THEN** a weekly plan with cardio exercises (Running, Jumping Jacks) is created

#### Scenario: View Plan
- **WHEN** a plan exists
- **THEN** it should be displayed in a list format with days and exercises
