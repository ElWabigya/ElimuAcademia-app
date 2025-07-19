import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { SidebarProvider, Sidebar, SidebarTrigger, SidebarInset } from '@/components/ui/sidebar';
import { MainNav } from '@/components/main-nav';
import { Toaster } from '@/components/ui/toaster';
import { Logo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { LogOut, User } from 'lucide-react';
import Link from 'next/link';
import { AuthProvider, useAuth } from '@/hooks/use-auth';
import { cookies } from 'next/headers';

export const metadata: Metadata = {
  title: 'ElimuKwetu Hub',
  description: 'Personalized education and career support for Congo.',
};

function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const isAuthenticated = !!user;

  return (
    <>
      {isAuthenticated ? (
        <SidebarProvider>
          <Sidebar>
            <div className="flex h-full flex-col">
              <div className="flex h-16 items-center justify-center border-b border-sidebar-border p-4">
                <Logo />
              </div>
              <MainNav />
              <div className="mt-auto p-2">
                <Button variant="ghost" className="w-full justify-start" onClick={logout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign Out
                </Button>
              </div>
            </div>
          </Sidebar>
          <SidebarInset>
            <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-background px-4 sm:px-6">
              <div className="flex items-center gap-2">
                <SidebarTrigger className="md:hidden" />
                <h1 className="text-xl font-semibold font-headline">ElimuKwetu Hub</h1>
              </div>
              <Button variant="ghost" size="icon" asChild>
                <Link href="/profile">
                  <User className="h-5 w-5" />
                  <span className="sr-only">User Profile</span>
                </Link>
              </Button>
            </header>
            <main className="flex-1 p-4 sm:p-6">{children}</main>
          </SidebarInset>
        </SidebarProvider>
      ) : (
        <>{children}</>
      )}
    </>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = cookies().get('session')?.value || null;
  
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap" rel="stylesheet" />
      </head>
      <body className={cn('font-body antialiased', 'min-h-screen bg-background')}>
         <AuthProvider session={session}>
            <AppContent>
              {children}
            </AppContent>
        </AuthProvider>
        <Toaster />
      </body>
    </html>
  );
}

function AppContent({ children }: { children: React.ReactNode }) {
    const { user } = useAuth();
    const isAuthenticated = !!user;

    return (
        <>
            {isAuthenticated ? (
                <SidebarProvider>
                    <Sidebar>
                        <div className="flex h-full flex-col">
                            <div className="flex h-16 items-center justify-center border-b border-sidebar-border p-4">
                                <Logo />
                            </div>
                            <MainNav />
                            <div className="mt-auto p-2">
                                <Button variant="ghost" className="w-full justify-start" onClick={() => { /* Implement logout */ }}>
                                    <LogOut className="mr-2 h-4 w-4" />
                                    Sign Out
                                </Button>
                            </div>
                        </div>
                    </Sidebar>
                    <SidebarInset>
                        <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-background px-4 sm:px-6">
                            <div className="flex items-center gap-2">
                                <SidebarTrigger className="md:hidden" />
                                <h1 className="text-xl font-semibold font-headline">ElimuKwetu Hub</h1>
                            </div>
                            <Button variant="ghost" size="icon" asChild>
                                <Link href="/profile">
                                    <User className="h-5 w-5" />
                                    <span className="sr-only">User Profile</span>
                                </Link>
                            </Button>
                        </header>
                        <main className="flex-1 p-4 sm:p-6">{children}</main>
                    </SidebarInset>
                </SidebarProvider>
            ) : (
                <>{children}</>
            )}
        </>
    );
}
