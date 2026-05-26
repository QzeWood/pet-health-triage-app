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
