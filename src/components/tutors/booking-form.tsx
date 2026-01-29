"use client";

import { useState } from 'react';
import type { Tutor } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';
import { Clock } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useToast } from "@/hooks/use-toast"

interface BookingFormProps {
  tutor: Tutor;
}

export default function BookingForm({ tutor }: BookingFormProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [isConfirming, setIsConfirming] = useState(false);
  const { toast } = useToast();

  const selectedDay = date ? format(date, 'EEEE') : '';
  const availableTimes = tutor.availability[selectedDay] || [];

  const handleBookSession = () => {
    if (!date || !selectedTime) {
      toast({
        title: "Incomplete Selection",
        description: "Please select a date and time to book a session.",
        variant: "destructive",
      });
      return;
    }
    setIsConfirming(true);
  };
  
  const handleConfirmBooking = () => {
    // In a real app, this would trigger a payment flow and API call
    console.log(`Booking confirmed for ${tutor.name} on ${date?.toDateString()} at ${selectedTime}`);
    setIsConfirming(false);
    setDate(new Date());
    setSelectedTime(null);
    toast({
      title: "Booking Successful!",
      description: `Your session with ${tutor.name} is confirmed.`,
    });
  };

  return (
    <>
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="font-headline">Book a Session</span>
            <div className="font-semibold text-2xl text-primary">
              ${tutor.pricePerHour}<span className="text-sm font-normal text-muted-foreground">/hr</span>
            </div>
          </CardTitle>
          <CardDescription>Select a date and time to schedule your lesson.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-md font-semibold mb-2">1. Select a Date</h3>
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border p-0"
              disabled={(d) => d < new Date(new Date().setHours(0,0,0,0))}
            />
          </div>

          <div>
            <h3 className="text-md font-semibold mb-2">2. Select a Time</h3>
            <div className="grid grid-cols-3 gap-2">
              {availableTimes.length > 0 ? availableTimes.map(time => (
                <Button 
                  key={time}
                  variant={selectedTime === time ? "default" : "outline"}
                  onClick={() => setSelectedTime(time)}
                >
                  {time}
                </Button>
              )) : (
                <p className="col-span-3 text-sm text-muted-foreground text-center py-4">
                  No available times for this day.
                </p>
              )}
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button 
            className="w-full" 
            size="lg"
            onClick={handleBookSession}
            disabled={!date || !selectedTime}
          >
            <Clock className="mr-2 h-4 w-4" /> Book Session
          </Button>
        </CardFooter>
      </Card>
      
      <AlertDialog open={isConfirming} onOpenChange={setIsConfirming}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Your Booking</AlertDialogTitle>
            <AlertDialogDescription>
              You are about to book a 1-hour session with <span className="font-semibold">{tutor.name}</span> on <span className="font-semibold">{date && format(date, 'MMMM dd, yyyy')}</span> at <span className="font-semibold">{selectedTime}</span>.
              <br/><br/>
              <span className="font-bold text-lg">Total: ${tutor.pricePerHour}</span>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmBooking}>Confirm & Pay</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
