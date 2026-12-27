import type { Lecture } from '../../lib/types'

// Keep each number stable for links and saved progress. Add one row per recording.
const recordings = [
  {
    number: 1,
    drive: 'https://drive.google.com/file/d/1SgyTq6PtJXJroUZ262dsOTqw78xhzUMM/view?usp=sharing',
  },
  {
    number: 2,
    drive: 'https://drive.google.com/file/d/1G_JE1blusaXv6GjpXMgwSBE6hzWBLh0l/view?usp=sharing',
  },
  {
    number: 3,
    drive: 'https://drive.google.com/file/d/1Ra2btBkX-QNFOEDh3F8CsbopsdW1Vl5F/view?usp=sharing',
  },
  {
    number: 4,
    drive: 'https://drive.google.com/file/d/1Vlc8UTknTOXNDKZpLP3MDDG2EwgNj5vR/view?usp=sharing',
  },
  {
    number: 5,
    drive: 'https://drive.google.com/file/d/11NbbYTsy2B4lvVECko18gYrFbXzslLSp/view?usp=sharing',
  },
]

export const lectures: Lecture[] = recordings
  .sort((a, b) => a.number - b.number)
  .map(({ number, drive }, index) => {
    if (!Number.isSafeInteger(number) || number < 1 || number === recordings[index - 1]?.number) {
      throw new Error('Invalid or duplicate lecture number ' + number)
    }
    const label = String(number).padStart(2, '0')
    return { slug: 'lecture-' + label, title: 'Lecture ' + label, drive }
  })
