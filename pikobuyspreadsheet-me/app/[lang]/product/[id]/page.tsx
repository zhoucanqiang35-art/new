import { notFound } from 'next/navigation';
import { CatalogProductPage } from '../../../catalog-pages';
import { isLanguage, labels } from '../../../catalog-language';
export async function generateMetadata({params}: {params: Promise<{lang: string; id: string}>}) {
  const {lang,id} = await params;
  return {title: (isLanguage(lang) ? labels(lang).details : 'Product') + ' ' + id + ' | PikoBuy Spreadsheet', robots:{index:false, follow:true}};
}
export default async function Page({params}: {params: Promise<{lang: string; id: string}>}) {
  const {lang,id} = await params;
  if (!isLanguage(lang) || !/^\d{6,16}$/.test(id)) notFound();
  return <CatalogProductPage lang={lang} id={id}/>;
}
