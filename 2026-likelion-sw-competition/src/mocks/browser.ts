import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

/** 개발 환경 전용 목업 서버. main.tsx 에서 동적 import 하므로 프로덕션 번들에 포함되지 않는다 */
export const worker = setupWorker(...handlers);
