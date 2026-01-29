'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, Loader2 } from 'lucide-react';
import type { Tutor, Subject } from '@/lib/types';
import { TutorCard } from '../tutor-card';

const formSchema = z.object({
  subject: z.string().min(1, { message: 'Please select a subject.' }),
  learningStyle: z.string().min(10, {
    message: 'Please describe your learning style in at least 10 characters.',
  }),
  goals: z.string().min(10, {
    message: 'Please describe your goals in at least 10 characters.',
  }),
});

interface AiMatchFormProps {
    allTutors: Tutor[];
    allSubjects: Subject[];
}

export default function AiMatchForm({ allTutors, allSubjects }: AiMatchFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [recommendedTutors, setRecommendedTutors] = useState<Tutor[]>([]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      subject: '',
      learningStyle: '',
      goals: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRecommendedTutors([]);
    console.log('Simulating AI matching with values:', values);

    // In a real app, this would be an API call to a GenAI backend.
    // Here, we just simulate a delay and pick some random tutors.
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const shuffled = [...allTutors].sort(() => 0.5 - Math.random());
    setRecommendedTutors(shuffled.slice(0, 3));

    setIsLoading(false);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Your Learning Profile</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="subject"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>What subject do you need help with?</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a subject" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {allSubjects.map(s => <SelectItem key={s.name} value={s.name}>{s.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="learningStyle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Describe your learning style</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'I'm a visual learner and prefer diagrams and examples.' or 'I learn best by doing and working through problems together.'"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    How do you learn best?
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="goals"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>What are your goals?</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'I want to improve my grade from a C to an A.' or 'I need to prepare for an upcoming exam.'"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    What do you want to achieve with a tutor?
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} size="lg">
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Lightbulb className="mr-2 h-4 w-4" />
              )}
              {isLoading ? 'Finding Matches...' : 'Get Your AI Matches'}
            </Button>
          </form>
        </Form>

        {(isLoading || recommendedTutors.length > 0) && (
            <div className="mt-12">
                <h3 className="text-2xl font-bold mb-6 text-center font-headline">
                    {isLoading ? 'Analyzing your profile...' : 'Your Top 3 Recommended Tutors'}
                </h3>
                {isLoading && (
                    <div className="flex justify-center">
                        <Loader2 className="h-12 w-12 animate-spin text-primary" />
                    </div>
                )}
                {recommendedTutors.length > 0 && (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {recommendedTutors.map(tutor => <TutorCard key={tutor.id} tutor={tutor} />)}
                    </div>
                )}
            </div>
        )}
      </CardContent>
    </Card>
  );
}
