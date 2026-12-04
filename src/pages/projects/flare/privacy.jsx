import React from 'react';
import { graphql, Link } from 'gatsby';
import Layout from '../../../components/shared/layout';
import { Header } from '../../../components/header/header';

// Flare's privacy policy. The app links here from its paywall and Settings
// (PRIVACY_POLICY_URL in the Flare repo's constants/App.ts), and App Store
// Connect / Play Console point here too. Keep it in step with the app's
// PRIVACY.md and its App Store privacy label ("Data Not Collected").

const EFFECTIVE_DATE = '4 December 2026';
const CONTACT_EMAIL = 'hello@apurva-shukla.me';

const styles = {
  header: {
    marginBottom: '2rem',
  },
  eyebrow: {
    margin: 0,
    fontSize: '0.9rem',
    fontWeight: 600,
    color: '#FF8654',
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
  },
  title: {
    margin: '0.25rem 0 0.5rem',
  },
  meta: {
    margin: 0,
    fontSize: '0.9rem',
    color: 'var(--tagNormal)',
  },
  summary: {
    background: 'var(--subscribeBackground)',
    borderLeft: '4px solid #FFB347',
    borderRadius: '8px',
    padding: '1rem 1.25rem',
    marginBottom: '2rem',
    boxShadow: 'var(--formShadow)',
  },
  summaryList: {
    margin: '0.5rem 0 0',
  },
  section: {
    marginBottom: '1.75rem',
  },
  h2: {
    fontSize: '1.35rem',
    marginBottom: '0.6rem',
  },
};

function FlarePrivacy(props) {
  const { data } = props;
  const siteTitle = data.site.siteMetadata.title;

  return (
    <Layout location={props.location} title={siteTitle}>
      <article>
        <header style={styles.header}>
          <p style={styles.eyebrow}>
            <Link to="/projects/flare">Flare</Link>
          </p>
          <h1 style={styles.title}>Privacy Policy</h1>
          <p style={styles.meta}>Effective {EFFECTIVE_DATE}</p>
        </header>

        <section style={styles.summary}>
          <strong>The short version</strong>
          <ul style={styles.summaryList}>
            <li>Flare doesn&apos;t collect your data. Everything you add stays on your device.</li>
            <li>No accounts, no ads, no analytics and no tracking.</li>
            <li>
              Purchases are handled entirely by Apple or Google. Flare never sees your payment
              details.
            </li>
          </ul>
        </section>

        <section style={styles.section}>
          <h2 style={styles.h2}>Who we are</h2>
          <p>
            Flare (&quot;the app&quot;) is a vocabulary builder and offline dictionary made by
            Apurva Shukla, an independent developer (&quot;I&quot;, &quot;me&quot;). This policy
            explains what happens to your information when you use Flare on iOS or Android.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.h2}>Information that stays on your device</h2>
          <p>
            Everything you create in Flare is stored only on your device, in the app&apos;s own
            storage:
          </p>
          <ul>
            <li>the words you&apos;re learning, your lists and your notes;</li>
            <li>your review history, progress, XP, streak and game results;</li>
            <li>the name and profile picture you choose, if you add them;</li>
            <li>your settings, such as reminder times and appearance.</li>
          </ul>
          <p>
            I don&apos;t have a server that receives this information, and Flare doesn&apos;t send
            it anywhere. Flare&apos;s Home Screen and Lock Screen widgets read a copy of your words
            and streak from storage shared between the app and its widgets, on the same device.
          </p>
          <p>
            Your data is included in your device&apos;s own backups (for example iCloud or Google
            backups) according to your device settings. You can export your learning words as a
            CSV file from Settings at any time. Deleting the app deletes its data from your device.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.h2}>Permissions</h2>
          <ul>
            <li>
              <strong>Photos and camera:</strong> only if you choose to set a profile picture. The
              picture is stored on your device and never uploaded.
            </li>
            <li>
              <strong>Notifications:</strong> only if you allow them, for study reminders.
              Reminders are scheduled on your device.
            </li>
          </ul>
          <p>
            Flare doesn&apos;t record audio. Pronunciations in the dictionary and in Listen use
            your device&apos;s built-in text-to-speech. On supported iPhones, the &quot;Use
            it&quot; game can check your sentence with Apple&apos;s on-device language model; your
            sentence is processed on your device and isn&apos;t sent to me.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.h2}>Purchases (Wordsmith)</h2>
          <p>
            Flare&apos;s paid plan, Wordsmith, is sold through the App Store and Google Play. Apple
            or Google process your payment and manage your subscription; I never receive your name,
            email address or payment details. To unlock Wordsmith, the app asks the store, on your
            device, which purchases your account owns. That information isn&apos;t sent to me or to
            anyone else.
          </p>
          <p>
            Apple&apos;s and Google&apos;s handling of your purchases is covered by their own
            privacy policies:{' '}
            <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noreferrer">
              Apple
            </a>{' '}
            and{' '}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
              Google
            </a>
            . You can manage or cancel a subscription in your App Store or Google Play account
            settings.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.h2}>Network connections</h2>
          <p>Flare works offline. It connects to the internet only to:</p>
          <ul>
            <li>talk to the App Store or Google Play, for purchases and restoring them;</li>
            <li>
              download app updates from Expo, the platform Flare is built with. These requests
              carry technical information needed to deliver the right update (such as the platform
              and app version) and aren&apos;t used to identify you;
            </li>
            <li>open links you choose to follow.</li>
          </ul>
        </section>

        <section style={styles.section}>
          <h2 style={styles.h2}>Tracking, advertising and analytics</h2>
          <p>
            Flare contains no advertising, no analytics and no tracking. It doesn&apos;t use your
            information to track you across other apps or websites, and I don&apos;t sell or share
            any personal information.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.h2}>Children</h2>
          <p>
            Flare is suitable for learners of all ages. Because it doesn&apos;t collect personal
            information from anyone, it doesn&apos;t collect information from children.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.h2}>Your rights</h2>
          <p>
            Because I don&apos;t hold any of your personal information, there&apos;s nothing for
            me to access, correct or delete on your behalf. Your data is under your control on your
            device: you can edit it in the app, export it, or delete it by deleting the app. If you
            have any questions, contact me at the address below.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.h2}>Changes to this policy</h2>
          <p>
            If Flare starts to handle information differently (for example, if optional accounts or
            syncing between devices are added), I&apos;ll update this policy before that change
            ships and change the effective date above. Significant changes will also be mentioned in
            the app&apos;s release notes.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.h2}>This website</h2>
          <p>
            This policy covers the Flare app. This page is hosted on my personal website, which
            uses self-hosted, cookie-free Umami analytics to count page visits; that&apos;s
            separate from the app, and the app never loads it.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.h2}>Contact</h2>
          <p>
            Questions about this policy or Flare:{' '}
            <a href={`mailto:${CONTACT_EMAIL}?subject=Flare%20privacy`}>{CONTACT_EMAIL}</a>
          </p>
        </section>
      </article>
    </Layout>
  );
}

export default FlarePrivacy;

export const query = graphql`
    query {
        site {
            siteMetadata {
                title
            }
        }
    }
`;

export function Head({ location }) {
  return (
    <Header
      pathName={location.pathname}
      title="Flare Privacy Policy"
      description="Flare doesn't collect your data: no accounts, ads, analytics or tracking. Purchases are handled by Apple and Google."
    />
  );
}
