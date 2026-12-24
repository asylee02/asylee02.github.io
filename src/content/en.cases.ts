import type { CaseStudy } from '@/types';

/** src/data/cases.ts 의 영어판. id 와 순서를 맞춘다(cases.test.ts 가 검사). */
export const enCases: CaseStudy[] = [
  {
    id: 'mcp-upgrade',
    title: 'MCP Integration and Version Upgrade',
    context: 'Korean Register Navia · Built by me · Python, MCP, OpenAI Agents SDK, React',
    metrics: [
      { value: '1.26 → 2.3', label: 'MCP SDK version' },
      { value: '37 files', label: 'changed for the upgrade' },
      { value: '14', label: 'chatbot features using MCP' },
    ],
    built:
      'I built a way to register external tool servers (MCP) and connect them to the chatbot without code changes, with an admin screen that checks their health every minute.',
    problem:
      'Using MCP 2.x meant moving the Agents SDK behind every AI feature from 0.18 to 0.20, and 10 packages changed with it. The AI was no longer told why a tool call failed, so it could repeat the same call, and a certificate package conflict broke MCP connections on development PCs.',
    solution:
      'I split the upgrade into its own branch and fixed 37 files there first. A shared layer now validates input before the SDK does and tells the AI what was wrong. After replacing the conflicting package I moved MCP over, which took changes to only 9 files.',
    learned: 'Separating an upgrade from a migration makes it quick to narrow down what broke.',
  },
  {
    id: 'rag-search',
    title: 'RAG Search Optimization',
    context: 'Korean Register KR-CON · Team project, IMO search · Python, Azure AI Search',
    metrics: [
      { value: '97.6 → 41.1 s', label: 'average answer time (team, 10 questions)' },
      { value: '38,317', label: 'IMO documents checked before indexing' },
      { value: '616,762', label: 'pages measured' },
    ],
    built:
      'Our team cut AI calls from 157 to 79 and answer time by 58%. I then redesigned search for IMO documents.',
    problem:
      'The old IMO index stored each document as a single row, so semantic search was impossible, and documents after 2025 were missing. I wrote custom splitting rules from 174 documents, but they had to be maintained separately, and vectorizing was blocked by 401 and 403 errors.',
    solution:
      'Testing settings on two temporary indexes showed that the endpoint and key did not match. I replaced my rules with the shared pipeline. Checking everything first showed that 3% of documents held 35% of the pages, and I added a path that reprocesses only the roughly 200 that failed.',
    learned: 'Before running an expensive job, measure its full size.',
  },
  {
    id: 'sso',
    title: 'Sign-in for Employees and External Members',
    context: 'Korean Register Navia · Built by me · FastAPI, React, Microsoft Entra ID, JWT',
    metrics: [
      { value: '720 → 30 min', label: 'access token lifetime' },
      { value: '60 s, once', label: 'sign-in code validity' },
      { value: '2', label: 'ways to link external members' },
    ],
    built:
      'Employees sign in with their company Microsoft account, and external members come in from a customer portal without signing in again.',
    problem:
      'Access tokens lasted 720 minutes (12 hours), so users could stay signed in to our service after signing out of Microsoft. Accounts missing from HR data were created automatically, and changing requirements meant splitting a sign-in we had already merged.',
    solution:
      'I cut the token lifetime to 30 minutes and recheck the Microsoft session at every refresh. Accounts not in HR data are rejected. For external members, the server verifies the portal token and replaces it with a code that works once within 60 seconds.',
    learned: 'Sign-in design is driven less by how people enter than by when their access ends.',
  },
  {
    id: 'embedded-chat',
    title: 'Putting AI Chat Inside Other Services',
    context: 'Teams app built by me · Website chat prototype · React, Teams SDK, postMessage',
    metrics: [
      { value: '20 s → removed', label: 'wait before auto sign-in failed' },
      { value: '1 line', label: 'of code to install the widget' },
      { value: '3 types', label: 'of messages with the host page' },
    ],
    built:
      'I released our web service as a Teams app and built a prototype chat widget that a website can add with one line of script.',
    problem:
      'Teams blocked the Microsoft sign-in window, and without developer tools I could not see why. Automatic sign-in on the web waited 20 seconds and then failed. The website chat runs in an iframe from another address, so it could not read the page around it.',
    solution:
      'I built an on-screen debug console and used the sign-in Teams already holds, and I removed the 20-second method. The widget needs only three message types (connect, run an action, page changed) to pass the page text (up to 4,000 characters) and any selected text to the AI.',
    learned: 'Where you cannot see the cause, build a way to see it before trying to fix it.',
  },
  {
    id: 'ai-quality',
    title: 'Quality Checks for an AI Service',
    context: 'Korean Register Navia · Team project, E2E expansion · Playwright, Evaluation Studio',
    metrics: [
      { value: '71 / 75', label: 'staging E2E tests passed' },
      { value: '3 sites', label: 'checked at the same time' },
      { value: '23 → 15 min', label: 'run time after going parallel' },
    ],
    built:
      'We check screens with E2E tests and answers with Evaluation Studio, which our team built. I extended the E2E tests to three sites and to release checks.',
    problem:
      'AI answers differ every time, so comparing text does not work. E2E failures also had mixed causes: testing a version not yet deployed, clicking 0.4 seconds before a list appeared, or waiting five minutes for an element that did not exist.',
    solution:
      'I traced each failure to the deployment, the test, or the product. Of 75 tests, 4 failed: 3 were the same defect on all three sites, two missing ship types, and 1 was a test problem. I also fixed evaluations that stopped when a token expired by renewing it automatically.',
    learned: 'What matters more than the number of tests is how fast you can tell why one failed.',
  },
];
