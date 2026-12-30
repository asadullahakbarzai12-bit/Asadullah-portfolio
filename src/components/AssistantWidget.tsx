import { useEffect, useRef, useState } from 'react';
import {
  Bot,
  Briefcase,
  ChevronRight,
  Code2,
  Download,
  FolderOpen,
  MessageCircle,
  Send,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { contactInfo, personalInfo, projects, skillCategories } from '@/data/portfolio';

type MessageRole = 'assistant' | 'user';

type ChatMessage = {
  id: string;
  role: MessageRole;
  text: string;
};

const greeting = 'Hi! Ask me about Asadullah';
const welcomeMessage = 'Hi! I can tell you about Asadullah, his skills, projects, CV, or how to get in touch.';
const quickReplies = [
  { label: 'Skills & Tech Stack', icon: Code2 },
  { label: 'View Projects', icon: FolderOpen },
  { label: 'Download CV', icon: Download },
  { label: 'Hire / Contact', icon: Briefcase },
];

function getAssistantReply(input: string): string {
  const normalized = input.toLowerCase();

  if (normalized.includes('skill') || normalized.includes('stack') || normalized.includes('tech')) {
    const skills = skillCategories.map((category) => `${category.title}: ${category.skills.map((skill) => skill.name).join(', ')}`).join(' | ');
    return `Asadullah's current stack includes ${skills}. He focuses on modern, responsive, and secure web applications.`;
  }

  if (normalized.includes('project') || normalized.includes('matun') || normalized.includes('afghanconnect') || normalized.includes('studymate') || normalized.includes('uaamis')) {
    return `Featured projects include ${projects.map((project) => project.title).join(', ')}. You can explore them in the Projects section.`;
  }

  if (normalized.includes('cv') || normalized.includes('resume') || normalized.includes('experience')) {
    return `${personalInfo.name} is a ${personalInfo.title} with ${personalInfo.experience.toLowerCase()}. His CV includes freelance full-stack work and frontend projects from ${personalInfo.location}.`;
  }

  if (normalized.includes('contact') || normalized.includes('hire') || normalized.includes('work') || normalized.includes('email')) {
    return `You can reach Asadullah at ${contactInfo.email} or ${contactInfo.phone}. He is available for modern web development and application projects.`;
  }

  if (normalized.includes('where') || normalized.includes('location') || normalized.includes('khost')) {
    return `Asadullah is based in ${personalInfo.location} and works with clients on responsive web experiences.`;
  }

  if (normalized.includes('hello') || normalized.includes('hi') || normalized.includes('hey')) {
    return welcomeMessage;
  }

  return 'I can help with Asadullah\'s skills, projects, CV, experience, location, or contact details. Try one of the quick replies below.';
}

export function AssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const voiceSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'welcome', role: 'assistant', text: welcomeMessage },
  ]);
  const robotRef = useRef<HTMLSpanElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messageId = useRef(0);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const robot = robotRef.current;
      if (!robot) return;
      const x = Math.max(-2.5, Math.min(2.5, (event.clientX / window.innerWidth - 0.5) * 5));
      const y = Math.max(-1.5, Math.min(1.5, (event.clientY / window.innerHeight - 0.5) * 3));
      robot.style.setProperty('--eye-x', `${x}px`);
      robot.style.setProperty('--eye-y', `${y}px`);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  useEffect(() => {
    if (isOpen) messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [isOpen, messages]);

  const speak = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.pitch = 1.05;
    window.speechSynthesis.speak(utterance);
  };

  const toggleVoice = () => {
    if (!voiceSupported) return;
    if (voiceEnabled) {
      window.speechSynthesis?.cancel();
      setVoiceEnabled(false);
      return;
    }

    setVoiceEnabled(true);
    speak(welcomeMessage);
  };

  const addConversation = (text: string) => {
    const reply = getAssistantReply(text);
    const userMessage: ChatMessage = {
      id: `${Date.now()}-${messageId.current++}`,
      role: 'user',
      text,
    };
    const assistantMessage: ChatMessage = {
      id: `${Date.now()}-${messageId.current++}`,
      role: 'assistant',
      text: reply,
    };

    setMessages((current) => [...current, userMessage, assistantMessage]);
    if (voiceEnabled) speak(reply);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedInput = input.trim();
    if (!trimmedInput) return;
    addConversation(trimmedInput);
    setInput('');
  };

  const handleQuickReply = (label: string) => {
    addConversation(label);

    if (label === 'View Projects') {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    }
    if (label === 'Hire / Contact') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
    if (label === 'Download CV') {
      window.location.hash = 'cv';
    }
  };

  if (isOpen) {
    return (
      <aside className="assistant-panel" aria-label="Asadullah portfolio assistant">
        <div className="assistant-panel-header">
          <div className="flex items-center gap-3">
            <span className="assistant-header-icon"><Bot className="w-5 h-5" /></span>
            <div>
              <p className="text-sm font-semibold text-white">Asadullah Assistant</p>
              <p className="text-[11px] text-cyan-200/70">Online portfolio guide</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button type="button" onClick={toggleVoice} disabled={!voiceSupported} className="assistant-icon-button disabled:cursor-not-allowed disabled:opacity-40" aria-label={voiceSupported ? (voiceEnabled ? 'Turn voice off' : 'Turn voice on') : 'Voice is not supported in this browser'}>
              {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <button type="button" onClick={() => setIsOpen(false)} className="assistant-icon-button" aria-label="Close assistant">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="assistant-messages" aria-live="polite">
          {messages.map((message) => (
            <div key={message.id} className={`assistant-message ${message.role === 'user' ? 'assistant-message-user' : 'assistant-message-bot'}`}>
              {message.role === 'assistant' && <Bot className="w-3.5 h-3.5 flex-shrink-0 text-cyan-300" />}
              <span>{message.text}</span>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="assistant-quick-replies">
          {quickReplies.map(({ label, icon: Icon }) => (
            <button key={label} type="button" onClick={() => handleQuickReply(label)} className="assistant-quick-reply">
              <Icon className="w-3.5 h-3.5" />
              {label}
              <ChevronRight className="ml-auto w-3 h-3 opacity-50" />
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="assistant-input-wrap">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            className="assistant-input"
            placeholder="Ask about Asadullah..."
            aria-label="Ask the assistant a question"
            maxLength={240}
          />
          <button type="submit" className="assistant-send" aria-label="Send question">
            <Send className="w-4 h-4" />
          </button>
        </form>
      </aside>
    );
  }

  return (
    <button type="button" onClick={() => setIsOpen(true)} className="assistant-launcher" aria-label="Open Asadullah portfolio assistant">
      <span className="assistant-aura" />
      <span ref={robotRef} className="assistant-robot" aria-hidden="true">
        <span className="assistant-antenna"><span /></span>
        <span className="assistant-robot-head">
          <span className="assistant-eye-row">
            <span className="assistant-eye"><span /></span>
            <span className="assistant-eye"><span /></span>
          </span>
          <span className="assistant-mouth" />
        </span>
        <span className="assistant-robot-body">
          <span className="assistant-chest-light"><MessageCircle className="w-3 h-3" /></span>
          <span className="assistant-shoulder assistant-shoulder-left" />
          <span className="assistant-shoulder assistant-shoulder-right" />
        </span>
      </span>
      <span className="assistant-bubble">{greeting}</span>
    </button>
  );
}
