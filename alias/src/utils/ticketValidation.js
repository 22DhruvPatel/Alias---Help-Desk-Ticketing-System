const CATEGORIES = ["Hardware", "Software", "Network", "Access"];
const PRIORITIES = ["Low", "Medium", "High", "Critical"];
const STATUSES = ["Open", "In Progress", "Pending User Response", "Resolved"];

export { CATEGORIES, PRIORITIES, STATUSES };

export function cleanText(value = "") {
  return String(value).replace(/[<>]/g, "").trim();
}

export function validateTicket(ticket) {
  const errors = {};
  if (!cleanText(ticket.title)) errors.title = "A ticket title is required.";
  if (!CATEGORIES.includes(ticket.category)) errors.category = "Choose a valid category.";
  if (!PRIORITIES.includes(ticket.priority)) errors.priority = "Choose a valid priority.";
  const descriptionLength = cleanText(ticket.description).length;
  if (descriptionLength < 20 || descriptionLength > 2000) {
    errors.description = "Description must be between 20 and 2,000 characters.";
  }
  return errors;
}

export function validateComment(comment) {
  const length = cleanText(comment).length;
  return length > 0 && length <= 1000 ? "" : "Comment must be between 1 and 1,000 characters.";
}
