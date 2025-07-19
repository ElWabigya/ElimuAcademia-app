"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar"
import { BrainCircuit, Briefcase, FileScan, LayoutDashboard, Library, Mail, User } from "lucide-react"

const links = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/ai-mentor", label: "AI Mentor", icon: BrainCircuit },
  { href: "/cv-analysis", label: "CV Analysis", icon: FileScan },
  { href: "/cover-letter-generator", label: "Cover Letter Gen", icon: Mail },
  { href: "/jobs", label: "Job Listings", icon: Briefcase },
  { href: "/library", label: "Offline Library", icon: Library },
  { href: "/profile", label: "Profile", icon: User },
]

export function MainNav() {
  const pathname = usePathname()

  return (
    <SidebarContent>
      <SidebarMenu>
        {links.map((link) => (
          <SidebarMenuItem key={link.href}>
            <SidebarMenuButton
              asChild
              isActive={pathname === link.href}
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
