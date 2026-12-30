// import type { Metadata } from "next";
// import { getTranslations } from "next-intl/server";
import MyStoryClient from './MyStoryClient';

// type Props = {
//   params: Promise<{
//     locale: string;
//   }>;
// };

// export async function generateMetadata({ params }: Props): Promise<Metadata> {
//   const { locale } = await params;

//   const t = await getTranslations({
//     locale,
//     namespace: "MyStoryClientPage",
//   });

//   return {
//     title: t("metadata.title"),
//     description: t("metadata.desc"),
//     alternates: {
//       canonical: `/${locale}/my-story`,
//       languages: {
//         fr: "/fr/my-story",
//         en: "/en/my-story",
//         "x-default": "/fr/my-story",
//       },
//     },
//   };
// }

export default function MyStoryPage() {
  return <MyStoryClient />;
}
