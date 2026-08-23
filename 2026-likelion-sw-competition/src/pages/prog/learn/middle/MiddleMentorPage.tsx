import { useEffect, useRef, useState, type FormEvent } from 'react';
import styled from '@emotion/styled';
import Button from '@/components/common/Button';
import * as F from '@/components/common/Form/Form.styled';
import LearnShell from '@/pages/prog/learn/LearnShell';
import {
  MIDDLE_MENTOR_FALLBACK,
  MIDDLE_MENTOR_GREETING,
  MIDDLE_MENTOR_RULES,
  MIDDLE_MENTOR_SUGGESTIONS,
} from '@/mocks/fixtures/learn-basic';
import { useToast } from '@/stores/useToastStore';

/**
 * PROG_002-02 · 수행길 > 배움마당 중등 「AI 멘토와 대화」 (Figma 111:20268).
 *
 * 프로토타입이므로 실제 모델 대신 fixture 의 키워드 규칙으로 응답한다.
 * 사용자 메시지 → (타이핑 지연) → 규칙 매칭 응답(없으면 기본 응답) 순서로 표시한다.
 */

/** 응답 타이핑 지연(ms) — 실제 AI 가 생각하는 듯한 느낌을 준다 */
const REPLY_DELAY = 900;

interface ChatMessage {
  id: number;
  role: 'user' | 'mentor';
  text: string;
}

/** 키워드 규칙 매칭. 어떤 규칙에도 걸리지 않으면 기본 응답 */
const buildReply = (message: string) =>
  MIDDLE_MENTOR_RULES.find((rule) => rule.keywords.some((keyword) => message.includes(keyword)))
    ?.reply ?? MIDDLE_MENTOR_FALLBACK;

const ChatFrame = styled.section`
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.xxl};
  background-color: ${({ theme }) => theme.colors.surface};
`;

const ChatHead = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.x4};
  padding: ${({ theme }) => theme.spacing.x6} ${({ theme }) => theme.spacing.x8};
  background-color: ${({ theme }) => theme.colors.primarySurface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

const ChatHeadText = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x1};
`;

const ChatTitle = styled.h3`
  ${({ theme }) => theme.typography.heading08};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const ChatDesc = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const MessageList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x4};
  height: 26rem;
  padding: ${({ theme }) => theme.spacing.x8};
  overflow-y: auto;
  background-color: ${({ theme }) => theme.colors.background};
`;

const Bubble = styled.p<{ $mine: boolean }>`
  ${({ theme }) => theme.typography.body01Regular};
  align-self: ${({ $mine }) => ($mine ? 'flex-end' : 'flex-start')};
  max-width: 75%;
  padding: ${({ theme }) => theme.spacing.x3} ${({ theme }) => theme.spacing.x5};
  border-radius: ${({ theme }) => theme.radius.xl};
  background-color: ${({ theme, $mine }) => ($mine ? theme.colors.primary : theme.colors.surface)};
  border: 1px solid
    ${({ theme, $mine }) => ($mine ? theme.colors.primary : theme.colors.borderSubtle)};
  color: ${({ theme, $mine }) => ($mine ? theme.colors.textOnPrimary : theme.colors.textPrimary)};
  white-space: pre-line;
`;

const Typing = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  align-self: flex-start;
  padding: ${({ theme }) => theme.spacing.x3} ${({ theme }) => theme.spacing.x5};
  border-radius: ${({ theme }) => theme.radius.xl};
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const SuggestionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.x2};
  padding: ${({ theme }) => theme.spacing.x4} ${({ theme }) => theme.spacing.x8};
  border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

const SuggestionChip = styled.button`
  ${({ theme }) => theme.typography.body02Semibold};
  padding: ${({ theme }) => theme.spacing.x2} ${({ theme }) => theme.spacing.x4};
  border: 1px solid ${({ theme }) => theme.colors.primary};
  border-radius: ${({ theme }) => theme.radius.pill};
  color: ${({ theme }) => theme.colors.primary};
  white-space: nowrap;

  &:hover:not(:disabled) {
    background-color: ${({ theme }) => theme.colors.primaryBg};
  }

  &:disabled {
    border-color: ${({ theme }) => theme.colors.border};
    color: ${({ theme }) => theme.colors.textDisabled};
    cursor: not-allowed;
  }
`;

const InputRow = styled.form`
  display: flex;
  gap: ${({ theme }) => theme.spacing.x3};
  padding: ${({ theme }) => theme.spacing.x4} ${({ theme }) => theme.spacing.x8}
    ${({ theme }) => theme.spacing.x6};
`;

const MiddleMentorPage = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 0, role: 'mentor', text: MIDDLE_MENTOR_GREETING },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const toast = useToast();

  const listRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const nextIdRef = useRef(1);

  // 새 메시지가 붙으면 항상 맨 아래로 스크롤한다
  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, isTyping]);

  // 페이지를 떠날 때 응답 대기 타이머를 정리한다
  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userId = nextIdRef.current++;
    const mentorId = nextIdRef.current++;
    setMessages((prev) => [...prev, { id: userId, role: 'user', text: trimmed }]);
    setInput('');
    setIsTyping(true);

    timerRef.current = window.setTimeout(() => {
      setMessages((prev) => [...prev, { id: mentorId, role: 'mentor', text: buildReply(trimmed) }]);
      setIsTyping(false);
    }, REPLY_DELAY);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    send(input);
  };

  /** 대화를 처음 인사만 남기고 비운다 — 시연 중 새로 시작할 때 사용 */
  const resetChat = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setMessages([{ id: 0, role: 'mentor', text: MIDDLE_MENTOR_GREETING }]);
    setInput('');
    setIsTyping(false);
    toast('대화를 처음부터 다시 시작합니다');
  };

  return (
    <LearnShell target="middle" activity="mentor">
      <ChatFrame>
        <ChatHead>
          <ChatHeadText>
            <ChatTitle>AI 멘토 반야</ChatTitle>
            <ChatDesc>진로·학습 고민을 물어보면 반야가 바로 답해드려요.</ChatDesc>
          </ChatHeadText>
          <Button type="button" variant="outline" size="small" onClick={resetChat}>
            대화 초기화
          </Button>
        </ChatHead>

        <MessageList ref={listRef} aria-live="polite" aria-label="대화 내용">
          {messages.map((message) => (
            <Bubble key={message.id} $mine={message.role === 'user'}>
              {message.text}
            </Bubble>
          ))}
          {isTyping && <Typing>반야가 답변을 작성하고 있어요…</Typing>}
        </MessageList>

        <SuggestionRow aria-label="추천 질문">
          {MIDDLE_MENTOR_SUGGESTIONS.map((suggestion) => (
            <SuggestionChip
              key={suggestion}
              type="button"
              disabled={isTyping}
              onClick={() => send(suggestion)}
            >
              {suggestion}
            </SuggestionChip>
          ))}
        </SuggestionRow>

        <InputRow onSubmit={handleSubmit}>
          <F.Input
            value={input}
            placeholder="궁금한 내용을 입력해주세요"
            aria-label="멘토에게 보낼 메시지"
            onChange={(event) => setInput(event.target.value)}
          />
          <Button type="submit" size="large" disabled={!input.trim() || isTyping}>
            보내기
          </Button>
        </InputRow>
      </ChatFrame>
    </LearnShell>
  );
};

export default MiddleMentorPage;
