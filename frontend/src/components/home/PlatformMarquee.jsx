import {
  SiOpenai, SiAnthropic, SiClaude, SiGooglegemini, SiMeta, SiMistralai, SiPerplexity,
  SiHuggingface, SiLangchain, SiNvidia, SiGooglecloud, SiN8N, SiZapier, SiSlack, SiHubspot,
  SiMake, SiWhatsapp, SiTwilio, SiRazorpay,
} from 'react-icons/si'
import { platforms } from '../../data/home'
import useMounted from '../../lib/useMounted'

// Tools our software can work with, by name. One still row in one grey: it informs, it does not
// claim a partnership. Use it once on the site (best place: the integrations part of /technology).
const TOOLS = [
  ['WhatsApp', SiWhatsapp], ['Razorpay', SiRazorpay], ['Twilio', SiTwilio], ['HubSpot', SiHubspot], ['Slack', SiSlack],
  ['Zapier', SiZapier], ['Make', SiMake], ['n8n', SiN8N], ['Google Cloud', SiGooglecloud], ['OpenAI', SiOpenai],
  ['Anthropic', SiAnthropic], ['Claude', SiClaude], ['Google Gemini', SiGooglegemini], ['Meta AI', SiMeta], ['Mistral AI', SiMistralai],
  ['Perplexity', SiPerplexity], ['Hugging Face', SiHuggingface], ['LangChain', SiLangchain], ['NVIDIA', SiNvidia],
]

// The brand marks are drawn after hydration only (same-size placeholder in the HTML, name kept as
// aria-label): they were about 22 KB of page HTML (DEV-PENDING A5).
export default function PlatformMarquee() {
  const mounted = useMounted()
  return (
    <section data-tone="light" className="border-b border-line bg-surface py-8 md:py-10">
      <div className="container-x lg:flex lg:items-center lg:justify-between lg:gap-12">
        <p className="text-caption text-body lg:max-w-[220px] lg:shrink-0">{platforms.label}</p>
        <ul className="mt-5 grid grid-cols-7 gap-y-5 sm:flex sm:flex-wrap sm:gap-x-7 lg:mt-0 lg:flex-1 lg:flex-nowrap lg:justify-between lg:gap-x-3">
          {TOOLS.map(([name, Icon]) => (
            <li key={name} title={name} className="text-body-soft">
              {mounted ? <Icon role="img" aria-label={name} className="h-6 w-6" /> : <span role="img" aria-label={name} className="block h-6 w-6" />}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
