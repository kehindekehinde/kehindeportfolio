import { Link } from 'react-router-dom'
import { Page } from '../components/bits'

export default function NotFound() {
  return (
    <Page label="404">
      <main className="wrap grid min-h-[80vh] place-content-center gap-5 pt-24 text-center">
        <h1 className="text-[clamp(44px,7vw,88px)] tracking-tightest">This flow has a dead end.</h1>
        <p className="mx-auto max-w-[42ch] text-mute">The page you followed doesn’t exist. Head back and pick another path.</p>
        <Link to="/" className="btn btn-pri mx-auto">Back to the homepage</Link>
      </main>
    </Page>
  )
}
