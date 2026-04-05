import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div>
            <h3 className="text-white font-serif text-lg font-semibold mb-4">
              Huegli Mediation & Arbitration
            </h3>
            <address className="not-italic text-sm space-y-2">
              <p>10540 SW Citation Dr.</p>
              <p>Beaverton, Oregon 97008</p>
              <p className="mt-3">
                <a
                  href="tel:971-221-5916"
                  className="text-accent hover:text-accent-light transition-colors font-semibold"
                >
                  971-221-5916
                </a>
              </p>
              <p>
                Lisa Ross:{" "}
                <a
                  href="tel:503-310-8048"
                  className="hover:text-white transition-colors"
                >
                  503-310-8048
                </a>
              </p>
              <p>
                <a
                  href="mailto:jim@hueglimediation.com"
                  className="hover:text-white transition-colors"
                >
                  jim@hueglimediation.com
                </a>
              </p>
            </address>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/biography"
                  className="hover:text-white transition-colors"
                >
                  Biography
                </Link>
              </li>
              <li>
                <Link
                  href="/schedule"
                  className="hover:text-white transition-colors"
                >
                  Schedule a Session
                </Link>
              </li>
              <li>
                <a
                  href="/docs/Terms.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Practice Areas */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">
              Practice Areas
            </h3>
            <ul className="space-y-2 text-sm">
              <li>Personal Injury</li>
              <li>Commercial Disputes</li>
              <li>Construction Law</li>
              <li>Medical Malpractice</li>
              <li>Products Liability</li>
              <li>Aviation Law</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 text-xs text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} Huegli Mediation & Arbitration.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
