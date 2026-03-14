import './globals.css';
import { AuthProvider } from '@/contexts/AuthContext';

export const metadata = {
    title: 'PakForce Prep - Army & Navy Test Preparation',
    description: 'Prepare for Pakistan Army and Pakistan Navy initial tests with MCQ-based practice tests, verbal intelligence, academic assessments, and more.',
    keywords: 'Pakistan Army test, Pakistan Navy test, initial test preparation, MCQ tests, verbal intelligence, academic test',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body>
                <AuthProvider>
                    {children}
                </AuthProvider>
            </body>
        </html>
    );
}
