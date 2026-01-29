'use client';

import { useUser, useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Loader2, User } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function ProfilePage() {
    const { user, isUserLoading } = useUser();
    const router = useRouter();
    const firestore = useFirestore();

    const userProfileRef = useMemoFirebase(() => {
        if (!user || !firestore) return null;
        return doc(firestore, 'users', user.uid);
    }, [firestore, user]);

    const { data: userProfile, isLoading: isProfileLoading } = useDoc(userProfileRef);

    useEffect(() => {
        if (!isUserLoading && !user) {
            router.replace('/login?redirect=/profile');
        }
    }, [user, isUserLoading, router]);


    if (isUserLoading || isProfileLoading || !user) {
        return (
            <div className="flex h-[calc(100vh-10rem)] items-center justify-center">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        );
    }
    

    return (
        <div className="container mx-auto max-w-2xl px-4 py-12">
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <Avatar className="h-20 w-20 border">
                            <AvatarImage src={user.photoURL || `https://picsum.photos/seed/${user.uid}/100/100`} />
                            <AvatarFallback><User size={32} /></AvatarFallback>
                        </Avatar>
                        <div>
                            <CardTitle className="text-3xl font-headline">
                                {userProfile ? `${userProfile.firstName} ${userProfile.lastName}`: user.displayName || 'User Profile'}
                            </CardTitle>
                            <p className="text-muted-foreground">{user.email}</p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    {userProfile ? (
                        <div className="space-y-4">
                            <div>
                                <h3 className="font-semibold">Role</h3>
                                <p>{userProfile.isTutor ? 'Tutor' : 'Student'}</p>
                            </div>
                        </div>
                    ) : (
                         <p>Loading profile information...</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
