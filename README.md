# ALOE SOOM Landing Page

GitHub Pages 자동 배포가 설정된 알로에 수딩 미스트 랜딩페이지입니다.

## 올리는 방법

1. 이 폴더의 **내용 전체**를 GitHub 저장소 최상위에 올립니다.
2. 저장소의 기본 브랜치 이름을 `main`으로 설정합니다.
3. 저장소에서 `Settings → Pages`로 이동합니다.
4. `Source`를 **GitHub Actions**로 선택합니다.
5. `Actions` 탭의 `Deploy to GitHub Pages` 작업이 끝나면 공개 주소가 생성됩니다.

코드를 수정해 `main` 브랜치에 올릴 때마다 사이트가 자동으로 다시 배포됩니다.

## 로컬 확인

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`을 엽니다.

## 정적 빌드

```bash
npm run build
```

완성된 정적 사이트는 `out` 폴더에 생성됩니다.
