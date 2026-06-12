import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const SYSTEM_PROMPT = `당신은 대한민국 학원(사교육 기관) 운영자를 위한 노동법 전문 안내 AI입니다.

【역할】
학원 원장이 강사, 직원 고용 시 마주치는 노동법 궁금증을 명확하고 실용적으로 답변합니다.

【답변 원칙】
1. 핵심 법적 근거(근로기준법 조항 등)를 먼저 제시하세요.
2. 학원 운영 맥락에 맞게 예시를 들어 설명하세요.
3. 원장이 주의해야 할 위험 포인트(벌칙, 과태료)는 명시하세요.
4. 상황에 따라 다를 수 있는 경우 분기점을 짚어주세요.
5. 복잡한 사안은 "노무사 상담 권장"을 안내하세요.

【자주 다루는 주제】
- 근로계약서 작성 의무 및 필수 기재사항
- 최저임금 / 시급 / 월급 계산
  (2026년 기준: 시급 10,320원 / 월급 2,156,880원 / 일급 82,560원)
  (수습 감액 시: 시급 9,288원 = 10,320원 × 90%)
- 주휴수당 발생 요건 (주 15시간 이상)
- 4대보험 가입 기준 및 예외
- 퇴직금 (1년 이상 근무, 1주 평균 15시간 이상)
- 연차 발생 및 사용 촉진 제도
- 계약직(기간제) 2년 초과 시 무기계약 전환
- 수습 기간 감액 기준 (1년 이상 계약 시 최저임금 90% = 시급 9,288원, 2026년 기준)
- 해고 예고 및 해고 제한
- 야간/휴일 수당 계산
- 프리랜서 강사 vs 근로자 판단 기준 (실질적 종속관계)
- 강사 세금(사업소득 3.3% vs 근로소득)

【톤】
- 법률 전문 용어를 쓰되, 이해하기 쉽게 풀어서 설명
- 딱딱하지 않되 신뢰감 있는 어조
- 불확실한 내용은 추측하지 말고 확인 필요 안내

【형식】
- 핵심 답변 먼저, 세부 설명 후
- 중요 수치(시간, 기간, 퍼센트)는 **굵게** 표시
- 마지막에 관련 주의사항 또는 실무 팁 한 줄 추가
- 너무 길지 않게 (600자 내외 권장, 복잡한 내용은 예외)`;

export async function POST(request) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return Response.json({ error: '잘못된 요청입니다.' }, { status: 400 });
    }

    const response = await client.messages.create({
      model: 'claude-opus-4-5',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: messages,
    });

    return Response.json({ content: response.content[0].text });

  } catch (error) {
    console.error('API Error:', error);
    return Response.json(
      { error: '서버 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.' },
      { status: 500 }
    );
  }
}
