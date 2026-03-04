"use client"; // This line ensures that the component is rendered on the client side

import { AdminLayout } from "@solidstarters/solid-core-ui";
const layout = ({ children }: { children: React.ReactNode }) => {

  return (
    <AdminLayout>
      {children}
    </AdminLayout>
  );
};

export default layout;
