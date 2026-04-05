import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Biography — James Huegli",
  description:
    "James Huegli is a nationally recognized trial lawyer and advocate, beginning practice in 1972 in Portland, Oregon.",
};

export default function Biography() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy-900 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 items-start">
            <div className="md:col-span-1 flex justify-center">
              <div className="relative w-64 h-64 rounded-lg overflow-hidden shadow-2xl border-2 border-accent/20">
                <Image
                  src="/images/HeadShot.jpg"
                  alt="James Huegli"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
            <div className="md:col-span-2">
              <p className="text-accent font-semibold tracking-widest uppercase text-sm mb-3">
                Biography
              </p>
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">
                James Huegli
              </h1>
              <p className="text-gray-300 text-lg leading-relaxed">
                James Huegli is a nationally recognized trial lawyer and
                advocate, beginning practice in 1972 in Portland, Oregon. He
                brings to Oregon and the Northwest a unique practice that gives
                him the opportunity to see all sides of an issue and comfortably
                move the parties to common ground.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Law Practice */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-gray-900 mb-6">
            Law Practice & Mediation
          </h2>
          <div className="prose prose-gray max-w-none space-y-4 text-gray-600 leading-relaxed">
            <p>
              Mr. Huegli has represented such major companies as Ford Motor Co.,
              Fred Meyers, Remington Arms, Toro Corporation, Key Bank,
              Weyerhaeuser, Boise Cascade, SDS Lumber and Lamb Weston and many
              more. Mr. Huegli has also represented numerous physicians, both in
              direct malpractice actions and as general counsel for excess
              liability. He has litigated on behalf of Insurance Company of
              North America, Liberty Mutual, State Farm, Safeco, Allstate, CNA,
              CIGNA, Heritage, The Hartford, Farmers Insurance Group, Industrial
              Indemnity and others.
            </p>
            <p>
              Mr. Huegli, as a plaintiff&apos;s lawyer, secured the largest wrongful
              death verdict in Oregon, in a case involving a helicopter crash
              into Crater Lake, and followed with a successful defense of the
              appeal through the Ninth Circuit Federal Court of Appeals. Mr.
              Huegli also obtained the largest malpractice award in
              Massachusetts for a case involving sexual abuse of a patient by a
              Harvard psychiatrist.
            </p>
            <p>
              Mr. Huegli&apos;s extensive trial experience involves an equal balance
              between plaintiff and defense work, embracing insurance defense,
              workers&apos; compensation, construction litigation, fidelity and surety
              litigation, commercial litigation, personal injury, medical
              malpractice, legal malpractice and aviation law. He has tried to
              conclusion over 200 cases and has mediated for over 27 years.
            </p>
          </div>
        </div>
      </section>

      {/* Education & Career */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-gray-900 mb-8">
            Education & Career
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <h3 className="font-semibold text-gray-900 text-lg mb-4">
                Education
              </h3>
              <ul className="space-y-3 text-gray-600 text-sm">
                <li className="flex gap-3">
                  <span className="text-accent mt-1 flex-shrink-0">&#9679;</span>
                  <span>
                    B.S. in Business Administration, 1969, Oregon State
                    University
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent mt-1 flex-shrink-0">&#9679;</span>
                  <span>
                    J.D., Willamette University College of Law, 1972 — Associate
                    Editor, Law Review, Moot Court Board
                  </span>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <h3 className="font-semibold text-gray-900 text-lg mb-4">
                Career
              </h3>
              <ul className="space-y-3 text-gray-600 text-sm">
                <li className="flex gap-3">
                  <span className="text-accent mt-1 flex-shrink-0">&#9679;</span>
                  <span>Martindale-Hubbell AV Rated — 1975 to Present</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent mt-1 flex-shrink-0">&#9679;</span>
                  <span>
                    Board of Visitors, Willamette University College of Law
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent mt-1 flex-shrink-0">&#9679;</span>
                  <span>
                    Schwabe, Williamson & Wyatt, Portland Oregon — 1972–1988
                    (Partner, Executive Committee)
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent mt-1 flex-shrink-0">&#9679;</span>
                  <span>Private practice — 1988 to Present</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent mt-1 flex-shrink-0">&#9679;</span>
                  <span>Member, Oregon State Bar since 1972</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Bar Admissions */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-gray-900 mb-8">
            Bar Admissions
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
            {[
              "Oregon State Bar",
              "Idaho State Bar",
              "U.S. District Court — District of Idaho",
              "U.S. District Court — District of Oregon",
              "U.S. District Court — District of California",
              "U.S. Court of Appeals — Ninth Circuit",
              "Washington State Superior Courts",
              "Massachusetts Trial Courts",
              "California Trial Courts",
            ].map((admission) => (
              <div
                key={admission}
                className="bg-gray-50 rounded px-4 py-3 text-sm text-gray-700 border border-gray-100"
              >
                {admission}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Activities */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-gray-900 mb-8">
            Professional Activities & Affiliations
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              "Certified Arbitrator — American Arbitration Association",
              "Arbitrator — General Motors National Dealer Reinstatement Program",
              "Certified Mediator — Oregon Court of Appeals",
              "International Academy of Trial Lawyers",
              "Willamette University College of Law Center for Dispute Resolution",
              "Owen Panner's Inns of Court",
              "Past Chairman — Oregon State Bar Section on Construction Law",
              "ABA Fidelity and Surety Law Committee",
            ].map((item) => (
              <div
                key={item}
                className="flex gap-3 text-gray-600 text-sm"
              >
                <span className="text-accent mt-0.5 flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>

          <h3 className="font-semibold text-gray-900 text-lg mt-10 mb-4">
            Publications
          </h3>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li className="flex gap-3">
              <span className="text-accent mt-1 flex-shrink-0">&#9679;</span>
              <span>
                Chapter Author, &quot;Oregon Workers Compensation Law in Oregon&quot;
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent mt-1 flex-shrink-0">&#9679;</span>
              <span>
                Chapter Author, &quot;Insurance Law in Oregon — Fidelity and Surety
                Section&quot;
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent mt-1 flex-shrink-0">&#9679;</span>
              <span>
                Author, &quot;Bank Mergers: Which Fidelity Bond Covers the Loss?&quot;
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent mt-1 flex-shrink-0">&#9679;</span>
              <span>
                Numerous lectures and presentations before the Oregon State Bar,
                1975–1998
              </span>
            </li>
          </ul>

          <h3 className="font-semibold text-gray-900 text-lg mt-10 mb-4">
            Community
          </h3>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li className="flex gap-3">
              <span className="text-accent mt-1 flex-shrink-0">&#9679;</span>
              <span>
                Past Director, Portland Rose Festival 1984–1996
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent mt-1 flex-shrink-0">&#9679;</span>
              <span>
                Chairman, Portland Rose Festival Junior Parade 1987, 1992
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent mt-1 flex-shrink-0">&#9679;</span>
              <span>Private Pilot — 1974 to present</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent mt-1 flex-shrink-0">&#9679;</span>
              <span>Angel Flight Pilot — Idaho Wing</span>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
