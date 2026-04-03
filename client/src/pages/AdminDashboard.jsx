import React from 'react';
import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function AdminDashboard() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-20">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {t('dashboard.admin.title')}
          </h1>
          <p className="text-gray-600 mb-8">
            Coming soon - Use Meku to generate content for this page
          </p>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 max-w-md mx-auto">
            <p className="text-sm text-gray-500">
              This dashboard will include system analytics, user management, and platform administration tools.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}