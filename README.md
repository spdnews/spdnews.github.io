# 스피디 SPD 홈페이지 – 시작 안내서

육상 전문 매체 **스피디 SPD** 홈페이지 프로젝트입니다.
호스팅·기사 관리·유튜브 연동이 모두 **무료**로 동작합니다. (자체 도메인을 연결할 때만 도메인 비용이 듭니다.)

| 구성 | 사용 도구 (모두 무료) |
|---|---|
| 사이트 | Astro (정적 사이트) |
| 호스팅 | GitHub Pages |
| 자동 배포 | GitHub Actions – 기사 저장 시 + 3시간마다 |
| 기사 관리 화면 | Sveltia CMS (`/admin`) |
| 유튜브 연동 | 채널 공개 RSS (API 키 불필요) |
| 기록·일정 | `src/data/*.json` (관리자 화면에서 수정) |

---

## 1단계. GitHub 가입 (5분)

1. https://github.com 에서 **Sign up** → 이메일, 비밀번호, 아이디 입력
   - 아이디가 사이트 주소가 됩니다. 예: 아이디 `spdnews` → `https://spdnews.github.io`
2. 이메일 인증을 마칩니다.

## 2단계. 관리자 설정 파일 수정

`public/admin/config.yml` 파일을 텍스트 편집기로 열어 5번째 줄을 고칩니다.

```yaml
repo: spdnews/spdnews.github.io   # ✅ 설정 완료
```

## 3단계. 파일 올리기 (GitHub Desktop)

1. https://desktop.github.com 에서 **GitHub Desktop** 설치 → GitHub 계정으로 로그인
2. 메뉴 **File → Add Local Repository** → 이 `spd-site` 폴더 선택
   - "not a Git repository" 안내가 나오면 **create a repository** 를 누르고 그대로 **Create Repository**
3. 왼쪽 아래 Summary에 `첫 업로드` 입력 → **Commit to main**
4. 위쪽 **Publish repository** → Name을 **`아이디.github.io`** 로 바꾸고 (예: `spdnews.github.io`), **Keep this code private 체크 해제** → Publish
   - 저장소 이름을 `아이디.github.io` 로 해야 사이트 주소가 `https://아이디.github.io` 가 됩니다.

## 4단계. 사이트 공개 켜기

1. GitHub 저장소 페이지 → **Settings** → 왼쪽 **Pages**
2. **Source** 를 **GitHub Actions** 로 선택
3. 저장소 **Actions** 탭 → "사이트 배포" → **Run workflow** (처음 한 번만)
4. 1~2분 뒤 `https://아이디.github.io` 접속 → 사이트 확인!

## 5단계. 기사 관리 화면 사용

1. GitHub → 오른쪽 위 프로필 → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**
   - **Resource owner** 를 **spdnews** (조직)로 선택
   - Repository access: **Only select repositories** → `spdnews.github.io` 선택
   - Permissions → Repository permissions → **Contents: Read and write**
   - 만들어진 토큰(github_pat_…)을 복사해 안전한 곳에 보관 (비밀번호처럼 취급)
2. `https://아이디.github.io/admin` 접속 → **Sign In with Token** → 토큰 붙여넣기
3. 이제 기사 작성·수정, 기록·일정·매체정보 수정이 가능합니다.
   **저장(게시)하면 1~2분 뒤 사이트에 자동 반영됩니다.**

> 기자가 여러 명이면 각자 GitHub 계정을 만들고, 저장소 Settings → Collaborators 에서 초대한 뒤 각자 토큰을 발급하면 됩니다.

---

## 처음에 바꿀 것

- **예시 기사 삭제**: 관리자 화면 → 기사 → `[예시]` 기사들 삭제
- **기록·일정**: 관리자 화면 → 기록·일정·매체정보 → 실제 데이터로 교체 (상단 안내문은 비우기)
- **매체 정보**: 발행인·편집인·청소년보호책임자·등록번호·주소·제보 이메일 입력 (인터넷신문 등록 시 사이트 하단 표기 필수 항목)
- **정책 문구**: `src/pages/about.astro` 의 편집방침·개인정보처리방침 초안 검토

## 유튜브 영상 연동 방식

- 배포할 때마다 채널 공개 RSS에서 **최신 15개 영상**을 자동으로 가져옵니다.
- 3시간마다 자동 배포되므로 새 영상은 최대 3시간 안에 사이트에 올라옵니다.
- 바로 반영하고 싶으면 Actions 탭 → "사이트 배포" → Run workflow
- ※ GitHub은 저장소에 60일간 변경이 없으면 예약 실행을 멈춥니다. 기사를 꾸준히 올리면 문제없고, 멈췄다면 Actions 탭에서 다시 켜면 됩니다.

## 자체 도메인 연결 (선택, 연 1~3만 원)

1. 가비아·카페24 등에서 도메인 구입 (예: `spd.kr`)
2. 저장소 Settings → Pages → Custom domain 에 도메인 입력
3. 도메인 업체 DNS 설정에서 GitHub Pages 안내대로 A 레코드/CNAME 추가
4. **Enforce HTTPS** 체크

## 검색 등록 (무료)

- 네이버 서치어드바이저(searchadvisor.naver.com): 사이트 등록 → 사이트맵 `/sitemap-index.xml`, RSS `/rss.xml` 제출
- 구글 서치 콘솔(search.google.com/search-console): 사이트맵 제출

## 내 Mac에서 미리보기 (선택)

```bash
cd ~/dev/spd-site
npm install
npm run dev      # http://localhost:4321 에서 확인
```

## 폴더 구조

```
src/content/news/     기사 (마크다운 파일 하나 = 기사 하나)
src/data/             기록·일정·매체정보·영상 목록
src/pages/            페이지 (메인, 뉴스, 영상, 기록, 대회일정, 매체소개)
src/styles/global.css 색상·글꼴 (맨 위 :root 값으로 색 변경)
public/admin/         기사 관리 화면 설정
public/images/uploads 관리자 화면에서 올린 사진
.github/workflows/    자동 배포 설정
```
