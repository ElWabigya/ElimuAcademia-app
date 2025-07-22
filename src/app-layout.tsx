"use client";

import { SidebarProvider, Sidebar, SidebarTrigger, SidebarInset } from '@/components/ui/sidebar';
import { MainNav } from '@/components/main-nav';
import { Logo } from '@/components/icons';
import React from 'react';
import { useTranslations } from 'next-intl';
import { ModeToggle } from '@/components/mode-toggle';
import { LanguageSwitcher } from '@/components/language-switcher';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const t = useTranslations('AppLayout');

  return (
    <SidebarProvider>
      <Sidebar>
        <div className="flex h-full flex-col">
          <div className="flex h-16 items-center justify-center border-b border-sidebar-border p-4">
            <Logo />
          </div>
          <MainNav />
          <div className="mt-auto p-2">
             {/* This can be re-enabled later if auth is added back */}
          </div>
        </div>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-background px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="md:hidden" />
            <h1 className="text-xl font-semibold font-headline">{t('title')}</h1>
          </div>
           <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ModeToggle />
           </div>
        </header>
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
