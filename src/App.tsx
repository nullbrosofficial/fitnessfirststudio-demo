import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProgramsPage } from './pages/ProgramsPage';
import { ProgramDetailPage } from './pages/ProgramDetailPage';
import { TransformationsPage } from './pages/TransformationsPage';
import { VideosBlogPage } from './pages/VideosBlogPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { FaqPage } from './pages/FaqPage';
import { EnquiryPage } from './pages/EnquiryPage';

export function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/programs/:slug" element={<ProgramDetailPage />} />
          <Route path="/transformations" element={<TransformationsPage />} />
          <Route path="/videos-blog" element={<VideosBlogPage />} />
          <Route path="/videos-blog/:slug" element={<BlogDetailPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/enquiry" element={<EnquiryPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
