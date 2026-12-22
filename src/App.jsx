import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { FileText, Info } from 'lucide-react'
import { About } from './components/About'
import { Achievements } from './components/Achievements'
import { BackgroundEffects } from './components/BackgroundEffects'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Modal } from './components/Modal'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { ResumeSection } from './components/ResumeSection'
import { Skills } from './components/Skills'
import { portfolioConfig } from './data/portfolioData'

function App() {
  const [noticeModal, setNoticeModal] = useState({
    isOpen: false,
    title: '',
    description: '',
    codeSnippet: '',
    type: 'info',
  })

  const openNotice = (payload) => {
    setNoticeModal({ isOpen: true, ...payload })
  }

  const closeNotice = () => {
    setNoticeModal((prev) => ({ ...prev, isOpen: false }))
  }

  const handleResumeAction = async (mode = 'download') => {
    const resumePath = portfolioConfig.resumeUrl
    try {
      const response = await fetch(resumePath, { method: 'HEAD' })
      const contentType = response.headers.get('content-type') || ''
      const isPdfAvailable = response.ok && !contentType.includes('text/html')

      if (!isPdfAvailable) {
        throw new Error('Resume file not found')
      }

      if (mode === 'view') {
        window.open(resumePath, '_blank', 'noopener,noreferrer')
      } else {
        const link = document.createElement('a')
        link.href = resumePath
        link.download = portfolioConfig.resumeFileName
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
      }
    } catch {
      openNotice({
        type: 'resume',
        title: 'Add Your Resume PDF',
        description:
          'No broken download link is used here. Once you place your real resume PDF inside the public folder (matching the configured path below), both View Resume and Download Resume will work automatically.',
        codeSnippet: `public/${portfolioConfig.resumeFileName}`,
      })
    }
  }

  const handleSocialPlaceholder = (label) => {
    openNotice({
      type: 'info',
      title: `Configure ${label} URL`,
      description: `This ${label} icon currently uses a placeholder URL. Update it with your real ${label} profile link in src/data/portfolioData.js before deploying.`,
      codeSnippet: `src/data/portfolioData.js -> personalInfo.${label.toLowerCase()}`,
    })
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#050814] text-slate-100">
        <BackgroundEffects />
        <Navbar onResumeClick={() => handleResumeAction('download')} />

        <main>
          <Hero
            onResumeClick={() => handleResumeAction('download')}
            onSocialPlaceholder={handleSocialPlaceholder}
          />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Achievements />
          <Education />
          <ResumeSection
            onDownloadResume={() => handleResumeAction('download')}
            onViewResume={() => handleResumeAction('view')}
          />
          <Contact onSocialPlaceholder={handleSocialPlaceholder} />
        </main>

        <Footer onSocialPlaceholder={handleSocialPlaceholder} />

        <Modal
          isOpen={noticeModal.isOpen}
          onClose={closeNotice}
          title={noticeModal.title}
          maxWidth="max-w-lg"
        >
          <div className="space-y-4">
            <div className="flex items-start gap-3 rounded-xl border border-sky-400/25 bg-sky-500/10 p-4 text-sm leading-relaxed text-slate-200">
              {noticeModal.type === 'resume' ? (
                <FileText className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
              ) : (
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
              )}
              <p>{noticeModal.description}</p>
            </div>

            {noticeModal.codeSnippet && (
              <div className="rounded-xl border border-slate-800 bg-slate-950/90 px-4 py-3 font-mono text-xs text-sky-300">
                {noticeModal.codeSnippet}
              </div>
            )}

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={closeNotice}
                className="gradient-btn rounded-xl px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
              >
                Got It
              </button>
            </div>
          </div>
        </Modal>
      </div>
    </MotionConfig>
  )
}

export default App
