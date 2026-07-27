import { Outlet } from 'react-router-dom';

import PageShell from '../components/layout/PageShell';

function RootLayout() {
  return (
    <PageShell>
      <Outlet />
    </PageShell>
  );
}

export default RootLayout;