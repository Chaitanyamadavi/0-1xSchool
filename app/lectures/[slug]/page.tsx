import { notFound } from 'next/navigation'
import { lectures } from '@/content/lectures'
import { LecturePlayer } from '@/components/playlist'

export const dynamicParams = false
export const generateStaticParams = () => lectures.map(({ slug }) => ({ slug }))

type Props = { params: Promise<{ slug: string }> }
async function lesson({ params }: Props) {
  const { slug } = await params
  return lectures.find((l) => l.slug === slug) ?? notFound()
}

export async function generateMetadata(props: Props) {
  return { title: (await lesson(props)).title }
}

export default async function Page(props: Props) {
  return <LecturePlayer slug={(await lesson(props)).slug} />
}
