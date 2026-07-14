// ============================================
// LANDING PAGE  (BACKUP — removed from index.js on 2026-07-13)
// ============================================
// This is the original slack.fastn.ai landing page route, replaced by a
// 302 redirect to https://fastn.ai/integrations/slack.
// To restore: delete the redirect handler and paste this back in its place.

receiver.router.get('/', (req, res) => {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Fastn MCP Gateway for Slack</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;700;800&family=Inter:wght@400;500;600&family=Geist+Mono&display=swap" rel="stylesheet">
  <style>
    :root {
      --brand: #4F3FFF;
      --brand-hover: #3B2DE8;
      --brand-light: #7B6FFF;
      --accent-pink: #FF4D8D;
      --brand-gradient: linear-gradient(135deg, #4F3FFF, #FF4D8D);
      --success: #10B981;
      --bg: #09090E;
      --card: #111118;
      --border: #2E2E3A;
      --body-text: #B0B0C8;
      --radius-3: 8px;
      --radius-4: 12px;
      --radius-5: 16px;
      --radius-full: 9999px;
      --shadow-glow: 0 0 20px rgba(79, 63, 255, 0.15);
      --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.3);
      --duration-normal: 200ms;
      --ease-default: cubic-bezier(0.4, 0, 0.2, 1);
    }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; background: var(--bg); color: var(--body-text); line-height: 1.7; }
    h1, h2, h3, h4 { font-family: 'Geist', sans-serif; color: #fff; }
    .header { display: flex; align-items: center; gap: 12px; padding: 20px 40px; border-bottom: 1px solid var(--border); }
    .header a { display: flex; align-items: center; gap: 8px; color: white; text-decoration: none; font-family: 'Geist', sans-serif; font-size: 20px; font-weight: 800; }
    .header-badge { background: rgba(79, 63, 255, 0.1); color: var(--brand-light); padding: 4px 12px; border-radius: var(--radius-full); font-size: 12px; font-weight: 600; border: 1px solid rgba(79, 63, 255, 0.2); }
    .hero { text-align: center; padding: 80px 20px 60px; max-width: 800px; margin: 0 auto; }
    .hero h1 { font-size: 48px; font-weight: 800; line-height: 1.15; letter-spacing: -0.03em; margin-bottom: 20px; }
    .hero h1 span { background: var(--brand-gradient); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .hero p { font-size: 16px; color: var(--body-text); max-width: 560px; margin: 0 auto 32px; }
    .install-btn { display: inline-flex; align-items: center; gap: 10px; background: var(--brand); color: white; padding: 14px 28px; border-radius: var(--radius-3); text-decoration: none; font-family: 'Inter', sans-serif; font-size: 16px; font-weight: 600; transition: all var(--duration-normal) var(--ease-default); border: none; cursor: pointer; }
    .install-btn:hover { background: var(--brand-hover); box-shadow: var(--shadow-glow); transform: translateY(-1px); }
    .install-btn svg { width: 20px; height: 20px; }
    .ai-disclaimer { max-width: 600px; margin: 24px auto 0; padding: 12px 16px; background: var(--card); border: 1px solid var(--border); border-radius: var(--radius-3); font-size: 13px; color: var(--body-text); }
    .section { padding: 64px 20px; max-width: 1000px; margin: 0 auto; }
    .section-title { font-size: 36px; font-weight: 700; letter-spacing: -0.02em; text-align: center; margin-bottom: 12px; }
    .section-subtitle { text-align: center; color: var(--body-text); margin-bottom: 48px; font-size: 16px; }
    .use-cases { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; }
    .use-case { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius-4); padding: 24px; transition: all var(--duration-normal) var(--ease-default); }
    .use-case:hover { border-color: var(--brand); box-shadow: var(--shadow-glow); }
    .use-case-header { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
    .use-case-icon { font-size: 24px; }
    .use-case-badge { background: rgba(79, 63, 255, 0.1); color: var(--brand-light); padding: 2px 10px; border-radius: var(--radius-full); font-size: 11px; font-weight: 600; }
    .use-case h3 { font-size: 18px; font-weight: 700; margin-bottom: 8px; }
    .use-case p { color: var(--body-text); font-size: 14px; margin-bottom: 12px; }
    .use-case-tasks h4 { font-size: 12px; text-transform: uppercase; color: #666; margin-bottom: 8px; letter-spacing: 0.05em; }
    .use-case-tasks ul { list-style: none; }
    .use-case-tasks li { padding: 4px 0; font-size: 13px; color: var(--body-text); }
    .use-case-tasks li::before { content: "→ "; color: var(--brand-light); }
    .includes-grid { display: flex; flex-wrap: wrap; gap: 16px; justify-content: center; max-width: 800px; margin: 0 auto; }
    .includes-item { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius-3); padding: 16px 20px; flex: 1; min-width: 200px; font-size: 14px; color: var(--body-text); transition: all var(--duration-normal) var(--ease-default); }
    .includes-item:hover { border-color: var(--brand); }
    .includes-check { color: var(--success); font-weight: bold; }
    .setup-steps { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; margin-top: 40px; }
    .setup-step { display: flex; gap: 16px; }
    .setup-step-num { width: 32px; height: 32px; background: var(--brand); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-family: 'Geist', sans-serif; font-weight: 700; font-size: 14px; color: white; flex-shrink: 0; }
    .setup-step-content h4 { font-size: 15px; font-weight: 700; margin-bottom: 4px; }
    .setup-step-content p { font-size: 13px; color: var(--body-text); }
    .cta { text-align: center; padding: 64px 20px; background: linear-gradient(180deg, transparent, rgba(79, 63, 255, 0.05)); }
    .cta h2 { font-size: 36px; font-weight: 700; letter-spacing: -0.02em; margin-bottom: 24px; }
    .footer { text-align: center; padding: 40px 20px; border-top: 1px solid var(--border); }
    .footer-logo { display: flex; align-items: center; justify-content: center; gap: 8px; margin-bottom: 8px; }
    .footer p { color: var(--body-text); font-size: 14px; }
    .footer-links { display: flex; gap: 24px; justify-content: center; margin-top: 12px; }
    .footer-links a { color: #666; text-decoration: none; font-size: 13px; transition: color var(--duration-normal); }
    .footer-links a:hover { color: var(--brand-light); }
  </style>
</head>
<body>

<header class="header">
  <a href="https://fastn.ai">
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 8h8M4 16h12M4 24h8" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M18 6c7 4 7 16 0 20" stroke="white" stroke-width="2" stroke-linecap="round" fill="none"/>
      <path d="M22 10c4 2.5 4 9.5 0 12" stroke="white" stroke-width="2" stroke-linecap="round" fill="none"/>
    </svg>
    Fastn
  </a>
  <span class="header-badge">MCP Gateway for Slack</span>
</header>

<section class="hero">
  <h1>Connect your tools to Slack with <span>Fastn MCP Gateway</span></h1>
  <p>Execute tasks across Gmail, Jira, Notion, and more — directly from Slack. Your admin controls what your AI agent can access.</p>
  <a href="/slack/install" class="install-btn">
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z"/></svg>
    Add to Slack — Free
  </a>
  <div class="ai-disclaimer">
    <p><strong>⚠️ AI-Powered:</strong> This app uses AI (LLM) to process your requests. Responses are generated by AI and may occasionally be inaccurate. Please verify important information before taking action.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <h2 class="section-title">Real-World Use Cases</h2>
    <p class="section-subtitle">See how teams use Fastn MCP Gateway to execute tasks across their tools directly from Slack.</p>
    <div class="use-cases">
      <div class="use-case">
        <div class="use-case-header">
          <span class="use-case-icon">🐛</span>
          <span class="use-case-badge">Product Team</span>
        </div>
        <h3>Bug Report to Resolution</h3>
        <p>A product manager receives a bug report on Slack. Without leaving the conversation:</p>
        <div class="use-case-tasks">
          <h4>What you can do</h4>
          <ul>
            <li>Create a Jira ticket with full details</li>
            <li>Fetch recent related bugs for context</li>
            <li>Update the relevant Jira epic</li>
            <li>Notify the engineering channel via email</li>
          </ul>
        </div>
      </div>
      <div class="use-case">
        <div class="use-case-header">
          <span class="use-case-icon">👥</span>
          <span class="use-case-badge">HR Team</span>
        </div>
        <h3>Candidate Pipeline Management</h3>
        <p>HR receives an applicant update and needs to coordinate across teams:</p>
        <div class="use-case-tasks">
          <h4>What you can do</h4>
          <ul>
            <li>Check candidate status in your ATS</li>
            <li>Schedule interviews via Google Calendar</li>
            <li>Send follow-up emails automatically</li>
            <li>Update hiring tracker in Notion</li>
          </ul>
        </div>
      </div>
      <div class="use-case">
        <div class="use-case-header">
          <span class="use-case-icon">📊</span>
          <span class="use-case-badge">Sales Team</span>
        </div>
        <h3>Deal Pipeline Updates</h3>
        <p>A sales rep closes a deal and needs to update multiple systems:</p>
        <div class="use-case-tasks">
          <h4>What you can do</h4>
          <ul>
            <li>Update CRM deal status</li>
            <li>Create onboarding tasks in Jira</li>
            <li>Send welcome email to the client</li>
            <li>Notify the success team in Slack</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <h2 class="section-title">What's Included</h2>
  <p class="section-subtitle">Everything you need to get started — no credit card required.</p>
  <div class="includes-grid">
    <div class="includes-item">
      <span class="includes-check">✓</span> Up to 3 users per workspace
    </div>
    <div class="includes-item">
      <span class="includes-check">✓</span> 1,000 tool calls per month
    </div>
    <div class="includes-item">
      <span class="includes-check">✓</span> All connectors (Jira, Gmail, Notion, etc.)
    </div>
    <div class="includes-item">
      <span class="includes-check">✓</span> Choose Claude or OpenAI
    </div>
    <div class="includes-item">
      <span class="includes-check">✓</span> Bring your own key or use Fastn AI
    </div>
    <div class="includes-item">
      <span class="includes-check">✓</span> Full MCP Gateway access
    </div>
  </div>
</section>

<section class="section">
  <h2 class="section-title">How It Works</h2>
  <p class="section-subtitle">Get set up in under 5 minutes. No API keys to copy — OAuth handles everything securely.</p>
  <div class="setup-steps">
    <div class="setup-step">
      <div class="setup-step-num">1</div>
      <div class="setup-step-content">
        <h4>Add to Slack</h4>
        <p>Click the button to install Fastn MCP Gateway in your workspace.</p>
      </div>
    </div>
    <div class="setup-step">
      <div class="setup-step-num">2</div>
      <div class="setup-step-content">
        <h4>Configure on Fastn</h4>
        <p>Sign in at app.fastn.dev, select your workspace and gateway, and choose your AI model.</p>
      </div>
    </div>
    <div class="setup-step">
      <div class="setup-step-num">3</div>
      <div class="setup-step-content">
        <h4>Connect Your Tools</h4>
        <p>Authorize your apps (Jira, Gmail, Notion, etc.) via OAuth in the Fastn dashboard.</p>
      </div>
    </div>
    <div class="setup-step">
      <div class="setup-step-num">4</div>
      <div class="setup-step-content">
        <h4>Start Using Fastn</h4>
        <p>DM the bot or @mention it in a channel. Type "usage" to check your monthly limits.</p>
      </div>
    </div>
  </div>
</section>

<section class="cta">
  <h2>Ready to connect your tools through Slack?</h2>
  <a href="/slack/install" class="install-btn">
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z"/></svg>
    Add to Slack — Free
  </a>
</section>

<footer class="footer">
  <div class="footer-logo">
    <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 8h8M4 16h12M4 24h8" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M18 6c7 4 7 16 0 20" stroke="white" stroke-width="2" stroke-linecap="round" fill="none"/>
      <path d="M22 10c4 2.5 4 9.5 0 12" stroke="white" stroke-width="2" stroke-linecap="round" fill="none"/>
    </svg>
    <span style="font-weight:600;">Fastn</span>
  </div>
  <p>Enterprise MCP Gateway for AI Agents</p>
  <div class="footer-links">
    <a href="https://fastn.ai">Website</a>
    <a href="https://docs.fastn.ai">Documentation</a>
    <a href="mailto:support@fastn.ai">Support</a>
  </div>
  <div class="footer-links" style="margin-top:12px;">
    <a href="/terms">Terms of Service</a>
    <a href="/privacy">Privacy Policy</a>
  </div>
  <p style="margin-top:24px;opacity:0.5;font-size:12px;">© 2025 Fastn. All rights reserved.</p>
</footer>

</body></html>`;
  res.send(html);
});
