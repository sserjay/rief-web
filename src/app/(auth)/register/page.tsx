import RegisterForm from "@/features/auth/components/register-form";
import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="flex flex-col w-full max-w-lg justify-center gap-4 bg-card p-4 md:p-6 xl:p-8 rounded-xl border shadow">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">
          Start with Rief.
        </h1>
        <p className="text-sm text-muted-foreground">
          Create your account and get your business ready for its next booking.
        </p>
      </div>

      <RegisterForm />

      <div className="space-y-4">
        <p className="text-center text-xs font-medium text-muted-foreground">
          By creating an account, you agree to the{" "}
          <Link href="/terms" className="text-primary">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy-policy" className="text-primary">
            Privacy Policy
          </Link>
          .
        </p>

        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
