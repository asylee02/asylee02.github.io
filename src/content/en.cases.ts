import type { CaseStudy } from '@/types';

/** src/data/cases.ts 의 영어판. id 와 순서를 맞춘다(cases.test.ts 가 검사). */
export const enCases: CaseStudy[] = [
  {
    id: 'mcp-upgrade',
    title: 'MCP Integration and Version Upgrade',
    context: 'Korean Register Navia · Built by me · Python, MCP, OpenAI Agents SDK, React',
    built:
      'I connected external tool servers (MCP) to the chatbot and built the admin screens and health monitoring for them.',
    problem:
      'After I finished the work on MCP 1.x, we had to move to 2.x, which also meant upgrading the Agents SDK behind every AI feature. Things unrelated to MCP broke. The AI no longer learned why a tool call failed, and conflicting certificate packages stopped MCP connections.',
    solution:
      'I paused the migration and moved the upgrade to its own branch. I reviewed every change in behavior and built a shared layer that gives the AI the reason for a failed tool call. I then fixed the answer-filter errors and the certificate conflict before moving MCP over.',
    learned:
      'Mixing an upgrade with feature work hides what caused a break. I learned to upgrade first, fix what breaks, and only then migrate.',
  },
  {
    id: 'rag-search',
    title: 'RAG Search Optimization',
    context: 'Korean Register KR-CON · Team project, IMO search · Python, Azure AI Search',
    built:
      'Our team cut the average answer time from 97.6 to 41.1 seconds. When search was later consolidated on Azure AI Search, I took on search for IMO documents.',
    problem:
      'I analyzed 174 IMO documents and wrote custom splitting rules, but they would have to be maintained apart from the shared pipeline. The step that turns documents into vectors was also blocked by 401 and 403 errors.',
    solution:
      'I found the cause of the errors by testing one thing at a time on temporary indexes. I dropped my own rules, rebuilt the index on the shared pipeline, and checked all 38,317 documents first to estimate size and cost.',
    learned:
      'I learned to let go of code I had worked hard on when it would be difficult to maintain.',
  },
  {
    id: 'sso',
    title: 'Sign-in for Employees and External Members',
    context: 'Korean Register Navia · Built by me · FastAPI, React, Microsoft Entra ID, JWT',
    built:
      'I built sign-in with company Microsoft accounts for employees, and direct sign-in from a customer portal for external members.',
    problem:
      'Requirements changed several times. I had to bring back a sign-in method we had removed and split one we had merged. Signing out of Microsoft also left users signed in to our service.',
    solution:
      'I fixed one sign-in method per service. For employees, each token refresh checks the Microsoft session again, so access ends within 30 minutes of signing out. For external members, the server verifies the portal token and passes on a one-time code instead.',
    learned:
      'I learned that sign-in design is not only about letting people in, but also about ending access on time when they leave.',
  },
  {
    id: 'embedded-chat',
    title: 'Putting AI Chat Inside Other Services',
    context: 'Teams app built by me · Website chat prototype · React, Teams SDK, postMessage',
    built:
      'I released our web service as a Teams app and built a prototype chat widget that a website can add with one line of script.',
    problem:
      'Sign-in that worked on the web was blocked inside Teams, and without developer tools I could not see why. On websites, browser security kept the embedded chat from reading anything on the page around it.',
    solution:
      'For Teams, I first built an on-screen debug console, then switched to the sign-in Teams already holds. For websites, the chat asks the host page to run each action and exchanges requests and replies as messages, so the AI can read what the user is viewing.',
    learned:
      'I learned to build a way to see the cause first, and that accepting a constraint makes it clear which side should do what.',
  },
  {
    id: 'ai-quality',
    title: 'Quality Checks for an AI Service',
    context: 'Korean Register Navia · Team project, E2E expansion · Playwright, Evaluation Studio',
    built:
      'Our team checks screens with E2E tests and answer quality with Evaluation Studio. I was responsible for expanding the E2E tests.',
    problem:
      'When a test failed, it was hard to tell whether the product or the test was wrong. Some failed because the new version was not deployed yet, others because they clicked before the screen was ready.',
    solution:
      'I traced each failure to the deployment, the test, or the product, and found a real defect: missing ship types. I split the tests into core and per-release checks across three sites, and fixed evaluations that stopped when a token expired.',
    learned:
      'I learned that having failures you can trust matters more than having many tests.',
  },
];
