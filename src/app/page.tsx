"use client";

import { useState } from "react";

interface ApiResponse {
  success: boolean;
  igneous?: string;
  error?: string;
}

export default function Home() {
  const [ipbMemberId, setIpbMemberId] = useState("");
  const [ipbPassHash, setIpbPassHash] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ApiResponse | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/proxy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ipb_member_id: ipbMemberId,
          ipb_pass_hash: ipbPassHash,
        }),
      });

      const data: ApiResponse = await response.json();
      setResult(data);
    } catch {
      setResult({
        success: false,
        error: "Network error. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async () => {
    if (result?.igneous) {
      await navigator.clipboard.writeText(result.igneous);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      {/* Header */}
      <div className="text-center mb-10 animate-fadeIn">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/20">
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-zinc-100">
            ExHentai Cookie Tool
          </h1>
        </div>
        <p className="text-zinc-400 max-w-md">
          Retrieve your <span className="text-orange-400 font-medium">igneous</span> cookie using your E-Hentai credentials
        </p>
      </div>

      {/* Main Card */}
      <div
        className="w-full max-w-md bg-[#121218]/80 backdrop-blur-sm border border-zinc-800 rounded-2xl p-6 shadow-xl animate-fadeIn"
        style={{ animationDelay: "100ms" }}
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* ipb_member_id Input */}
          <div>
            <label
              htmlFor="ipb_member_id"
              className="block text-sm font-medium text-zinc-300 mb-2"
            >
              ipb_member_id
            </label>
            <input
              type="text"
              id="ipb_member_id"
              value={ipbMemberId}
              onChange={(e) => setIpbMemberId(e.target.value)}
              placeholder="Enter your member ID"
              className="w-full px-4 py-3 bg-zinc-900/50 border border-zinc-700 rounded-xl text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-orange-500/50 input-glow transition-all"
              style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}
              required
            />
          </div>

          {/* ipb_pass_hash Input */}
          <div>
            <label
              htmlFor="ipb_pass_hash"
              className="block text-sm font-medium text-zinc-300 mb-2"
            >
              ipb_pass_hash
            </label>
            <input
              type="text"
              id="ipb_pass_hash"
              value={ipbPassHash}
              onChange={(e) => setIpbPassHash(e.target.value)}
              placeholder="Enter your pass hash"
              className="w-full px-4 py-3 bg-zinc-900/50 border border-zinc-700 rounded-xl text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-orange-500/50 input-glow transition-all"
              style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading || !ipbMemberId || !ipbPassHash}
            className="w-full py-3 px-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-xl hover:from-orange-600 hover:to-orange-700 disabled:opacity-50 disabled:cursor-not-allowed btn-glow transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg
                  className="w-5 h-5 animate-spin"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Fetching Cookie...
              </>
            ) : (
              <>
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
                Get igneous Cookie
              </>
            )}
          </button>
        </form>
      </div>

      {/* Result Card */}
      {result && (
        <div
          className={`w-full max-w-md mt-6 rounded-2xl p-5 border animate-fadeIn ${
            result.success
              ? "bg-emerald-950/30 border-emerald-800/50 glow-success"
              : "bg-red-950/30 border-red-800/50 glow-error"
          }`}
        >
          {result.success ? (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-emerald-400">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="font-semibold">Success!</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-zinc-900/70 rounded-lg px-4 py-3 border border-zinc-700/50">
                  <p className="text-xs text-zinc-500 mb-1">igneous</p>
                  <p
                    className="text-emerald-300 font-medium break-all"
                    style={{
                      fontFamily: "var(--font-jetbrains-mono), monospace",
                    }}
                  >
                    {result.igneous}
                  </p>
                </div>
                <button
                  onClick={copyToClipboard}
                  className={`p-3 rounded-lg border transition-all ${
                    copied
                      ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400"
                      : "bg-zinc-800/50 border-zinc-700 text-zinc-400 hover:text-zinc-200 hover:border-zinc-600"
                  }`}
                  title="Copy to clipboard"
                >
                  {copied ? (
                    <svg
                      className="w-5 h-5 animate-copied"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-start gap-3">
              <svg
                className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div>
                <p className="font-semibold text-red-400">Error</p>
                <p className="text-red-300/80 text-sm mt-1">{result.error}</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Footer / Instructions */}
      <div
        className="mt-10 text-center text-zinc-500 text-sm max-w-md animate-fadeIn"
        style={{ animationDelay: "200ms" }}
      >
        <p className="mb-3">
          Get your{" "}
          <code className="px-1.5 py-0.5 bg-zinc-800 rounded text-zinc-400 text-xs">
            ipb_member_id
          </code>{" "}
          and{" "}
          <code className="px-1.5 py-0.5 bg-zinc-800 rounded text-zinc-400 text-xs">
            ipb_pass_hash
          </code>{" "}
          from your{" "}
          <a
            href="https://e-hentai.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-orange-400 hover:text-orange-300 transition-colors"
          >
            e-hentai.org
          </a>{" "}
          cookies after logging in.
        </p>
        <p className="text-zinc-600">
          Your credentials are only sent to our server to proxy the request.
        </p>
      </div>
    </div>
  );
}
