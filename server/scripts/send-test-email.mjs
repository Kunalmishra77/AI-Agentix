// Owner-run after deploy:  cd server && npm run leads:test-email
// Checks the SMTP login and sends one test email to LEAD_NOTIFY_TO. Nothing is stored.
import 'dotenv/config'
const { sendTestEmail } = await import('../src/leads.mjs')
try {
  const to = await sendTestEmail()
  console.log(`OK: test email sent to ${to.join(', ')}. Check the Inbox AND Spam folder.`)
} catch (err) {
  console.error(`FAILED: ${err.message}`)
  process.exit(1)
}
