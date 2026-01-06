### Requirement: Base Infrastructure
The system SHALL provide a unified infrastructure for network requests, state management, and common utilities.

#### Scenario: Network Request Success
- **WHEN** a request is made using the encapsulated `api` module
- **THEN** it should include default headers and handle success/failure responses globally

#### Scenario: State Management
- **WHEN** the application starts
- **THEN** Pinia store should be initialized and available for all components

#### Scenario: Utility Functions
- **WHEN** formatting a date
- **THEN** it should return `YYYY-MM-DD` format
