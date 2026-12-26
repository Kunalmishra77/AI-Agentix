import social from './groups/social'
import crm from './groups/crm'
import health from './groups/health'
import business from './groups/business'

/** name -> screen definition. Each group file is owned by one person. */
export const screens = { ...social, ...crm, ...health, ...business }
