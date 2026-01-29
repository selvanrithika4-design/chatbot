import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getTutorById, getAvatarUrl } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Star, CheckCircle, BookOpen, Clock, Video } from 'lucide-react';
import BookingForm from '@/components/tutors/booking-form';

export async function generateStaticParams() {
  // In a real app, you would fetch all tutor IDs
  return [{ id: '1' }, { id: '2' }, { id: '3' }, { id: '4' }, { id: '5' }, { id: '6' }];
}

export default async function TutorProfilePage({ params }: { params: { id: string } }) {
  const tutor = await getTutorById(params.id);

  if (!tutor) {
    notFound();
  }
  
  const tutorAvatarUrl = getAvatarUrl(tutor.avatarId);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        {/* Left/Main Column */}
        <div className="lg:col-span-2 space-y-8">
          <Card className="overflow-hidden">
            <CardHeader className="p-6 bg-muted/30">
              <div className="flex flex-col md:flex-row items-start gap-6">
                <Avatar className="w-24 h-24 md:w-32 md:h-32 border-4 border-background shadow-lg">
                  <AvatarImage src={tutorAvatarUrl} alt={tutor.name} data-ai-hint="person portrait" />
                  <AvatarFallback className="text-4xl">{tutor.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h1 className="text-3xl font-bold font-headline">{tutor.name}</h1>
                  <p className="text-lg text-muted-foreground mt-1">{tutor.headline}</p>
                  <div className="flex items-center mt-3">
                    <Star className="w-5 h-5 fill-accent text-accent mr-2" />
                    <span className="font-bold text-lg">{tutor.rating.toFixed(1)}</span>
                    <span className="text-muted-foreground ml-2">({tutor.reviews.length} reviews)</span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {tutor.subjects.map((subject) => (
                      <Badge key={subject} variant="default">{subject}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-4 font-headline">About Me</h2>
              <p className="text-foreground/80 whitespace-pre-line">{tutor.bio}</p>
            </CardContent>
          </Card>

          {tutor.videoUrl && (
            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2 font-headline"><Video /> Intro Video</CardTitle></CardHeader>
              <CardContent>
                <div className="aspect-video rounded-lg overflow-hidden border">
                  <iframe
                    src={tutor.videoUrl}
                    title="Tutor introduction video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  ></iframe>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2 font-headline"><CheckCircle /> Qualifications</CardTitle></CardHeader>
              <CardContent>
                <ul className="space-y-2 text-foreground/80 list-disc pl-5">
                  {tutor.qualifications.map(q => <li key={q}>{q}</li>)}
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2 font-headline"><BookOpen /> Experience</CardTitle></CardHeader>
              <CardContent>
                <p className="text-foreground/80">{tutor.experience}</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader><CardTitle className="font-headline">Student Reviews</CardTitle></CardHeader>
            <CardContent className="space-y-6">
              {tutor.reviews.length > 0 ? tutor.reviews.map((review) => (
                <div key={review.id} className="flex gap-4">
                  <Avatar>
                    <AvatarImage src={getAvatarUrl(review.studentAvatarId)} alt={review.studentName} data-ai-hint="person" />
                    <AvatarFallback>{review.studentName.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold">{review.studentName}</p>
                      <span className="text-xs text-muted-foreground">{review.date}</span>
                    </div>
                    <div className="flex items-center mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-accent text-accent' : 'text-muted-foreground/50'}`} />
                      ))}
                    </div>
                    <p className="text-foreground/80 mt-2">{review.comment}</p>
                  </div>
                </div>
              )) : (
                <p className="text-muted-foreground">No reviews yet.</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right/Sidebar Column */}
        <aside className="lg:col-span-1">
          <div className="sticky top-20">
            <BookingForm tutor={tutor} />
          </div>
        </aside>
      </div>
    </div>
  );
}
