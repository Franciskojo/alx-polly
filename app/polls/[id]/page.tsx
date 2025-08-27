'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

// Mock data for a single poll
const mockPoll = {
  id: '1',
  title: 'Favorite Programming Language',
  description: 'What programming language do you prefer to work with?',
  options: [
    { id: '1', text: 'JavaScript', votes: 45 },
    { id: '2', text: 'Python', votes: 62 },
    { id: '3', text: 'Java', votes: 28 },
    { id: '4', text: 'C#', votes: 19 },
    { id: '5', text: 'Go', votes: 11 },
  ],
  totalVotes: 165,
  createdBy: 'Jane Smith',
  createdAt: '2023-05-15',
};

export default function PollDetailPage({ params }: { params: { id: string } }) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasVoted, setHasVoted] = useState(false);

  // In a real app, we would fetch the poll data based on params.id
  const poll = mockPoll;

  const handleVote = () => {
    if (selectedOption) {
      // TODO: Implement actual voting functionality
      console.log(`Voted for option: ${selectedOption}`);
      setHasVoted(true);
    }
  };

  const calculatePercentage = (votes: number) => {
    return `${Math.round((votes / poll.totalVotes) * 100)}%`;
  };

  return (
    <div className="container py-10 max-w-3xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">{poll.title}</CardTitle>
          <CardDescription>{poll.description}</CardDescription>
          <p className="text-sm text-muted-foreground mt-2">
            Created by {poll.createdBy} on {poll.createdAt}
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {poll.options.map((option) => (
            <div key={option.id} className="space-y-2">
              <div className="flex items-center gap-2">
                {!hasVoted ? (
                  <input
                    type="radio"
                    id={option.id}
                    name="poll-option"
                    value={option.id}
                    onChange={() => setSelectedOption(option.id)}
                    className="h-4 w-4"
                  />
                ) : null}
                <label
                  htmlFor={option.id}
                  className={`flex-1 ${hasVoted ? 'font-medium' : ''}`}
                >
                  {option.text}
                </label>
                {hasVoted && (
                  <span className="text-sm font-medium">
                    {option.votes} votes ({calculatePercentage(option.votes)})
                  </span>
                )}
              </div>
              {hasVoted && (
                <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                  <div
                    className="bg-primary h-2.5 rounded-full"
                    style={{ width: calculatePercentage(option.votes) }}
                  ></div>
                </div>
              )}
            </div>
          ))}
        </CardContent>
        <CardFooter>
          {!hasVoted ? (
            <Button
              onClick={handleVote}
              disabled={!selectedOption}
              className="w-full"
            >
              Submit Vote
            </Button>
          ) : (
            <p className="text-center w-full text-muted-foreground">
              Thank you for voting! Total votes: {poll.totalVotes}
            </p>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}