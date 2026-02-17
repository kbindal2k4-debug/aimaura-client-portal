'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Spinner } from '@/components/ui/spinner'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface TaskSubmissionFormProps {
  userId: string
  onTaskSubmitted: () => void
}

export default function TaskSubmissionForm({ userId, onTaskSubmitted }: TaskSubmissionFormProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [subreddits, setSubreddits] = useState('')
  const [brandInfo, setBrandInfo] = useState('')
  const [campaignGoals, setCampaignGoals] = useState('')
  const [priority, setPriority] = useState('medium')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccess(false)

    if (!title || !description || !subreddits || !campaignGoals) {
      setError('Please fill in all required fields')
      return
    }

    setIsLoading(true)

    try {
      const subredditArray = subreddits
        .split(',')
        .map((s) => s.trim())
        .filter((s) => s)

      const { error: insertError } = await supabase.from('tasks').insert({
        user_id: userId,
        title,
        description,
        subreddit_targets: subredditArray,
        brand_info: brandInfo,
        campaign_goals: campaignGoals,
        priority,
        status: 'pending',
      })

      if (insertError) {
        setError(insertError.message)
        return
      }

      setSuccess(true)
      setTitle('')
      setDescription('')
      setSubreddits('')
      setBrandInfo('')
      setCampaignGoals('')
      setPriority('medium')

      setTimeout(() => {
        onTaskSubmitted()
      }, 1500)
    } catch (err) {
      setError('Failed to submit task. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  if (success) {
    return (
      <Card className="border-green-500/20 bg-green-500/5">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-green-500/20 p-2">
              <svg
                className="h-5 w-5 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-green-600">Task submitted successfully!</h3>
              <p className="text-sm text-green-600/70">Your campaign will be reviewed shortly.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Submit a New Campaign</CardTitle>
        <CardDescription>
          Provide details about your Reddit marketing campaign so we can get started
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div className="space-y-2">
            <label htmlFor="title" className="text-sm font-medium">
              Campaign Title <span className="text-destructive">*</span>
            </label>
            <Input
              id="title"
              placeholder="e.g., Product Launch - Gaming Community"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={isLoading}
              required
            />
            <p className="text-xs text-muted-foreground">A clear name for your campaign</p>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label htmlFor="description" className="text-sm font-medium">
              Campaign Description <span className="text-destructive">*</span>
            </label>
            <Textarea
              id="description"
              placeholder="Describe your campaign, target audience, and any specific requirements..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={isLoading}
              required
              rows={4}
            />
            <p className="text-xs text-muted-foreground">Provide context and details about your campaign</p>
          </div>

          {/* Subreddit Targets */}
          <div className="space-y-2">
            <label htmlFor="subreddits" className="text-sm font-medium">
              Target Subreddits <span className="text-destructive">*</span>
            </label>
            <Textarea
              id="subreddits"
              placeholder="e.g., r/gaming, r/technology, r/startups (comma-separated)"
              value={subreddits}
              onChange={(e) => setSubreddits(e.target.value)}
              disabled={isLoading}
              required
              rows={3}
            />
            <p className="text-xs text-muted-foreground">List subreddits separated by commas</p>
          </div>

          {/* Brand Info */}
          <div className="space-y-2">
            <label htmlFor="brandInfo" className="text-sm font-medium">
              Brand / Product Information <span className="text-destructive">*</span>
            </label>
            <Textarea
              id="brandInfo"
              placeholder="Describe your brand, product, unique selling points, and any links..."
              value={brandInfo}
              onChange={(e) => setBrandInfo(e.target.value)}
              disabled={isLoading}
              required
              rows={3}
            />
            <p className="text-xs text-muted-foreground">Tell us about your brand or product</p>
          </div>

          {/* Campaign Goals */}
          <div className="space-y-2">
            <label htmlFor="campaignGoals" className="text-sm font-medium">
              Campaign Goals <span className="text-destructive">*</span>
            </label>
            <Textarea
              id="campaignGoals"
              placeholder="e.g., Generate awareness, drive traffic, increase user signups..."
              value={campaignGoals}
              onChange={(e) => setCampaignGoals(e.target.value)}
              disabled={isLoading}
              required
              rows={3}
            />
            <p className="text-xs text-muted-foreground">What are your campaign objectives?</p>
          </div>

          {/* Priority */}
          <div className="space-y-2">
            <label htmlFor="priority" className="text-sm font-medium">
              Priority Level
            </label>
            <Select value={priority} onValueChange={setPriority} disabled={isLoading}>
              <SelectTrigger id="priority">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">How urgent is this campaign?</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </div>
          )}

          {/* Submit Button */}
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? (
              <>
                <Spinner className="mr-2 h-4 w-4" />
                Submitting...
              </>
            ) : (
              'Submit Campaign'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
