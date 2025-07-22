"use client"

import { usePathname, Link } from "@/navigation"
import {
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar"
import { BrainCircuit, Briefcase, FileScan, Info, LayoutDashboard, Library, Mail } from "lucide-react"
import { useTranslations } from "next-intl"


export function MainNav() {
  const pathname = usePathname()
  const t = useTranslations('MainNav');

  const links = [
    { href: "/dashboard", label: t('dashboard'), icon: LayoutDashboard },
    { href: "/ai-mentor", label: t('aiMentor'), icon: BrainCircuit },
    { href: "/cv-analysis", label: t('cvAnalysis'), icon: FileScan },
    { href: "/cover-letter-generator", label: t('coverLetterGen'), icon: Mail },
    { href: "/jobs", label: t('jobListings'), icon: Briefcase },
    { href: "/library", label: t('library'), icon: Library },
    { href: "/about", label: t('about'), icon: Info },
  ]

  return (
    <SidebarContent>
      <SidebarMenu>
        {links.map((link) => (
          <SidebarMenuItem key={link.href}>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith(link.href) && (link.href !== "/" || pathname === "/")}
              tooltip={{
                children: link.label,
                className: "bg-primary text-primary-foreground",
              }}
            >
              <Link href={link.href}>
                <link.icon />
                <span>{link.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarContent>
  )
}
