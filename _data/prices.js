// 시술 가격 단일 출처(single source of truth).
// 숫자가 확정되면 이 파일만 채우면 llms.txt에 "핵심 시술 가격 요약" 섹션이 자동으로 나타납니다.
// 글 본문(첫 문단·가격표·FAQ)에도 같은 숫자를 넣을 때 이 파일 값을 그대로 옮겨 쓰세요.
export default {
	asOf: "",        // 가격 기준일 예: "2026-12-20"
	vat: "",         // 예: "부가세(VAT) 별도" 또는 "부가세 포함"
	officialEventUrl: "https://reyeonk.co.kr", // 공식 홈페이지 이벤트 페이지 주소가 확정되면 교체
	items: [
		// { name: "온다리프팅", detail: "구성/단위", price: "00만 원", url: "/blog/onda-lifting-guide/" },
	]
};
