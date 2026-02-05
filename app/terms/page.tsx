import Link from "next/link";

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-slate-50 py-24">
            <div className="container mx-auto px-6 max-w-4xl bg-white p-12 rounded-3xl shadow-sm border border-slate-100">
                <Link href="/" className="text-sm font-medium text-slate-500 hover:text-slate-900 mb-8 inline-block transition-colors">
                    ← Back to Home
                </Link>
                <h1 className="text-4xl font-bold text-slate-900 mb-8">Terms of Service</h1>
                <div className="prose prose-slate max-w-none text-slate-600 space-y-6">
                    <p>Last Updated: February 5, 2025</p>
                    <p>
                        Welcome to AskHealthAI. By accessing or using our platform, you agree to be bound by these Terms of Service.
                    </p>
                    <h2 className="text-2xl font-semibold text-slate-900 mt-8">1. Description of Service</h2>
                    <p>
                        AskHealthAI provides AI-powered health assistant tools for understanding and navigating care. The service is for informational purposes only and is not a substitute for professional medical advice.
                    </p>
                    <h2 className="text-2xl font-semibold text-slate-900 mt-8">2. Not Medical Advice</h2>
                    <p>
                        THE SERVICE DOES NOT PROVIDE MEDICAL ADVICE. Information provided by AskHealthAI is derived from AI models and should always be verified by a qualified health professional. Never disregard professional medical advice or delay in seeking it because of something you have read on this platform.
                    </p>
                    <h2 className="text-2xl font-semibold text-slate-900 mt-8">3. User Responsibilities</h2>
                    <p>
                        You are responsible for the accuracy of any information you provide and for maintaining the confidentiality of your account.
                    </p>
                    <h2 className="text-2xl font-semibold text-slate-900 mt-8">4. Intellectual Property</h2>
                    <p>
                        All content and technology related to AskHealthAI are the property of AskHealthAI or its licensors and are protected by law.
                    </p>
                    <h2 className="text-2xl font-semibold text-slate-900 mt-8">5. Limitation of Liability</h2>
                    <p>
                        To the maximum extent permitted by law, AskHealthAI shall not be liable for any indirect, incidental, or consequential damages arising from your use of the service.
                    </p>
                    <h2 className="text-2xl font-semibold text-slate-900 mt-8">6. Changes to Terms</h2>
                    <p>
                        We reserve the right to modify these terms at any time. Your continued use of the platform after changes are posted constitutes your acceptance of the new terms.
                    </p>
                </div>
            </div>
        </div>
    );
}
