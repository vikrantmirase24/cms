import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { MenuView } from 'src/sections/customer/view/customer-view';
// ----------------------------------------------------------------------

const metadata = { title: `Menu View | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <MenuView />
    </>
  );
}
