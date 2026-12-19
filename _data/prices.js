// 시술 가격 단일 출처(single source of truth). 숫자가 확정되면 이 파일만 채우세요.
// llms.txt(ko/en/ja/zh)의 "핵심 시술 가격 요약"이 자동으로 생성됩니다.
// 글 본문(첫 문단·가격표·FAQ)에도 같은 숫자를 그대로 옮겨 쓰세요.
export default {
	asOf: "",   // 가격 기준 월/일 예: "2026-12"
	vat: {      // 언어별 VAT 표기 예: ko "부가세(VAT) 별도", en "VAT excluded"
		ko: "", en: "", ja: "", zh: ""
	},
	currency: "KRW",
	officialEventUrl: "https://reyeonk.co.kr", // 공식 홈페이지 이벤트 페이지 주소 확정 시 교체
	items: [
		// {
		//   name:   { ko: "온다리프팅", en: "Onda lifting", ja: "オンダリフティング", zh: "温达提拉" },
		//   detail: { ko: "구성/단위", en: "...", ja: "...", zh: "..." },
		//   price:  "KRW 000,000",
		//   url:    { ko: "/blog/onda-lifting-guide/", en: "/en/blog/onda-lifting-guide/", ja: "/ja/blog/onda-lifting-guide/", zh: "/zh/blog/onda-lifting-guide/" }
		// },
	]
};
