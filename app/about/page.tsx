import type {Metadata} from "next";
import {useTranslations} from "next-intl";

export const metadata: Metadata = {
    title: "About",
    description: "About page",
};


export default function AboutPage() {
    const t = useTranslations("about")

    return (
        <div className="">
            <h1 className="">{t(`Title`)}</h1>
            <p className="">{t(`Text`)}</p>
        </div>
    );
}

