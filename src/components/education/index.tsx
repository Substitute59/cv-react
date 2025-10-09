import { useTranslation } from 'react-i18next'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import educationData from './education.json'

interface EducationEntry {
  title: {
    [key: string]: string;
    en: string;
    fr: string;
  };
  subtitle: {
    [key: string]: string;
    en: string;
    fr: string;
  };
  description: {
    [key: string]: string;
    en: string;
    fr: string;
  };
};

function EducationCard({ educationEntry }: { educationEntry: EducationEntry }) {
    const { i18n } = useTranslation();

    return (
        <Card className="hover:shadow-lg transition-shadow gap-3">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-xl">{educationEntry.title[i18n.language]}</CardTitle>
                        <CardDescription className="text-base">{educationEntry.subtitle[i18n.language]}</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="text-sm text-slate-600">
                    {educationEntry.description[i18n.language].split('\n').map((item: string, key: number) => <p key={key}>{item}</p>)}
                </div>
            </CardContent>
        </Card>
    )
}

function Education() {
    const educationEntries: EducationEntry[] = educationData.entries;

    return educationEntries.map((educationEntry: EducationEntry) => (
        <EducationCard educationEntry={educationEntry} key={educationEntry.title.en} />
    ))
}

export default Education
