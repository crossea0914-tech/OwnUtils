# 트레이딩 MCP 연결 메모

다른 기기나 다른 Claude 환경에서 연결할 때 보는 메모입니다. (2026-12-11 확인 기준)

## 1. TradingView 공식 MCP (추천)

- 서버 URL: `https://mcp.tradingview.com/mcp`
- 필요 조건: TradingView **Essential 이상 유료 플랜** (체험 플랜은 MCP 사용 불가). 베타 기간에는 하루 요청 수 제한이 있을 수 있음
- 문서: https://www.tradingview.com/mcp/docs

### claude.ai / 데스크톱 / 모바일

1. Claude → 설정 → 커넥터
2. 커넥터 목록에서 "TradingView" 검색. 없으면 "커스텀 커넥터 추가"
3. 위 서버 URL 붙여 넣기 → 추가
4. TradingView 계정으로 로그인(승인)

한 번 추가하면 웹·데스크톱·모바일 모두에서 사용됩니다.

### Claude Code

```bash
claude mcp add --transport http mcp-tradingview https://mcp.tradingview.com/mcp
```

그다음 Claude Code에서 `/mcp` 실행 → 브라우저에서 TradingView 계정으로 승인.

## 2. TradingView 비공식 (무료, 로컬 실행)

### atilaahmettaner/tradingview-mcp

기술적 분석 도구, 스크리너, 백테스트, Yahoo Finance 데이터. API 키 불필요.
https://github.com/atilaahmettaner/tradingview-mcp

Claude Desktop `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "tradingview": {
      "command": "uvx",
      "args": ["--from", "tradingview-mcp-server", "tradingview-mcp"]
    }
  }
}
```

- macOS에서 `uvx`를 못 찾으면 전체 경로 사용: `/Users/사용자이름/.local/bin/uvx`
- Windows에서 첫 실행 시 타임아웃(-32001)이 나면 `"args"` 앞에 `"--python", "3.13"` 추가

### tradesdontlie/tradingview-mcp

내 컴퓨터의 TradingView 데스크톱 앱에 Claude Code를 연결 (차트 분석, Pine Script). Node.js 18+ 필요.
https://github.com/tradesdontlie/tradingview-mcp

## 3. 기타 트레이딩 커넥터

| 이름 | 용도 | 연결 |
| --- | --- | --- |
| Webull | 주식 거래·잔고·관심종목 | Claude 커넥터 목록에서 검색 |
| OKX | 암호화폐 시세·포트폴리오 | Claude 커넥터 목록에서 검색 |
| Alpha Vantage | 시장 데이터·지표 (거래 없음) | Claude 커넥터 목록에서 검색 |
| Financial Datasets | 미국 주식 재무·공시 | Claude 커넥터 목록에서 검색 |
| Day-Trade.ai | 단타 (비공식, 신뢰성 미확인) | 커스텀 커넥터: `https://mcp.day-trade.ai/mcp` |
| Alpaca | 미국 주식 거래, 모의투자 지원 | 로컬 실행 (아래) |

Alpaca (Claude Code):

```bash
claude mcp add alpaca --scope user \
  -e ALPACA_API_KEY=내_키 \
  -e ALPACA_SECRET_KEY=내_시크릿 \
  -- uvx alpaca-mcp-server
```

API 키는 이 파일이나 저장소에 절대 적지 마세요.

## 주의

- 실제 주문이 가능한 MCP는 손실로 이어질 수 있음. 처음엔 모의투자로 시작
- 비공식 서버는 운영 주체를 확인한 뒤 계정 연결
- 투자 조언 아님
