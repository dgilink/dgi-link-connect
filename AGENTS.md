# DGI LINK 웹 콘텐츠·디자인 공통 규칙

글 작성·수정·발행 전 반드시
DGI_LINK_웹콘텐츠_디자인_통합지침_v2.1.md를 읽고 따른다.

기존 v1.0 DGI_PICK_글작성_디자인규칙.md는
현행 운영지침으로 사용하지 않는다.

자동화 결과는 항상 임시저장 또는 승인대기 상태로 종료한다.

상·하·좌·우 장식용 색띠를 전면 금지한다.

사용자 명시 지시와 프로젝트별 보안·안전·법적 계약을 준수한다.

- 유효한 공식자료 검증·이미지 권리·링크·영상·분야별 편집 절차는 DGI_LINK_VALID_EDITORIAL_APPENDIX.md를 따른다.
- G1~G7과 §14를 모두 검수한다. 사람 검수 전 G6=PENDING; AI는 HUMAN_APPROVED/PUBLISHED를 만들지 않는다.
- 공개글 수정은 비공개 승인대기로 준비하며 URL 변경·통합·삭제·noindex는 개별 승인 없이 실행하지 않는다.
- BTS·회사 업무자료는 접근·복사·변경하지 않는다. 사이트 브랜드·보안·개인정보·고객 승인·비용 제한을 유지한다.
- KFarmAI는 농업 전문 정보·질문·AI 참고분석·커뮤니티 정체성을 유지한다. 정책지원 공공데이터 갱신은 AI 해설기사와 분리한다.
- 실제 게시 도메인이 주제 원본이며 제작물 브랜드는 해당 사이트를 따른다. 실명·경력·연락처는 공개 승인된 정보만 쓴다.
- AI 인물·장면 사진, 반복 카드 인포그래픽, 시간 경과 승인, 예약 공개·강제 공개·재시도 공개는 금지한다.
- 기존 상태 모델의 PUBLISH_READY 등은 자동화 안에서는 비공개 REVIEW 준비로만 해석한다. 검수·공개 승인 계약을 완화하지 않는다.
- _archive는 이력 전용이며 현재 프롬프트·정책 검색에 포함하지 않는다.

---

<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

<!-- LOVABLE:END -->

## DGI Link operating rules

- `dgi-link-connect` is the source repository. Design parity work uses the separate
  `dgi-link-connect-web-v2-design` worktree on `feat/web-v2-design-parity`. Preserve the existing
  `dgi-link-connect-corporate-v2` worktree and its uncommitted changes.
- `dgilink.github.io` is a deploy artifact. Never edit it directly.
- Customer names are PRIVATE by default. Publish a DGI Realty customer case only after explicit,
  documented customer consent.
- Approved design boards in `docs/design-reference/*.png` are local reference material only. They
  contain non-public project identities; never commit them to this public repository or import them
  into source/public assets. Only public-safe browser screenshots may be committed for review.
- Keep Corporate Legal separate from the `dgilink-legal-pages` repository; design changes must not
  alter CardScanAI legal files or invent new privacy disclosures.
- Follow **One Task = One Writer** to avoid overlapping edits.
- Use the **No-New-Regression** lint policy: compare repo-wide lint counts with the recorded baseline,
  and require changed source files to pass lint and formatting checks.
- Push, production deployment, and DNS changes are **HARD GATE** actions requiring explicit approval.
- Use **Quiet Verification → Final Summary Only**. Run the full validation loop without streaming long
  logs to the user.
