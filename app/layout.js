import 'bootstrap/dist/css/bootstrap.min.css';
import './global.css';
import { AppProvider } from '@/context/AppContext';
import Navbar from '@/components/Navbar';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          <Navbar />
          <div className="main-container">{children}</div>
        </AppProvider>
      </body>
    </html>
  );
}