/** Shared copy for Before you begin preamble (ODS template). */

export const BYB_PAGE_TITLE = 'Before you begin';

export const BYB_ESTIMATED_TIME_HEADING = 'Estimated time to complete';

export const BYB_LEAD_BEFORE_FORM_NAME =
  'Please review the following information before starting your ';

export const BYB_LEAD_AFTER_FORM_NAME = '.';

export function buildBybLead(formName: string): string {
  return `${BYB_LEAD_BEFORE_FORM_NAME}${formName}${BYB_LEAD_AFTER_FORM_NAME}`;
}

/** Display name inserted into the lead — join title lines from form content. */
export function bybFormNameFromTitleLines(
  lines: readonly string[],
): string {
  return lines.join(' ');
}
