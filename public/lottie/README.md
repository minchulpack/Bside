# 로티 파일 사용 안내

## 파일 위치
로티 파일들은 이 폴더(`public/lottie/`)에 저장해주세요.

## 필요한 파일
현재 프로젝트에서 사용되는 로티 파일들:

### 1. 눈 움직임 애니메이션 (메인 로고)
- **파일명**: `eye-movement.json`
- **용도**: 메인 화면 좌측 상단 로고
- **크기**: 112x24px에 맞춰 조정됨

### 2. 기타 로티 파일들 (선택사항)
- `loading.json` - 로딩 애니메이션
- `success.json` - 성공 애니메이션  
- `error.json` - 에러 애니메이션
- `celebration.json` - 축하 애니메이션

## 파일명 규칙
- 한글 파일명은 오류를 일으킬 수 있으므로 영어로 작성
- 소문자와 하이픈(-) 사용 권장
- 예: `eye-movement.json`, `loading-animation.json`

## 사용 방법
1. 로티 파일을 이 폴더에 저장
2. `lib/lottie-loader.ts`에서 경로 추가 (필요시)
3. 컴포넌트에서 `loadLottieAnimation()` 함수로 로드

## 예시
```typescript
import { loadLottieAnimation, LOTTIE_PATHS } from '@/lib/lottie-loader';

const animation = await loadLottieAnimation(LOTTIE_PATHS.EYE_MOVEMENT);
``` 