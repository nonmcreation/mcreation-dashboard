/**
 * @module reports
 * @feature 02-create
 * @function 05-saveAsDraft
 * @summary Save current report state as draft (no publish).
 * @inputs { reportId, payload }
 * @outputs { success: boolean, draftId: string }
 * @depends 03-addDataSource, 04-addWidget
 * @status planned
 */

export function saveAsDraft(reportId, payload) {
  // TODO: implement
  // 1. validate payload
  // 2. write to /api/reports/{reportId}/draft
  // 3. return draftId
}
