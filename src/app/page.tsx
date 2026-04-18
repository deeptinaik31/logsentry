import Link from 'next/link';

export default function Home() {
  return (
    <main className="bg-white text-gray-900 font-sans selection:bg-violet-200 selection:text-violet-900">
      {/* Header */}
      <header className="fixed w-full top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-violet-800 rounded-lg flex items-center justify-center text-white font-bold">L</div>
            <span className="text-xl font-bold tracking-tight">LogSentry</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <a href="#features" className="hover:text-violet-800 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-violet-800 transition-colors">How it Works</a>
            <Link href="/login" className="text-violet-800 hover:text-violet-900 transition-colors">Sign In</Link>
            <Link href="/register" className="bg-violet-800 text-white px-4 py-2 rounded-lg hover:bg-violet-900 transition-colors shadow-sm">Get Started</Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden bg-gradient-to-br from-violet-50 via-white to-fuchsia-50">
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-sm font-semibold mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
            </span>
            v2.0 AI Parsing Engine Live
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 text-gray-900">
            Decode your systems with <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-800 to-fuchsia-700">AI-driven precision</span>.
          </h1>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto">
            Stop drowning in Linux system logs. Automatically parse, detect anomalies, identify OOM errors, and classify severity instantly.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/dashboard" className="w-full sm:w-auto px-8 py-4 bg-violet-800 text-white rounded-xl font-medium shadow-lg shadow-violet-800/20 hover:shadow-xl hover:shadow-violet-800/30 hover:-translate-y-0.5 transition-all">
              Launch Analyzer
            </Link>
            <a href="#how-it-works" className="w-full sm:w-auto px-8 py-4 bg-white text-gray-700 rounded-xl font-medium shadow-sm border border-gray-200 hover:bg-gray-50 transition-all">
              See how it works
            </a>
          </div>
        </div>
      </section>

      {/* Features / Data Dense Section */}
      <section id="features" className="min-h-screen flex items-center bg-gray-50 py-24">
        <div className="container mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Uncover the unseen.</h2>
            <p className="text-xl text-gray-600">Advanced pattern recognition for critical infrastructure.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-8 border border-gray-200 rounded-xl shadow-sm hover:shadow-lg transition-shadow border-l-4 border-l-[#4A1ACB]">
              <div className="w-12 h-12 bg-violet-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-violet-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Anomaly Detection</h3>
              <p className="text-gray-600 leading-relaxed">
                Identify hidden failure patterns including Out-Of-Memory (OOM) errors, silent service crashes, and disk I/O bottlenecks.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 border border-gray-200 rounded-xl shadow-sm hover:shadow-lg transition-shadow border-l-4 border-l-lime-600">
              <div className="w-12 h-12 bg-lime-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-lime-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Severity Classification</h3>
              <p className="text-gray-600 leading-relaxed">
                Rule-based AI categorizes log entries into INFO, WARNING, ERROR, and CRITICAL, drastically reducing manual inspection time.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 border border-gray-200 rounded-xl shadow-sm hover:shadow-lg transition-shadow border-l-4 border-l-fuchsia-700">
              <div className="w-12 h-12 bg-fuchsia-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-fuchsia-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Structured Reports</h3>
              <p className="text-gray-600 leading-relaxed">
                Generate comprehensive, structured failure reports from millions of raw log lines in seconds, ready for engineering review.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section id="how-it-works" className="min-h-screen flex items-center bg-white py-24 border-t border-gray-100">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">Built for massive<br/>Linux systems.</h2>
              <p className="text-lg text-gray-600 mb-8">
                Stop grepping manually. LogSentry is engineered to handle massive log files, parse complex Regex patterns, and present the data visually so you can focus on resolving issues rather than finding them.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-violet-100 flex items-center justify-center text-violet-800 text-sm">✓</div>
                  <span className="text-gray-700 font-medium">Regex-based entity extraction</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-violet-100 flex items-center justify-center text-violet-800 text-sm">✓</div>
                  <span className="text-gray-700 font-medium">Scalable data analysis</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-violet-100 flex items-center justify-center text-violet-800 text-sm">✓</div>
                  <span className="text-gray-700 font-medium">Intuitive web dashboard</span>
                </li>
              </ul>
            </div>
            <div className="flex-1 w-full">
              <div className="bg-gray-900 rounded-2xl p-6 shadow-2xl overflow-hidden border border-gray-800 transform rotate-1 hover:rotate-0 transition-transform duration-500">
                <div className="flex gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="font-mono text-sm text-green-400 space-y-2">
                  <p>root@logsentry:~# analyze /var/log/syslog</p>
                  <p className="text-gray-400">Parsing 2.4M lines...</p>
                  <p className="text-yellow-400">[WARN] 14:32:01 kernel: Possible SYN flooding</p>
                  <p className="text-red-400 font-bold">[CRIT] 15:45:12 kernel: Out of memory: Kill process 1234 (java) score 854 or sacrifice child</p>
                  <p className="text-gray-400">Analysis complete. 3 anomalies detected.</p>
                  <p className="text-violet-400">Generating structured report...</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 py-12 border-t border-gray-200">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <div className="w-6 h-6 bg-violet-800 rounded flex items-center justify-center text-white font-bold text-xs">L</div>
            <span className="font-semibold text-gray-700">LogSentry Analytics</span>
          </div>
          <p>© 2024 LogSentry. Built for sysadmins and engineers.</p>
        </div>
      </footer>
    </main>
  )
}