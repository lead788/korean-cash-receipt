'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestCashReceiptDeduction: { path: "/rest/req_cash_receipt_deduction", method: "POST" },
	getCashReceiptDeduction: { path: "/rest/get_cash_receipt_deduction", method: "POST" },
	requestCashReceiptIssue: { path: "/rest/req_cash_receipt_issue", method: "POST" },
	getCashReceiptIssue: { path: "/rest/get_cash_receipt_issue", method: "POST" },
	requestCashReceiptList: { path: "/rest/req_cash_receipt_list", method: "POST" },
	getCashReceiptList: { path: "/rest/get_cash_receipt_list", method: "POST" },
	requestCashReceiptAmend: { path: "/rest/req_cash_receipt_amend", method: "POST" },
	getCashReceiptAmend: { path: "/rest/get_cash_receipt_amend", method: "POST" },
	requestCashReceiptCancel: { path: "/rest/req_cash_receipt_cancel", method: "POST" },
	getCashReceiptCancel: { path: "/rest/get_cash_receipt_cancel", method: "POST" },
};

/** 현금영수증 소득공제 내역 조회 요청 */
function requestCashReceiptDeduction(input, options) {
	return request(OPS.requestCashReceiptDeduction, input, options);
}

/** 현금영수증 소득공제 내역 결과 조회 */
function getCashReceiptDeduction(input, options) {
	return request(OPS.getCashReceiptDeduction, input, options);
}

/** 현금영수증 조회 요청 */
function requestCashReceiptIssue(input, options) {
	return request(OPS.requestCashReceiptIssue, input, options);
}

/** 현금영수증 결과 조회 */
function getCashReceiptIssue(input, options) {
	return request(OPS.getCashReceiptIssue, input, options);
}

/** 현금영수증 발급내역 조회 요청 */
function requestCashReceiptList(input, options) {
	return request(OPS.requestCashReceiptList, input, options);
}

/** 현금영수증 발급내역 결과 조회 */
function getCashReceiptList(input, options) {
	return request(OPS.getCashReceiptList, input, options);
}

/** 현금영수증 정정 조회 요청 */
function requestCashReceiptAmend(input, options) {
	return request(OPS.requestCashReceiptAmend, input, options);
}

/** 현금영수증 정정 결과 조회 */
function getCashReceiptAmend(input, options) {
	return request(OPS.getCashReceiptAmend, input, options);
}

/** 현금영수증 취소 조회 요청 */
function requestCashReceiptCancel(input, options) {
	return request(OPS.requestCashReceiptCancel, input, options);
}

/** 현금영수증 취소 결과 조회 */
function getCashReceiptCancel(input, options) {
	return request(OPS.getCashReceiptCancel, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForCashReceiptDeduction(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getCashReceiptDeduction({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForCashReceiptIssue(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getCashReceiptIssue({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForCashReceiptList(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getCashReceiptList({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForCashReceiptAmend(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getCashReceiptAmend({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForCashReceiptCancel(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getCashReceiptCancel({ transactionId: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestCashReceiptDeduction: bind(requestCashReceiptDeduction),
		getCashReceiptDeduction: bind(getCashReceiptDeduction),
		requestCashReceiptIssue: bind(requestCashReceiptIssue),
		getCashReceiptIssue: bind(getCashReceiptIssue),
		requestCashReceiptList: bind(requestCashReceiptList),
		getCashReceiptList: bind(getCashReceiptList),
		requestCashReceiptAmend: bind(requestCashReceiptAmend),
		getCashReceiptAmend: bind(getCashReceiptAmend),
		requestCashReceiptCancel: bind(requestCashReceiptCancel),
		getCashReceiptCancel: bind(getCashReceiptCancel),
		waitForCashReceiptDeduction: function (id, options) { return waitForCashReceiptDeduction(id, Object.assign({}, base, options)); },
		waitForCashReceiptIssue: function (id, options) { return waitForCashReceiptIssue(id, Object.assign({}, base, options)); },
		waitForCashReceiptList: function (id, options) { return waitForCashReceiptList(id, Object.assign({}, base, options)); },
		waitForCashReceiptAmend: function (id, options) { return waitForCashReceiptAmend(id, Object.assign({}, base, options)); },
		waitForCashReceiptCancel: function (id, options) { return waitForCashReceiptCancel(id, Object.assign({}, base, options)); },
	};
}

module.exports = requestCashReceiptDeduction;
module.exports.default = requestCashReceiptDeduction;
Object.assign(module.exports, { requestCashReceiptDeduction, getCashReceiptDeduction, requestCashReceiptIssue, getCashReceiptIssue, requestCashReceiptList, getCashReceiptList, requestCashReceiptAmend, getCashReceiptAmend, requestCashReceiptCancel, getCashReceiptCancel, waitForCashReceiptDeduction, waitForCashReceiptIssue, waitForCashReceiptList, waitForCashReceiptAmend, waitForCashReceiptCancel, createClient, ApickError });
