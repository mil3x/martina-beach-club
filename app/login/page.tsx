import { LoginForm } from "@/components/login-form"
import { PalmTreeLogo } from "@/components/palm-tree-logo"
import Link from "next/link"

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/20 via-background to-secondary/20 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3 text-primary hover:text-secondary transition-colors">
            <PalmTreeLogo className="w-12 h-12" />
            <h1 className="text-2xl font-bold text-foreground">Martina Beach Club</h1>
          </Link>
          <p className="text-muted-foreground mt-2">Únete a nuestra experiencia exclusiva</p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}
