import { useTranslation } from 'react-i18next'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import experiencesData from './experiences.json'

interface Experience {
    company: string;
    position: {
        [key: string]: string;
        en: string;
        fr: string;
    };
    date: {
        [key: string]: string;
        en: string;
        fr: string;
    };
    missions: {
        [key: string]: string[];
        en: string[];
        fr: string[];
    };
    mode: string;
    platforms: {
        primary: string;
        secondary: string;
    };
    clients: string[];
}

function ExperienceCard({ experience }: { experience: Experience }) {
    const { t, i18n } = useTranslation();

    return (
        <Card className="hover:shadow-lg transition-shadow gap-3">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-xl">{experience.position[i18n.language]}</CardTitle>
                        <CardDescription className="text-base">{experience.company}</CardDescription>
                    </div>
                    <Badge variant="secondary">{experience.date[i18n.language]}</Badge>
                </div>
            </CardHeader>
            <CardContent>
                <ul className="list-disc list-inside mb-8">
                    {experience.missions[i18n.language].map((mission) => (
                        <li key={mission}>{mission}</li>
                    ))}
                </ul>
                <p className="text-sm text-slate-600">{t("experiences.mode.title")} {experience.mode}</p>
                <p className="text-sm text-slate-600">{t("experiences.platforms.primary.title")} {experience.platforms.primary}</p>
                <p className="text-sm text-slate-600">{t("experiences.platforms.secondary.title")} {experience.platforms.secondary}</p>
                <p className="text-sm text-slate-600">{t("experiences.clients.title")} {experience.clients.join(', ')}, ...</p>
            </CardContent>
        </Card>
    )
}

function Experiences() {
    const experiences: Experience[] = experiencesData.experiences;

    return experiences.map((experience: Experience) => (
        <ExperienceCard experience={experience} key={experience.company} />
    ))
}

export default Experiences
