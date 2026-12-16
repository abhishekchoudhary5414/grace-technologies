import React from 'react';
import { AdminLayout } from '@/components/admin/layout/AdminLayout/AdminLayout';
import EmailClient from '@/components/admin/email/EmailClient';

export default function AdminEmailPage() {
  return (
    <AdminLayout activePath="/admin/email" title="Email Clicks">
      <EmailClient />
    </AdminLayout>
  );
}
