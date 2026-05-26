$ChangePath = "openspec\changes\v1-pet-health-triage-mvp"
$SpecPath = "$ChangePath\specs\pet-health-triage"

New-Item -ItemType Directory -Force -Path $ChangePath | Out-Null
New-Item -ItemType Directory -Force -Path $SpecPath | Out-Null

$Utf8Bom = New-Object System.Text.UTF8Encoding($true)

$proposal = @'
# Proposal：V1 寵物健康決策輔助 MVP

## 背景

飼主在寵物出現異常狀況時，常見困境不是完全不知道有問題，而是知道寵物「怪怪的」，但無法判斷目前情況是否嚴重、是否需要立即就醫，或是否可以先觀察。

送醫本身具有成本，包含醫療費用、交通時間、候診時間、寵物外出壓力，以及飼主自身的焦慮。因此，本產品的 V1 目標是提供一個非診斷性的健康決策輔助工具，協助飼主在第一時間理解輕重緩急。

## 核心目標

V1 核心一句話：

拍照了解自己寵物目前的健康狀況，看輕重緩急是否需要就醫。

## V1 範圍

V1 聚焦貓咪，優先處理四個高頻健康異常情境：

1. 嘔吐
2. 姿勢異常／母雞蹲
3. 排便異常
4. 排尿異常

## 核心流程

拍照或上傳圖片 → 症狀補充問答 → 初步健康風險分級 → 紅旗症狀提醒 → 下一步行動建議 → 健康事件紀錄 → 就醫摘要

## 非目標

V1 不包含：

- AI API 串接
- 付費功能
- 藥品地圖
- 健康社群
- 獸醫視訊諮詢
- 保險
- 正式醫療診斷
- 開藥或治療方案

## 成功標準

V1 應讓使用者能回答：

1. 我的寵物現在看起來嚴不嚴重？
2. 我現在應該怎麼做？
3. 我應該先觀察、聯絡獸醫，還是立即就醫？
'@

$design = @'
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
'@

$spec = @'
# Delta Spec: 寵物健康決策輔助

## ADDED Requirements

### Requirement: 查看寵物檔案

系統應允許使用者查看寵物基本資料。

#### Scenario: 使用者查看寵物檔案

- Given 使用者進入寵物檔案頁
- When 系統顯示寵物資料
- Then 系統應顯示寵物名稱、物種、年齡、性別、體重與已知疾病等資訊

### Requirement: 選擇健康異常事件類型

系統應允許使用者在開始評估前選擇健康異常事件類型。

#### Scenario: 使用者開始健康檢查

- Given 使用者點擊開始健康檢查
- When 系統顯示事件類型選項
- Then 使用者可以選擇嘔吐、姿勢異常、排便異常或排尿異常

### Requirement: 拍照或上傳健康事件圖片

系統應允許使用者拍照或上傳與健康事件相關的圖片。

#### Scenario: 使用者上傳異常狀況圖片

- Given 使用者已選擇事件類型
- When 使用者進入圖片上傳頁
- Then 系統應允許使用者拍照或從裝置上傳圖片

### Requirement: 根據事件類型顯示症狀補充問題

系統應根據使用者選擇的事件類型，顯示結構化症狀補充問題。

#### Scenario: 使用者選擇嘔吐事件

- Given 使用者選擇嘔吐事件
- When 使用者進入症狀問答頁
- Then 系統應顯示與嘔吐相關的問題，例如嘔吐次數、顏色、食慾、精神與是否有血色

#### Scenario: 使用者選擇排尿異常事件

- Given 使用者選擇排尿異常事件
- When 使用者進入症狀問答頁
- Then 系統應顯示與排尿相關的問題，例如是否頻繁進出貓砂盆、是否尿量很少、是否血尿與是否哀叫

### Requirement: 提供非診斷性風險分級

系統應在使用者完成症狀問答後，提供非診斷性的健康風險分級。

#### Scenario: 使用者完成症狀問答

- Given 使用者已完成症狀問答
- When 系統產生評估結果
- Then 系統應顯示 green、yellow、orange 或 red 其中一種風險分級
- And 系統不得使用診斷、開藥或治療方案等用語

### Requirement: 顯示紅旗症狀與下一步建議

系統應在結果頁顯示紅旗症狀與下一步建議。

#### Scenario: 結果頁顯示安全提醒

- Given 系統已產生風險分級
- When 使用者查看結果頁
- Then 系統應顯示紅旗症狀
- And 系統應顯示下一步建議
- And 若風險等級為 red，系統應建議立即就醫

### Requirement: 儲存健康事件

系統應允許使用者儲存已完成的健康事件。

#### Scenario: 使用者儲存本次健康事件

- Given 使用者已完成評估
- When 使用者儲存事件
- Then 系統應儲存事件類型、時間、風險分級、症狀回答與摘要

### Requirement: 產生就醫摘要

系統應產生可複製的就醫摘要，協助飼主與獸醫溝通。

#### Scenario: 使用者產生就醫摘要

- Given 使用者已完成健康事件評估
- When 使用者進入就醫摘要頁
- Then 系統應顯示可複製的摘要
- And 摘要應包含寵物資料、事件類型、症狀回答、風險分級與飼主備註
'@

$tasks = @'
# Tasks：V1 寵物健康決策輔助 MVP

## 1. App 骨架

- [x] 建立 Expo App
- [x] 建立基礎畫面
- [x] 建立共用 domain types
- [x] 加入 mock data
- [x] 通過 TypeScript 檢查

## 2. Question Flow Engine

- [ ] 建立事件類型對應問題資料結構
- [ ] 支援嘔吐問題
- [ ] 支援姿勢異常問題
- [ ] 支援排便異常問題
- [ ] 支援排尿異常問題
- [ ] 問題需包含穩定 question id
- [ ] 問題需支援 answer type
- [ ] UI 可動態渲染問題

## 3. Risk Rule Engine

- [ ] 建立確定性的風險分級規則
- [ ] 支援 green、yellow、orange、red
- [ ] 紅旗症狀可強制升級風險
- [ ] 加入單元測試

## 4. Vet Summary Generator

- [ ] 產生可複製就醫摘要
- [ ] 摘要包含寵物資料
- [ ] 摘要包含事件類型
- [ ] 摘要包含症狀回答
- [ ] 摘要包含風險分級
- [ ] 摘要使用非診斷性語言

## 5. 安全與用語檢查

- [ ] UI 不出現診斷、開藥、治療方案等用語
- [ ] 結果頁包含安全聲明
- [ ] red 風險明確建議就醫

## 6. 非 V1 範圍確認

- [ ] 不接 AI API
- [ ] 不做付費
- [ ] 不做藥品地圖
- [ ] 不做社群
- [ ] 不做獸醫視訊諮詢
'@

[System.IO.File]::WriteAllText("$ChangePath\proposal.md", $proposal, $Utf8Bom)
[System.IO.File]::WriteAllText("$ChangePath\design.md", $design, $Utf8Bom)
[System.IO.File]::WriteAllText("$SpecPath\spec.md", $spec, $Utf8Bom)
[System.IO.File]::WriteAllText("$ChangePath\tasks.md", $tasks, $Utf8Bom)

Write-Host "Chinese Spectra artifacts written as UTF-8 with BOM."