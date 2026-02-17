'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Spinner } from '@/components/ui/spinner'
import { Empty } from '@/components/ui/empty'
import { formatDate } from '@/lib/utils'

interface Task {
  id: string
  title: string
  description: string
  subreddit_targets: string[]
  brand_info: string
  campaign_goals: string
  status: 'pending' | 'in_progress' | 'completed' | 'on_hold'
  priority: 'low' | 'medium' | 'high'
  created_at: string
  updated_at: string
}

interface TaskListProps {
  userId: string
}

const statusColors: Record<Task['status'], string> = {
  pending: 'bg-yellow-500/20 text-yellow-700',
  in_progress: 'bg-blue-500/20 text-blue-700',
  completed: 'bg-green-500/20 text-green-700',
  on_hold: 'bg-gray-500/20 text-gray-700',
}

const priorityColors: Record<Task['priority'], string> = {
  low: 'bg-blue-500/10 text-blue-600 border-blue-200',
  medium: 'bg-amber-500/10 text-amber-600 border-amber-200',
  high: 'bg-red-500/10 text-red-600 border-red-200',
}

export default function TaskList({ userId }: TaskListProps) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const supabase = createClient()

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setIsLoading(true)
        const { data, error: fetchError } = await supabase
          .from('tasks')
          .select('*')
          .eq('user_id', userId)
          .order('created_at', { ascending: false })

        if (fetchError) {
          setError(fetchError.message)
          return
        }

        setTasks(data || [])
      } catch (err) {
        setError('Failed to load tasks')
      } finally {
        setIsLoading(false)
      }
    }

    fetchTasks()
  }, [userId])

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <Spinner className="h-6 w-6" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-md bg-destructive/10 p-4 text-sm text-destructive">
        {error}
      </div>
    )
  }

  if (tasks.length === 0) {
    return (
      <Empty
        title="No tasks yet"
        description="Submit your first Reddit marketing campaign to get started"
        action={{
          label: 'Submit Campaign',
          href: '#',
        }}
      />
    )
  }

  return (
    <div className="grid gap-4">
      {tasks.map((task) => (
        <Card key={task.id} className="hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <CardTitle className="text-lg">{task.title}</CardTitle>
                <CardDescription className="mt-1">{task.description}</CardDescription>
              </div>
              <div className="flex gap-2">
                <Badge className={statusColors[task.status]}>
                  {task.status.replace('_', ' ').charAt(0).toUpperCase() + task.status.replace('_', ' ').slice(1)}
                </Badge>
                <Badge variant="outline" className={priorityColors[task.priority]}>
                  {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Subreddit Targets */}
            <div>
              <h4 className="text-sm font-semibold mb-2">Target Subreddits</h4>
              <div className="flex flex-wrap gap-2">
                {task.subreddit_targets && task.subreddit_targets.length > 0 ? (
                  task.subreddit_targets.map((sub, idx) => (
                    <Badge key={idx} variant="secondary">
                      {sub}
                    </Badge>
                  ))
                ) : (
                  <span className="text-sm text-muted-foreground">No subreddits specified</span>
                )}
              </div>
            </div>

            {/* Brand Info */}
            {task.brand_info && (
              <div>
                <h4 className="text-sm font-semibold mb-2">Brand Information</h4>
                <p className="text-sm text-muted-foreground">{task.brand_info}</p>
              </div>
            )}

            {/* Campaign Goals */}
            {task.campaign_goals && (
              <div>
                <h4 className="text-sm font-semibold mb-2">Campaign Goals</h4>
                <p className="text-sm text-muted-foreground">{task.campaign_goals}</p>
              </div>
            )}

            {/* Metadata */}
            <div className="flex items-center justify-between pt-4 border-t border-border text-xs text-muted-foreground">
              <div>Created: {formatDate(new Date(task.created_at))}</div>
              <div>Updated: {formatDate(new Date(task.updated_at))}</div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
