import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  return (
    <div className="container flex flex-col items-center justify-center min-h-[calc(100vh-13rem)] py-12 text-center">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl mb-6">
        Welcome to <span className="text-primary">Alx Polly</span>
      </h1>
      <p className="max-w-[42rem] text-muted-foreground text-xl mb-12">
        Create, share, and participate in polls. Get instant feedback and visualize results in real-time.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4 mb-16">
        <Link href="/polls">
          <Button size="lg" className="px-8">Browse Polls</Button>
        </Link>
        <Link href="/polls/create">
          <Button size="lg" variant="outline" className="px-8">Create a Poll</Button>
        </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
        <Card>
          <CardHeader>
            <CardTitle>Create Polls</CardTitle>
            <CardDescription>Design custom polls with multiple options</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Easily create polls with our intuitive interface. Add as many options as you need and customize your poll settings.</p>
          </CardContent>
          <CardFooter>
            <Link href="/polls/create" className="w-full">
              <Button variant="outline" className="w-full">Get Started</Button>
            </Link>
          </CardFooter>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Vote</CardTitle>
            <CardDescription>Participate in community polls</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Browse and vote on polls created by the community. Your opinion matters and helps shape collective insights.</p>
          </CardContent>
          <CardFooter>
            <Link href="/polls" className="w-full">
              <Button variant="outline" className="w-full">View Polls</Button>
            </Link>
          </CardFooter>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Track Results</CardTitle>
            <CardDescription>Visualize poll results in real-time</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Watch as results come in and see how opinions are distributed. Get valuable insights from your audience.</p>
          </CardContent>
          <CardFooter>
            <Link href="/auth/register" className="w-full">
              <Button variant="outline" className="w-full">Sign Up</Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
