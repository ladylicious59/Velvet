import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ArrowRight, Check, Zap, Cpu, Sparkles, Shield, 
  HelpCircle, Mail, Database, Layers, ArrowUpDown
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function LandingPage() {
  const location = useLocation();

  useEffect(() => {
    // Handle scrolling if navigated with scroll target in state
    if (location.state && location.state.scrollTo) {
      const element = document.getElementById(location.state.scrollTo);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
            {/* Left side text */}
            <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
              <div className="inline-flex items-center space-x-2 bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full text-sm font-semibold tracking-wide mb-6">
                <Sparkles className="h-4 w-4" />
                <span>The No-Code Automation Platform</span>
              </div>
              <h1 className="text-4xl tracking-tight font-extrabold text-slate-900 sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl">
                <span className="block xl:inline">Automate your busywork in</span>{' '}
                <span className="block text-indigo-600 xl:inline">just 5 minutes.</span>
              </h1>
              <p className="mt-4 text-base text-slate-600 sm:mt-5 sm:text-xl lg:text-lg xl:text-xl leading-relaxed">
                Connect Slack, Gmail, spreadsheets, and CRMs to build custom, code-free workflows. Saves small-to-medium businesses <strong>5+ hours per employee every week</strong>.
              </p>
              
              {/* CTAs */}
              <div className="mt-8 sm:max-w-lg sm:mx-auto lg:mx-0 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-600/25 transition gap-2"
                >
                  <span>Start Automating Free</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <a
                  href="#pricing"
                  className="inline-flex items-center justify-center px-6 py-3 border border-slate-200 text-base font-medium rounded-xl text-slate-700 bg-white hover:bg-slate-50 shadow-sm transition"
                >
                  View Pricing
                </a>
              </div>

              {/* Trust Badge */}
              <div className="mt-8 pt-8 border-t border-slate-200/80 flex items-center gap-6 sm:justify-center lg:justify-start text-slate-500 text-sm">
                <div className="flex items-center gap-1.5">
                  <Check className="h-4.5 w-4.5 text-emerald-500 stroke-[3]" />
                  <span>No credit card required</span>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
                <div className="flex items-center gap-1.5">
                  <Check className="h-4.5 w-4.5 text-emerald-500 stroke-[3]" />
                  <span>14-day free trial</span>
                </div>
              </div>
            </div>

            {/* Right side mockup */}
            <div className="mt-12 lg:mt-0 lg:col-span-6 relative">
              <div className="relative mx-auto w-full rounded-2xl shadow-2xl overflow-hidden border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="h-3 w-3 rounded-full bg-rose-400"></span>
                    <span className="h-3 w-3 rounded-full bg-amber-400"></span>
                    <span className="h-3 w-3 rounded-full bg-emerald-400"></span>
                  </div>
                  <div className="text-xs font-semibold text-slate-400">Flowmatic Workflow Builder</div>
                  <div className="w-10"></div>
                </div>

                {/* Simulated drag & drop workflow builder */}
                <div className="space-y-4 bg-slate-50 p-6 rounded-xl border border-slate-100">
                  {/* Step 1: Trigger */}
                  <div className="flex items-start space-x-4 bg-white p-4 rounded-xl shadow-sm border-l-4 border-emerald-500 relative">
                    <div className="bg-emerald-50 text-emerald-600 p-2 rounded-lg">
                      <Mail className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Trigger</div>
                      <h4 className="font-semibold text-slate-800 text-sm">When a New Email Arrives in Gmail</h4>
                      <p className="text-xs text-slate-500 mt-1">Filters: Subject contains "Inquiry"</p>
                    </div>
                  </div>

                  {/* Connector Line */}
                  <div className="flex justify-center -my-2 relative z-10">
                    <div className="bg-indigo-600 text-white p-1 rounded-full shadow-md">
                      <ArrowUpDown className="h-4 w-4" />
                    </div>
                  </div>

                  {/* Step 2: Action */}
                  <div className="flex items-start space-x-4 bg-white p-4 rounded-xl shadow-sm border-l-4 border-indigo-500">
                    <div className="bg-indigo-50 text-indigo-600 p-2 rounded-lg">
                      <Database className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Action</div>
                      <h4 className="font-semibold text-slate-800 text-sm">Create Row in Lead Spreadsheet</h4>
                      <p className="text-xs text-slate-500 mt-1">Maps Name, Email, & Body content</p>
                    </div>
                  </div>

                  {/* Connector Line */}
                  <div className="flex justify-center -my-2 relative z-10">
                    <div className="bg-indigo-600 text-white p-1 rounded-full shadow-md">
                      <ArrowUpDown className="h-4 w-4" />
                    </div>
                  </div>

                  {/* Step 3: Action */}
                  <div className="flex items-start space-x-4 bg-white p-4 rounded-xl shadow-sm border-l-4 border-amber-500">
                    <div className="bg-amber-50 text-amber-600 p-2 rounded-lg">
                      <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523 2.528 2.528 0 0 1-2.522-2.523 2.528 2.528 0 0 1 2.522-2.52h2.52v2.52zm1.261 0a2.528 2.528 0 0 1 2.52-2.52h5.043a2.528 2.528 0 0 1 2.522 2.52v5.042a2.528 2.528 0 0 1-2.522 2.52H8.824a2.528 2.528 0 0 1-2.52-2.52v-5.042zM8.824 5.043a2.528 2.528 0 0 1-2.52-2.522A2.528 2.528 0 0 1 8.824 0a2.528 2.528 0 0 1 2.52 2.521v2.522h-2.52zm0 1.261a2.528 2.528 0 0 1 2.52 2.52v5.043a2.528 2.528 0 0 1-2.52 2.522H3.782a2.528 2.528 0 0 1-2.522-2.522V8.824a2.528 2.528 0 0 1 2.522-2.52h5.042zm10.134 3.778a2.528 2.528 0 0 1 2.52-2.521 2.528 2.528 0 0 1 2.522 2.521 2.528 2.528 0 0 1-2.522 2.52h-2.52v-2.52zm-1.262 0a2.528 2.528 0 0 1-2.52 2.52h-5.043a2.528 2.528 0 0 1-2.521-2.52V3.781a2.528 2.528 0 0 1 2.521-2.522h5.043a2.528 2.528 0 0 1 2.52 2.522v5.042zm-3.778 10.134a2.528 2.528 0 0 1 2.52 2.522 2.528 2.528 0 0 1-2.52-2.522 2.528 2.528 0 0 1-2.522-2.522v-2.522h2.522zm0-1.262a2.528 2.528 0 0 1-2.522-2.52v-5.043a2.528 2.528 0 0 1 2.522-2.52h5.043a2.528 2.528 0 0 1 2.52 2.52v5.043a2.528 2.528 0 0 1-2.52 2.52h-5.043z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-amber-600 uppercase tracking-wider">Action</div>
                      <h4 className="font-semibold text-slate-800 text-sm">Post Slack Notification</h4>
                      <p className="text-xs text-slate-500 mt-1">Channel: #sales-leads | "New lead: Jane Doe"</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section id="features" className="py-20 lg:py-28 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Connect your favorite apps and automate everything
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Stop copying and pasting. Flowmatic works in the background so you can focus on building your business, not manual administration.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Feature 1 */}
            <div className="relative p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-md transition">
              <div className="bg-indigo-500 text-white p-3 rounded-xl w-fit">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">Code-Free Builder</h3>
              <p className="mt-2 text-slate-600 text-sm leading-relaxed">
                Easily configure triggers and actions using our intuitive, step-by-step form interface. No technical expertise required.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="relative p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-md transition">
              <div className="bg-indigo-500 text-white p-3 rounded-xl w-fit">
                <Layers className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">Multi-Step Workflows</h3>
              <p className="mt-2 text-slate-600 text-sm leading-relaxed">
                Configure chains of multiple actions from a single trigger. Post to Slack, update CRM, and send emails all at once.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="relative p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-md transition">
              <div className="bg-indigo-500 text-white p-3 rounded-xl w-fit">
                <Cpu className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">Conditional Logic</h3>
              <p className="mt-2 text-slate-600 text-sm leading-relaxed">
                Add smart branching to your workflows. Route paths dynamically based on data attributes, email subjects, or lead scores.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="relative p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-md transition">
              <div className="bg-indigo-500 text-white p-3 rounded-xl w-fit">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">SSO & Audit Logs</h3>
              <p className="mt-2 text-slate-600 text-sm leading-relaxed">
                Secure your team's automation with Single Sign-On (SSO) and view comprehensive activity audit logs on our Business tier.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 lg:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Simple, transparent pricing
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Select the perfect tier for your team. Every subscription starts with a 14-day fully featured free trial.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 max-w-5xl mx-auto">
            {/* Starter Tier */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-8 relative flex flex-col hover:shadow-md transition">
              <h3 className="text-xl font-bold text-slate-900">Starter</h3>
              <p className="text-slate-500 text-sm mt-1">Perfect for individuals and small operations.</p>
              
              <div className="mt-6 flex items-baseline">
                <span className="text-4xl font-extrabold text-slate-900 tracking-tight">$29</span>
                <span className="text-slate-500 text-sm ml-2">/ month</span>
              </div>

              <Link
                to="/signup"
                className="mt-8 block w-full text-center px-4 py-3 bg-slate-800 text-white hover:bg-slate-900 rounded-xl font-medium shadow-sm transition"
              >
                Start Free Trial
              </Link>

              <div className="mt-8 border-t border-slate-100 pt-6">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">What's included:</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-slate-600 text-sm">
                    <Check className="h-5 w-5 text-indigo-500 shrink-0" />
                    <span>3 active workflows</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600 text-sm">
                    <Check className="h-5 w-5 text-indigo-500 shrink-0" />
                    <span>5 connected apps</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600 text-sm">
                    <Check className="h-5 w-5 text-indigo-500 shrink-0" />
                    <span>2 team users</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600 text-sm">
                    <Check className="h-5 w-5 text-indigo-500 shrink-0" />
                    <span>Standard execution speed (15m)</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Pro Tier (Popular) */}
            <div className="bg-white rounded-3xl border-2 border-indigo-600 shadow-xl p-8 relative flex flex-col hover:shadow-2xl transition transform -translate-y-2">
              <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white font-bold text-xs uppercase px-3 py-1.5 rounded-full tracking-wider shadow-md">
                Most Popular
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mt-2">Pro</h3>
              <p className="text-slate-500 text-sm mt-1">Excellent for scaling teams automating operations.</p>
              
              <div className="mt-6 flex items-baseline">
                <span className="text-4xl font-extrabold text-slate-900 tracking-tight">$99</span>
                <span className="text-slate-500 text-sm ml-2">/ month</span>
              </div>

              <Link
                to="/signup"
                className="mt-8 block w-full text-center px-4 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium shadow-md shadow-indigo-600/10 transition"
              >
                Start Free Trial
              </Link>

              <div className="mt-8 border-t border-slate-100 pt-6">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">Everything in Starter plus:</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-slate-600 text-sm">
                    <Check className="h-5 w-5 text-indigo-500 shrink-0" />
                    <strong>Unlimited active workflows</strong>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600 text-sm">
                    <Check className="h-5 w-5 text-indigo-500 shrink-0" />
                    <strong>15 connected apps</strong>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600 text-sm">
                    <Check className="h-5 w-5 text-indigo-500 shrink-0" />
                    <strong>10 team users</strong>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600 text-sm">
                    <Check className="h-5 w-5 text-indigo-500 shrink-0" />
                    <strong>Conditional branching logic</strong>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600 text-sm">
                    <Check className="h-5 w-5 text-indigo-500 shrink-0" />
                    <span>Instant executions (1m)</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Business Tier */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-8 relative flex flex-col hover:shadow-md transition">
              <h3 className="text-xl font-bold text-slate-900">Business</h3>
              <p className="text-slate-500 text-sm mt-1">Robust security and audit controls for companies.</p>
              
              <div className="mt-6 flex items-baseline">
                <span className="text-4xl font-extrabold text-slate-900 tracking-tight">$299</span>
                <span className="text-slate-500 text-sm ml-2">/ month</span>
              </div>

              <Link
                to="/signup"
                className="mt-8 block w-full text-center px-4 py-3 bg-slate-800 text-white hover:bg-slate-900 rounded-xl font-medium shadow-sm transition"
              >
                Start Free Trial
              </Link>

              <div className="mt-8 border-t border-slate-100 pt-6">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">Everything in Pro plus:</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-slate-600 text-sm">
                    <Check className="h-5 w-5 text-indigo-500 shrink-0" />
                    <strong>Unlimited connected apps</strong>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600 text-sm">
                    <Check className="h-5 w-5 text-indigo-500 shrink-0" />
                    <strong>Unlimited users</strong>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600 text-sm">
                    <Check className="h-5 w-5 text-indigo-500 shrink-0" />
                    <strong>Single Sign-On (SSO / SAML)</strong>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600 text-sm">
                    <Check className="h-5 w-5 text-indigo-500 shrink-0" />
                    <strong>Security Audit logs</strong>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600 text-sm">
                    <Check className="h-5 w-5 text-indigo-500 shrink-0" />
                    <strong>Priority 24/7 dedicated support</strong>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 lg:py-28 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <HelpCircle className="h-10 w-10 text-indigo-600 mx-auto" />
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl mt-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-8">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <h3 className="font-bold text-slate-900 text-base">Do I need to write code to connect my tools?</h3>
              <p className="mt-2 text-slate-600 text-sm leading-relaxed">
                No, never! Flowmatic is entirely designed for operators, operations managers, and sales reps who need to build automated integrations but don't have engineering resources. Connecting tools is as simple as logging in and selecting triggers and actions from our dropdowns.
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <h3 className="font-bold text-slate-900 text-base">Is there a limit to the number of workflows I can build?</h3>
              <p className="mt-2 text-slate-600 text-sm leading-relaxed">
                The Starter tier supports up to 3 active workflows. If you need more, our Pro tier ($99/mo) and Business tier ($299/mo) support unlimited active workflows.
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <h3 className="font-bold text-slate-900 text-base">Can I cancel my subscription at any time?</h3>
              <p className="mt-2 text-slate-600 text-sm leading-relaxed">
                Yes. There are no contracts, and you can cancel or change your plan at any point. If you cancel, your account will remain active until the end of your current billing period.
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <h3 className="font-bold text-slate-900 text-base">How does the 14-day free trial work?</h3>
              <p className="mt-2 text-slate-600 text-sm leading-relaxed">
                When you sign up, you get a full-featured trial of Flowmatic. No credit card is required. At the end of 14 days, you can choose to enter payment details to continue using Flowmatic.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Bottom banner */}
      <section className="bg-indigo-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-extrabold text-white">
            Ready to reclaim your time?
          </h2>
          <p className="mt-4 text-lg text-indigo-200">
            Join thousands of smart operators who automate their mundane administrative processes with Flowmatic.
          </p>
          <div className="mt-8">
            <Link
              to="/signup"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-indigo-900 hover:bg-slate-100 rounded-xl font-bold text-lg shadow-lg shadow-black/10 transition"
            >
              Sign Up Free Now
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
