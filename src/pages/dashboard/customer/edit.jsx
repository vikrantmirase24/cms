import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { MenuEditView } from 'src/sections/customer/view/customer-edit';
// ----------------------------------------------------------------------

const metadata = { title: `Menu View | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <MenuEditView />
    </>
  );
}
