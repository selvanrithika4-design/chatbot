'use client';

import type { Tutor, Subject } from '@/lib/types';
import { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { TutorCard } from './tutor-card';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { Search } from 'lucide-react';

interface TutorListingProps {
  tutors: Tutor[];
  subjects: Subject[];
}

export function TutorListing({ tutors, subjects }: TutorListingProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [maxPrice, setMaxPrice] = useState(100);

  const filteredTutors = useMemo(() => {
    return tutors.filter((tutor) => {
      const matchesSearch =
        tutor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tutor.headline.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tutor.bio.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesSubject =
        selectedSubject === 'all' || tutor.subjects.includes(selectedSubject);

      const matchesPrice = tutor.pricePerHour <= maxPrice;

      return matchesSearch && matchesSubject && matchesPrice;
    });
  }, [tutors, searchTerm, selectedSubject, maxPrice]);

  return (
    <section id="tutor-listing" className="py-12">
      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight font-headline">
          Find Your Expert Tutor
        </h2>
        <p className="text-muted-foreground mt-2">
          Use the filters below to find the perfect match for your learning goals.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <aside className="md:col-span-1">
          <div className="sticky top-20 p-4 rounded-lg border bg-card shadow-sm">
            <h3 className="text-lg font-semibold mb-4 font-headline">Filters</h3>
            <div className="space-y-6">
              <div>
                <Label htmlFor="search">Search</Label>
                <div className="relative mt-2">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        id="search"
                        placeholder="Search by name or keyword..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                    />
                </div>
              </div>

              <div>
                <Label htmlFor="subject">Subject</Label>
                <Select
                  value={selectedSubject}
                  onValueChange={setSelectedSubject}
                >
                  <SelectTrigger id="subject" className="mt-2">
                    <SelectValue placeholder="All Subjects" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Subjects</SelectItem>
                    {subjects.map((subject) => (
                      <SelectItem key={subject.name} value={subject.name}>
                        {subject.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                    <Label htmlFor="price">Max Price</Label>
                    <span className="text-sm font-medium text-primary">${maxPrice}/hr</span>
                </div>
                <Slider
                  id="price"
                  min={10}
                  max={100}
                  step={5}
                  value={[maxPrice]}
                  onValueChange={(value) => setMaxPrice(value[0])}
                />
              </div>
            </div>
          </div>
        </aside>

        <main className="md:col-span-3">
            {filteredTutors.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredTutors.map((tutor) => (
                        <TutorCard key={tutor.id} tutor={tutor} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 border-2 border-dashed rounded-lg">
                    <h3 className="text-xl font-semibold">No Tutors Found</h3>
                    <p className="text-muted-foreground mt-2">Try adjusting your search filters.</p>
                </div>
            )}
        </main>
      </div>
    </section>
  );
}
