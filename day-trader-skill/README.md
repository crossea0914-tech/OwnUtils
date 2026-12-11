# Day Trader 스킬 (11개)

원본: [Jakeschincariol/day-trader-skill](https://github.com/Jakeschincariol/day-trader-skill) · MIT 라이선스 (Copyright (c) 2026 Jake Schincariol, `LICENSE` 참고)

미국 주식 단타용 Claude 스킬 묶음입니다. 각 `trader-*` 폴더가 스킬 하나이고, 폴더 안의 `SKILL.md`와 파이썬 도구로 이루어져 있습니다.

| 스킬 | 하는 일 |
| --- | --- |
| `trader-scanner` | 여러 종목 차트에서 셋업(시가 범위 돌파, 깃발형 등) 찾기 |
| `trader-news` | 관심 종목 속보 추적 |
| `trader-entry` | 셋업을 봉 단위로 지켜보며 진입 시점 알림 |
| `trader-exit` | 진입 전 손절가·목표가 설정 |
| `trader-timemachine` | 매매 결과 1만 번 시뮬레이션 + 과거 같은 셋업 결과 |
| `trader-risk` | 내 한도를 넘는 매매 차단 |
| `trader-budget` | 예산·1회 최대 손실 기준 포지션 크기 계산 |
| `trader-broker` | 증권사 주문 전송 (기본 모의투자, 승인 없이는 주문 안 함) |
| `trader-alerts` | 가격·손절·장 시작 알림 |
| `trader-analyst` | 실적 보고서 요약 |
| `trader-pelosi` | 미 의회 의원 주식거래 공시 추적 |

## 설치

Claude Code:

```bash
cp -r day-trader-skill/trader-* ~/.claude/skills/
```

필요 조건: Python 3.8 이상(별도 패키지 설치 없음). SEC 데이터를 쓰는 스킬은 `SEC_USER_AGENT` 환경 변수나 `trader/config.json`에 이름과 이메일이 필요합니다.

데이터는 Yahoo Finance, SEC EDGAR, 미 하원 공시 등 공개 소스에서 받아옵니다. 투자 조언이 아니며, 실제 주문 전에는 모의투자로 먼저 확인하세요.
