export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface RequestCashReceiptDeductionInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
}
/** 현금영수증 소득공제 내역 조회 요청 */
export function requestCashReceiptDeduction(input: RequestCashReceiptDeductionInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetCashReceiptDeductionInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 현금영수증 소득공제 내역 결과 조회 */
export function getCashReceiptDeduction(input: GetCashReceiptDeductionInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestCashReceiptIssueInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 발급수단번호(휴대전화·주민등록번호·카드·사업자등록번호) */
	receipt_no: string;
	/** 총 거래금액(원) */
	amount: string;
	/** 같은 발급을 두 번 처리하지 않게 하는 요청 키 */
	idempotency_key: string;
	/** 용도구분 0 소득공제 · 1 지출증빙. 기본 0 */
	purpose?: string;
	/** 거래유형 01 과세 · 02 면세 · 03 간이. 기본 01 */
	transaction_type?: string;
	/** 거래일자 8자리. 없으면 오늘 */
	transaction_date?: string;
	/** 거래 메모 */
	memo?: string;
	/** 가맹점 사업자등록번호. 없으면 로그인 세션 값 */
	tin?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
}
/** 현금영수증 조회 요청 */
export function requestCashReceiptIssue(input: RequestCashReceiptIssueInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetCashReceiptIssueInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 현금영수증 결과 조회 */
export function getCashReceiptIssue(input: GetCashReceiptIssueInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestCashReceiptListInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 조회 시작일 8자리. 없으면 오늘 */
	from?: string;
	/** 조회 종료일 8자리. 없으면 오늘 */
	to?: string;
	/** 승인번호로 한 건만 조회 */
	approval_no?: string;
	/** 발급수단번호로 조회 */
	receipt_no?: string;
	/** 거래구분 0 승인 · 1 취소 */
	transaction_class?: string;
	/** 거래유형 01 과세 · 02 면세 · 03 간이 */
	transaction_type?: string;
	/** 가맹점 사업자등록번호. 없으면 로그인 세션 값 */
	tin?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
}
/** 현금영수증 발급내역 조회 요청 */
export function requestCashReceiptList(input: RequestCashReceiptListInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetCashReceiptListInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 현금영수증 발급내역 결과 조회 */
export function getCashReceiptList(input: GetCashReceiptListInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestCashReceiptAmendInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 당초 발급 승인번호 */
	approval_no: string;
	/** 발급수단번호(휴대전화·주민등록번호·카드·사업자등록번호) */
	receipt_no: string;
	/** 정정할 총 거래금액(원) */
	amount: string;
	/** 용도구분 0 소득공제 · 1 지출증빙. 기본 0 */
	purpose?: string;
	/** 거래유형 01 과세 · 02 면세 · 03 간이. 기본 01 */
	transaction_type?: string;
	/** 가맹점 사업자등록번호. 없으면 로그인 세션 값 */
	tin?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
}
/** 현금영수증 정정 조회 요청 */
export function requestCashReceiptAmend(input: RequestCashReceiptAmendInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetCashReceiptAmendInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 현금영수증 정정 결과 조회 */
export function getCashReceiptAmend(input: GetCashReceiptAmendInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestCashReceiptCancelInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 당초 발급 승인번호 */
	approval_no: string;
	/** 취소사유 1 거래취소 · 2 발급오류 · 3 기타. 기본 1 */
	cancel_reason?: string;
	/** 당초 거래일자 8자리. 없으면 발급내역에서 찾는다 */
	origin_transaction_date?: string;
	/** 당초 발급 때 쓴 발급수단번호(휴대전화·주민등록번호·카드·사업자등록번호) */
	receipt_no: string;
	/** 당초 총 거래금액. 없으면 발급내역 값 */
	amount?: string;
	/** 용도구분 0 소득공제 · 1 지출증빙. 없으면 발급내역 값 */
	purpose?: string;
	/** 당초 거래를 찾을 조회 시작일 8자리. 없으면 최근 31일을 최신부터 찾는다 */
	lookup_from?: string;
	/** 당초 거래를 찾을 조회 종료일 8자리. 없으면 조회 시작일까지 */
	lookup_to?: string;
	/** 가맹점 사업자등록번호. 없으면 로그인 세션 값 */
	tin?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
}
/** 현금영수증 취소 조회 요청 */
export function requestCashReceiptCancel(input: RequestCashReceiptCancelInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetCashReceiptCancelInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 현금영수증 취소 결과 조회 */
export function getCashReceiptCancel(input: GetCashReceiptCancelInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export function waitForCashReceiptDeduction(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForCashReceiptIssue(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForCashReceiptList(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForCashReceiptAmend(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForCashReceiptCancel(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	requestCashReceiptDeduction(input: RequestCashReceiptDeductionInput, options?: ApickOptions): Promise<ApickResponse>;
	getCashReceiptDeduction(input: GetCashReceiptDeductionInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestCashReceiptIssue(input: RequestCashReceiptIssueInput, options?: ApickOptions): Promise<ApickResponse>;
	getCashReceiptIssue(input: GetCashReceiptIssueInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestCashReceiptList(input: RequestCashReceiptListInput, options?: ApickOptions): Promise<ApickResponse>;
	getCashReceiptList(input: GetCashReceiptListInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestCashReceiptAmend(input: RequestCashReceiptAmendInput, options?: ApickOptions): Promise<ApickResponse>;
	getCashReceiptAmend(input: GetCashReceiptAmendInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestCashReceiptCancel(input: RequestCashReceiptCancelInput, options?: ApickOptions): Promise<ApickResponse>;
	getCashReceiptCancel(input: GetCashReceiptCancelInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	waitForCashReceiptDeduction(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForCashReceiptIssue(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForCashReceiptList(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForCashReceiptAmend(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForCashReceiptCancel(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof requestCashReceiptDeduction;
export default main;
