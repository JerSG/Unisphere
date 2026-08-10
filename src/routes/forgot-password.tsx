import { createFileRoute, Link } from '@tanstack/react-router'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Input } from '../components/ui/input'
import { useState } from 'react'

export const Route = createFileRoute('/forgot-password')({
  component: ForgotPassword,
})

function ForgotPassword() {
  const [isPending, setIsPending] = useState(false)

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault()
    setIsPending(true)
    setTimeout(() => setIsPending(false), 500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 relative overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:24px_24px]" />

      {/* Background Blobs */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl animate-pulse pointer-events-none" />

      <Card className="w-full max-w-md bg-card/80 backdrop-blur-md border border-white/10 shadow-[0_0_30px_-5px_rgba(255,90,0,0.15)] z-10 relative">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-primary to-orange-400 bg-clip-text text-transparent">
            UNISPHERE
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Reset your password
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleReset} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Email</label>
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-background/50 border-input font-medium"
                required
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold"
              disabled={isPending}
            >
              {isPending ? 'Sending Link...' : 'Send Reset Link'}
            </Button>
            <div className="text-center text-sm pt-2">
              <span className="text-muted-foreground">Remember your password? </span>
              <Link to="/" className="text-primary font-semibold hover:underline hover:text-primary/90 transition-colors">
                Sign in
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
