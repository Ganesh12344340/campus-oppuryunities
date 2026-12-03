export const parseDate = (value) => new Date(`${value}T23:59:59`)
export const daysLeft = (value) => Math.ceil((parseDate(value) - new Date()) / 86400000)
export const formatDate = (value) => new Intl.DateTimeFormat('en-IN', { day:'numeric', month:'short', year:'numeric' }).format(new Date(`${value}T00:00:00`))
export const urgency = (value) => {
  const days = daysLeft(value)
  return days < 0 ? 'closed' : days <= 3 ? 'urgent' : days <= 7 ? 'soon' : 'normal'
}
export const isClosed = (item) => daysLeft(item.deadline) < 0
export const reminderDue = (item, tracked) => {
  if (!tracked?.remind || tracked.remind === 'none' || tracked.status === 'Applied' || tracked.status === 'Awaiting result' || tracked.status === 'Selected' || tracked.status === 'Not selected') return false
  const remaining = daysLeft(item.deadline)
  return remaining <= Number(tracked.remind) && remaining >= 0
}
