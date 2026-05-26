$ChangePath = "openspec\changes\v1-pet-health-triage-mvp"
$SpecPath = "$ChangePath\specs\pet-health-triage"

New-Item -ItemType Directory -Force -Path $ChangePath | Out-Null
New-Item -ItemType Directory -Force -Path $SpecPath | Out-Null

@'
# Proposal: V1 Pet Health Triage MVP

## Background

Pet owners often notice that something is abnormal, but they may not know whether the situation is mild, requires observation, requires contacting a veterinarian, or requires urgent care.

Visiting a veterinary hospital has real costs, including medical cost, travel time, waiting time, pet stress, and owner anxiety.

This change introduces a V1 mobile MVP for non-diagnostic pet health decision support.

## Goal

The V1 goal is to help users understand the urgency of a pet health event.

Core statement:

Take a photo to understand the pet's current health situation and determine the urgency of whether veterinary care is needed.

## Scope

V1 focuses on cats and four high-frequency abnormal health events:

1. Vomiting
2. Abnormal posture
3. Stool abnormality
4. Urination abnormality

## Core Flow

Photo upload or capture -> symptom follow-up questions -> non-diagnostic risk level -> red-flag guidance -> next-step suggestions -> health event record -> vet-ready summary

## Non-Goals

V1 does not include:

- AI API integration
- Payment
- Pharmacy map
- Community
- Vet video consultation
- Insurance
- Veterinary diagnosis
- Prescription
- Treatment plan

## Success Criteria

The V1 app should help users answer:

1. Does my pet's current situation look serious?
2. What should I do next?
3. Should I observe, contact a vet, or seek urgent care?
'@ | Set-Content -Encoding UTF8 "$ChangePath\proposal.md"

@'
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
'@ | Set-Content -Encoding UTF8 "$ChangePath\design.md"

@'
# Delta Spec: Pet Health Triage

## ADDED Requirements

### Requirement: View pet profile

The app shall allow the user to view basic pet profile information.

#### Scenario: User views pet profile

- Given the user opens the pet profile screen
- When the system displays pet information
- Then the system shall show pet name, species, age, sex, weight, and known conditions when available

### Requirement: Select abnormal health event type

The app shall allow the user to select an abnormal health event type before starting an assessment flow.

#### Scenario: User starts a health check

- Given the user taps start health check
- When the system displays event type options
- Then the user shall be able to select vomiting, abnormal posture, stool abnormality, or urination abnormality

### Requirement: Upload or capture health event image

The app shall allow the user to upload or capture an image related to the selected health event.

#### Scenario: User uploads an abnormal health image

- Given the user has selected an event type
- When the user opens the photo upload screen
- Then the system shall allow the user to take a photo or upload an image from the device

### Requirement: Show symptom questions by event type

The app shall show structured symptom follow-up questions based on the selected event type.

#### Scenario: User selects vomiting event

- Given the user selected a vomiting event
- When the user opens the symptom questions screen
- Then the system shall show vomiting-related questions such as frequency, color, appetite, energy, and visible blood

#### Scenario: User selects urination abnormality event

- Given the user selected a urination abnormality event
- When the user opens the symptom questions screen
- Then the system shall show urination-related questions such as frequent litter box visits, little or no urine, blood in urine, and crying or straining

### Requirement: Provide non-diagnostic risk level

The app shall provide a non-diagnostic health risk level after the user completes the symptom questions.

#### Scenario: User completes symptom questions

- Given the user has completed symptom questions
- When the system generates an assessment result
- Then the system shall display one of green, yellow, orange, or red risk levels
- And the system shall not use diagnosis, prescription, or treatment-plan wording

### Requirement: Show red-flag symptoms and next-step suggestions

The app shall show red-flag symptoms and next-step suggestions on the result screen.

#### Scenario: Result screen displays safety guidance

- Given the system has generated a risk level
- When the user views the result screen
- Then the system shall show red-flag symptoms
- And the system shall show next-step suggestions
- And if the risk level is red, the system shall recommend seeking urgent veterinary care

### Requirement: Save health event

The app shall allow the user to save the completed health event.

#### Scenario: User saves health event

- Given the user has completed an assessment
- When the user saves the event
- Then the system shall store the event type, event time, risk level, symptom answers, and summary

### Requirement: Generate vet-ready summary

The app shall generate a copyable summary for veterinary communication.

#### Scenario: User generates vet-ready summary

- Given the user has completed a health event assessment
- When the user opens the vet summary screen
- Then the system shall display a copyable summary
- And the summary shall include pet profile, event type, symptom answers, risk level, and owner notes
'@ | Set-Content -Encoding UTF8 "$SpecPath\spec.md"

@'
# Tasks: V1 Pet Health Triage MVP

## 1. App Skeleton

- [x] Create Expo app
- [x] Create basic screens
- [x] Create shared domain types
- [x] Add mock data
- [x] Pass TypeScript check

## 2. Question Flow Engine

- [ ] Create event-type question data structure
- [ ] Support vomiting questions
- [ ] Support abnormal posture questions
- [ ] Support stool abnormality questions
- [ ] Support urination abnormality questions
- [ ] Each question has a stable question id
- [ ] Each question has an answer type
- [ ] UI can render questions dynamically

## 3. Risk Rule Engine

- [ ] Create deterministic risk rules
- [ ] Support green, yellow, orange, and red risk levels
- [ ] Red-flag symptoms can upgrade risk level
- [ ] Add unit tests

## 4. Vet Summary Generator

- [ ] Generate copyable vet-ready summary
- [ ] Summary includes pet profile
- [ ] Summary includes event type
- [ ] Summary includes symptom answers
- [ ] Summary includes risk level
- [ ] Summary uses non-diagnostic language

## 5. Safety and Wording Check

- [ ] UI does not use diagnosis, prescription, or treatment-plan wording
- [ ] Result screen includes safety disclaimer
- [ ] Red risk clearly recommends urgent veterinary care

## 6. V1 Non-Scope Confirmation

- [ ] No AI API integration
- [ ] No payment
- [ ] No pharmacy map
- [ ] No community
- [ ] No vet video consultation
'@ | Set-Content -Encoding UTF8 "$ChangePath\tasks.md"

Write-Host "Spectra artifacts repaired with ASCII-safe content."
Write-Host "Path: $ChangePath"