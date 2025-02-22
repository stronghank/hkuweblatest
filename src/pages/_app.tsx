import '../styles/global.css';
import '../styles/collectionTbl.css';
import AuthProvider from '../components/AuthContext';

import type { AppProps } from 'next/app';
import Layout from '@/layout/Layout';

const MyApp = ({ Component, pageProps }: AppProps) => (
  <AuthProvider>
    <Layout>
      <Component {...pageProps} />
    </Layout>
  </AuthProvider>
);

export default MyApp;
