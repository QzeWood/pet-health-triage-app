# Design：V1 寵物健康決策輔助 MVP

## 產品原則

本產品不是獸醫診斷工具，而是健康決策輔助工具。所有 UI、流程與資料結構都必須避免使用「診斷、開藥、治療方案」等醫療診斷用語。

建議使用以下語言：

- 初步健康風險評估
- 風險分級
- 紅旗症狀
- 下一步建議
- 就醫摘要
- 健康事件紀錄

避免使用以下語言：

- 診斷
- 開藥
- 治療方案
- 治癒
- 保證準確
- AI 獸醫

## 技術架構

V1 使用 React Native + Expo 建立手機端 App。

App 位於：

app/

主要模組：

- screens：畫面
- domain：共用型別與商業邏輯
- mock：假資料
- navigation：流程導覽
- components：共用 UI 元件

## V1 畫面

V1 應包含：

- HomeScreen
- PetProfileScreen
- EventTypeSelectScreen
- PhotoUploadScreen
- SymptomQuestionsScreen
- AssessmentResultScreen
- EventTimelineScreen
- VetSummaryScreen

## 資料模型

核心 domain types：

- Pet
- HealthEvent
- EventType
- SymptomAnswer
- RiskLevel
- AssessmentResult

## 風險分級

風險分級包含：

- green：可先觀察
- yellow：持續觀察，若症狀持續可考慮就醫
- orange：建議聯絡獸醫或儘快安排就醫
- red：疑似急症，建議立即就醫

## 安全邊界

系統不得宣稱診斷疾病。

若出現紅旗症狀，系統必須建議聯絡獸醫或立即就醫。
