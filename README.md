# 버뮤다댄스컴퍼니 홈페이지

- 맨 위의 `index.html`과 `about/`, `works/`, `en/`, `img/` 등: 공개되는 홈페이지 파일입니다. 자동으로 만들어지므로 직접 고치지 않습니다.
- GitHub Pages 설정은 `main` 브랜치의 `/(root)` 폴더입니다.
- `source/index.html`: 글과 디자인을 고치는 원본입니다.
- `source/img/`: 사진과 영상입니다.

원본을 고친 뒤에는 공개용 파일을 다시 만듭니다(Node.js와 Playwright 필요).

```bash
node source/tools/build.js https://bermudadancecompany.github.io
```

나중에 도메인을 연결하면 그 주소로 바꿔 실행합니다.
