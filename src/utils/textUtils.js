/**
 * Shared text helpers.
 */

export const stripEmojis = (str) =>
  typeof str === "string"
    ? str
        .replace(/[\p{Extended_Pictographic}\p{Emoji_Presentation}\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]|\uFE0E|\uFE0F/gu, "")
        .replace(/\s{2,}/g, " ")
        .trim()
    : "";
