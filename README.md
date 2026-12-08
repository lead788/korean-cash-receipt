# korean-cash-receipt — 현금영수증 발급·소득공제 내역 조회 (Korean cash receipt records)

[![npm](https://img.shields.io/npm/v/korean-cash-receipt.svg)](https://www.npmjs.com/package/korean-cash-receipt) [![license](https://img.shields.io/npm/l/korean-cash-receipt.svg)](LICENSE)

**현금영수증 발급내역, 소득공제 내역, 정정·취소 내역을 본인 승인으로 받아오는 Node.js 라이브러리.** Fetch Korean cash receipt issuance, deduction, amendment and cancellation records.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

[에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-cash-receipt) · [인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-cash-receipt) · [개발가이드](https://apick.app/dev_guide/data_cash_receipt_deduction?utm_source=github&utm_medium=lib&utm_campaign=korean-cash-receipt) · [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-cash-receipt) · [전체 API](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-cash-receipt)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-cash-receipt)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

## 30초 시작

```bash
npm install korean-cash-receipt
```

```js
const { requestCashReceiptDeduction } = require('korean-cash-receipt');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await requestCashReceiptDeduction({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
console.log(result.data);
```

## 에이픽 인증키 발급받기

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-cash-receipt)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-cash-receipt)의 내 정보에서 API 인증키를 발급받아 복사합니다.
3. 터미널에서 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. 시작 방법은 [시작하기 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-cash-receipt)에서 자세히 볼 수 있습니다.

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-cash-receipt)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await requestCashReceiptDeduction({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' }, { test: true });
```

## REST API 로 직접 호출하기 (RESTful 연동 가이드)

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app` 이고, 인증은 `Authorization: Bearer <인증키>` 헤더로 합니다. 주소 끝에 `/test` 를 붙이면 요금 없이 응답 형식을 확인할 수 있습니다.

**현금영수증 소득공제 내역 조회 요청** — 요금 없이 먼저 확인(`/test`):

```bash
curl -X POST https://apick.app/rest/req_cash_receipt_deduction/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","telco":"sample-telco"}'
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다:

```bash
curl -X POST https://apick.app/rest/req_cash_receipt_deduction \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","telco":"sample-telco"}'
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다.
- 모든 입력값·응답 예시·오류 코드는 [현금영수증 소득공제 내역 조회 요청 개발가이드](https://apick.app/dev_guide/data_cash_receipt_deduction?utm_source=github&utm_medium=lib&utm_campaign=korean-cash-receipt)에 있습니다.

## 라이브러리로 바로 호출하기

먼저 `npm install korean-cash-receipt` 를 한 뒤 한 줄로 응답을 확인해 볼 수 있습니다(Node.js 18+).

```bash
node -e "require('korean-cash-receipt').requestCashReceiptDeduction({'name':'sample-name','birthDate':'sample-birthDate','phone':'sample-phone','authProvider':'sample-authProvider','telco':'sample-telco'}, { test: true }).then(console.log)"
```

코드에서는 인증키를 환경변수(`APICK_API_KEY`)로 두면 옵션 없이 바로 호출됩니다.

```js
const { requestCashReceiptDeduction } = require('korean-cash-receipt');

const result = await requestCashReceiptDeduction({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
console.log(result);
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `requestCashReceiptDeduction()` | 현금영수증 소득공제 내역 조회 요청 | 20P |
| `getCashReceiptDeduction()` | 현금영수증 소득공제 내역 결과 조회 | 개발가이드 참고 |
| `requestCashReceiptIssue()` | 현금영수증 조회 요청 | 20P |
| `getCashReceiptIssue()` | 현금영수증 결과 조회 | 개발가이드 참고 |
| `requestCashReceiptList()` | 현금영수증 발급내역 조회 요청 | 20P |
| `getCashReceiptList()` | 현금영수증 발급내역 결과 조회 | 개발가이드 참고 |
| `requestCashReceiptAmend()` | 현금영수증 정정 조회 요청 | 20P |
| `getCashReceiptAmend()` | 현금영수증 정정 결과 조회 | 개발가이드 참고 |
| `requestCashReceiptCancel()` | 현금영수증 취소 조회 요청 | 20P |
| `getCashReceiptCancel()` | 현금영수증 취소 결과 조회 | 개발가이드 참고 |
| `waitForCashReceiptDeduction(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForCashReceiptIssue(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForCashReceiptList(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForCashReceiptAmend(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForCashReceiptCancel(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `requestCashReceiptDeduction(input, options?)` — 현금영수증 소득공제 내역 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |

### `getCashReceiptDeduction(input, options?)` — 현금영수증 소득공제 내역 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestCashReceiptIssue(input, options?)` — 현금영수증 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `receipt_no` | string | 필수 | 발급수단번호(휴대전화·주민등록번호·카드·사업자등록번호) |
| `amount` | string | 필수 | 총 거래금액(원) |
| `idempotency_key` | string | 필수 | 같은 발급을 두 번 처리하지 않게 하는 요청 키 |
| `purpose` | string | 선택 | 용도구분 0 소득공제 · 1 지출증빙. 기본 0 |
| `transaction_type` | string | 선택 | 거래유형 01 과세 · 02 면세 · 03 간이. 기본 01 |
| `transaction_date` | string | 선택 | 거래일자 8자리. 없으면 오늘 |
| `memo` | string | 선택 | 거래 메모 |
| `tin` | string | 선택 | 가맹점 사업자등록번호. 없으면 로그인 세션 값 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |

### `getCashReceiptIssue(input, options?)` — 현금영수증 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestCashReceiptList(input, options?)` — 현금영수증 발급내역 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `from` | string | 선택 | 조회 시작일 8자리. 없으면 오늘 |
| `to` | string | 선택 | 조회 종료일 8자리. 없으면 오늘 |
| `approval_no` | string | 선택 | 승인번호로 한 건만 조회 |
| `receipt_no` | string | 선택 | 발급수단번호로 조회 |
| `transaction_class` | string | 선택 | 거래구분 0 승인 · 1 취소 |
| `transaction_type` | string | 선택 | 거래유형 01 과세 · 02 면세 · 03 간이 |
| `tin` | string | 선택 | 가맹점 사업자등록번호. 없으면 로그인 세션 값 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |

### `getCashReceiptList(input, options?)` — 현금영수증 발급내역 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestCashReceiptAmend(input, options?)` — 현금영수증 정정 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `approval_no` | string | 필수 | 당초 발급 승인번호 |
| `receipt_no` | string | 필수 | 발급수단번호(휴대전화·주민등록번호·카드·사업자등록번호) |
| `amount` | string | 필수 | 정정할 총 거래금액(원) |
| `purpose` | string | 선택 | 용도구분 0 소득공제 · 1 지출증빙. 기본 0 |
| `transaction_type` | string | 선택 | 거래유형 01 과세 · 02 면세 · 03 간이. 기본 01 |
| `tin` | string | 선택 | 가맹점 사업자등록번호. 없으면 로그인 세션 값 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |

### `getCashReceiptAmend(input, options?)` — 현금영수증 정정 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestCashReceiptCancel(input, options?)` — 현금영수증 취소 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `approval_no` | string | 필수 | 당초 발급 승인번호 |
| `cancel_reason` | string | 선택 | 취소사유 1 거래취소 · 2 발급오류 · 3 기타. 기본 1 |
| `origin_transaction_date` | string | 선택 | 당초 거래일자 8자리. 없으면 발급내역에서 찾는다 |
| `receipt_no` | string | 필수 | 당초 발급 때 쓴 발급수단번호(휴대전화·주민등록번호·카드·사업자등록번호) |
| `amount` | string | 선택 | 당초 총 거래금액. 없으면 발급내역 값 |
| `purpose` | string | 선택 | 용도구분 0 소득공제 · 1 지출증빙. 없으면 발급내역 값 |
| `lookup_from` | string | 선택 | 당초 거래를 찾을 조회 시작일 8자리. 없으면 최근 31일을 최신부터 찾는다 |
| `lookup_to` | string | 선택 | 당초 거래를 찾을 조회 종료일 8자리. 없으면 조회 시작일까지 |
| `tin` | string | 선택 | 가맹점 사업자등록번호. 없으면 로그인 세션 값 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |

### `getCashReceiptCancel(input, options?)` — 현금영수증 취소 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## 승인 후 결과 받기 — `waitForCashReceiptDeduction`

```js
const { requestCashReceiptDeduction, waitForCashReceiptDeduction } = require('korean-cash-receipt');
const accepted = await requestCashReceiptDeduction({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForCashReceiptDeduction(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForCashReceiptIssue`

```js
const { requestCashReceiptIssue, waitForCashReceiptIssue } = require('korean-cash-receipt');
const accepted = await requestCashReceiptIssue({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', receipt_no: 'sample-receipt_no', amount: 'sample-amount', idempotency_key: 'sample-idempotency_key', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForCashReceiptIssue(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForCashReceiptList`

```js
const { requestCashReceiptList, waitForCashReceiptList } = require('korean-cash-receipt');
const accepted = await requestCashReceiptList({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForCashReceiptList(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForCashReceiptAmend`

```js
const { requestCashReceiptAmend, waitForCashReceiptAmend } = require('korean-cash-receipt');
const accepted = await requestCashReceiptAmend({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', approval_no: 'sample-approval_no', receipt_no: 'sample-receipt_no', amount: 'sample-amount', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForCashReceiptAmend(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForCashReceiptCancel`

```js
const { requestCashReceiptCancel, waitForCashReceiptCancel } = require('korean-cash-receipt');
const accepted = await requestCashReceiptCancel({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', approval_no: 'sample-approval_no', receipt_no: 'sample-receipt_no', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForCashReceiptCancel(accepted.data.transactionId);
```

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-cash-receipt) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

## 자주 묻는 질문

**어떻게 동작하나요?**

접수 함수로 인증 요청을 보내면 사용자가 휴대폰에서 승인합니다. 승인과 결과 준비가 끝날 때까지 wait 함수가 기다린 뒤 결과를 돌려줍니다. 승인 유효시간은 5분입니다.

**본인 명의가 아니어도 되나요?**

아니요. 조회 대상 본인이 본인 명의 휴대폰으로 승인해야 결과를 받을 수 있습니다.

**오류 응답은 요금이 차감되나요?**

아니요. 오류 응답은 요금이 차감되지 않고, 정상 처리된 요청에만 포인트가 차감됩니다.

**먼저 요금 없이 연동을 확인할 수 있나요?**

`{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 요청·응답 형식을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-etax-invoice | [npm](https://www.npmjs.com/package/korean-etax-invoice) | [GitHub](https://github.com/lead788/korean-etax-invoice) |

## 링크

- [개발가이드](https://apick.app/dev_guide/data_cash_receipt_deduction?utm_source=github&utm_medium=lib&utm_campaign=korean-cash-receipt)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-cash-receipt)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
