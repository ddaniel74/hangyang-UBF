# 한양 UBF 정적 홈페이지 배포 가이드

무료 정적 웹 호스팅(**Netlify** 또는 **GitHub Pages**)에 바로 올려서 운영할 수 있는 파일 세트입니다.

## 1. 폴더 구성
- `index.html` — 홈페이지 메인 구조
- `style.css` — 색상 및 캠퍼스 배경 사진 선명도(`--bg-photo-opacity`) 설정
- `site-data.js` — **예배 시간·주소·연락처·설교·소식·주보 내용만 모아둔 파일**
- `app.js` — 화면 렌더링 및 모달·복사·폼 동작
- `assets/` — 사진 및 사자 로고 파일 (같은 이름으로 교체하면 사진이 바뀝니다)
- `bulletins/` — 주보 PDF 파일을 넣는 폴더

## 2. 내용 채우기 (HTML 수정 불필요)
`site-data.js`를 메모장이나 VS Code로 열고 따옴표(`""`) 안의 내용만 수정하세요.
- `worshipSchedules`: 예배 이름, 시간, 장소
- `latestSermon.youtubeEmbedUrl`: 유튜브 영상 **공유 → 퍼가기**의 `https://www.youtube.com/embed/...` 주소
- `bulletin.pdfPath`: `bulletins/weekly.pdf`처럼 파일 경로 입력
- `location`: 실제 도로명 주소, 주차 안내, 연락처, 카카오맵 링크
- `links.formEndpoint`: 무료 폼 서비스 **Formspree**(formspree.io)에서 받은 URL을 넣으면 `처음 오셨나요?` 문의가 이메일로 도착합니다.

## 3. 배경 사진 선명도 조절
`style.css` 맨 위 `--bg-photo-opacity: 0.32;` 숫자를 `0.18`(연하게) ~ `0.50`(진하게)로 바꾸면 됩니다.

## 4. 3분 무료 배포 방법 (가장 쉬운 방법: Netlify Drop)
1. [netlify.com](https://www.netlify.com/) 가입·로그인
2. `Sites` → `Add new site` → `Deploy manually`
3. 압축을 푼 `hanyang-ubf-site` 폴더를 화면에 끌어다 놓으면 즉시 무료 주소(`https://xxx.netlify.app`)가 생성됩니다.
4. 이후 기존 도메인(`hyubf.org` 등)이 있다면 `Domain management`에서 무료로 연결할 수 있습니다.

## 5. GitHub Pages로 배포하는 방법
1. GitHub에 새 저장소(Repository) 생성 후 폴더 안의 모든 파일 업로드
2. 저장소 `Settings` → `Pages` → `Branch: main` 선택 후 `Save`
3. 약 1분 뒤 `https://아이디.github.io/저장소이름/`으로 접속됩니다.

*(참고: 실제 외부 공개 전 한양대학교 공식 UI·로고 사용 규정을 확인해 보시는 것을 권해드립니다.)*


## 6. 무료 Q&A 게시판 + 관리자 답변 연결하기 (Supabase 무료 플랜)
1. [supabase.com](https://supabase.com/)에서 무료 계정 로그인 후 `New project` 생성 (Region: Seoul / Northeast Asia 추천)
2. 왼쪽 메뉴 `SQL Editor` → `New query`에 이 폴더의 **`supabase-setup.sql`** 내용을 그대로 붙여넣고 `Run` 클릭
3. 왼쪽 메뉴 `Authentication` → `Users` → `Add user`에서 **관리자용 이메일/비밀번호** 1개 생성 (이 계정으로 로그인해야 비밀글 확인 및 답변 작성 가능)
4. 왼쪽 메뉴 `Project Settings` → `API`에서 `Project URL`과 `anon public` 키를 복사해 **`site-data.js`의 `supabase` 칸**에 붙여넣고 Netlify에 다시 드롭하면 완료!
