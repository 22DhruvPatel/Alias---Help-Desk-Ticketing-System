// Keep provider/database details out of messages shown in the browser.
export function safeErrorMessage(context, error) {
  if (error) console.error(`[Alias] ${context}`, error);
  return "Something went wrong. Please try again. If the problem continues, contact support.";
}
