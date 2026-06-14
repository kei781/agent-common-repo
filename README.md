# agent-common-repo

TypeScript 기반 에이전트 프로젝트를 빠르게 만들고 확산하기 위한 공통 스캐폴드입니다. Volta로 Node.js/npm 버전을 고정하고, 앱 실행부, 외부 entrypoint, 핵심 agent, sub agent, shared 모듈, model route 경계를 분리합니다.

## Runtime

- Node.js: `24.14.0`
- npm: `10.9.0`
- Volta: `package.json`의 `volta` 필드로 고정

## Scripts

```bash
npm test
npm run typecheck
npm run build
npm run start:in-process -- "hello agent"
```

## Structure

```text
src/
  app/app.ts
  entrypoint/
    in_process.ts
    mcp.ts
    webhook.ts
  core/
    main-agent/
      default-model/
        core.ts
        harness/defaultHarness.ts
  sub_agent/
    example-submodule/
      src/entrypointInProcess.ts
    worker-agent/
      default-model/
        core.ts
        harness/defaultHarness.ts
  shared/
    input.ts
    layout.ts
    types.ts
  route/
    modelRoutes.ts
```

## Boundary Intent

- `src/app/app.ts`: 독립된 앱으로 실행될 때의 app 선언 구조입니다.
- `src/entrypoint/*`: MCP, in-process, webhook처럼 외부 호출자가 실행하는 파일입니다.
- `src/core/{agentName}/{modelName}`: 메인 에이전트의 핵심 피드백 루프와 harness를 모델별로 격리합니다.
- `src/sub_agent/{submodule}/src`: 이미 제작된 agent를 submodule 형태로 넣어 빠르게 사용하기 위한 위치입니다.
- `src/sub_agent/{agentName}/{modelName}`: 한 프로세스 안에서 함께 동작하는 서브 에이전트를 모델별로 격리합니다.
- `src/shared`: 재사용 가능한 타입, 입력 정규화, 구조 메타데이터를 둡니다.
- `src/route`: 외부 클라우드, 온프레미스, 로컬 모델 호출 경계를 둡니다.
