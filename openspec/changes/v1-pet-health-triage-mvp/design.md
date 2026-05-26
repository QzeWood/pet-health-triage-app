# Design: V1 Pet Health Triage MVP

## Product Principle

This product is not a veterinary diagnosis tool.

It provides preliminary health risk assessment and decision support. The UI and system copy must avoid diagnosis, prescription, and treatment-plan wording.

Allowed wording:

- Preliminary health risk assessment
- Risk level
- Red-flag symptoms
- Next-step suggestions
- Vet-ready summary
- Health event record

Disallowed wording:

- Diagnosis
- Prescription
- Treatment plan
- Cure
- Guaranteed accuracy
- AI veterinarian

## Technical Architecture

The mobile app is built with React Native and Expo.

The app implementation is located in:

app/

Recommended structure:

app/src/screens
app/src/domain
app/src/mock
app/src/navigation
app/src/components

## V1 Screens

V1 includes:

- HomeScreen
- PetProfileScreen
- EventTypeSelectScreen
- PhotoUploadScreen
- SymptomQuestionsScreen
- AssessmentResultScreen
- EventTimelineScreen
- VetSummaryScreen

## Domain Types

Core domain types:

- Pet
- HealthEvent
- EventType
- SymptomAnswer
- RiskLevel
- AssessmentResult

## Risk Levels

The app uses four risk levels:

- green: monitor at home
- yellow: continue observation and consider veterinary care if symptoms persist
- orange: contact a veterinarian or arrange care soon
- red: possible emergency, seek urgent veterinary care

## Safety Boundary

The system must not claim to diagnose disease.

If red-flag symptoms are present, the system must recommend contacting a veterinarian or seeking urgent veterinary care.
