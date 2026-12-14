/**
 * Boards EduAI is sold into today.
 *
 * The API still accepts CBSE / ICSE / State / IB so existing rows keep their
 * value, but the product only ships CBSE content, so offering the rest in the
 * onboarding and profile forms sells something we cannot deliver. Widen this
 * list — not the forms — when a second board goes live.
 */
export const SUPPORTED_BOARDS = ['CBSE'] as const;

export type SupportedBoard = (typeof SUPPORTED_BOARDS)[number];

export const DEFAULT_BOARD: SupportedBoard = 'CBSE';
