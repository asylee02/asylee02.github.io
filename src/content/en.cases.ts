import type { CaseStudy } from '@/types';

/** src/data/cases.ts 의 영어판. id 와 순서를 맞춘다(cases.test.ts 가 검사). */
export const enCases: CaseStudy[] = [
  {
    id: 'evidence-store',
    title: 'Evidence Store for Multi-Agent Chat',
    context: 'Korean Register Navia · Python, OpenAI Agents SDK, PostgreSQL',
    built:
      'I built an evidence store that lets multiple AI agents share the documents they find and reuse them in later questions.',
    problem:
      'Long list requests, such as 60 board posts, produced answers that were cut off or never appeared. Sub-agents copied their evidence out at length, hit the output limit, and the data was truncated.',
    solution:
      'I kept the original evidence in the store and had agents exchange only reference numbers. Evidence is also saved to the database, so a follow-up like “show me more” does not search for the same documents again.',
    learned:
      'I first added item limits and code to repair truncated data. Once the hand-off itself changed, the repair code was no longer needed. I learned to look at the structure before patching symptoms.',
  },
  {
    id: 'stream-stop',
    title: 'Stopping an AI Answer',
    context: 'Korean Register Navia · FastAPI, Node.js, React, SSE',
    built:
      'I built a stop feature that ends AI generation on the server when the user stops an answer, and saves the stopped answer with its own status.',
    problem:
      'After release, the server kept generating even when users pressed stop. A proxy in between was waiting for a close event that had already fired, so the server never learned that the connection was gone.',
    solution:
      'I tested the browser, proxy, and server hops separately to find the cause, then made the proxy detect when the response connection closes. The server now cancels generation on disconnect and saves the answer as stopped.',
    learned:
      'A cancel API I built along the way did not suit production, where four servers do not share memory. I learned not to keep state that several servers need in the memory of one.',
  },
  {
    id: 'mcp-management',
    title: 'MCP Connection Management',
    context: 'Korean Register Navia · Python, MCP, PostgreSQL, React',
    built:
      'I built the feature, from backend to admin screens, that registers and checks external tool servers (MCP) and connects them to the chatbot.',
    problem:
      'The first design fit only the first service we connected. It had dedicated branches and prompt rules, so every new MCP server would have needed code changes.',
    solution:
      'I moved connection settings to the database, made the authentication method replaceable, and removed code written for one specific service. A server that fails to connect is left out of that answer only, so the chat continues.',
    learned:
      'I learned that an extensible structure comes less from adding features than from removing exceptions made for a single service.',
  },
  {
    id: 'sso',
    title: 'Sign-in for Employees and External Members',
    context: 'Korean Register Navia · FastAPI, React, Microsoft Entra ID, JWT',
    built:
      'I built Microsoft sign-in for employees and a linked sign-in that brings external members straight in from a customer portal.',
    problem:
      'An employee-only service and a service with external members shared one sign-in path, and exceptions kept growing. Tokens handed over by the portal also had to be unusable twice and kept out of the address bar.',
    solution:
      'I fixed one sign-in method per service. The server verifies each portal token and accepts it only once, and the browser receives a one-time code instead of the token.',
    learned:
      'I learned that when services have different users, separate sign-in paths take less code and make the access policy clearer than a single merged one.',
  },
  {
    id: 'document-analyzer',
    title: 'Choosing the Right OCR per Document',
    context: 'Document Analyzer · Python, FastAPI, Azure Document Intelligence, Chandra OCR',
    detailSlug: 'document-analyzer',
    built:
      'I built a pipeline that identifies the type of a PDF, sends it to the best-suited OCR model, and converts it into a structured document.',
    problem:
      'Plain documents, scans, and Korean handwriting arrived mixed together, and an OCR model that was strong on one type broke down on another.',
    solution:
      'I classified documents by scan, Korean text, and handwriting to choose the model. For Korean handwriting, where existing models fell short, I trained Chandra OCR to improve recognition.',
    learned:
      'I learned that splitting the problem by type and improving only the weak part works better than searching for one model that fits every document.',
  },
];
