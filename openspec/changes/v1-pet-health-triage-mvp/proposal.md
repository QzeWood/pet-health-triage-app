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
