import Head from 'next/head'
import PoemEditor from '@/components/PoemEditor'

export default function Home() {
  return (
    <>
      <Head>
        <title>Poem Verse Highlighter</title>
      </Head>
      <main>
        <PoemEditor />
      </main>
    </>
  )
}
