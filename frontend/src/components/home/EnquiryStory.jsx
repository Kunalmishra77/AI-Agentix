import Section from '../common/Section'
import { SceneStage, FlowScene, ChatScene, LeadCard, CallScene } from '../scenes'
import { story } from '../../data/home'

/** (a) One message, followed until the visit is confirmed. The clock in the captions is the clock in the chat. */
export default function EnquiryStory() {
  return (
    <Section tone="alt" className="py-12 md:py-24">
      <h2 className="text-display">{story.heading}</h2>
      <SceneStage tone="light" rounded={false} className="agx-story mt-8 !p-0 md:mt-12">
        <FlowScene
          label={story.label}
          phoneCount={2}
          caption={null}
          items={[
            <ChatScene key="c" customer="Rohit Sharma" day="Saturday, sample chat" messages={[
              { from: 'customer', text: 'Hi, Noida mein 2 BHK chahiye', time: '11:02' },
              { from: 'agent', text: 'Namaste Rohit ji! Budget kitna hai, aur kab tak shift hona hai?', time: '11:02' },
              { from: 'customer', text: '80 lakh tak, March mein', time: '11:03' },
              { from: 'agent', text: 'Sector 76 mein 3 options hain. Kal 4 baje site visit rakh dein?', time: '11:03' },
              { from: 'customer', text: 'Haan, theek hai', time: '11:04' },
            ]} />,
            <LeadCard key="l" active note="Saved with the full chat" next="Site visit, Sun 4 pm" />,
            <CallScene key="v" lines={[
              { who: 'ai', text: 'Namaste Rohit ji, aaj 4 baje ki site visit confirm karni thi.' },
              { who: 'Rohit', text: 'Haan, main aa raha hoon.' },
              { who: 'ai', text: 'Badhiya. Location WhatsApp par bhej di hai.' },
            ]} result="Visit confirmed, Sun 4 pm" />,
          ]}
        />
        <ol className="agx-story-steps mt-8 grid gap-5 md:grid-cols-3 md:gap-x-8 lg:mt-10">
          {story.steps.map((s) => (
            <li key={s.time} className="grid grid-cols-[5.5rem_1fr] items-baseline gap-x-4 md:block">
              <span className="font-display text-h4 tabular-nums text-heading md:text-h3">{s.time}</span>
              <p className="text-copy md:mt-1.5">{s.text}</p>
            </li>
          ))}
        </ol>
      </SceneStage>
    </Section>
  )
}
