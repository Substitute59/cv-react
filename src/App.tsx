import { useState } from "react"
import { useTranslation } from "react-i18next"
import { Briefcase, GraduationCap, Code, Languages as LanguagesIcon, BookHeart } from "lucide-react"
import { Button } from "./components/ui/button"

import Header from "./components/header"
import Skills from "./components/skills"
import Experiences from "./components/experiences"
import Languages from "./components/languages"
import Education from "./components/education"
import Hobbies from "./components/hobbies"

function App() {
  const { t } = useTranslation();
  const [activeSection, setActiveSection] = useState<'skills' | 'experiences' | 'education' | 'languages' | 'hobbies'>('skills');

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
        <div className="max-w-5xl mx-auto">
          <Header />
          <div className="flex gap-2 mb-6 flex-wrap">
            <Button 
              variant={activeSection === 'skills' ? 'default' : 'outline'}
              onClick={() => setActiveSection('skills')}
              className="gap-2"
            >
              <Code className="w-4 h-4" />
              {t('tabs.skills')}
            </Button>
            <Button 
              variant={activeSection === 'experiences' ? 'default' : 'outline'}
              onClick={() => setActiveSection('experiences')}
              className="gap-2"
            >
              <Briefcase className="w-4 h-4" />
              {t('tabs.experiences')}
            </Button>
            <Button 
              variant={activeSection === 'education' ? 'default' : 'outline'}
              onClick={() => setActiveSection('education')}
              className="gap-2"
            >
              <GraduationCap className="w-4 h-4" />
              {t('tabs.education')}
            </Button>
            <Button 
              variant={activeSection === 'languages' ? 'default' : 'outline'}
              onClick={() => setActiveSection('languages')}
              className="gap-2"
            >
              <LanguagesIcon className="w-4 h-4" />
              {t('tabs.languages')}
            </Button>
            <Button 
              variant={activeSection === 'hobbies' ? 'default' : 'outline'}
              onClick={() => setActiveSection('hobbies')}
              className="gap-2"
            >
              <BookHeart className="w-4 h-4" />
              {t('tabs.hobbies')}
            </Button>
          </div>
          {activeSection === 'skills' && (
            <div className="space-y-4 grid md:grid-cols-2 gap-3">
              <Skills />
            </div>
          )}
          {activeSection === 'experiences' && (
            <div className="space-y-4">
              <Experiences />
            </div>
          )}
          {activeSection === 'education' && (
            <div className="space-y-4 grid md:grid-cols-2 gap-3">
              <Education />
            </div>
          )}
          {activeSection === 'languages' && (
            <div className="space-y-4">
              <Languages />
            </div>
          )}
          {activeSection === 'hobbies' && (
            <div className="space-y-4">
              <Hobbies />
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default App
