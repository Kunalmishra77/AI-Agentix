/** The redrawn screen's name for an old screenshot path: '/images/work/agentix-crm-lg.webp' -> 'agentix-crm'. */
export const screenName = (src) => /\/images\/work\/(.+?)(?:-lg)?\.webp$/.exec(src || '')?.[1]

/** Every screen that has been redrawn, listed here so asking "is there one?" does not download the drawings. */
const NAMES = new Set(['agentix-conversations', 'agentix-crm', 'agentix-hims-doctor', 'agentix-inbox', 'gym-crm-members', 'gym-crm-today', 'gym-whatsapp-crm-dashboard', 'gym-whatsapp-crm-inbox', 'hair-clinic-platform-doctor-calendar', 'hair-clinic-platform-scan', 'hospital-website-appointment', 'hospital-website-doctors', 'manufacturer-crm-dashboard', 'manufacturer-crm-quotation', 'nri-advisory-assessment', 'nri-advisory-portal', 'premium-gym-website-tour', 'premium-gym-website-trial', 'resort-booking-book', 'restoration-platform-survey-app', 'serviced-apartment-bookings', 'serviced-apartment-folio', 'skincare-platform-quiz', 'socialflow-comment-dm', 'socialflow-inbox', 'socialpush-calendar', 'voicecrm-dashboard', 'voicecrm-live-calls', 'yt-automation-pipeline', 'yt-automation-scenes'])
export const hasScreen = (name) => NAMES.has(name)
