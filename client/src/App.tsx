import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { fetchSiteContent } from './api'
import { Layout } from './components/Layout'
import { Seo } from './components/Seo'
import { BookingPage } from './pages/BookingPage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { ServicesPage } from './pages/ServicesPage'
import type { SiteContent } from './types'

function App() {
  const [content, setContent] = useState<SiteContent | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchSiteContent()
      .then((data) => setContent(data))
      .catch((requestError) =>
        setError(
          requestError instanceof Error
            ? requestError.message
            : 'Failed to load site content.',
        ),
      )
  }, [])
  if (error) {
    return (
      <div className="feedback-screen">
        <Seo title="Loading error" description="The site content could not be loaded." />
        <h1>Unable to load the site content</h1>
        <p>{error}</p>
      </div>
    )
  }

  if (!content) {
    return (
      <div className="feedback-screen">
        <h1>Loading project content...</h1>
      </div>
    )
  }

  return (
    <Layout brandName={content.brandName} phone={content.contact.phone}>
      <Routes>
        <Route path="/" element={<HomePage content={content} />} />
        <Route path="/services" element={<ServicesPage content={content} />} />
        <Route path="/booking" element={<BookingPage content={content} />} />
        <Route path="/contact" element={<ContactPage content={content} />} />
        <Route
          path="*"
          element={
            <div className="feedback-screen">
              <Seo title="Not found" description="This page does not exist." />
              <h1>Page not found</h1>
            </div>
          }
        />
      </Routes>
    </Layout>
  )
}

export default App
