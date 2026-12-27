import { Marked } from 'marked'
import hljs from 'highlight.js/lib/core'
import cpp from 'highlight.js/lib/languages/cpp'
import { CopyCode } from './actions'
hljs.registerLanguage('cpp', cpp)
const md = new Marked({
  renderer: {
    html() {
      return ''
    },
  },
})
export function Markdown({ body }: { body: string }) {
  const tokens = md.lexer(body)
  return (
    <div className="prose">
      {tokens.map((token, i) =>
        token.type === 'code' ? (
          <div className="code" key={i}>
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-1.5 text-xs text-slate-300">
              C++
              <CopyCode code={token.text} />
            </div>
            <pre tabIndex={0}>
              <code
                dangerouslySetInnerHTML={{
                  __html: hljs.highlight(token.text, { language: 'cpp' }).value,
                }}
              />
            </pre>
          </div>
        ) : (
          <div key={i} dangerouslySetInnerHTML={{ __html: md.parser([token]) }} />
        ),
      )}
    </div>
  )
}
