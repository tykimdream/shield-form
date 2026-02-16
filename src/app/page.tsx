import Link from "next/link";
import {
  Shield,
  Lock,
  EyeOff,
  Zap,
  Globe,
  FileText,
  BarChart3,
  Download,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-slate-100 bg-white/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <Shield className="h-7 w-7 text-blue-600" />
            <span className="text-xl font-bold text-slate-900">VaultForm</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost">Sign in</Button>
            </Link>
            <Link href="/signup">
              <Button>Get Started Free</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-700 mb-6">
          <Lock className="h-3.5 w-3.5" />
          Zero-Knowledge Encryption
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight max-w-4xl mx-auto text-balance">
          Forms that protect
          <br />
          <span className="text-blue-600">your respondents&apos; privacy</span>
        </h1>
        <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto text-balance">
          Build beautiful forms with end-to-end encryption. Response data is
          encrypted in the browser before it ever reaches the server. Only you
          can decrypt it.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <Link href="/signup">
            <Button size="lg" className="text-base px-8">
              Start Building for Free
            </Button>
          </Link>
          <Link href="#how-it-works">
            <Button variant="outline" size="lg" className="text-base px-8">
              How it works
            </Button>
          </Link>
        </div>
        <p className="mt-4 text-sm text-slate-400">
          No credit card required. Free plan includes 3 forms.
        </p>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-slate-50 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">
              How VaultForm protects data
            </h2>
            <p className="mt-3 text-slate-600 max-w-xl mx-auto">
              End-to-end encryption means the server never sees plaintext
              responses. Here&apos;s how the magic works.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
              <div className="rounded-lg bg-blue-50 w-12 h-12 flex items-center justify-center mb-4">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                1. Create your form
              </h3>
              <p className="text-slate-600 text-sm">
                Build your form with our intuitive editor. Add text fields,
                emails, dropdowns, checkboxes, and more. A unique encryption
                key pair is generated for each form.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
              <div className="rounded-lg bg-emerald-50 w-12 h-12 flex items-center justify-center mb-4">
                <Lock className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                2. Responses are encrypted
              </h3>
              <p className="text-slate-600 text-sm">
                When someone fills out your form, their data is encrypted with
                AES-256-GCM right in their browser using the Web Crypto API.
                The server only stores ciphertext.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
              <div className="rounded-lg bg-purple-50 w-12 h-12 flex items-center justify-center mb-4">
                <EyeOff className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                3. Only you can read them
              </h3>
              <p className="text-slate-600 text-sm">
                Decrypt responses in your dashboard with your private key.
                Decryption happens in your browser — not on the server.
                Export decrypted data to CSV anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">
              Everything you need
            </h2>
            <p className="mt-3 text-slate-600">
              A complete form builder with privacy built in from the ground up.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Shield,
                title: "E2E Encryption",
                desc: "AES-256-GCM encryption in the browser. Server stores only ciphertext.",
              },
              {
                icon: Zap,
                title: "Easy Form Builder",
                desc: "Intuitive editor with 8 field types including file upload.",
              },
              {
                icon: Globe,
                title: "Shareable Links",
                desc: "Publish your form and share a clean link. Works on any device.",
              },
              {
                icon: BarChart3,
                title: "Response Dashboard",
                desc: "View all encrypted responses. Decrypt them with one click in your browser.",
              },
              {
                icon: Download,
                title: "CSV Export",
                desc: "Export decrypted responses to CSV for analysis in your tools.",
              },
              {
                icon: EyeOff,
                title: "Zero Knowledge",
                desc: "The server never sees plaintext data. Even we can't read your responses.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex gap-4 p-5 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <Icon className="h-6 w-6 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-slate-900">{title}</h3>
                  <p className="text-sm text-slate-600 mt-1">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">
              Simple, transparent pricing
            </h2>
            <p className="mt-3 text-slate-600">
              Start free. Upgrade when you need more.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {/* Free */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">Free</h3>
              <div className="mt-4">
                <span className="text-4xl font-bold text-slate-900">$0</span>
                <span className="text-slate-500">/month</span>
              </div>
              <ul className="mt-6 space-y-3">
                {["3 forms", "100 responses/month", "E2E encryption", "CSV export"].map(
                  (item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                      {item}
                    </li>
                  )
                )}
              </ul>
              <Link href="/signup" className="block mt-6">
                <Button variant="outline" className="w-full">
                  Get Started
                </Button>
              </Link>
            </div>

            {/* Pro */}
            <div className="bg-white rounded-xl p-6 border-2 border-blue-600 shadow-lg relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-blue-600 text-white text-xs font-medium px-3 py-1 rounded-full">
                  Most Popular
                </span>
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Pro</h3>
              <div className="mt-4">
                <span className="text-4xl font-bold text-slate-900">$9</span>
                <span className="text-slate-500">/month</span>
              </div>
              <ul className="mt-6 space-y-3">
                {[
                  "Unlimited forms",
                  "10,000 responses/month",
                  "E2E encryption",
                  "Custom branding",
                  "Webhooks",
                  "File uploads",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                    <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/signup" className="block mt-6">
                <Button className="w-full">Start Free Trial</Button>
              </Link>
            </div>

            {/* Business */}
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">Business</h3>
              <div className="mt-4">
                <span className="text-4xl font-bold text-slate-900">$29</span>
                <span className="text-slate-500">/month</span>
              </div>
              <ul className="mt-6 space-y-3">
                {[
                  "Unlimited forms",
                  "Unlimited responses",
                  "E2E encryption",
                  "Team sharing",
                  "API access",
                  "Priority support",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                    <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/signup" className="block mt-6">
                <Button variant="outline" className="w-full">
                  Contact Sales
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <Shield className="h-12 w-12 text-blue-600 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-slate-900">
            Ready to build private forms?
          </h2>
          <p className="mt-3 text-lg text-slate-600">
            Join VaultForm and start collecting encrypted responses today.
            Your data, your vault.
          </p>
          <Link href="/signup" className="inline-block mt-8">
            <Button size="lg" className="text-base px-10">
              Get Started for Free
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-blue-600" />
              <span className="font-semibold text-slate-900">VaultForm</span>
            </div>
            <p className="text-sm text-slate-500">
              Zero-Knowledge Form Security. Built with privacy in mind.
            </p>
            <a
              href="mailto:tykimdream@gmail.com"
              className="text-sm text-slate-500 hover:text-blue-600 transition-colors"
            >
              Contact: tykimdream@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
