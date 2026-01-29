import AiMatchForm from '@/components/ai/ai-match-form';
import { getTutors, getSubjects } from '@/lib/data';

export default async function AiMatchPage() {
  const tutors = await getTutors();
  const subjects = await getSubjects();

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <section className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary-foreground tracking-tighter mb-4">
          Find Your Perfect Tutor with AI
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Tell us about your learning needs, and our smart matching tool will suggest the best tutors for you.
        </p>
      </section>
      
      <AiMatchForm allTutors={tutors} allSubjects={subjects} />
    </div>
  );
}
