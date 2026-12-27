import '@fontsource-variable/geist'
import './globals.css'
import type { Metadata } from 'next'
import { Shell } from '@/components/shell'
import { School } from '@/components/progress'
import { siteUrl } from '@/lib/site'
import { catalog } from '@/lib/content'

export const metadata: Metadata = {
  metadataBase: siteUrl,
  openGraph: {
    siteName: '0-1xSchool',
    type: 'website',
    images: [{ url: '/valley.webp', alt: 'A programmer overlooking a moonlit valley' }],
  },
  title: {
    default: '0-1xSchool | Learn C++ and Competitive Programming',
    template: '%s | 0-1xSchool',
  },
  description:
    'Learn C++ with Chaitanya Madavi. Follow a competitive programming roadmap, explore worked examples and track your practice across Codeforces, CSES and LeetCode.',
  authors: [{ name: 'Chaitanya Madavi' }],
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch{}',
          }}
        />
        <School catalog={catalog}>
          <Shell>{children}</Shell>
        </School>
      </body>
    </html>
  )
}
