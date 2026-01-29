import Link from 'next/link';
import Image from 'next/image';
import type { Tutor } from '@/lib/types';
import { getAvatarUrl } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, ArrowRight } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface TutorCardProps {
  tutor: Tutor;
}

export function TutorCard({ tutor }: TutorCardProps) {
  const avatarUrl = getAvatarUrl(tutor.avatarId);

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-transform transform hover:-translate-y-1 hover:shadow-xl">
      <CardHeader className="flex-row items-start gap-4 p-4">
        <Avatar className="w-16 h-16 border">
          <AvatarImage src={avatarUrl} alt={tutor.name} data-ai-hint="person portrait" />
          <AvatarFallback>{tutor.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <CardTitle className="text-lg font-bold font-headline">{tutor.name}</CardTitle>
          <CardDescription className="text-sm line-clamp-2">{tutor.headline}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0 flex-grow">
        <div className="flex flex-wrap gap-2 mb-4">
          {tutor.subjects.slice(0, 2).map((subject) => (
            <Badge key={subject} variant="secondary">
              {subject}
            </Badge>
          ))}
          {tutor.subjects.length > 2 && <Badge variant="outline">+{tutor.subjects.length - 2} more</Badge>}
        </div>
        <div className="flex items-center text-sm text-muted-foreground">
          <Star className="w-4 h-4 fill-accent text-accent mr-1" />
          <span>
            {tutor.rating.toFixed(1)} ({tutor.reviews.length} reviews)
          </span>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 bg-card flex justify-between items-center">
        <div className="font-semibold text-lg">
          ${tutor.pricePerHour}
          <span className="text-sm font-normal text-muted-foreground">/hr</span>
        </div>
        <Button asChild variant="ghost" size="sm">
          <Link href={`/tutors/${tutor.id}`}>
            View Profile <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
