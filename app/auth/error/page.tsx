'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function ErrorPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader className="space-y-2">
          <div className="flex justify-center mb-4">
            <div className="rounded-full bg-red-500/10 p-3">
              <svg
                className="h-8 w-8 text-red-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
          </div>
          <CardTitle className="text-2xl">Authentication Error</CardTitle>
          <CardDescription>
            Something went wrong during authentication. Please try again.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            This could happen if:
          </p>
          <ul className="text-sm text-muted-foreground space-y-2 text-left">
            <li className="flex gap-2">
              <span>•</span>
              <span>The confirmation link expired</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>The link was already used</span>
            </li>
            <li className="flex gap-2">
              <span>•</span>
              <span>Your email wasn't confirmed</span>
            </li>
          </ul>

          <div className="flex gap-2 pt-4">
            <Button asChild variant="outline" className="flex-1">
              <Link href="/auth/login">Back to Login</Link>
            </Button>
            <Button asChild className="flex-1">
              <Link href="/auth/sign-up">Sign Up Again</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
