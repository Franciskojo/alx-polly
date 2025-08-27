import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

// Mock data for polls
const mockPolls = [
  {
    id: '1',
    title: 'Favorite Programming Language',
    description: 'What programming language do you prefer to work with?',
    options: ['JavaScript', 'Python', 'Java', 'C#', 'Go'],
    votes: 145,
    createdBy: 'Jane Smith',
    createdAt: '2023-05-15',
  },
  {
    id: '2',
    title: 'Best Frontend Framework',
    description: 'Which frontend framework do you think is the best?',
    options: ['React', 'Vue', 'Angular', 'Svelte'],
    votes: 89,
    createdBy: 'John Doe',
    createdAt: '2023-06-02',
  },
  {
    id: '3',
    title: 'Remote Work Preference',
    description: 'How do you prefer to work?',
    options: ['Fully Remote', 'Hybrid', 'Office Only'],
    votes: 210,
    createdBy: 'Alex Johnson',
    createdAt: '2023-06-10',
  },
];

export default function PollsPage() {
  return (
    <div className="container py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Available Polls</h1>
        <Link href="/polls/create">
          <Button>Create New Poll</Button>
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockPolls.map((poll) => (
          <Card key={poll.id} className="flex flex-col">
            <CardHeader>
              <CardTitle>{poll.title}</CardTitle>
              <CardDescription>{poll.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {poll.options.length} options • {poll.votes} votes
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Created by {poll.createdBy} on {poll.createdAt}
              </p>
            </CardContent>
            <CardFooter className="mt-auto">
              <Link href={`/polls/${poll.id}`} className="w-full">
                <Button variant="outline" className="w-full">View Poll</Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}