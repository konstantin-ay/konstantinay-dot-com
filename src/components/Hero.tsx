import { usePostHog } from '@posthog/react'
import { content } from '../lib/content'
import { ContactInline } from './ContactInline'
import { Typewriter } from './Typewriter'

export function Hero() {
  const posthog = usePostHog()

  return (
    <div className='max-w-[min(900px,100%)] text-center md:text-left'>
      <h1 className='fade-up fade-up-0 select-none font-sans font-bold tracking-[-0.035em] leading-[0.95] text-fg text-[clamp(1.75rem,8vw,6rem)] whitespace-nowrap'>
        <Typewriter
          prefix={content.typewriter.prefix}
          attempts={content.typewriter.attempts}
          final={content.typewriter.final}
          shuffle={content.typewriter.shuffle}
        />
      </h1>

      <p className='fade-up fade-up-1 mt-3 max-w-[640px] text-base text-muted md:mt-8 md:text-lg'>
        {content.bio} {content.company.lead}
        <a
          href={content.company.url}
          onClick={() => posthog.capture('company_link_clicked')}
          className='text-link underline decoration-rule decoration-1 underline-offset-4 transition-colors duration-150 hover:text-link-hover hover:decoration-current'
        >
          {content.company.name}
        </a>
        . <ContactInline />
      </p>
    </div>
  )
}
