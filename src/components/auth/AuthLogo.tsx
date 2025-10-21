import Link from "next/link";
import { BookOpen } from "lucide-react";

interface AuthLogoProps {
  title: string;
  subtitle: string;
}

const AuthLogo = ({ title, subtitle }: AuthLogoProps) => {
  return (
    <div className="text-center">
      <Link href="/" className="inline-flex items-center space-x-3 group">
        <div className="bg-indigo-600 p-2 rounded-xl group-hover:bg-indigo-700 transition-colors">
          <BookOpen className="h-8 w-8 text-white" />
        </div>
        <span className="text-3xl font-bold text-gray-900 tracking-tight">
          Learnify
        </span>
      </Link>
      <h2 className="mt-6 text-3xl font-bold text-gray-900">{title}</h2>
      <p className="mt-2 text-sm text-gray-600">{subtitle}</p>
    </div>
  );
};

export default AuthLogo;