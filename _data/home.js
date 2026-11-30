// 메인 페이지(/)의 시술별 바로가기와 추천 글. 값은 content/blog/ 아래 글의 slug(폴더 이름)이다.
// 없는 slug는 화면에서 자동으로 빠지므로, 글을 지우거나 이름을 바꿔도 빌드는 깨지지 않는다.
export default {
	// 주요 시술별 상세 콘텐츠 바로가기
	hubs: [
		{
			name: "울쎄라 · 써마지 · 울써마지",
			summary: "처진 윤곽과 피부 탄력을 함께 관리하는 대표 리프팅",
			slugs: [
				"ulthermage-price-pain-sleep-anesthesia",
				"ulthermage-difference-effect",
				"ulthera-prime-300-600-price-effect",
				"thermage-flx-600-shots",
				"ulthera-sleep-anesthesia"
			]
		},
		{
			name: "덴서티 · 덴서티 느와르",
			summary: "고주파 리프팅 비교와 가격, 효과",
			slugs: [
				"density-noir-price-effect",
				"density-thermage",
				"apgujeong-dermatology-density-noir-alpha",
				"density-thermage-serf-difference"
			]
		},
		{
			name: "온다 · 버츄 RF 리프팅",
			summary: "얼굴과 바디 리프팅, 모공 관리",
			slugs: [
				"onda-lifting-guide",
				"onda-arm-100kj",
				"virtue-rf-pore-lifting-faq",
				"bulldog-cheek-lifting"
			]
		},
		{
			name: "포텐자 · 모공 · 흉터",
			summary: "샷 수와 팁 선택, 모공축소 비교",
			slugs: [
				"potenza-pore-guide",
				"potenza-1000-shots-price-effect",
				"potenza-laser",
				"pore-reduction-potenza-virtue-picosure"
			]
		},
		{
			name: "스킨부스터 · 여드름",
			summary: "피부결 개선과 여드름 치료 안내",
			slugs: [
				"skinbooster-guide",
				"gouri-skinbooster-dermashine",
				"apgujeong-acne-package",
				"apgujeong-acne-gold-ptt"
			]
		},
		{
			name: "필러 · 눈가 리프팅",
			summary: "어깨·쇄골·입술 필러와 눈가 복합 시술",
			slugs: [
				"shoulder-filler",
				"collarbone-filler",
				"lip-filler-only-red-part",
				"eye-complex-lifting"
			]
		}
	],

	// 주요 추천 게시글 (10개)
	featured: [
		"ulthermage-price-pain-sleep-anesthesia",
		"ulthera-prime-300-600-price-effect",
		"thermage-flx-600-shots",
		"density-noir-price-effect",
		"onda-lifting-guide",
		"potenza-pore-guide",
		"skinbooster-guide",
		"virtue-rf-pore-lifting-faq",
		"shoulder-filler",
		"apgujeong-dermatology-clinic-choice"
	]
};
