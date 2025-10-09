import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DynamicIcon } from 'lucide-react/dynamic';
import type { IconName } from 'lucide-react/dynamic';
import hobbiesData from './hobbies.json';

interface Hobby {
  icon: string;
  name: {
    [key: string]: string;
    en: string;
    fr: string;
  };
}

function HobbyCard({ hobby }: { hobby: Hobby }) {
    const { i18n } = useTranslation();

    return (
        <div className="flex flex-col items-center gap-2 flex-1">
            <DynamicIcon name={hobby.icon as IconName} />
            <span className="text-slate-600 block text-center">
                {hobby.name[i18n.language].split('\n').map((item: string, key: number) => <p key={key} className={key ? "text-xs" : undefined}>{item}</p>)}
            </span>
        </div>
    )
}

function Hobbies() {
    const { t } = useTranslation();
    const hobbies: Hobby[] = hobbiesData.hobbies;

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-xl">{t("hobbies.title")}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex gap-2">
                    {hobbies.map((hobby: Hobby) => (
                        <HobbyCard hobby={hobby} />
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}

export default Hobbies
