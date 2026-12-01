import { notFound } from 'next/navigation';
import { CatalogProductPage } from '../../catalog-pages';
export async function generateMetadata({params}: {params: Promise<{id: string}>}) {
  return {title: 'Product ' + (await params).id + ' | PikoBuy Spreadsheet', robots:{index:false, follow:true}};
}
export default async function Page({params}: {params: Promise<{id: string}>}) {
  const {id} = await params;
  if (!/^\d{6,16}$/.test(id)) notFound();
  return <CatalogProductPage id={id}/>;
}
