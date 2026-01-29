import { TutorListing } from '@/components/tutor-listing';
import { getTutors, getSubjects } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Lightbulb } from 'lucide-react';

export default async function Home() {
  const tutors = await getTutors();
  const subjects = await getSubjects();

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="text-center py-16 md:py-24">
        <h1 className="font-headline text-4xl md:text-6xl font-bold text-primary-foreground tracking-tighter mb-4">
          Unlock Your Potential.
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
          TutorLink connects you with expert tutors for personalized learning. Find your perfect match and start succeeding today.
        </p>
        <div className="flex gap-4 justify-center">
            <Button size="lg" asChild>
                <Link href="#tutor-listing">Find a Tutor</Link>
            </Button>
            <Button size="lg" variant="secondary" asChild>
                <Link href="/ai-match"><Lightbulb /> AI Tutor Match</Link>
            </Button>
        </div>
      </section>

      <TutorListing tutors={tutors} subjects={subjects} />
    </div>
  );
}
