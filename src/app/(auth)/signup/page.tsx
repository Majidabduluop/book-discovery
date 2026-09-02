import SignupForm  from "@/components/auth/signup-form";
import { Button } from "@/components/ui/button";
import Link from "next/link";


export default function SignupPage() {

  return (
    <main className="grid min-h-screen place-items-center p-6">
      <div className="w-full max-w-md">
        <h1 className="mb-6 text-2xl font-semibold">Create an account</h1>
        <SignupForm />
        <Link href="/login">Login</Link><br/>
       <Button >
  <Link href="/">Back</Link>
</Button>
        
         
        
      </div>
    </main>
  );
}