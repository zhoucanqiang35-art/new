import { CatalogSearchPage, type SearchParams } from '../catalog-pages';
export const metadata = {title:'Search products | PikoBuy Spreadsheet', robots:{index:false, follow:true}};
export default function Page({searchParams}: {searchParams: SearchParams}) {
  return <CatalogSearchPage searchParams={searchParams}/>;
}
