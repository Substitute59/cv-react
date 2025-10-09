import { useTranslation } from 'react-i18next'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import languagesData from './languages.json'

interface Language {
  name: string;
  level: string;
  value: number;
}

function LanguageCard({ language }: { language: Language }) {
    return (
        <div className="flex flex-col items-center justify-end gap-1 max-w-32">
            <h2 className="text-sm text-slate-600 text-center">
                {language.name} <span className="text-xs">({language.level})</span>
            </h2>
            <div className="relative size-30">
                <svg className="size-full -rotate-90" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="18" cy="18" r="16" fill="none" className="stroke-current text-gray-200" strokeWidth="2"></circle>
                    <circle cx="18" cy="18" r="16" fill="none" className="stroke-current text-slate-600" strokeWidth="2" strokeDasharray="100" strokeDashoffset={100 - (language.value || 0)} strokeLinecap="round"></circle>
                </svg>
                <div className="absolute top-1/2 start-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                    <span className="text-2xl font-bold text-slate-600">{language.value}%</span>
                </div>
            </div>
        </div>
    )
}

function Languages() {
    const { t } = useTranslation();
    const languages: Language[] = languagesData.languages;

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-xl">{t("languages.title")}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex flex-wrap gap-3">
                    {languages.map((language: Language) => (
                        <LanguageCard language={language} key={language.name} />
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}

export default Languages
