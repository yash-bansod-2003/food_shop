import Link from "next/link"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { MainNav } from "@/components/main-nav"
import { SiteFooter } from "@/components/site-footer"
import { Icons } from "@/components/icons"

interface MarketingLayoutProps {
  children: React.ReactNode
}

export default async function MarketingLayout({
  children,
}: MarketingLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="container mx-auto z-40 bg-background">
        <div className="flex h-20 items-center justify-between py-6">
          <MainNav items={[{ title: "Menu", href: "#" }, { title: "Orders", href: "#" }]} />
          <nav>
            <Icons.basket className="inline-block mr-4 size-6 hover:text-primary" />
            <Link
              href="/login"
              className={cn(
                buttonVariants({ size: "sm" }),
                "px-4"
              )}
            >
              Login
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  )
}