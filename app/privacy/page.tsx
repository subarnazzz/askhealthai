import Link from "next/link";

export default function PrivacyPage() {
    return (
        <div className="min-h-screen bg-slate-50 py-24">
            <div className="container mx-auto px-6 max-w-4xl bg-white p-12 rounded-3xl shadow-sm border border-slate-100">
                <Link href="/" className="text-sm font-medium text-slate-500 hover:text-slate-900 mb-8 inline-block transition-colors">
                    ← Back to Home
                </Link>
                <h1 className="text-4xl font-bold text-slate-900 mb-8">Privacy Policy</h1>
                <div className="prose prose-slate max-w-none text-slate-600 space-y-6">
                    <p>Last Updated: February 5, 2025</p>
                    <p>
                        At AskHealthAI, we are committed to protecting your health information and privacy. This Privacy Policy explains how we collect, use, and safeguard your data when you use our platform.
                    </p>
                    <h2 className="text-2xl font-semibold text-slate-900 mt-8">1. Information We Collect</h2>
                    <p>
                        We collect information you provide directly to us, such as when you request access or communicate with us. This includes your name, email address, and any health-related data you choose to share for the purpose of personalizing your experience.
                    </p>
                    <h2 className="text-2xl font-semibold text-slate-900 mt-8">2. How We Use Your Information</h2>
                    <p>
                        We use the information we collect to provide, maintain, and improve our services, including to process your waitlist request and to provide personalized health insights through our AI models.
                    </p>
                    <h2 className="text-2xl font-semibold text-slate-900 mt-8">3. Data Security</h2>
                    <p>
                        We implement industry-standard security measures to protect your personal and health information. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
                    </p>
                    <h2 className="text-2xl font-semibold text-slate-900 mt-8">4. Sharing of Information</h2>
                    <p>
                        We do not sell your personal data. We may share information with service providers who perform services on our behalf, or when required by law.
                    </p>
                    <h2 className="text-2xl font-semibold text-slate-900 mt-8">5. Your Choices</h2>
                    <p>
                        You may opt out of receiving promotional communications from us by following the instructions in those communications.
                    </p>
                </div>
            </div>
        </div>
    );
}
