import React, { useEffect, useRef, useState } from 'react';
import {
  FileText,
  MessageSquarePlus,
  Send,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { ErrorBanner, SoftCard, StatusPill } from '../components/Common';
import { extractDocumentFromFile } from '../lib/docExtractor';
import {
  createAiConversation,
  deleteAiConversation,
  deleteUserDocument,
  saveAiMessage,
  saveUploadedDocument,
  subscribeAiMessages,
} from '../services/firestoreService';
import type {
  AiConversation,
  AiMessage,
  UserDocument,
  UserProfile,
} from '../types/models';

export function AiTutorPage({
  profile,
  documents,
  conversations,
  initialContext,
  onClearInitialContext,
  onStreamAiReply,
}: {
  profile: UserProfile;
  documents: UserDocument[];
  conversations: AiConversation[];
  initialContext: string;
  onClearInitialContext: () => void;
  onStreamAiReply: (input: {
    userPrompt: string;
    role: UserProfile['role'];
    courseOrLessonContext: string;
    selectedDocument: UserDocument | null;
    history: AiMessage[];
    onChunk: (fullTextSoFar: string) => void;
  }) => Promise<string>;
}) {
  const [activeConvId, setActiveConvId] = useState<string | null>(conversations[0]?.id || null);
  const [messages, setMessages] = useState<AiMessage[]>([]);
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);
  const [contextNote, setContextNote] = useState(initialContext);
  const [promptInput, setPromptInput] = useState('');
  const [streamingText, setStreamingText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (initialContext) {
      setContextNote(initialContext);
      onClearInitialContext();
    }
  }, [initialContext, onClearInitialContext]);

  useEffect(() => {
    if (!activeConvId && conversations.length > 0) {
      setActiveConvId(conversations[0].id);
    }
  }, [conversations, activeConvId]);

  useEffect(() => {
    if (!activeConvId) {
      setMessages([]);
      return;
    }
    return subscribeAiMessages(profile.userId, activeConvId, setMessages);
  }, [profile.userId, activeConvId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamingText]);

  const selectedDoc = documents.find((d) => d.id === selectedDocId) || null;

  const handleUploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setUploading(true);
    try {
      const extracted = await extractDocumentFromFile(file);
      const saved = await saveUploadedDocument(file.name, extracted);
      setSelectedDocId(saved.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to extract document.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const sendMessageText = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isGenerating) return;

    setError(null);
    setPromptInput('');
    setIsGenerating(true);
    setStreamingText('');

    try {
      let convId = activeConvId;
      if (!convId) {
        convId = await createAiConversation(
          text.slice(0, 50),
          profile.role,
          selectedDoc?.id || null
        );
        setActiveConvId(convId);
      }

      await saveAiMessage(convId, 'USER', text);

      const finalReply = await onStreamAiReply({
        userPrompt: text,
        role: profile.role,
        courseOrLessonContext: contextNote,
        selectedDocument: selectedDoc,
        history: messages,
        onChunk: (partial) => setStreamingText(partial),
      });

      await saveAiMessage(convId, 'AI', finalReply);
      setStreamingText('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ask A to AI request failed.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    await sendMessageText(promptInput);
  };

  const starterChips = [
    'Hi! How can you help me?',
    'Explain What is AI? with an everyday example',
    'Teach me a simple Python loop example',
    'What is the AI Project Cycle?',
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#1D2D35] flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-[#E15B64]" /> Ask A to AI
          </h1>
          <p className="text-sm text-[#4B5563]">
            Friendly Gemini tutor adapted to your role • Chat casually or upload notes for grounded study answers
          </p>
        </div>
        <button
          type="button"
          onClick={async () => {
            const id = await createAiConversation(
              'New Study Session',
              profile.role,
              selectedDoc?.id || null
            );
            setActiveConvId(id);
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#EC4899] text-white text-xs font-semibold hover:bg-[#E15B64] transition shadow-xs"
        >
          <MessageSquarePlus className="w-4 h-4" /> New Chat
        </button>
      </div>

      {error && <ErrorBanner message={error} onDismiss={() => setError(null)} />}

      <div className="grid lg:grid-cols-12 gap-5">
        {/* Left Sidebar: Docs & Chats */}
        <div className="lg:col-span-4 space-y-4">
          <SoftCard className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#1D2D35]">Study Documents (RAG)</h2>
              <button
                type="button"
                disabled={uploading}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FFF0F1] text-[#E15B64] text-xs font-semibold hover:bg-[#FFE4E6] transition"
              >
                <Upload className="w-3.5 h-3.5" /> {uploading ? 'Reading...' : 'Upload'}
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".txt,.md,.csv,.json,.pdf"
                onChange={handleUploadFile}
                className="hidden"
              />
            </div>
            <p className="text-[11px] text-[#4B5563]">
              Select a document to ground answers strictly in your notes.
            </p>
            <div className="space-y-1.5 max-h-48 overflow-y-auto">
              <button
                type="button"
                onClick={() => setSelectedDocId(null)}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition ${
                  selectedDocId === null
                    ? 'bg-[#EC4899] text-white shadow-xs'
                    : 'bg-[#F8FAFC] text-[#4B5563] hover:bg-[#FFF0F1] hover:text-[#E15B64]'
                }`}
              >
                General Tutor Mode (No Document)
              </button>
              {documents.map((docItem) => (
                <div
                  key={docItem.id}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs transition ${
                    selectedDocId === docItem.id
                      ? 'bg-[#EC4899] text-white shadow-xs'
                      : 'bg-[#F8FAFC] text-[#1D2D35] hover:bg-[#FFF0F1]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedDocId(docItem.id)}
                    className="flex items-center gap-2 truncate flex-1 text-left"
                  >
                    <FileText className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{docItem.title}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (selectedDocId === docItem.id) setSelectedDocId(null);
                      void deleteUserDocument(docItem.id);
                    }}
                    className="ml-2 opacity-75 hover:opacity-100"
                    title="Delete document"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </SoftCard>

          <SoftCard className="space-y-2.5">
            <h2 className="text-sm font-bold text-[#4A142C]">Recent Chats</h2>
            <div className="space-y-1.5 max-h-56 overflow-y-auto">
              {conversations.length === 0 ? (
                <p className="text-xs text-[#7A5466]">Send a message to start a chat.</p>
              ) : (
                conversations.map((conv) => (
                  <div
                    key={conv.id}
                    className={`flex items-center gap-1.5 px-2 py-1.5 rounded-xl border transition ${
                      activeConvId === conv.id
                        ? 'bg-[#FCE7EF] border-[#F2B5CA] text-[#9D174D]'
                        : 'bg-[#FFF7F9] border-transparent text-[#4A142C] hover:bg-[#FFF0F5]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveConvId(conv.id)}
                      className="flex-1 text-left px-1 py-0.5 text-xs font-semibold truncate"
                    >
                      {conv.title}
                    </button>
                    <button
                      type="button"
                      title="Delete chat"
                      aria-label={`Delete ${conv.title}`}
                      onClick={async () => {
                        await deleteAiConversation(conv.id);
                        if (activeConvId === conv.id) {
                          setActiveConvId(null);
                          setMessages([]);
                        }
                      }}
                      className="p-1 rounded-lg text-[#9D5673] hover:bg-white hover:text-[#DC2626] transition shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </SoftCard>
        </div>

        {/* Right: Chat Window */}
        <div className="lg:col-span-8">
          <SoftCard className="flex flex-col h-[580px] p-0 overflow-hidden">
            <div className="px-5 py-3 border-b border-[#E5E7EB] bg-[#F8FAFC] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <StatusPill tone={selectedDoc ? 'mint' : 'indigo'}>
                  {selectedDoc ? `Grounded: ${selectedDoc.title}` : 'Ask A to AI Tutor'}
                </StatusPill>
                {contextNote && <StatusPill tone="blue">Course Context Active</StatusPill>}
              </div>
              {contextNote && (
                <button
                  type="button"
                  onClick={() => setContextNote('')}
                  className="text-xs text-[#4B5563] hover:text-[#1D2D35]"
                >
                  Clear context
                </button>
              )}
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3 bg-white">
              {messages.length === 0 && !streamingText && !isGenerating && (
                <div className="text-center py-10 space-y-4 text-[#4B5563]">
                  <div className="w-12 h-12 rounded-2xl bg-[#FFF0F1] text-[#E15B64] flex items-center justify-center mx-auto">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-[#1D2D35]">
                      Ask anything about AI, coding, exams — or just say hello!
                    </p>
                    <p className="text-xs text-[#4B5563]">
                      I respond warmly to casual chat and explain syllabus topics clearly.
                    </p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2 pt-1 max-w-lg mx-auto">
                    {starterChips.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => void sendMessageText(chip)}
                        className="px-3 py-1.5 rounded-full border border-[#F28B82]/40 bg-[#FFF0F1]/70 text-[#E15B64] text-xs font-medium hover:bg-[#FFF0F1] transition"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.sender === 'USER' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[82%] px-4 py-3 rounded-2xl text-sm whitespace-pre-wrap leading-relaxed ${
                      m.sender === 'USER'
                        ? 'bg-[#EC4899] text-white rounded-br-sm shadow-xs'
                        : 'bg-[#FFF5F5] border border-[#FDE2E4] text-[#1D2D35] rounded-bl-sm'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              {isGenerating && !streamingText && (
                <div className="flex justify-start">
                  <div className="px-4 py-3 rounded-2xl rounded-bl-sm bg-[#FFF5F5] border border-[#FDE2E4] text-[#E15B64] text-xs font-medium flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#EC4899] animate-bounce" />
                    <span className="w-2 h-2 rounded-full bg-[#EC4899] animate-bounce [animation-delay:120ms]" />
                    <span className="w-2 h-2 rounded-full bg-[#EC4899] animate-bounce [animation-delay:240ms]" />
                    <span className="ml-1">Ask A to AI is replying...</span>
                  </div>
                </div>
              )}

              {streamingText && (
                <div className="flex justify-start">
                  <div className="max-w-[82%] px-4 py-3 rounded-2xl rounded-bl-sm bg-[#FFF5F5] border border-[#FDE2E4] text-[#1D2D35] text-sm whitespace-pre-wrap leading-relaxed">
                    {streamingText}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            <form
              onSubmit={handleSend}
              className="p-3.5 border-t border-[#E5E7EB] bg-white flex gap-2"
            >
              <input
                type="text"
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                placeholder={
                  selectedDoc
                    ? `Ask a question about ${selectedDoc.title}...`
                    : 'Say hello or ask A to AI anything...'
                }
                className="flex-1 px-4 py-2.5 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] text-sm text-[#1D2D35] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#F28B82]/35 focus:border-[#F28B82]"
              />
              <button
                type="submit"
                disabled={isGenerating || !promptInput.trim()}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#EC4899] text-white text-sm font-semibold hover:bg-[#E15B64] disabled:opacity-50 transition shadow-xs"
              >
                <Send className="w-4 h-4" />
                {isGenerating ? 'Thinking...' : 'Send'}
              </button>
            </form>
          </SoftCard>
        </div>
      </div>
    </div>
  );
}
