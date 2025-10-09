import { useTranslation } from 'react-i18next';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Mail, Phone, Github, Linkedin, Globe } from "lucide-react";
import profile from "@/assets/profile.jpg";

function Header() {
    const { t, i18n } = useTranslation();
    
    function handleClick(lang: string): void {
        i18n.changeLanguage(lang);
    }

    return (
        <>
            <Card className="mb-6 overflow-hidden pt-0">
                <div className="bg-slate-500 h-32 pt-3 pr-3 flex justify-end align-middle">
                    <Button variant="link" className={i18n.language === 'fr' ? 'underline decoration-2 text-slate-200' : 'text-slate-200'} onClick={() => handleClick('fr')}>FR</Button>
                    <span className="pt-[6px] text-slate-100">/</span>
                    <Button variant="link" className={i18n.language === 'en' ? 'underline decoration-2 text-slate-200' : 'text-slate-200'} onClick={() => handleClick('en')}>EN</Button>
                </div>
                <CardHeader className="relative -mt-16 pb-2">
                    <div className="flex items-start gap-6">
                        <div className="w-32 h-32 rounded-full bg-white border-4 border-white shadow-lg flex items-center justify-center text-4xl font-bold text-slate-600">
                            <img src={profile} alt={t("header.photoAlt")} className="w-full h-full object-cover rounded-full" />
                        </div>
                        <div className="flex-1 mt-12">
                            <CardTitle className="text-3xl mb-1">
                                Jonathan DEBAERE
                            </CardTitle>
                            <CardDescription className="text-lg text-slate-600">
                                {t('header.jobTitle')}
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-4 mb-4 text-sm text-slate-600">
                        <a target="_blank" href="mailto:jonathan.debaere@gmail.com" className="flex items-center gap-2">
                            <Mail className="w-4 h-4" />
                            jonathan.debaere@gmail.com
                        </a>
                        <a target="_blank" href="tel:+33652085459" className="flex items-center gap-2">
                            <Phone className="w-4 h-4" />
                            06 52 08 54 59
                        </a>
                        <a target="_blank" href="https://maps.app.goo.gl/AVCkH3nZGKpAmyNn6" className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            Béthencourt (59540), France
                        </a>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                        <Button asChild variant="outline" size="sm" className="gap-2">
                            <a href="https://github.com/Substitute59" target="_blank">
                                <Github className="w-4 h-4" />
                                Substitute59
                            </a>
                        </Button>
                        <Button asChild variant="outline" size="sm" className="gap-2">
                            <a href="https://www.linkedin.com/in/jonathan-debaere" target="_blank">
                                <Linkedin className="w-4 h-4" />
                                jonathan-debaere
                            </a>
                        </Button>
                        <Button asChild variant="outline" size="sm" className="gap-2">
                            <a href="https://www.salesforce.com/trailblazer/jdebaere" target="_blank">
                                <Globe className="w-4 h-4" />
                                trailblazer/jdebaere
                            </a>
                        </Button>
                    </div>
                    <p className="text-slate-700 leading-relaxed">
                        {t('header.presentation')}
                    </p>
                </CardContent>
            </Card>
        </>
    )
}

export default Header
