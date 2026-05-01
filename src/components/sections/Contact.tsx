import Button from "@/components/ui/Button";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Contact() {
  return (
    <section id="contact" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-start gap-16 lg:grid-cols-2">
          {/* Copy */}
          <div>
            <SectionHeader
              eyebrow="Get In Touch"
              title="Let's Build Something Great Together"
              description="Tell us about your project and we'll get back to you within one business day. No sales pitch — just a real conversation."
            />

            <ul className="mt-10 space-y-5 text-sm text-slate-600">
              {[
                { icon: "📧", label: "Email", value: "hello@alliedaxis.dev" },
                { icon: "📞", label: "Phone", value: "+1 (555) 000-1234" },
                { icon: "📍", label: "Location", value: "San Francisco, CA (Remote-first)" },
              ].map((item) => (
                <li key={item.label} className="flex items-center gap-3">
                  <span className="text-xl">{item.icon}</span>
                  <span>
                    <span className="font-medium text-slate-900">
                      {item.label}:{" "}
                    </span>
                    {item.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Form */}
          <form className="rounded-2xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-sm font-medium text-slate-700">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Jane Smith"
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-sm font-medium text-slate-700">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="jane@company.com"
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label htmlFor="company" className="text-sm font-medium text-slate-700">
                  Company
                </label>
                <input
                  id="company"
                  type="text"
                  placeholder="Acme Inc."
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label htmlFor="message" className="text-sm font-medium text-slate-700">
                  Tell us about your project
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="We're looking to build a SaaS platform that..."
                  className="resize-none rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
            </div>

            <div className="mt-6">
              <Button size="lg" className="w-full">
                Send Message
              </Button>
            </div>

            <p className="mt-4 text-center text-xs text-slate-400">
              We respond within 1 business day. No spam, ever.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
