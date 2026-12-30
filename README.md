# 버뮤다댄스컴퍼니 홈페이지

- `docs/`: 공개되는 홈페이지 파일입니다. 자동으로 만들어지므로 직접 고치지 않습니다.
- `source/index.html`: 글과 디자인을 고치는 원본입니다.
- `source/img/`: 사진과 영상입니다.

원본을 고친 뒤에는 공개용 파일을 다시 만듭니다(Node.js와 Playwright 필요).

```bash
node source/tools/build.js https://bermuda2022.github.io/bermudadancecompany
```

도메인을 연결한 뒤에는 주소를 `https://bermudadancecompany.com`으로 바꿔 실행합니다.
