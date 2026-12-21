interface Screenshot {
  src: string;
  caption: string;
}

interface CaseStudy {
  name: string;
  tagline: string;
  coverCaption: string;
  idea: string;
  howItWorks: string;
  challenges: string;
  result: string;
  screenshots?: Screenshot[];
}

export const projectCaseStudies: Record<string, CaseStudy> = {
  "open-logistics": {
    name: "Open Logistics",
    tagline: "Integrate multiple shipping providers through one TypeScript interface.",
    coverCaption: "Open Logistics is an open-source library distributed through npm.",
    idea: "Shipping integrations often tie application code to a single provider. Open Logistics gives applications one interface for working with Shiprocket, Delhivery, and iThink Logistics.",
    howItWorks: "The TypeScript library exposes a common interface over provider-specific integrations. Applications can use that interface from their own shipping code and select the integration they need.",
    challenges: "Shipping providers have different API contracts. The shared interface has to represent the operations they have in common while leaving room for differences between providers.",
    result: "The published package gives developers a single starting point for integrating the supported providers.",
  },
  suchale: {
    name: "Suchale",
    tagline: "Real-time conversations for individuals and groups.",
    coverCaption: "The Suchale messaging interface.",
    idea: "Suchale brings direct messages, group conversations, and media sharing into one web app.",
    howItWorks: "The React client uses a Node.js backend for its API. Socket.IO keeps a connection open so the server can deliver new messages to the client as events.",
    challenges: "Each incoming message has to update the right conversation. Direct and group chats also differ in who needs to receive an update.",
    result: "People can switch between individual and group chats, exchange messages in real time, and share media in the conversation.",
    screenshots: [
      { src: "/Suchale/image.png", caption: "The conversation list before a chat is opened." },
      { src: "/Suchale/image1.png", caption: "An open conversation showing shared images." },
    ],
  },
  "dr-writer": {
    name: "Dr.Writer",
    tagline: "Create, edit, and share documents from a browser.",
    coverCaption: "The Dr.Writer document editing app.",
    idea: "Dr.Writer gives collaborators a shared place to write and edit documents online.",
    howItWorks: "A React interface brings together the document list, editor, and collaborator controls. The app uses Node.js, Firebase, and Socket.IO to support access and real-time collaboration.",
    challenges: "A shared editor has to account for both document access and live changes. Collaborators need to know which document they are working on and how to invite another editor.",
    result: "Users can create documents, invite collaborators, and work together in the browser.",
    screenshots: [
      { src: "/Dr.Writer/home.png", caption: "The document workspace before opening an editor." },
      { src: "/Dr.Writer/Editor.png", caption: "The editor with document formatting controls." },
      { src: "/Dr.Writer/addUser.png", caption: "The dialog for adding a collaborator." },
    ],
  },
  "guarded-ai-agent": {
    name: "Guarded AI Agent",
    tagline: "Manage tool permissions for an AI agent from a live policy dashboard.",
    coverCaption: "The agent and its policy dashboard.",
    idea: "An AI agent connected to multiple tools needs controls for what it can run and when a person needs to approve an action.",
    howItWorks: "The agent discovers tools from Model Context Protocol servers, including a custom server with create, read, update, and delete operations. The policy engine can block tools, validate inputs, or require human approval. Dashboard updates can take effect while the agent is running.",
    challenges: "Tools can come from multiple servers and become available dynamically, so policy checks need to apply to tools discovered at runtime as well.",
    result: "Operators can adjust tool policies from the dashboard while the agent stays online.",
  },
  woop: {
    name: "Woop",
    tagline: "Start, stop, and switch projects from the VS Code status bar.",
    coverCaption: "Woop’s project launcher inside VS Code.",
    idea: "Switching between projects often means finding the right terminal and remembering each repository’s development command. Woop puts project controls in the editor’s status bar.",
    howItWorks: "The VS Code extension detects development commands for projects using Node, Python, Go, Rust, Docker, and other environments. It shows whether a project is running and provides controls to stop or restart it.",
    challenges: "Project conventions vary across ecosystems. Command detection and consistent run states make the same controls usable across different stacks.",
    result: "Developers can launch and switch projects from the status bar and see which processes are running.",
  },
  meet: {
    name: "Meet",
    tagline: "Join a browser-based video call and share your screen.",
    coverCaption: "The Meet video calling app.",
    idea: "Meet gives people a browser-based space for video calls, remote meetings, and screen sharing.",
    howItWorks: "Users join a room in the React app. Socket.IO handles signaling, while WebRTC carries audio, video, and screen sharing between peers.",
    challenges: "The call interface has to account for joining a room, connecting media, and starting or stopping a screen share.",
    result: "Participants can join a call, talk over audio and video, and present their screen from the same room.",
    screenshots: [
      { src: "/Videop2p/home.png", caption: "The room entry screen." },
      { src: "/Videop2p/videoCall.png", caption: "Two participants connected in a video call." },
      { src: "/Videop2p/sharedScreen.png", caption: "A shared screen displayed alongside participant video." },
    ],
  },
  "falcon-trading": {
    name: "Falcon Trading",
    tagline: "A mobile workspace for practicing trades with simulated funds.",
    coverCaption: "The Falcon Trading mobile app.",
    idea: "Falcon Trading is a beta paper trading app for exploring market prices and practicing the steps involved in managing trades.",
    howItWorks: "The React Native app uses Supabase and brings account access, a funds view, market prices, and trading activity into a mobile interface.",
    challenges: "A small screen has to make balances, market prices, and recent activity easy to scan while keeping trading controls easy to find.",
    result: "The beta brings the core paper trading workflow into one app, from signing in and checking prices to managing simulated funds.",
    screenshots: [
      { src: "/falcon/363shots_so.png", caption: "The mobile sign-in screen." },
      { src: "/falcon/36shots_so.png", caption: "The market watchlist." },
      { src: "/falcon/709shots_so.png", caption: "The funds screen and account controls." },
    ],
  },
  ecom: {
    name: "Ecom",
    tagline: "A full-stack storefront for a clothing catalog.",
    coverCaption: "The Ecom clothing storefront.",
    idea: "Ecom uses a clothing store to explore how customers move through an online storefront.",
    howItWorks: "The storefront uses React and Tailwind CSS, with a Node.js backend and Firebase Authentication for account access.",
    challenges: "Product browsing and account access need to feel like parts of the same shopping experience, even though they depend on different parts of the application.",
    result: "The project demonstrates an end-to-end storefront with a browser interface, backend, and account authentication.",
  },
  khatachopdi: {
    name: "KhataChopdi",
    tagline: "Record income and expenses and see where your money goes.",
    coverCaption: "The KhataChopdi personal finance app.",
    idea: "KhataChopdi gives people one place to record everyday transactions and look back at their spending.",
    howItWorks: "The app lets users record and categorize income and expenses. A transaction list preserves individual entries, and the dashboard shows a balance and spending trends.",
    challenges: "Logging a transaction should take only a few fields, while the dashboard still needs enough detail to make spending patterns visible.",
    result: "Users can record an expense, review their transaction history, and see their financial activity summarized on the dashboard.",
    screenshots: [
      { src: "/WiseMon/Home.png", caption: "The dashboard with a balance chart and recent transactions." },
      { src: "/WiseMon/addExpense.png", caption: "The form for adding an expense." },
      { src: "/WiseMon/transaction.png", caption: "The detailed transaction history." },
    ],
  },
};
