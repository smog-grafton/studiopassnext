import { Plus } from 'lucide-react'
import { links } from '@/config/links'
import { questions } from '@/data/content'

export function FAQ() {
  return (
    <section id="faq" className="faq wrap section-space" aria-labelledby="faq-heading">
      <div>
        <h2 className="poster" id="faq-heading">
          Common <em>questions.</em>
        </h2>
        <a className="help-link" href={links.contact}>
          Send a support request
        </a>
      </div>
      <div>
        {questions.map(([question, answer]) => (
          <details key={question} name="faq">
            <summary>
              {question}
              <Plus size={21} />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
