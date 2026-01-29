import SignupForm from '@/components/auth/signup-form';

export default function SignupPage() {
  return (
    <div className="container mx-auto flex min-h-[calc(100vh-10rem)] items-center justify-center px-4">
      <div className="w-full max-w-md">
        <SignupForm />
      </div>
    </div>
  );
}
