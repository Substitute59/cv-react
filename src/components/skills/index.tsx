import { useTranslation } from 'react-i18next'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import skillsData from './skills.json'

interface Skill {
  label: {
    [key: string]: string;
    en: string;
    fr: string;
  };
  values: {
    [key: string]: number | undefined;
  };
}

function SkillCard({ skill }: { skill: Skill }) {
    const { i18n } = useTranslation();

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-xl">{skill.label[i18n.language]}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex flex-wrap gap-3">
                    {Object.keys(skill.values).map((value: string) => (
                        <div key={value} className="flex flex-col items-center justify-end gap-1 max-w-32">
                            <h2 className="text-sm text-slate-600 text-center">{value}</h2>
                            <div className="relative size-30">
                                <svg className="size-full -rotate-90" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="18" cy="18" r="16" fill="none" className="stroke-current text-gray-200" strokeWidth="2"></circle>
                                    <circle cx="18" cy="18" r="16" fill="none" className="stroke-current text-slate-600" strokeWidth="2" strokeDasharray="100" strokeDashoffset={100 - (skill.values[value] || 0)} strokeLinecap="round"></circle>
                                </svg>
                                <div className="absolute top-1/2 start-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                                    <span className="text-2xl font-bold text-slate-600">{skill.values[value]}%</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}

function Skills() {
    const skills: Skill[] = skillsData.skills;

    return skills.map((skill: Skill) => (
        <SkillCard skill={skill} key={skill.label.en} />
    ))
}

export default Skills
