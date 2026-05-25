# V1 鞈?摨?Schema

撱箄降鞈?摨恬?Supabase PostgreSQL??

## users

??Supabase Auth 蝞∠???

## pets

| 甈? | ? | 隤芣? |
|---|---|---|
| id | uuid | primary key |
| user_id | uuid | 雿輻??|
| name | text | 敹‵ |
| species | text | V1 隞?cat ?箔蜓 |
| breed | text | ?詨‵ |
| birth_date | date | ?詨‵ |
| sex | text | male / female / unknown |
| neutered | boolean | ?詨‵ |
| weight_kg | numeric | ?詨‵ |
| known_conditions | text[] | ?詨‵ |
| regular_hospital | text | ?詨‵ |
| trusted_vet | text | ?詨‵ |
| created_at | timestamp | ?身 now |
| updated_at | timestamp | ?身 now |

## health_events

| 甈? | ? | 隤芣? |
|---|---|---|
| id | uuid | primary key |
| user_id | uuid | 雿輻??|
| pet_id | uuid | 撠?撖萇 |
| event_type | text | vomiting / abnormal_posture / stool / urination |
| title | text | ?詨‵ |
| status | text | open / closed |
| risk_level | text | green / yellow / orange / red |
| summary | text | 蝪∠?? |
| owner_note | text | 憌潔蜓?酉 |
| occurred_at | timestamp | 雿輻????曉?? |
| created_at | timestamp | ?身 now |
| updated_at | timestamp | ?身 now |

## event_images

| 甈? | ? | 隤芣? |
|---|---|---|
| id | uuid | primary key |
| event_id | uuid | 撠?鈭辣 |
| storage_path | text | Supabase Storage 頝臬? |
| image_type | text | vomit / stool / posture / urine / other |
| created_at | timestamp | ?身 now |

## symptom_answers

| 甈? | ? | 隤芣? |
|---|---|---|
| id | uuid | primary key |
| event_id | uuid | 撠?鈭辣 |
| question_id | text | 蝛拙??? ID |
| question_text | text | 憿舐內???? |
| answer_value | jsonb | ???批捆 |
| created_at | timestamp | ?身 now |

## assessments

| 甈? | ? | 隤芣? |
|---|---|---|
| id | uuid | primary key |
| event_id | uuid | 撠?鈭辣 |
| ai_findings | jsonb | AI 蝯??撓??|
| rule_result | jsonb | 閬?撘?蝯? |
| final_risk_level | text | ?蝯◢?芸?蝝?|
| explanation | text | 雿輻?霈隤芣? |
| recommended_next_step | text | 撱箄降銝?甇?|
| red_flags | text[] | 蝝??? |
| safety_disclaimer | text | 敹‵ |
| created_at | timestamp | ?身 now |

## vet_summaries

| 甈? | ? | 隤芣? |
|---|---|---|
| id | uuid | primary key |
| event_id | uuid | 撠?鈭辣 |
| summary_text | text | ?航?鋆賢停?急?閬?|
| created_at | timestamp | ?身 now |
