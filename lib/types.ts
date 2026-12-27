export type Lecture = {
  slug: string
  title: string
  drive: string
}
export type Problem = {
  slug: string
  title: string
  platform: 'Codeforces' | 'LeetCode' | 'CSES'
  link: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  rating?: number
  tags: string[]
  topics: string[]
  time: string
  space: string
  sample?: boolean
  featured?: boolean
}
export type Catalog = { lectures: Lecture[]; problems: Problem[] }
