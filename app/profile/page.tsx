'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface User {
  id: string;
  full_name: string;
  email: string;
}

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (!savedUser) {
      toast.error('Session expired. Please log in again.');
      router.push('/login');
      return;
    }

    setUser(JSON.parse(savedUser));
    setLoading(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    toast.success('Logged out successfully');
    router.push('/');
    router.refresh();
  };

  if (loading) {
    return (
      <main className="flex-1 flex items-center justify-center p-6 bg-gradient-to-br from-background via-background/90 to-primary/10">
        <p className="text-muted-foreground animate-pulse">Loading profile...</p>
      </main>
    );
  }

  return (
    <main className="flex-1 flex items-center justify-center p-6 bg-gradient-to-br from-background via-background/90 to-primary/10">
      <Card className="w-full max-w-2xl border-none shadow-2xl bg-white/80 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center gap-6">
          <Avatar className="h-20 w-20 border-2 border-primary">
            <AvatarImage src="" />
            <AvatarFallback className="text-2xl font-bold bg-primary/20 text-primary">
              {user?.full_name?.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col space-y-1">
            <CardTitle className="text-3xl font-bold tracking-tight">{user?.full_name}</CardTitle>
            <CardDescription className="text-lg">Member Profile</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Full Name</p>
              <p className="text-lg font-semibold">{user?.full_name}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Email Address</p>
              <p className="text-lg font-semibold">{user?.email}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Account Status</p>
              <p className="text-lg font-semibold text-emerald-600">Active</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Member Since</p>
              <p className="text-lg font-semibold">March 2026</p>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between border-t pt-6">
          <Button variant="outline" onClick={() => router.push('/')}>
            Back to Home
          </Button>
          <Button variant="destructive" onClick={handleLogout}>
            Sign Out
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
}
