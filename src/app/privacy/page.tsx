'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Privacy() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container-lg py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-display-sm font-bold mb-12 text-balance">
            Privacy
            <span className="text-gradient"> Policy</span>
          </h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-secondary-600 mb-8">
              Last updated: December 22, 2026
            </p>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">The short version</h2>
              <p className="text-secondary-600">
                Last Notes has no accounts, no ads and no tracking. Your coffee journal stays on your device, and we never receive it.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">What the app stores on your device</h2>
              <ul className="list-disc pl-6 text-secondary-600">
                <li><strong>Your journal</strong>: coffees, brews, cafe visits, gear, ratings, prices and notes</li>
                <li><strong>Photos</strong> you take of coffees and cafe visits</li>
                <li><strong>Cafes you log or save</strong>, including their name, address and map location</li>
                <li><strong>Flavors and roasters you&apos;ve entered</strong>, so the app can suggest them again</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">Permissions</h2>
              <p className="text-secondary-600 mb-4">
                You can change any of these in your device&apos;s Settings.
              </p>
              <ul className="list-disc pl-6 text-secondary-600">
                <li><strong>Camera</strong>: to take photos. Text on coffee bags is read on your device.</li>
                <li><strong>Photos</strong>: to save a copy of your coffee bag photos to the Photos app. If you use iCloud Photos, Apple backs up that copy to your iCloud account.</li>
                <li><strong>Location</strong>: to find cafes near you while you use the cafe screens. We don&apos;t keep a history of where you&apos;ve been, but a cafe you log or save is stored with its location.</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">What leaves your device</h2>
              <ul className="list-disc pl-6 text-secondary-600">
                <li><strong>Cafe searches and maps</strong> use Apple Maps. Apple receives your search and the area being searched, and handles them under Apple&apos;s privacy policy.</li>
                <li><strong>Device backups</strong>: if you back up your device, for example with iCloud, your journal may be included.</li>
                <li><strong>Anything you choose to share</strong>, such as a coffee card.</li>
              </ul>
              <p className="text-secondary-600 mt-4">
                We don&apos;t sell or share your information, because we don&apos;t receive it. If you email us, we use your message only to reply.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">Deleting your data</h2>
              <p className="text-secondary-600">
                Delete individual entries in the app, or delete the app to remove everything it stores on your device. Copies in the Photos app and in device backups have to be deleted separately.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">Children</h2>
              <p className="text-secondary-600">
                Last Notes is not intended for children under 13.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">Changes</h2>
              <p className="text-secondary-600">
                If this policy changes, we&apos;ll post the new version here and update the date above.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">Contact</h2>
              <p className="text-secondary-600">
                <a href="mailto:coffeeliteapp@gmail.com" className="text-primary-600 hover:text-primary-700">
                  coffeeliteapp@gmail.com
                </a>
              </p>
            </section>
          </div>

          <div className="mt-12">
            <Link href="/" className="ios-button-primary">
              Back to Home
            </Link>
          </div>
        </motion.div>
      </div>
    </main>
  );
} 