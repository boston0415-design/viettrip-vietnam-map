# 예약 경로 점검 기록

## 2027-01-02

기준 main: `bf2705b034fd2959dee8de2cc19d2f94853a3916`. 현재 공개 업체 257곳과 기존 예약·문의 연결 75곳의 id/name/category/address를 대조했다. 연결 지점 불일치는 없었으나 신규 등록·미조사 84곳(골프 80·스파 4)이 발견됐다. 최신 골프 3곳과 붕따우 스파 4곳을 우선 조사하고 기존 예정 미연결 3곳·직접 예약 2곳도 점검했다. 남은 신규 77곳은 [미조사 대기 목록](booking-route-queue.md)에 id·상태·조사 예정일을 기록했다. 미조사를 실패/확인 완료로 간주하지 않으며 다음 실행은 이 목록을 이어서 처리한다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 안푸 로터스 골프센터 · Lotus Golf Center / `7d229543-26da-5787-ad27-4b824b5738b0` | [공식 예약 신청](https://www.lotusgolfcenter.com/dat-lich)의 9 Liên Phường·골프/레슨/식당 선택·날짜·인원·이름/전화·요청 전송을 대조했다. 검색 열람이 간헐 실패했으나 일반 HTTP 공개 HTML에도 같은 주소·연락처·신청 입력이 있다. ‘예약하기’ 추가, 확인 전화 후 확정·현장 결제 안내를 남겼다. 제출·티타임 재고·결제는 시험하지 않았다. 2027-01-16 재확인. |
| 사파 그랜드 골프장 · Sapa Grand Golf Course / `074bfdf7-5b0a-58b8-aec9-6c271fd7c461` | [공식 연락 안내](https://www.sapagrandgolfcourse.com/lien-he)의 Bát Xát, Lào Cai·Hotline Booking +84 866 824 824를 확인했다. 해당 전화만 ‘예약 문의’ 추가. 추정 Zalo나 제3자 골프 예약은 제외하고 티타임·인원·요금/취소 조건을 확인하도록 안내했다. 2027-02-02 재확인. |
| 꾸엔깓 스파 1호점 · Quyên Cát Spa / `1297e63d-c7c8-424b-9790-23325830a8ae` | [운영자 한국어 연락/예약 안내](https://quyencat.com/language/ko/lien-he-4/)의 209 Thống Nhất Mới·0828 499 111·성함/지점/희망 시간 메시지 안내를 대조했다. 운영자가 실제 연결한 Zalo·카카오톡·Messenger·WhatsApp 및 해당 지점 전화를 ‘예약 문의’로 추가했다. 목적지는 공개 HTML에서도 대조했으며 브랜드 공통 채널에 1호점 주소·서비스·인원을 명시하도록 안내한다. 다른 Ba Cu/Phan Thiết 지점 전화는 추가하지 않았다. 도착 계정의 대화·실제 접수는 미검증. 2027-01-16 재확인. |
| 로즈마리 마사지 · Rosemary Spa / `f8adac08-c69a-4d57-87be-6cf2a14a3e84` | [운영자 홈페이지](https://rosemaryspavungtau.com/)의 Hộ kinh doanh Rosemary Spa·418 Lê Hồng Phong와 사이트가 직접 연결한 [예약 양식](https://rosemaryspavungtau.com/dat-lich-hen/)의 같은 지점·이름/전화/날짜/인원/서비스 선택을 확인했다. ‘예약하기’ 추가, 희망 시간과 확정 답변을 별도 확인하도록 안내한다. 홈페이지 검색 열람 실패 시 일반 HTTP로 공식 예약 목적지를 대조했다. 신청·연락·결제는 하지 않았다. 2027-01-16 재확인. |
| BRG Legend Hill / `066387cc-5692-53bb-b285-9f969d2e3843` | [운영자 사이트 후보](https://legendhillcountryclub.vn/1/159/Gioi-thieu)의 검색 보존 본문에 Sóc Sơn·예약 이메일/전화가 있으나 직접 열람 실패. 현재 지점 안내와 등록 Phù Linh의 행정 표기를 추가 대조할 필요가 있어 예약 연결 보류. 기존 일반 골프 연락 안내는 변경하지 않았으며 새 주소 충돌·이전으로 단정하지 않았다. 2027-01-09 재확인. |
| POM SPA / `0b7008a7-4baa-46b8-866e-d8b9523b8375`, Spa 88 / `9f9e6021-3627-4f29-800b-900c9c6cbaa9` | POM은 103 Cô Giang 제3자 목록의 [사이트 후보](https://pomspa.vn/) 열람 실패. Spa 88 [사이트 후보](https://spa88vungtau.info/)는 159 Thống Nhất·예약 버튼이 있으나 운영자 지정 관계를 교차 검증하지 못했다. 대행/제3자 예약과 일반 목록 번호를 공식 경로로 추가하지 않고 두 곳 미확인 보류, 2027-01-09 재확인. |
| 반쎄오 46A, 맛찬들 7군 (49 Cao Triều Phát), 괭이부리마을 (48 Cao Triều Phát) | 반쎄오 [Facebook 후보](https://www.facebook.com/banhxeo46adinhcongtrang/)·맛찬들 [7군 Facebook 후보](https://www.facebook.com/matchandeulQ7/)는 공개 열람 실패/접근 제한. [맛찬들 사이트](https://matchandeul.vn/)는 4 Trường Sơn 지점이므로 연결하지 않았다. 괭이부리마을은 지역 업소록 외 직접 예약 안내 미확인. 세 곳 기존 보류 유지, 2027-01-16 재확인. |
| Kim spa (F11 Đường 3A), XLIII Coffee (178A Pasteur) | [Kim 공식 사이트](https://kimmassagequan7.com/)의 같은 주소·Book us 및 [XLIII 공식 예약 화면](https://xliiicoffee.com/en/location/xliii-coffee-hcmc/)의 같은 주소·이름/전화/날짜/시간/인원/지점 선택이 유지된다. 기존 경로·확인일 유지, 2027-02-02 재확인. 제출·외부 접수·확정은 시험하지 않았다. |

반영 후 직접 예약 35곳·문의 44곳(합계 79곳), 기존 교통 예약 7곳. 기존 예약·일반 골프 연락 안내·지도·회원 등록/후기·혜택·업체 데이터는 보존했다. 새로 확정된 중요한 주소 불일치·끊어진 링크는 없다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 메시지·통화·예약·결제·이메일 발송은 하지 않았다.

검증: 신규 4곳의 id/name/category/address·공식 목적지·확인일·확정 아님 안내를 회귀 검사에 추가했다. `booking-inquiries.test.cjs`·`booking-links.test.cjs`의 모바일/데스크톱 분기·단일 채널 바로 연결·다중 채널 문의창·안전한 URL·지점 변경 차단·복사·뒤로가기/닫기·필터 보존 및 Pages 빌드·diff·예약 JS 구문 검사를 통과했다. 실제 브라우저/기기·외부 접수 성공이나 전체 CI 통과로 확대해 보고하지 않는다.

배포: 변경 커밋 `7f75a44df3ee139ecb610a50389afdb12800c97e`의 [Cloudflare Pages 검사](https://github.com/boston0415-design/viettrip-vietnam-map/runs/164837008315)가 성공했다. 운영 HTML·버전 갱신된 예약 JS·예약 코드를 포함한 features 번들과 [해당 배포 미리보기](https://2f30bbb4.viettrip-vietnam-map.pages.dev/)의 features 번들을 검증 소스/Pages 빌드와 바이트 대조했다. GitHub 전체 CI·production-assets는 이 기록 시점에 진행 중이며 로컬 예약 검사/운영 파일 대조와 구별한다. 기존 전체 CI 문제 해결이나 전체 통과를 주장하지 않는다.

후속 조치 필요: [전체 CI](https://github.com/boston0415-design/viettrip-vietnam-map/runs/164836920304)가 실패했다. 이번에 새로 확인한 것은 `place-search-index.test.cjs:30`의 `offersFootMassage is not defined` 및 기대 4/실제 0, `destination-line.test.cjs:16`의 기대 1/실제 0, `grab-destination.test.cjs:10`의 기대 false/실제 true다. 세 검사 모두 로컬에서도 재현되며 해당 검색/경로 코드와 검사 파일은 이번 변경에 포함되지 않았다. `test-map-ux.cjs:62`의 요금 계산 기대 불일치도 CI에 있으나 실제 브라우저에서 별도 재현하지 않았다. 기존 route-place-search 기대 불일치는 반복 알림하지 않는다. [production-assets](https://github.com/boston0415-design/viettrip-vietnam-map/runs/164836919874)는 정확한 운영 파일 대조와 AI 공유 경로 검사는 통과했지만 공유 함수의 고정 버전 확인에서 `New share function deployment not confirmed`로 실패했다. 이를 예약 파일 미배포나 모든 운영 검색/공유 기능 장애로 확대하지 않으며 범위 밖 검색·요금·공유 검사 정합성 점검이 필요하다. 이번 예약 UI 로컬 검사·Cloudflare 성공과 구별해 채팅으로 새 문제만 보고한다.

## 2027-01-01

기준 main: `37a8f6ffdc8d0eecc649c536cdcb0747577c8158`. 공개 업체 173곳과 기존 예약·문의 연결 75곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 오늘 재확인 예정 미연결 2곳과 기존 경로 2곳을 점검했으며 다른 업체는 기록된 다음 확인일을 유지했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| Weeknd Saigon (66 Huỳnh Thúc Kháng) | [후보 A](https://weekndsaigon.com/en/book)의 0905 806 591과 [후보 B](https://weekndclubsaigon.com.vn/en/dat-ban)의 0907 434 139가 여전히 다르다. [브랜드 Facebook 후보](https://www.facebook.com/weeknd.sgn/)는 로그인·접근 제한으로 운영자가 지정한 사이트·현행 번호를 확정하지 못했다. 제3자 행사·업소록의 별도 번호나 대행 예약도 채택하지 않고 기존 보류 유지, 2027-01-15 또는 운영자 원문 확보 시 재확인. |
| 퍼 레 쌀국수 2호점 (303–305 Võ Văn Tần) | [브랜드 공식 연락 안내](https://phole.vn/lien-he)의 해당 지점·0908 130 100·일반 연락 양식은 유지되나 운영자의 예약 접수 안내는 미확인. 공식 사이트가 연결한 [Facebook](https://www.facebook.com/pholechinhgoc)은 로그인·접근 제한이다. 새 검색의 제3자 보도에는 예약을 받지 않는다는 설명도 있으나 운영자 확정 정책으로 단정하지 않았다. 일반 전화만으로 예약 문의를 추가하지 않고 보류, 2027-01-15 재확인. |
| 골든로터스 스파 & 마사지 클럽 (15 Thái Văn Lung) | [기존 공식 예약 사이트](https://saigonwellness.vn/)의 온라인 24시간 전 신청·당일 전화 028 3822 1515·평일 12시간 내 및 주말 신청 다음 월요일 확정 정책이 유지된다. 동적 예약 템플릿과 양식 shortcode가 보여 서비스·날짜·시간 선택 전체는 재검증하지 못했다. 2월 8–14일 양식 접수 일시 중단·동일 핫라인 안내도 있으나 연도가 없어 현재/다가오는 휴무로 확정하지 않았다. 기존 연결·확인일 유지, 2027-01-08 재확인. 제출·실제 접수·예약 확정은 시험하지 않았다. |
| Doya Jjambbong 7군점 (14 Nội Khu Sky Garden 3) | [공식 연락 페이지](https://doya.vn/lien-he/)의 같은 지점·079 777 8877이 기존 문의 전화와 일치한다. Midtown·Thảo Điền·가맹 문의 번호로 교체하지 않고 기존 연결·확인일 유지, 2027-02-01 재확인. 실제 전화 접수·예약 확정은 확인하지 않았다. |

새로 검증된 경로 변경이나 새로 확정된 중요한 주소 불일치·끊어진 링크는 없다. 운영 코드·업체 데이터·기존 확인일은 유지하고 조사 결과·미확인 사유·다음 확인일만 기록했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제·이메일 발송을 하지 않았다. 기존 보류·전체 CI 불일치를 신규 문제로 반복 알림하지 않는다.

검증: `booking-inquiries.test.cjs`·`booking-links.test.cjs`의 모바일/데스크톱 분기·직접 예약/문의 구분·URL·지점 불일치 차단·현재 데이터 재검증·복사·뒤로가기·닫기·필터 보존과 Pages 빌드·diff 검사가 통과했다. 실제 브라우저/기기·외부 접수 성공이나 전체 CI 통과로 확대해 보고하지 않는다.

배포: 점검 기록 커밋 `6af6528514965072dbce79ea3f63f1c193f5bcc7`의 [Cloudflare Pages 검사](https://github.com/boston0415-design/viettrip-vietnam-map/runs/164326679315)가 성공했다. [배포 미리보기](https://ba8f0605.viettrip-vietnam-map.pages.dev/)와 운영 주소의 빌드된 HTML·예약 JS·예약 코드를 포함하는 지문 기반 features 번들을 검증 소스/Pages 빌드와 바이트 대조했다. 이 문서만 변경했으며 기존 전체 CI 문제를 해결하거나 전체 CI를 다시 통과한 것으로 보고하지 않는다.

## 2026-12-31

기준 main: `005868a405e9a79ab59737d671085c404d1e9520`. 현재 공개 업체 173곳과 기존 예약·문의 연결 75곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 오늘 재확인 기한이 된 미연결 3곳과 기존 예약 경로 2곳을 점검했다. 나머지 업체는 기존 다음 확인일을 유지했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 돈탐 - Dontam Thảo Điền (44 Nguyễn Cừ) | [후보 Instagram](https://www.instagram.com/dontamtaodien/)은 공개 열람 실패. 지역 업소록·방문 소개의 같은 지점·0784 667 000·예약 권유는 있지만 운영자가 직접 게시한 예약 접수 원문은 확보하지 못했다. 제3자 번호나 추정 Zalo·WhatsApp·Messenger를 연결하지 않고 보류, 2027-01-14 재확인. |
| RaRa Massage (21–23 Hưng Phước 2) | [호텔 공식 서비스 페이지](https://thestarhotel.com.vn/services/rara-massage-and-beauty/)·[별도 사이트 후보](https://rarabeauty.com.vn/)는 열람 실패. 소셜 복제 업소록에는 같은 주소·Booking 0763 535 350·카카오 ID가 있으나 운영자 원문으로 직접 대조하지 못했다. 광고·중개·호텔 객실 예약으로 대체하거나 ID에서 계정 URL을 만들지 않고 보류, 2027-01-14 재확인. |
| Red Bison Grill (56 Phó Đức Chính) | [소개 후보](https://redbisongrill.my.canva.site/)의 Reservation 0901162860과 [브랜드 Linktree](https://linktr.ee/redbisongrill)가 직접 연결한 [Canva 페이지](https://theironbanksaigon.my.canva.site/website-red-bison-grill-sai-gon-i-m)를 대조했다. 후자는 검색 도구 열람 실패였으나 일반 HTTP로 받은 공개 HTML에 Reservation 0996 655 188과 tel:0901162860이 여전히 함께 있다. [Facebook](https://www.facebook.com/redbisongrill)은 접근 제한으로 현행 번호를 확정하지 못했다. 기존 번호 충돌 보류를 유지하고 제3자 업소록의 다른 번호도 채택하지 않았다. 새 문제로 중복 알림하지 않으며 2027-01-14 재확인. |
| Phong Cua 2 (1067 Bình Quới) | [기존 지점 예약 URL](https://phongcua.com/Booking/Index/3)과 [공통 예약 양식](https://phongcua.com/Booking)의 같은 지점·이름·이메일·전화·날짜·시간·인원·지점 선택 항목이 유지된다. 일반 HTTP로 받은 지점 HTML에서도 예약 form과 요청 입력 항목을 확인했다. 사이트 구축 중 문구는 남아 있으며 스크립트 전체·실제 제출·잔여석·예약 확정은 미검증이다. 이를 끊어진 링크나 접수 성공으로 단정하지 않고 기존 연결·확인일 유지, 2027-01-07 재확인. |
| 엘 가우초 하이바쯩점 (74/1 Hai Bà Trưng) | [공식 지점 페이지](https://elgaucho.asia/vn/en/location/hai-ba-trung)의 같은 주소·Reserve Now가 유지된다. [기존 예약 진입 URL](https://elgaucho.asia/vn/en/location/hai-ba-trung?booking=true)은 검색 도구 열람 실패였으나 일반 HTTP 요청은 리디렉션 없이 200을 반환했다. 동적 양식·로그인/인증 이후 조건·실제 예약은 미검증이며 HTTP 성공만으로 접수 가능 전체를 확정하지 않았다. 기존 연결·확인일 유지, 2027-01-14 재확인. |

새로 검증된 경로 변경이나 새로 확정된 중요한 주소 불일치·끊어진 링크는 없다. 운영 코드·업체 데이터·기존 확인일은 유지하고 조사 결과·미확인 사유·다음 확인일만 기록했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제·이메일 발송을 하지 않았다. 이전에 보고한 보류·전체 CI 불일치를 신규 문제로 반복 알림하지 않는다.

검증: `booking-inquiries.test.cjs`·`booking-links.test.cjs`의 모바일/데스크톱 분기·URL·직접 연결·문의창·복사·뒤로가기·닫기·필터 보존과 Pages 빌드·diff 검사가 통과했다. 현재 main의 지문 기반 Pages 번들 출력을 기준으로 배포를 확인한다. 실제 브라우저/기기·외부 접수 성공이나 전체 CI 통과로 확대해 보고하지 않는다.

배포: 점검 기록 커밋 `c7ac65379086b0be38353bd39645b9a711e90e39`의 [Cloudflare Pages 검사](https://github.com/boston0415-design/viettrip-vietnam-map/runs/163710325412)가 성공했다. [해당 배포 미리보기](https://ad130ad5.viettrip-vietnam-map.pages.dev/)와 운영 주소의 빌드된 HTML·예약 JS·예약 코드를 포함하는 지문 기반 features 번들을 현재 검증 소스/Pages 빌드와 바이트 대조했다. 이 문서만 변경한 배포이며 기존 전체 CI 문제를 해결하거나 전체 CI를 다시 통과한 것으로 보고하지 않는다.

## 2026-12-30

기준 main: `4ae6beeffc850be28e86e44770ae127eaee5b459`. 공개 업체 173곳과 기존 예약·문의 연결 75곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 재확인 예정 미연결 9곳과 기존 경로 7곳을 점검했다. 전날 추가한 74 Bánh Mì와 다른 보류 업체는 기록된 다음 확인일을 유지했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 베테랑 (126B Hồng Bàng) | [브랜드 공식 사이트](https://veteranbbq.com/)의 나트랑 지점 주소는 유지되지만 현재 예약·소셜 안내는 Hoàn Kiếm 하노이용이다. 하노이 번호·예약을 나트랑에 연결하지 않고 보류, 2027-01-13 재확인. |
| EmoSpa (등록 Nam Kỳ Khởi Nghĩa) | [공식 지점 목록](https://www.emospa.vn/en/branches)은 CN2 · 193A/7 Nam Kỳ Khởi Nghĩa·예약 전화 0931 477 279를 유지한다. 등록 주소는 도로명만 있어 동일 지점을 확정하지 못했다. 기존 보류 유지, 2027-01-13 또는 등록 정보 변경 시 재확인. |
| 비엔동 마사지 (275A Phạm Ngũ Lão) | [운영사 스파·사우나 안내](https://haithanhgroup.com/dich-vu-spa-va-xong-hoi/)의 Massage Viễn Đông 지점·0818 08 33 88은 유지되나 일반 지점 연락처 외 사전 마사지 예약 접수 안내는 확인하지 못했다. 호텔 객실 양식·다른 지점 번호를 대신 연결하지 않고 보류, 2027-01-13 재확인. |
| Orchid Spa (160 Hoàng Hoa Thám), JD68 (09 Biệt Thự) | Orchid는 공개 지도·여행 소개에서 해당 지점을 확인했으나 [Facebook 후보](https://www.facebook.com/orchidspanhatrang)는 열람 실패. 제3자 160/161 주소·상이한 번호를 운영자 확정 이전 정보로 간주하지 않았다. JD68의 [기존 소개 후보](https://nightclub.com.vn/en/jd68-skybar-nt)는 여전히 지역 바 목록으로 이동하며 다른 자료도 제3자 소개·대행뿐이다. 두 곳 운영자 직접 예약 안내 미확인으로 보류, 2027-01-13 재확인. |
| Palms Bistro (50 Lê Thánh Tôn), Ichibanken (161 Nguyễn Thiện Thuật) | [Palms Facebook 후보](https://www.facebook.com/PalmsBistroNhaTrang/)·[기존 Ichibanken 지점 후보](https://ichibanken.com/pages/restaurant)는 열람 실패. 새로 확보한 [Ichibanken 본사 공식 지점 목록](https://www.bestmore.jp/en/tenpo)에 나트랑 등록 주소와 +84 79 546 7028은 있으나 TEL 표기 외 예약 접수 목적은 미확인. 다른 베트남/일본 지점·일반 전화만으로 연결하지 않고 두 곳 보류, 2027-01-13 재확인. |
| Dubai business Club (16 Mạc Thị Bưởi), BOSS Restaurant & KTV (27–29–31 Đường số 9A) | 지역 소개·광고·예약 대행·소셜 복제 자료 외 운영자 지정 직접 예약 경로를 검증하지 못했다. BOSS의 제3자 자료에 운영 여부·번호가 엇갈려 현재 영업 중단으로 단정하지 않았다. 일반 노래방 예약과 구분되지 않는 패키지·대행 상담은 추가하지 않고 두 곳 보류, 동일 후보 반복을 줄이기 위해 2027-01-30 또는 운영자 공식 안내 확보 시 재검토. |
| 꽌부이 Original (19 Ngô Văn Năm) | [공식 지점 예약 양식](https://quan-bui.com/original/)의 같은 지점·이름·이메일·전화·날짜·시간·인원 입력과 직원 확정 안내가 유지된다. 페이지에 포함된 성공/오류 메시지는 실제 제출 결과가 아니며 신청·접수·잔여석은 시험하지 않았다. 기존 연결·확인일 유지, 2027-01-30 재확인. |
| 더 데크 사이공 | [공식 사이트](https://www.thedecksaigon.com/)의 Reservation은 [기존 TableCheck](https://www.tablecheck.com/en/the-deck-saigon/reserve/landing)로 연결되며 상호·인원·날짜·시간 선택·예약 정책이 유지된다. 좌석 요청 가능 여부나 실제 예약 확정은 확인하지 않고 기존 연결·확인일 유지, 2027-01-30 재확인. |
| Tam Quan CN7 (355 Lê Văn Lương), Phở Việt Nam (14 Phạm Hồng Thái) | [Tam Quan 공식 사이트](https://www.bunquayphuquoc.com.vn/)의 CN7 주소·038 985 6780·브랜드 Facebook 링크와 [Phở Việt Nam 공식 지점 안내](https://phovietnam.vn/mach-ban-quan-pho-dem-giua-trung-tam-quan-1)의 주소·028 3820 1237·[기존 Zalo 목적지](https://zalo.me/0943635050)가 유지된다. Zalo 도착 화면은 열람 실패이며 계정 내부·전화 접수는 미검증. 두 곳 기존 연결·확인일 유지, 2027-01-30 재확인. |
| Nha Khoa Blossom (119–121 Võ Văn Tần) | [공식 연락 페이지](https://nhakhoablossom.vn/ve-blossom/thong-tin-lien-he/)의 직접 열람은 실패했으나 검색 보존 공식 본문은 같은 주소·028 2210 3280·상담 안내를 유지한다. 본문의 잘린 별도 번호로 교체하지 않았고 소셜 목적지·실제 상담 접수 전체는 재검증하지 않았다. 기존 연결·확인일 유지, 2027-01-06 재확인. |
| Steak Love The Villa (290 Điện Biên Phủ) | [공식 지점 연락 안내](https://steaklove.vn/pages/lien-he)의 같은 지점·0944 565 557이 기존 번호와 일치한다. 공통 대표번호·다른 지점 번호로 바꾸지 않고 기존 연결·확인일 유지, 2027-01-30 재확인. |
| Vinpearl Landmark 81, Autograph Collection | [Marriott 공식 지점](https://www.marriott.com/en-us/hotels/sgnak-vinpearl-landmark-81-autograph-collection/overview/)의 720A Điện Biên Phủ·호텔명·숙박 날짜/객실/인원 조회가 유지된다. 특정 날짜 객실·요금·조건·결제는 확인하지 않았으며 운영 주체가 특정되지 않은 별도 Landmark 건물 등록에는 이 경로를 적용하지 않았다. 기존 연결·확인일 유지, 2027-01-30 재확인. |

운영 지도에 반영할 새로 검증된 경로 변경이나 새로 확정된 중요한 주소 불일치·끊어진 링크는 없다. 운영 코드·업체 데이터·기존 확인일은 유지하고 새 공식 후보·미확인 사유·다음 확인일만 기록했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제·이메일 발송을 하지 않았다. 이전에 보고한 주소 보류·전체 CI 불일치를 신규 문제로 반복 알림하지 않는다.

검증: `booking-inquiries.test.cjs`·`booking-links.test.cjs`의 모바일/데스크톱 분기·URL·직접 연결·문의창·복사·뒤로가기·닫기·필터 보존 및 Pages 빌드·diff 검사가 통과했다. 실제 브라우저/기기·외부 접수 성공이나 전체 CI 통과로 확대해 보고하지 않는다. 이 기록 배포의 공개 결과는 해당 커밋의 Cloudflare Pages 검사에 남긴다.

## 2026-12-29

기준 main: `bba4fd38af17c06d9bb0ca621afc75f3cd6a9ee8`. 공개 업체 173곳과 기존 연결 74곳의 id/name/category/address를 대조했다. 신규 등록 1곳을 우선 조사했으며 기존 연결 지점 불일치·그 밖의 미조사 업체는 없었다. 재확인 예정 미연결 7곳과 기존 경로 7곳도 점검했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 74 - Bánh Mì, Cafe & Tea / `9d2807f0-6dc9-43ea-b76b-1061e61e3769` | **공식 주문 문의 추가.** 등록 74/7 Hai Bà Trưng와 [운영사 브랜드 안내](https://hthousevn.com/brands/)의 Hoa Túc Co., Ltd 소유·운영 관계를 대조했다. 해당 페이지가 직접 연결한 [운영사 소개 PDF](https://hthousevn.com/wp-content/uploads/2025/11/HTH_PRESENTATION-11.2025_DRAFT.pdf)는 검색 도구 열람 실패했으나 일반 HTTP로 받은 PDF 텍스트의 74 브랜드 구역에서 같은 주소·028 3825 1676·FB 74banhmicafe를 확인했다. [현재 운영사 주문 페이지](https://hthousevn.com/delivery-catering/)의 74 전용 ORDER NOW도 [동일 Facebook](https://www.facebook.com/74banhmicafe)으로 연결되며 공통 전화가 유지된다. 이 Facebook과 운영사 공통 전화만 예약 문의로 추가했다. 지점·수량·날짜·시간·수령 방법을 명시하고 좌석 예약은 별도 확인하도록 안내한다. Facebook 내부는 접근 제한이므로 실제 메시지·접수 성공은 미확인. 추정 Messenger·Zalo·다른 브랜드 주문 양식은 제외. 2027-01-12 재확인. |
| Dong Pho Restaurant (57 Hồ Xuân Hương), Onsi Spa (등록 08 Nguyễn Thiện Thuật) | [Dong Pho 공식 연락 페이지](https://www.dongphorest.vn/contact-1)는 주소·일반 전화·이메일만 유지하며 예약 접수 목적은 미확인. [Onsi 공식 사이트](https://onsispa.com/)는 여전히 6/30 Nguyễn Thiện Thuật라 등록 08과의 기존 차이가 해소되지 않았다. 같은 상호의 번호만으로 연결하지 않고 두 곳 보류, 2027-01-12 또는 등록 정보 변경 시 재확인. 기존 주소 문제를 신규로 반복 알림하지 않는다. |
| 꽌 94 (94 Đinh Tiên Hoàng), 1군 맛찬들 (6–8 Tôn Thất Tùng) | Quán 94의 제3자 지점 목록에서 나온 [Facebook 후보](https://www.facebook.com/367043186698682)는 열람 실패. 84번지 동명 업소와 구별할 운영자 예약 원문은 미확인. 맛찬들 [Facebook 후보](https://www.facebook.com/Matchandeulbbq.hcm)·[사이트 후보](https://matchandeulbbq.com)는 열람 실패이며 목록마다 다른 번호로 교체하지 않았다. 두 곳 보류, 2027-01-12 재확인. |
| Pearl 93 KTV, 넘버원 KTV | Pearl은 제3자 업소록·예약 대행·소셜 복제 자료 외 운영자 지정 직접 채널을 대조하지 못했다. 넘버원도 등록 104 Ký Con을 언급한 광고·중개 안내는 있으나 운영 주체·일반 노래방 예약 서비스 범위를 확정하지 못했다. 해당 패키지·대행 상담을 연결하지 않고 두 곳 보류, 동일 후보 반복을 줄이기 위해 2027-01-29 또는 운영자 공식 안내 확보 시 재검토. |
| 서울 불고기 (34 Trần Quang Khải) | [사이트 후보](https://seoulbulgoginhatrang.lovable.app/)의 같은 주소·Reservations 전화는 유지되지만 운영자가 지정한 사이트인지 확인하지 못했다. 연결된 [Instagram](https://www.instagram.com/seoulbulgogi_nhatrang)·[Facebook 공유 목적지](https://www.facebook.com/share/1B8zjeQPsx/)도 열람 실패. 사이트 존재만으로 공식 경로를 추가하지 않고 보류, 2027-01-12 재확인. |
| NJ184 (184 Trần Hưng Đạo) | [기존 연락 페이지](https://nj184barbershop.com/lien-he)는 열람 실패. 검색에 보존된 [공식 홈페이지](https://nj184barbershop.com/)에는 같은 주소·0708 999 184 Đặt lịch가 유지되나 두 달 전 검색 본문으로 현재 접수·소셜 전체를 재검증한 것으로 보지 않았다. 별도 일반 대표번호로 바꾸지 않고 기존 연결·확인일 유지, 2027-01-05 재확인. |
| Haidilao Crescent Mall | [쇼핑몰 공식 지점](https://www.crescentmall.com.vn/tenants/haidilao)은 같은 업소·6층을 유지한다. [기존 예약 화면](https://haidilaohotpot.vn/en/dat-ban)은 로딩 텍스트만 반환해 동적 지점 선택·날짜·시간·조건 전체는 미검증. 일반 지점 연락처나 대행 예약으로 대체하지 않고 기존 연결·확인일 유지, 2027-01-05 재확인. |
| 삼원정 Mỹ Đình | [공식 홈페이지](https://samwonjung.vn/home)의 Booking → My Dinh는 기존 [inline 지점](https://inline.app/booking/samwonjung/mydinh)으로 연결되고 [공식 연락 안내](https://samwonjung.vn/contact)의 Lot 08-TT4·한국어/VN·EN 전화는 유지된다. inline 본문은 비어 전체 양식·날짜별 잔여석은 재검증하지 못했다. 기존 연결·확인일 유지, 2027-01-12 재확인. |
| 갈비로만 (20 Trần Văn Lai), Cua Nghị Nguyễn 2 (150A Lý Thái Tổ) | [갈비로만 기존 Facebook](https://www.facebook.com/galbiroman20tt4tvl/)·[Cua Nghị Nguyễn 기존 Facebook](https://www.facebook.com/p/Cua-Ngh%E1%BB%8B-Nguy%E1%BB%85n-100075508165326/)은 공개 열람 실패. 현행 접수 안내는 미확인이며 기존 연결·확인일 유지, 2027-01-12 재확인. |
| Phở Thìn Mỹ Đình | [운영사 공식 안내](https://phothinhanoi.vn/gioi-thieu)의 CT9 Mỹ Đình 1층·024 3200 6379가 기존 연결과 일치한다. 계정 내부·실제 전화 접수는 재검증하지 않았으며 기존 연결·확인일 유지, 2027-01-29 재확인. |
| THREE TABOM SPA | [공식 사이트](https://www.threetabomspa.com/eng)의 The Garden Shopping Mall G+1층·+84 38 430 8587·Book Now가 연결한 [기존 Facebook](https://web.facebook.com/threetabomspa)은 동일하다. 도착 화면은 열람 실패로 대화 가능 여부는 미확인. 기존 연결·확인일 유지, 2027-01-29 재확인. |

반영 후 직접 예약 33곳·문의 42곳(합계 75곳), 교통 예약 7곳. 기존 예약 경로·업체 데이터·회원 등록/후기·혜택 기능은 변경하지 않았다. 새로 확정된 중요한 주소 불일치·끊어진 링크는 없었다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제·이메일 발송을 하지 않았다.

검증: 신규 지점의 정확한 id/name/category/address·공식 URL·문의/확정 구분과 기존 경로를 `booking-inquiries.test.cjs`·`booking-links.test.cjs`로 검사했다. 모바일/데스크톱 UI·지점 불일치 차단·현재 데이터 재검증·복사·뒤로가기·닫기·필터 보존 및 Pages 빌드·diff 검사가 통과했다. 실제 브라우저/기기·Facebook 내부·접수 성공이나 전체 CI 통과로 확대해 보고하지 않는다. 이 변경 배포의 공개 결과는 해당 커밋의 Cloudflare Pages 검사에 남긴다.

배포: 변경 커밋 `76e635186ca9ce6b4513fe245fa09fee50bc7848`의 Cloudflare Pages와 `production-assets` 검사가 성공했다. 운영 HTML·버전 갱신된 예약 JS 및 해당 배포 미리보기의 예약 JS를 검증 소스와 바이트 대조했다.

조치 필요: [전체 CI](https://github.com/boston0415-design/viettrip-vietnam-map/actions/runs/52423315879/job/162164497638)는 실패했다. 기존 12월 21일 기록의 업체 목록 문자열·공항 경로 개수 실패 외에 `route-place-search.test.cjs:8`의 검색어 변환 기대 불일치를 이번에 추가 확인했다. 기대값은 `sunrise cityview`, 실제는 `Sunrise CityView Nguyen Huu Tho Ho Chi Minh`이며 로컬에서도 재현된다. 해당 검색 코드·검사는 기준 main에서 변경하지 않았으므로 이번 예약 경로 추가가 원인이라고 단정하거나 실제 검색 서비스 장애로 확대하지 않는다. 예약 로컬 검사는 통과했지만 CI의 기존 검사 묶음은 건너뛰었으므로 전체 통과로 보고하지 않는다. 검색 검사·구현 정합성 조정은 이번 범위 밖이라 수정하지 않고 채팅으로 문제만 알린다.

## 2026-12-28

기준 main: `dc18adf664731e9219b064f87e8ec4ef33158f63`. 공개 업체 172곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 재확인 예정 미연결 7곳과 기존 업체 경로 9곳·교통 지점 5곳을 점검했다. 전날 조사한 럭키샷 등은 기록된 다음 확인일을 유지했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| Wonton Noodles 44 (44 Lê Quốc Hưng), Cơm 48 (Vĩnh Hội) | Wonton [Facebook 후보](https://www.facebook.com/100043686416337)는 열람 실패이며 업소록의 구형·현행 번호를 운영자 예약 안내로 대조하지 못했다. Cơm 48도 공개 지도·지역 식당 소개·배달 자료 외 직접 예약 목적지는 미확인. 두 곳 보류, 2027-01-11 재확인. |
| 풍투이 (4 Đường Số 2, Hiệp Bình) | 검색 자료는 제휴·중개 상담이며 운영자 지정 직접 채널과 일반 마사지 예약 서비스 범위를 확인하지 못했다. 해당 패키지 경로는 추가하지 않고 기존 보류 유지, 동일 후보 반복을 줄이기 위해 2027-01-28 또는 운영자 공식 안내 확보 시 재검토. |
| Sen Trắng Spa (72 Trần Đình Xu) | [Facebook 후보](https://www.facebook.com/profile.php?id=61558113301151)는 열람 실패. 새로 찾은 [Vio 서비스 목록](https://vioapp.io/vi-vn/shop/sen-trang-spa-wellness-81Vzj41N/services)·[소개](https://vioapp.io/vi-vn/shop/sen-trang-spa-wellness-81Vzj41N/about)에 같은 주소·마사지/헤드스파와 예약 버튼은 있으나 운영자가 지정한 계정·예약 플랫폼인지 교차 검증하지 못했다. 제3자 글의 다른 스파 사이트·번호를 연결하지 않고 보류, 2027-01-11 재확인. |
| 마루카메 우동 (215 Lý Tự Trọng) | [운영사 지점 목록](https://lotusgroup.com.vn/dia-chi/)의 검색 보존 본문에는 같은 주소가 남아 있으나 후속 열람은 요청 검증 화면이었다. 운영자 직접 예약·주문 문의 목적은 미확인. 접근 제한을 우회하거나 본사 채용 번호를 사용하지 않고 보류, 2027-01-11 재확인. |
| Pizza 4P’s Le Thanh Ton | [공식 지점](https://pizza4ps.com/vn/location/931/)의 8/15 Lê Thánh Tôn과 등록 Vincom Building 주소의 기존 불일치가 유지된다. 예약 사이트가 있다는 이유로 다른 지점·브랜드 공통 경로를 붙이지 않고 보류 유지, 2027-01-11 또는 등록 정보 변경 시 재확인. 기존 문제를 신규로 반복 알림하지 않는다. |
| 콩카페 The Manor | [공식 지점](https://congcaphe.com/store-detail/ha-noi/307/cong-caphe-the-mannor)의 B011–B012·+84 911 866 509가 유지된다. 일반 연락처·고객 경험 의견 수렴 안내만으로 사전 예약·주문 접수 목적을 확정하지 않고 보류, 2027-01-11 재확인. |
| 로이스치과 (155 Phạm Thái Bường) | [기존 상담 출처](https://roycedental-vn.com/Onlineconsultation)·[홈페이지](https://roycedental-vn.com/)는 열람 실패했고 이번 검색에서도 현행 상담 원문을 확보하지 못했다. 접속 실패만으로 기존 번호 폐기를 단정하거나 제3자 번호로 대체하지 않았다. 기존 연결·확인일 유지, 2027-01-04 재확인. |
| FUME (74/7 Hai Bà Trưng), Hum Signature (34 Võ Văn Tần) | [FUME 공식 프로필](https://beacons.ai/dinewithfume)의 BOOK YOUR TABLE은 같은 TableCheck 업소의 experiences 화면으로 연결된다. [기존 message 진입점](https://www.tablecheck.com/en/dinewithfume/reserve/message)도 같은 상호·재개 화면을 반환하므로 끊어진 링크로 단정하지 않았다. [Hum 공식 사이트](https://hum-dining.vn/en/)의 Signature 예약도 같은 [TableCheck 업소](https://www.tablecheck.com/en/hum-signature/reserve/message)이며 기존 베트남어 진입점 상호도 유지된다. 전체 지점·날짜·인원·조건 입력은 재검증하지 못해 두 곳 기존 연결·확인일 유지, 2027-01-11 재확인. |
| Shan Dimsum (57–59 Phù Đổng Thiên Vương) | [기존 Facebook](https://www.facebook.com/p/SHAN-DIMSUM-61555667754674/)은 공개 열람 실패. 현행 예약 안내는 미확인이며 제3자 번호로 대체하지 않고 기존 연결·확인일 유지, 2027-01-11 재확인. |
| 렉스 호텔 | [기존 공식 직접 예약 화면](https://www.rexhotelsaigon.com/discover-benefits-of-direct-booking/)의 Book Now·체크인/체크아웃 입력이 유지된다. 실제 객실·요금·접수 성공은 확인하지 않았으며 기존 연결·확인일 유지, 2027-01-28 재확인. |
| The View Rooftop Bar, SH Garden Thảo Điền | [The View 공식 안내](https://ducvuonghotel.com/en/restaurant-2/)의 예약 전화 +84 944 795 522와 [SH Garden 공식 안내](https://shgarden.com.vn/vi/)의 26 Ngô Quang Huy·지점 예약 전화 0965 596 266이 기존 경로와 같다. 다른 지점·호텔 객실 예약으로 바꾸지 않았다. 소셜 내부·실제 접수는 재검증하지 않았으며 기존 연결·확인일 유지, 2027-01-28 재확인. |
| 카라벨 사이공, 파크 하얏트 사이공 | [Caravelle 공식 연락 안내](https://www.caravellehotel.com/contact-us/)의 19–23 Lam Son Square·+84 28 3823 4999·객실 예약 이메일과 [Hyatt 공식 지점](https://www.hyatt.com/park-hyatt/en-US/saiph-park-hyatt-saigon)의 2 Lam Son Square·+84 28 3824 1234가 유지된다. Caravelle 식당·스파 예약 번호를 객실 문의로 섞지 않고 기존 대표전화·확인일 유지, 2027-01-28 재확인. |
| 바익당 선착장 · 사이공 워터버스 | [공식 선착장](https://saigonwaterbus.com/ben-tau-bach-dang)의 10B Tôn Đức Thắng과 [온라인 예매 안내](https://saigonwaterbus.com/dat-ve-truc-tuyen)가 유지된다. 출발 전 일정 확인·변경/환불 제한 안내는 있으나 동적 잔여석·결제는 검사하지 않았다. 기존 연결·확인일 유지, 2027-01-28 재확인. |
| 시티투어 버스 · 호치민 2곳 / 하노이 2곳 | [호치민 공식 상품](https://hopon-hopoff.vn/tour/1-round-ho-chi-minh-city-panoramic-bus-tour/)의 낮 중앙우체국·야간 92–96 Nguyễn Huệ, [하노이 공식 상품](https://hopon-hopoff.vn/tour/1-round-hanoi-panoramic-bus-tour/)의 호안끼엠·오페라하우스 집결 안내가 유지된다. 하노이 Meeting point는 금요일 19:30 이후 오페라하우스로 안내하므로 날짜별 집결 장소 확인 문구를 보존한다. 페이지 내 운행시간 표기는 일관되지 않아 특정 시간표를 지도에 새로 복사하지 않았으며 상품·예매 안내만 점검했다. 실제 날짜 선택·잔여석·결제는 미검증. 네 곳 기존 연결·확인일 유지, 2027-01-11 재확인. |

운영 지도에 반영할 새로 검증된 경로 변경이나 새로 확정된 중요한 주소 불일치·끊어진 링크는 없다. 운영 코드·업체 데이터·기존 확인일은 유지하고 후보·미확인 사유·다음 확인일만 기록했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제·이메일 발송을 하지 않았다.

검증: `booking-inquiries.test.cjs`와 `booking-links.test.cjs`의 모바일/데스크톱 분기, URL·직접 연결·문의창·복사·뒤로가기·닫기·필터 보존 검사 및 Pages 빌드·diff 검사가 통과했다. 전체 CI나 실제 브라우저/기기 검증 통과로 확대해 보고하지 않는다. 이 기록 배포의 공개 결과는 해당 커밋의 Cloudflare Pages 검사에 남긴다.

## 2026-12-27

기준 main: `7bfa0de4b70dee01af51c3faccc93a418f24404a`. 공개 업체 172곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록 1곳을 우선 조사했으며 기존 연결의 지점 불일치·그 밖의 미조사 업체는 없었다. 재확인 예정 미연결 9곳과 기존 경로 4곳도 점검했다. 데이터베이스는 읽기만 했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| Lucky Shot - Golf Entertainment Center - 럭키샷 / `3594adbb-4a79-429c-b126-b9455caa0d21` | 신규 등록 주소 1417 Nguyễn Văn Linh. [제3자 지점 목록](https://restaurantguru.com/Lucky-Shot-Ho-Chi-Minh-City)이 제시한 [사이트 후보](https://70a478feae90.godaddysites.com/)는 검색 도구 열람 실패했으나 일반 HTTP 공개 HTML에서 럭키샷 상호·같은 주소·0852 254 529를 확인했다. 내용은 골프 장비·쇼핑·일반 연락 양식으로 예약 접수 목적과 현행 운영자 지정 여부를 확정하지 못했다. [소개 자료](https://www.scribd.com/document/777164517/Lucky-Shot-Introduce)·업소록 번호나 광고 제휴 카카오를 예약 경로로 추가하지 않고 미확인 보류, 2027-01-10 재확인. |
| 기름진 멜로 (48 Hưng Phước 2), 쇼부 푸미흥 (49 Phạm Văn Nghị) | [기름진 멜로 지역 소개](https://vnkorlife.com/sorashop/shop/DdGXowfTfnPlkkSeZjR490PRMWJ2__food)는 업소록에서 미리 마련한 상점이며 사진·메뉴 등록 문의를 포함해 식당 예약 직접 접수 목적을 대조하지 못했다. 쇼부도 지역 업소 목록 외 운영자 예약 원문을 확인하지 못했다. 두 곳 보류, 2027-01-10 재확인. |
| 전봇대 식당 (CT4), 클럽 하우스 (112-TT3 Trần Văn Lai) | 전봇대 [Facebook 후보](https://www.facebook.com/profile.php?id=61555590120381)는 열람 실패, 지역 목록 번호는 직접 예약 근거로 삼지 않았다. Clubhouse의 같은 주소 [배달 소개](https://www.order.capichiapp.com/en/ha-noi/phuong-tu-liem/restaurant/Clubhousepizzachiken)는 좌석 예약 근거가 아니며 [VGD 연락 안내](https://vgd.com.vn/lien-he/)는 골프이므로 등록 식당에 연결하지 않았다. 두 곳 보류, 2027-01-10 재확인. |
| Every Half Vinhomes Central Park (208 Nguyễn Hữu Cảnh) | [공식 Store 22](https://www.everyhalf.vn/store)의 주소·0838 999 020은 유지되나 사전 좌석 예약·주문 접수 목적은 확인하지 못했다. 일반 지점 번호만으로 추가하지 않고 보류, 2027-01-10 재확인. |
| 산수갑산 (214 Phạm Thái Bường), Bun Moc Thanh Mai (14 Trương Định) | 산수갑산은 지역 목록·중개 상담 위주이며 운영자 지정 직접 예약 채널은 미확인. Bun Moc [Facebook 후보](https://www.facebook.com/629717840416280)는 열람 실패이고 제3자 배달·예약 권고 표기를 식당 공식 안내로 간주하지 않았다. 두 곳 보류, 2027-01-10 재확인. |
| BORNGA Lý Tự Trọng (45 Lý Tự Trọng) | [공식 지점 목록](https://www.bornga.kr/location/)의 주소·090-131-7335는 유지되지만 [지점 Facebook](https://www.facebook.com/borngaltt/)은 접근 제한이다. 번호의 존재만으로 현행 예약 접수 목적을 확정하지 않고 보류, 2027-01-10 재확인. |
| 닥터펫 (23 Nguyễn Văn Linh) | [등록 병원 Facebook](https://www.facebook.com/BenhvienDr.Pet/)은 접근 제한이며 [별도 Doctor Pet 사이트](https://doctorpet.vn/)는 114 Lê Văn Lương이다. 등록 병원과 운영 관계·이전 여부는 여전히 미확인으로 기존 불일치 보류를 유지한다. 별도 사이트 양식은 연결하지 않고 2027-01-10 또는 등록 정보 변경 시 재확인. 기존 문제를 신규로 반복 알림하지 않는다. |
| Bánh Mì Huynh Hoa (26 Lê Thị Riêng) | [공식 연락 페이지](https://banhmihuynhhoa.vn/lien-he/)와 [개인정보 안내](https://banhmihuynhhoa.vn/chinh-sach-bao-mat/) 직접 열람은 실패했으나 검색 보존 공식 본문에 같은 지점·기존 033 8044 646 주문 Hotline이 유지된다. 함께 표기된 대표번호로 임의 교체하거나 전체 접수 가능으로 단정하지 않았다. 기존 연결·확인일 유지, 2027-01-10 재확인. |
| Mayonaka Sushi (175 Đề Thám) | [공식 예약 안내](https://mayonakasushi.com/en/sushi/)의 주소·예약 전화 +84 76 7447999와 직접 연결한 [Messenger](https://m.me/215286331667084)·[WhatsApp](https://wa.me/84767447999)은 기존 경로와 같다. 도착 채팅 화면은 열람 실패. 같은 페이지의 QUICK RESERVATION 이름·전화·이메일·날짜·시간·인원 입력도 확인했으나 실제 렌더링·양식 동작·접수 성공은 미검증으로 별도 직접 예약 경로는 추가하지 않았다. 기존 문의 연결·확인일 유지, 양식 후보는 2027-01-03 재확인. |
| Yuugatei Mutsumian (15/7 Lê Thánh Tôn) | [공식 지점 목록](https://yuugatei.vn/en/he-thong-nha-hang-yuugatei-en/)과 [공식 예약 화면](https://yuugatei.vn/en/dat-ban-yuugatei-en/)의 HCM Cơ Sở 1 · 같은 주소, 이름·전화·지점·날짜·시간·인원 항목이 유지된다. 15/1 다른 지점은 제외하며 제출·잔여석·확정 여부는 확인하지 않았다. 기존 연결·확인일 유지, 2027-01-27 재확인. |
| 꽌웃웃 (168 Võ Văn Kiệt) | [기존 예약 화면](https://www.quanutut.com/book)은 공개 텍스트에 앱 틀만 반환한다. 일반 HTTP HTML의 Book a table 설명과 해당 페이지가 제공하는 공개 스크립트를 점검했다. 실제 렌더링·동적 잔여석·접수는 재검증하지 않았으며 기존 연결·확인일 유지, 2027-01-10 재확인. |

운영 지도에 반영할 새로 검증된 경로 변경이나 새로 확정된 중요한 주소 불일치·끊어진 링크는 없다. 운영 코드·업체 데이터·기존 확인일은 유지하고 신규 조사 이력·보류 사유·다음 확인일만 기록했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제·이메일 발송을 하지 않았다.

검증: `booking-inquiries.test.cjs`와 `booking-links.test.cjs`의 모바일/데스크톱 분기, URL·직접 연결·문의창·복사·뒤로가기·닫기·필터 보존 검사 및 Pages 빌드·diff 검사가 통과했다. 전체 CI나 실제 브라우저/기기 검증 통과로 확대해 보고하지 않는다. 이 기록 배포의 공개 결과는 해당 커밋의 Cloudflare Pages 검사에 남긴다.

## 2026-12-26

기준 main: `46decef8d3adfa742ba579eab621cb05c573ba5b`. 공개 업체 171곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 재확인 예정인 미연결 14곳과 기존 업체 경로 8곳·교통 예매 1곳을 점검했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| Uraetei (545 Trần Hưng Đạo) | [공식 사이트](https://www.uraetei-yakiniku.com.vn/)는 요청 검증 화면이며 [공식 Facebook](https://www.facebook.com/uraeteiBBQJapan)은 열람 실패. 제3자 목록의 543–545–547 주소·공통 번호만으로 현행 운영자 예약 안내를 확정하지 않고 보류, 2027-01-09 재확인. 접근 제한을 우회하지 않았다. |
| 더 챔버 (21 Nguyễn Như Uyên) | 검색 결과는 광고·대행 상담·지역 소개 위주로 운영자의 직접 예약 안내와 서비스 범위를 대조하지 못했다. 패키지·대행 상담 경로를 추가하지 않고 보류, 동일 후보 반복을 줄이기 위해 2027-01-26 또는 운영자 공식 안내 확보 시 재검토. |
| Gardenia (CT5 Trần Văn Lai) | 지역 식당 목록·[Capichi 배달 소개](https://www.order.capichiapp.com/en/ha-noi/my-dinh-1/restaurant/capichistorecd17f2)만으로 운영자 지정 좌석 예약 채널을 확인하지 못했다. 배달 주문을 예약으로 바꾸지 않고 보류, 2027-01-09 재확인. |
| 이가철판 (Đình Thôn), 가마솥 (10A CT4), 새우공장 (kios 11B2 CT4), 남매식당 (10B, 107 CT5) | 이가는 제3자 목록의 일반 번호·예약 태그, [가마솥 지역 목록](https://www.kfoodup.com/ko/restaurant/gamasot-restaurant-tu-liem)·[남매 배달 소개](https://www.order.capichiapp.com/ja/ha-noi/phuong-tu-liem/restaurant/capichistoreb36de4)는 지점 소개뿐이며 운영자 직접 예약 안내는 검증하지 못했다. 새우공장은 등록 지점과 공식 채널을 함께 확인할 출처가 없고 한국 동명 업체는 제외했다. 네 곳 보류, 2027-01-09 재확인. |
| 꾹각꽌 (10 Đặng Tất), Tib (187 Ter Hai Bà Trưng) | [꾹각꽌 공식 길 안내](https://cucgachquan.com/vi/an-bua-com-nha/duong-den-cuc-gach-quan.html)의 주소는 같지만 전화는 구형 표기이며 [Chọn bàn](https://cucgachquan.com/vi/mam-com-gia-dinh-viet-nam/chon-ban.html)은 좌석 소개다. 번호를 임의 변환하지 않았다. [Tib 공식 연락 페이지](https://www.tib-huerestaurant.com.vn/lien-he/)는 열람 실패. 현행 예약 접수 목적을 확인하지 못해 두 곳 보류, 2027-01-09 재확인. |
| 행님아 푸미흥·빈홈점, 보배반점 (S36 Sky Garden 1), 바다마트, Quán 79 (44 Đề Thám) | 지점별 지역 목록·배달·방문 자료의 전화는 운영자 원문으로 대조하지 못했다. [보배반점 공식 해외 목록](https://bobaebanjum.co.kr/store/foreign_find.php)에 등록 지점 예약 연락처가 없으며 본사 가맹 문의는 제외했다. 제3자가 공식 계정으로 소개한 [Quán 79 Facebook 후보](https://www.facebook.com/quan79quanangiadinh/)도 열람 실패. 다섯 곳 보류, 2027-01-09 재확인. |
| 포한푹 (19 Ngô Gia Tự) | [기존 공식 Facebook](https://www.facebook.com/phohanhphuc/)과 [웹사이트 후보](https://phohanhphuc.com/)는 열람 실패. 제3자 번호를 공식 변경으로 채택하거나 접속 실패를 채널 폐기로 단정하지 않았다. 기존 연결·확인일 유지, 2027-01-09 재확인. |
| MZ Club (56 Bùi Thị Xuân) | [기존 예약·연락 화면](https://mzentertainment.vn/lien-he)은 검색 도구 열람 실패. 일반 HTTP 공개 HTML에서는 같은 주소와 예약 이름·전화·인원·날짜·시간·확정 연락 요청 항목을 확인했다. 초기 제출 버튼은 비활성 상태여서 전체 동작·실제 접수는 미확인. 제출하지 않고 기존 연결·확인일 유지, 2027-01-09 재확인. |
| 사이공 프린세스 | [공식 달력](https://www.saigonprincess.com.vn/calendar)은 날짜·잔여석이 동적 템플릿이며 [공식 연락 안내](https://www.saigonprincess.com.vn/contact)는 05 Nguyễn Tất Thành 승선 장소와 예약 연락 안내를 유지한다. 실제 예약 가능 날짜·확정 여부는 미확인. 기존 연결·확인일 유지, 2027-01-09 재확인. |
| Another Bake Shop (25/27 Nguyễn Bỉnh Khiêm), 오니스시 하노이 (21 Ngõ 39 Đình Thôn) | Another의 [기존 Facebook](https://www.facebook.com/another.sgbakeshop/)·[Instagram](https://www.instagram.com/another.bakeshop/)과 Onisushi의 [기존 Facebook](https://www.facebook.com/onisushihanoi/)·[카카오 오픈채팅](https://open.kakao.com/o/gxpspU3b)은 공개 열람 실패. 현행 접수 여부는 미확인이며 기존 연결·확인일 유지, 2027-01-09 재확인. |
| 골든로터스 힐링 월드 (16A Street No. 10) | [공식 지점 안내](https://goldenlotus.world/en/branches)의 주소·028 3823 9000과 직접 연결한 [Zalo](https://zalo.me/2553481319661089451)·[Messenger](https://m.me/JjimJilBangQ3)가 기존 경로와 같다. Zalo 도착 상호는 Golden Lotus Q2 Membership이나 대화 본문은 비어 있고 Messenger는 열람 실패. 실제 접수·확정은 미확인. 기존 연결·확인일 유지, 2027-01-26 재확인. |
| 아일라스파 사이공, East West Brewing – Sai Gon | [Ayla 공식 사이트](https://aylaspa.com/)는 Central Saigon · 141–143 Lê Thị Riêng과 +84 888 545 767을 유지하며 채용·하노이 번호는 제외했다. [East West 공식 탭룸](https://eastwestbrewing.vn/taproom/ho-chi-minh)의 Book a table은 [기존 Facebook](https://www.facebook.com/eastwestbrewing.saigon/)으로 연결되나 Facebook 내부는 열람 실패. 두 곳 기존 연결·확인일 유지, 2027-01-26 재확인. |
| 사이공역 | [베트남철도 공식 사이트](https://vr.com.vn/)의 온라인 예매 목적지는 계속 [dsvn.vn](https://dsvn.vn/)이다. 공개 본문의 오래된 이용 안내를 현행 요금·환불 조건으로 간주하지 않았고 동적 열차 검색·구매는 수행하지 않았다. 기존 연결·확인일 유지, 2027-01-26 재확인. |

운영 지도에 반영할 새로 검증된 경로 변경이나 새로 확정된 중요한 주소 불일치·끊어진 링크는 없다. 운영 코드·업체 데이터·기존 확인일은 유지하고 조사 결과·미확인 사유·다음 확인일만 기록했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제·이메일 발송을 하지 않았다.

검증: `booking-inquiries.test.cjs`와 `booking-links.test.cjs`의 모바일/데스크톱 분기, URL·직접 연결·문의창·복사·뒤로가기·닫기·필터 보존 검사 및 Pages 빌드·diff 검사가 통과했다. 전체 CI나 실제 브라우저/기기 검증 통과로 확대해 보고하지 않는다. 이 기록 배포의 공개 결과는 해당 커밋의 Cloudflare Pages 검사에 남긴다.

## 2026-12-25

기준 main: `c5afb5a2260a41ea9c36a86514178694c5d133c7`. 공개 업체 171곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 재확인 예정인 미연결 1곳, 기존 2지점의 카카오 후보와 기존 직접 예약 3곳을 점검했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| Miyakoyaお好み焼き本舗 みやこ屋 (등록 8/6 Lê Thánh Tôn) | [공식 지점 안내](https://sple.jp/miyakoya/info.html)는 여전히 8/11 LE THANH TON이며 공개 지도·제3자 이전 소개는 8/6을 표시한다. [Instagram](https://www.instagram.com/miyakoya.hiramatsu.92/)·[Facebook](https://www.facebook.com/Miyakoya-Ho-Chi-Minh-1547373408841100/)은 열람 실패. 운영자 원문으로 두 주소의 현행 관계를 확정하지 못해 기존 주소 불일치 보류 유지, 2027-01-08 또는 등록 정보 변경 시 재확인. 제3자 전화로 연결하거나 주소를 임의 수정하지 않았다. |
| 벱메인 1·2 (136/9 Lê Thánh Tôn, 165/50 Nguyễn Thái Bình) | [공식 예약 안내](https://bep.mein.vn/)의 지점별 Messenger 목적지와 공통 예약 전화 +84 28 2211 1119가 유지된다. [연락 안내](https://bep.mein.vn/contact/)의 두 지점 주소도 일치한다. 2호점 일반 Dining 번호로 공통 예약 번호를 대체하지 않았다. Messenger 내부는 열람 실패. [공식 카카오 경유 주소](https://bep.mein.vn/kakao)는 이번 열람 실패, [기존 채널 후보](https://pf.kakao.com/_IxjTyG)는 읽을 수 있는 본문이 없어 실제 예약 문의 안내는 미확인. 카카오 추가는 보류, 2027-01-08 재확인. 기존 연결·확인일과 2027-01-11 정기 재확인 일정은 유지한다. |
| Wink Saigon Centre (75 Nguyễn Bỉnh Khiêm) | [Wink 공식 지점](https://wink-hotels.com/hotel/wink-hotel-saigon-centre/)의 호텔·숙박일 선택과 [기존 Hyatt 지점](https://www.hyatt.com/unscripted-by-hyatt/en-US/vn100-wink-saigon-centre)의 상호·주소·예약 연락 안내를 확인했다. 공개 본문만으로 Hyatt 동적 예약 위젯·날짜별 객실·취소 조건 전체는 재검증하지 못했다. 기존 연결·확인일 유지, 2027-01-08 재확인. |
| 강남비비큐 (50 Phan Khiêm Ích) | [기존 공식 사이트](https://gangnambbqhouse.com/)의 지점 주소·테이블 예약 날짜/인원/시간 입력과 직원 확인 후 연락·요청만으로 확정되지 않는다는 안내가 유지된다. 기존 직접 예약을 보존하며 양식 제출·확정 여부는 확인하지 않았다. 기존 연결·확인일 유지, 2027-01-25 재확인. |
| 떤하이번 (152 Nguyễn Trãi) | [공식 예약 양식](https://tanhaivan.com/dat-ban-tan-hai-van)의 이름·인원·날짜·시간·전화·이메일·지점 선택과 152–154 Nguyễn Trãi 지점 안내가 유지된다. 다른 지점 번호를 섞거나 실제 접수 성공으로 단정하지 않고 기존 연결·확인일 유지, 2027-01-25 재확인. |

운영 지도에 반영할 새로운 예약 목적지 변경이나 새로 확정된 중요한 주소 불일치·끊어진 링크는 없다. 기존 미야코야 불일치를 반복 알림하지 않는다. 운영 코드·업체 데이터·기존 확인일은 유지하고 조사 결과·미확인 사유·다음 확인일만 기록했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제·이메일 발송을 하지 않았다. 실제 브라우저/기기 검증 완료라고 보고하지 않는다.

검증: `booking-inquiries.test.cjs`와 `booking-links.test.cjs`의 모바일/데스크톱 분기, URL·직접 연결·문의창·복사·뒤로가기·닫기·필터 보존 검사 및 Pages 빌드·diff 검사가 통과했다. 전체 CI나 실제 브라우저 검증 통과로 확대해 보고하지 않는다. 이 기록 배포의 공개 결과는 해당 커밋의 Cloudflare Pages 검사에 남긴다.

## 2026-12-24

기준 main: `ff9b68ee9efdea7f8651ecb44adb7160f8639bd3`. 공개 업체 171곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 미연결 업체의 보류 사유·다음 확인일을 검토했으며 오늘 기한이 된 미연결 업체는 없어 기존 일정을 유지했다. 재확인 예정인 기존 예약 경로 1곳을 점검했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| Phong Cua 2 (1067 Bình Quới) | [공식 홈페이지](https://phongcua.com/)의 ĐẶT BÀN이 연결하는 [공통 예약 양식](https://phongcua.com/Booking)은 이름·이메일·전화·날짜·시간·인원과 Phong Cua 2 · 1067 Bình Quới 지점 선택을 유지한다. [기존 지점 URL](https://phongcua.com/Booking/Index/3)의 검색 도구 본문에는 같은 지점·로딩·사이트 구축 중 문구가 있다. 직접 HTTP 요청은 20초 후 일부만 수신한 채 시간 초과했으나 받은 HTML에는 해당 지점·예약 form·이름/이메일/전화/날짜/시간/인원/요청 입력·지점 선택 항목이 있었다. 스크립트 로딩·입력 동작 전체는 재검증하지 못했다. 양식의 존재를 실제 접수 성공으로 보거나 로딩 문구·일회성 시간 초과를 끊어진 링크로 단정하지 않았다. 제출·잔여석·예약 확정 여부는 확인하지 않았으며 기존 연결·확인일 유지, 2026-12-31 재확인. |

새로 검증된 경로 변경이나 새로 확정된 중요한 주소 불일치·끊어진 링크는 없다. 운영 코드·업체 데이터·기존 확인일은 유지하고 점검 기록만 추가했다. 다른 지점 번호·추정 Zalo를 연결하지 않았다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제·이메일 발송을 하지 않았다. 실제 브라우저/기기 검증 완료라고 보고하지 않는다.

검증: `booking-inquiries.test.cjs`와 `booking-links.test.cjs`의 모바일/데스크톱 분기, URL·직접 연결·문의창·복사·뒤로가기·닫기·필터 보존 검사 및 Pages 빌드·diff 검사가 통과했다. 전체 CI나 실제 브라우저 검증 통과로 확대해 보고하지 않는다. 이 기록 배포의 공개 결과는 해당 커밋의 Cloudflare Pages 검사에 남긴다.

## 2026-12-23

기준 main: `93a343c55ebff9a34bd58bd83eea0817d175f39f`. 공개 업체 171곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 미연결 업체의 미확인 사유·다음 확인일을 검토했으며 오늘 재확인 기한이 된 미연결 업체는 없어 기존 일정을 유지했다. 재확인 예정인 기존 문의 경로 1곳을 점검했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| The Log Restaurant (GEM Center 루프톱, 8 Nguyễn Bỉnh Khiêm) | [공식 예약 안내](https://thelog.com.vn/home/reservations)와 [공식 홈페이지](https://thelog.com.vn/)의 주소·예약 전화 097 500 22 88이 기존 `tel:+84975002288`과 일치한다. 예약 메뉴도 같은 공식 안내로 연결된다. 운영자가 연결한 [GEM Center Facebook](https://www.facebook.com/pages/GEM-Center/1493957517501687)은 로그인·접근 제한으로 이 식당 예약 문의를 받는지 확인하지 못해 추가하지 않았다. 기존 전화 문의·확인일 유지, 2027-01-23 재확인. 통화·잔여석·예약 확정 여부는 확인하지 않았다. |

새로 검증된 예약 경로 변경이나 새로 발견한 중요한 주소 불일치·끊어진 링크는 없다. 운영 코드·업체 데이터·기존 확인일은 유지하고 점검 이력만 추가했다. 기존 보류 업체를 다른 상호·제3자 번호로 대체하지 않았다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제·이메일 발송을 하지 않았다. 실제 브라우저/기기 검증 완료라고 보고하지 않는다.

검증: `booking-inquiries.test.cjs`와 `booking-links.test.cjs`의 모바일/데스크톱 분기, URL·단일 채널 바로 연결·다중 채널 문의창·복사·뒤로가기·닫기·필터 보존 검사 및 Pages 빌드·diff 검사가 통과했다. 전체 CI나 실제 브라우저 검증 통과로 확대해 보고하지 않는다. 이 기록 배포의 공개 결과는 해당 커밋의 Cloudflare Pages 검사에 남긴다.

## 2026-12-22

기준 main: `99d60dbb17930c984a1a304d20050a2128274e68`. 공개 업체 171곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 오늘 재확인 예정인 미연결 2곳과 기존 경로 4곳을 점검했다. 앞서 조사한 반쎄오 46A 등은 기록된 다음 확인일을 유지했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 부뚜막 타오디엔 (22 Đường Số 10) | [DOYA 공식 연락처](https://doya.vn/lien-he/)는 같은 주소를 여전히 Thảo Điền 지점으로 안내한다. 부뚜막의 공개 지도·지역 소개는 남아 있지만 양 상호의 운영 관계·동시 입점·이전 여부는 운영자 원문으로 확인하지 못했다. 기존 충돌 보류를 유지하고 DOYA 번호나 제3자가 표시한 WhatsApp·Zalo를 연결하지 않았다. 2027-01-05 또는 등록 정보 변경 시 재확인. |
| 진순대& 진설렁탕 (17/9 Lê Thánh Tôn) | [브랜드 Facebook](https://www.facebook.com/nhahangjinsundae/)은 공개 열람 실패. 지도 목록은 Jinhan Gukbap으로 표시되고 제3자 목록의 번호도 서로 달라 기존 운영 주체 불일치를 해소하지 못했다. [PATO 소개](https://pato.com.vn/products/jin-sundae-17-9-le-thanh-ton)의 일반 예약 템플릿·재고 소진 표기를 운영자 직접 예약 근거로 삼지 않았다. 기존 보류 유지, 2027-01-05 재확인. |
| NJ184 (184 Trần Hưng Đạo) | [기존 공식 연락 페이지](https://nj184barbershop.com/lien-he)는 직접 열람 실패. 검색에 보존된 [공식 홈페이지](https://nj184barbershop.com/)는 동일 주소·0708 999 184를 Đặt lịch로 유지하나 오래된 검색 본문이므로 현재 접수·소셜 채널 전체를 재검증한 것으로 보지 않았다. 일반 대표번호로 바꾸거나 끊어진 링크로 단정하지 않고 기존 연결·확인일 유지, 2026-12-29 재확인. |
| Haidilao Crescent Mall (6층) | [쇼핑몰 공식 지점 안내](https://www.crescentmall.com.vn/tenants/haidilao)는 해당 지점·6층을 유지한다. [기존 예약 화면](https://haidilaohotpot.vn/en/dat-ban)은 공개 본문에 로딩 표시만 반환해 지점 선택·시간·예약 조건 전체는 재검증하지 못했다. 제3자 예약이나 일반 지점 전화로 대체하지 않고 기존 연결·확인일 유지, 2026-12-29 재확인. |
| 드마리스 푸미흥 | [공식 지점](https://www.dmaris.vn/dmaris-phu-my-hung)의 Lotte Mart 3층·469 Nguyễn Hữu Thọ와 ĐẶT BÀN이 연결하는 [Zalo 목적지](https://zalo.me/dmarisbuffet)가 유지된다. 도착 상호는 DMaris이나 대화 본문은 비어 실제 접수·확정 여부는 미확인. 기존 채널·확인일 유지, 2027-01-22 재확인. |
| 경복궁 (52 Hai Bà Trưng) | [공식 사이트](https://kbgung.com/)의 지점 주소·028 66 827 249는 기존 연결과 같다. [기존 Facebook](https://www.facebook.com/kyungbokgung/)은 로그인·접근 제한으로 현행 예약 안내 본문은 미확인. 기존 채널·확인일 유지, 2027-01-05 재확인. |

새로 검증된 경로 변경이나 새로 확정된 중요한 주소 불일치·끊어진 링크는 없다. 기존에 기록한 상호·주소 충돌을 반복 알림하지 않는다. 운영 코드·업체 데이터·기존 확인일은 유지하고 이 점검 기록만 추가했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제·이메일 발송을 하지 않았다. 실제 브라우저/기기 검증 완료라고 보고하지 않는다.

검증: `booking-inquiries.test.cjs`와 `booking-links.test.cjs`의 모바일/데스크톱 분기, 안전한 URL·단일 채널 바로 연결·다중 채널 문의창·복사·뒤로가기·닫기·필터 보존 검사 및 Pages 빌드·diff 검사가 통과했다. 기존 전체 CI 실패를 해결하거나 전체 회귀 검사 통과로 보고하지 않는다. 이번 기록 배포의 공개 결과는 해당 커밋의 Cloudflare Pages 검사에 남긴다.

## 2026-12-21

기준 main: `d43b7a1574a4089488aa25dc0636f1466d536b43`. 공개 업체 171곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 재확인 예정인 미연결 7곳과 기존 경로 4곳을 점검했다. 앞서 조사한 반쎄오 46A는 2027-01-02 재확인 일정을 유지했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 배베식당 (182 Dương Đình Nghệ) | [지역 업체 목록](https://www.ekoreatown.net/home/b/korearestaurant/3127)과 공개 지도 목록은 등록 주소·일반 연락처를 안내하지만 운영자가 직접 게시한 예약 접수 목적은 검증하지 못했다. 같은 주소의 다른 상호나 제3자 번호로 대체하지 않고 보류, 2027-01-04 재확인. |
| 하나이발관 (108 Thăng Long), 112 Thăng Long (파티) | 하나는 여행·중개 상담과 일반 업체 목록, 파티는 [여행 소개](https://vvg-vietnam.com/city/hochiminh/partybar)의 사전 예약 권고를 확인했다. 운영자가 지정한 직접 예약 채널은 미확인이며 다른 하나 지점·공통 대행 상담을 연결하지 않고 두 곳 보류, 2027-01-04 재확인. |
| 고향이발관 본점 (16–18 Hậu Giang) | [기존 사이트 후보](https://quehuongbarbershop.vercel.app/)는 여전히 읽을 수 있는 공개 본문이 없다. 제3자 소개의 예약 문의 표기만으로 운영자의 사이트 지정·해당 지점 접수 방법을 확정하지 않고 보류, 2027-01-04 재확인. |
| 배트맨이발소 (41 Hưng Gia 2), MANONG (40 Hưng Gia 4), 헤어소울 (R2-32 Lý Long Tường) | 배트맨은 중개·영상 소개의 서로 다른 예약 후보가 있으나 운영자 원문으로 대조하지 못했다. [MANONG 업체 목록](https://hcm.beautihost.com/search/?id=107290&txt=manong-hair-salon---academy)·헤어소울 지역 목록도 일반 전화 안내뿐이다. 제3자 번호·영상 링크·추정 Zalo를 추가하지 않고 세 곳 보류, 2027-01-04 재확인. |
| PAPI Saigon (123 Lê Lợi), CINÉ Saigon (148 Cống Quỳnh) | [PAPI Instagram](https://www.instagram.com/papi.sgn/)·[Facebook](https://www.facebook.com/p/PAPI-61584855027300/)와 [CINÉ Instagram](https://www.instagram.com/cine.sgn/)의 공개 원문 열람은 실패했다. 제3자 행사 예약 안내를 업소 공식 경로로 대체하지 않았다. 현행 접수 여부 전체는 미확인이며 기존 연결·확인일 유지, 2027-01-04 재확인. |
| Kim spa (F11 Đường 3A), XLIII Specialty Coffee (178A Pasteur) | [Kim 공식 사이트](https://kimmassagequan7.com/)의 지점 주소·Book us 이름/전화/날짜·시간·요청 입력 항목과 [XLIII 공식 지점](https://xliiicoffee.com/en/location/xliii-coffee-hcmc/)의 주소·인원/날짜/시간/지점 선택 예약 양식이 유지된다. 제출·잔여 시간·확정 여부는 확인하지 않았으며 기존 연결·확인일 유지, 2027-01-21 재확인. |

새로 검증된 예약 경로 변경이나 새로 확정된 중요한 주소 불일치·끊어진 링크는 없었다. 운영 코드·업체 데이터는 유지했다. 최신 main의 단일 문의 채널 바로 연결 동작과 기존 문의 검사(모든 항목에 대화상자를 기대)가 달라 첫 검사가 실패해, 검사만 현재 동작에 맞췄다. 단일 채널의 정확한 URL·전화/새 창 구분·상태 보존을 확인하고 기존 문의 API의 복사·뒤로가기·닫기 검사는 유지한다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제·이메일 발송을 하지 않았다. 실제 브라우저 검사를 수행한 것으로 보고하지 않는다.

검증: 수정 후 `booking-inquiries.test.cjs`와 `booking-links.test.cjs`의 모바일/데스크톱 분기, 단일 채널 URL·다중 채널 문의창·복사·뒤로가기·필터 보존 검사 및 Pages 빌드·diff 검사를 통과했다. 실제 브라우저/기기 검증은 수행하지 않았다.

배포: 점검·검사 수정 커밋 `e5e9f0642ec43374efd9b20969c49197b11c2dae`의 Cloudflare Pages 배포와 `production-assets` 검사는 성공했다. 배포 미리보기의 예약 JS 및 운영 HTML/예약 JS를 소스와 바이트 대조했다. 기록 커밋 `3e8bd5bc6370114eb8e0c7a005b89d02d7fe268a`의 Cloudflare 배포도 성공했다.

조치 필요: [GitHub 전체 회귀 검사](https://github.com/boston0415-design/viettrip-vietnam-map/actions/runs/50710755922/job/156480452272)는 실패했다. `venue-list-v4.test.cjs:11`의 `businessStage('full')` 문자열 기대 불일치(로컬에서도 재현)와 `test-map-ux.cjs:79`의 호치민 공항 경로 개수 기대 2/실제 5가 원인이다. 이번 변경에 해당 운영 코드·두 검사 파일은 포함되지 않았으며 예약 로컬 검사 실패나 Cloudflare 배포 실패로 단정하지 않는다. CI의 기존 검사 묶음은 앞선 실패로 건너뛰어졌으므로 전체 통과로 보고하지 않는다. 업체 목록·교통 UX는 이번 예약 유지관리 범위 밖이라 수정하지 않고 채팅으로만 문제를 알린다.

## 2026-12-20

기준 main: `631b4f3950f07ec2e71da03e6184f999cb265206`. 공개 업체 171곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 재확인 예정인 미연결 7곳과 기존 예약 경로 1곳을 점검했다. 전날 조사한 반쎄오 46A는 기록된 2027-01-02 재확인 일정을 유지했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 삼원숯불불고기전문점 (49 Hưng Gia 3), 퍼 푸 브엉 (120 Nguyễn Thái Bình) | 삼원은 지역 목록 외에 운영자 직접 예약 안내를 검증하지 못했다. 퍼 푸 브엉은 식당 소개·이용·배달 목록 위주이며 제3자 배달 페이지의 주문 기능을 업소 공식 예약으로 간주하지 않았다. 하노이 삼원정·다른 퍼 푸 브엉 지점의 경로를 연결하지 않고 두 곳 보류, 2027-01-03 재확인. |
| 분팃느엉 끼에우 바오 (139 Đề Thám), 한솔식당 (114 Thăng Long) | [끼에우 바오 Facebook 후보](https://www.facebook.com/BunthitnuongKieuBao/)·[한솔 Facebook 후보](https://www.facebook.com/hansol114a/)는 로그인·접근 제한 화면이다. 지점 운영자 원문의 예약·주문 접수 목적을 확인하지 못해 보류, 2027-01-03 재확인. |
| THE 조선 (11 Phan Khiêm Ích), 금강 식당 (915/9 Lê Thị Kỉnh) | 지역 목록·중개 홍보 안내만으로 운영자가 직접 지정한 예약 채널을 확정하지 못했다. [금강 사이트 후보](https://xn--939az0bf4xe1r85i.com/)의 직접 열람은 실패했고 검색 보존 본문 주소도 등록 도로명과 달라 동일 지점·운영 주체 확인이 필요하다. 후보 단계의 차이를 확정된 이전으로 보고하거나 업체 정보를 바꾸지 않았다. 서비스 범위도 일반 식사 예약과 구분되지 않아 대행 상담·패키지 채널을 추가하지 않고 두 곳 보류, 2027-01-03 또는 운영자 원문 확보 시 재검토. |
| D7 spa (77 Lê Văn Thiêm) | 제3자 스파·후기 목록의 일반 전화 외에 운영자가 공개한 예약 목적의 채널은 확인하지 못했다. 해당 목록도 번호 미검증을 표시하므로 추정 Zalo나 전화 문의를 추가하지 않고 보류, 2027-01-03 재확인. |
| Luxury Anna Spa (172/8A Bạch Đằng) | [공식 한국어 예약 문의 화면](https://annaspa.com.vn/ko_KR/contactus)의 주소·이름·전화·이메일·시간·서비스 입력 항목이 기존 연결과 일치한다. 제출·실제 예약 가능 시간·확정 여부는 확인하지 않았으며 기존 연결·확인일 유지, 2027-01-20 재확인. |

새로 검증된 예약 경로 변경이나 새로 확정된 중요한 주소 불일치·끊어진 링크는 없었다. 운영 코드·업체 데이터는 유지하고 조사 결과·미확인 사유·다음 확인일만 기록했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제·이메일 발송을 하지 않았다. 실제 브라우저 검사를 수행한 것으로 보고하지 않는다.

## 2026-12-19

기준 main: `fe7fe1a42bddac13d30d7331b4901c1daa366274`. 공개 업체 171곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 새 등록 반쎄오 46A 1곳을 우선 조사했으며 기존 연결의 지점 불일치는 없었다. 재확인 예정인 미연결 3곳의 보류 사유와 기존 예매 경로 1곳도 검토했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| Bánh Xèo 46A (반쎄오 46A) / `cd9231ac-4d47-4789-b3a2-06e4feade38b` | 신규 등록 주소는 46A Đinh Công Tráng. [Michelin 식당 안내](https://guide.michelin.com/us/en/ho-chi-minh/ho-chi-minh_2978179/restaurant/banh-xeo-46a)는 식당 직접 예약·028 3824 1110을 안내하나 운영자 원문은 아니다. 제3자 목록이 제시한 [Facebook 후보](https://www.facebook.com/banhxeo46adinhcongtrang/)는 열람 실패, [별도 소개 후보](https://www.bwhouse.vn/banhxeo46a)는 요청 검증 화면으로 운영 주체·예약 접수 목적을 확인하지 못했다. 일반 목록 번호만으로 연결하지 않고 미확인 보류, 2027-01-02 재확인. Michelin의 46 표기와 다수 목록의 46A 차이만으로 다른 지점·이전이라고 단정하지 않았다. |
| 맛찬들 7군 (49 Cao Triều Phát) | [브랜드 사이트](https://matchandeul.vn/)의 예약 안내는 4 Trường Sơn 탄빈 지점용이며 [7군 Facebook 후보](https://www.facebook.com/matchandeulQ7/)는 접근 제한이다. 다른 지점 양식·공통 추정 번호를 추가하지 않고 보류, 2027-01-02 재확인. |
| 괭이부리마을 (48 Cao Triều Phát) | 지역 목록·이용 후기에서 등록 지점은 확인되지만 운영자가 직접 게시한 현행 예약 채널은 검증하지 못했다. 54 Trần Não·한국 동명 업소 경로로 대체하지 않고 보류, 2027-01-02 재확인. |
| 오딧세이 KTV (13 Yersin) | 기존 기록의 운영자 지정 근거 부족·중개 가능성 및 일반 노래방 예약과 구분되지 않는 서비스 범위 사유가 해소되지 않았다. 해당 패키지·상담 경로를 재탐색하거나 추가하지 않고 기존 보류 유지. 동일 후보 반복을 줄이기 위해 2027-01-19 또는 운영자 공식 안내가 확보될 때 재검토. |
| 담센 워터파크 (3 Hòa Bình) | [기존 공식 예매 진입점](https://booking.damsenwaterpark.com.vn/)과 [운영자가 연결한 상품 목록](https://booking.damsenwaterpark.com.vn/tickets/)에서 같은 운영사·주소, 티켓 종류·수량 선택 및 구매 후 15일 유효·1회 사용·환불/변경 불가·화요일 휴무 안내를 확인했다. 수량 선택·주문·결제·발급은 하지 않고 기존 연결·확인일 유지, 2027-01-19 재확인. |

이번에는 운영자 원문으로 새로 검증된 예약 경로 변경이나 새로 확정된 중요한 주소 불일치·끊어진 링크가 없었다. 운영 코드·업체 데이터는 유지하고 신규 조사 이력·보류 사유·다음 확인일만 기록했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제·이메일 발송을 하지 않았다. 실제 브라우저 검사를 수행한 것으로 보고하지 않는다.

## 2026-12-18

기준 main: `8df1779953c33d33e4b5ccaaf7dcfa96d47b0df1`. 공개 업체 170곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 재확인 예정인 미연결 2곳과 기존 경로 3곳을 점검했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| Weeknd Saigon (66 Huỳnh Thúc Kháng) | [후보 A](https://weekndsaigon.com/en/book)는 이번에 0905 806 591을 표시하며 [후보 B](https://weekndclubsaigon.com.vn/en/dat-ban)는 0907 434 139를 유지한다. [기존 공식 Facebook 후보](https://www.facebook.com/weeknd.sgn/)는 로그인·접근 제한 화면으로 운영자가 지정한 사이트·현행 예약 번호를 확정하지 못했다. 후보 사이트의 번호 변화를 업소 공식 변경으로 간주하거나 임의 번호·Zalo를 연결하지 않고 기존 보류 유지, 2027-01-01 재확인. |
| 퍼 레 쌀국수 2호점 (303–305 Võ Văn Tần) | [브랜드 공식 연락 안내](https://phole.vn/lien-he)의 지점 주소와 0908 130 100은 유지되나 예약 접수 목적은 미확인. 같은 페이지가 지정한 [Facebook](https://www.facebook.com/pholechinhgoc)은 접근 제한 화면이다. 일반 연락 양식·지점 번호만으로 예약 경로를 추가하지 않고 보류, 2027-01-01 재확인. |
| 골든로터스 스파 & 마사지 클럽 (15 Thái Văn Lung) | [기존 공식 예약 사이트](https://saigonwellness.vn/)의 온라인 24시간 전 신청·당일 전화 028 3822 1515·주말 신청 월요일 확정 정책이 유지된다. 공개 본문에는 동적 예약 템플릿이 남아 서비스·날짜·시간 선택 전체를 재검증하지 못했다. 예약 중단으로 단정하거나 다른 지점 경로로 교체하지 않고 기존 연결·확인일 유지, 2027-01-01 재확인. |
| Gành Hào Seafood Restaurant (03 Trần Phú) | [공식 예약·연락 안내](https://ganhhao.com.vn/ganhhao/lien-he/)의 1호점 주소·공통 예약 핫라인 1900 3332와 운영자 게시 [1호점 Zalo](https://zalo.me/641762361488430095)가 기존 연결과 같다. 가짜 Facebook·선입금 경고도 유지된다. Zalo 도착 상호는 Gành Hào 1이나 본문은 비어 내부 대화 가능 여부는 미확인. 국내용 핫라인을 국제번호로 변환하지 않고 기존 연결·확인일 유지, 2027-01-18 재확인. |
| 137 마사지 (147–149 Hàm Nghi) | [공식 예약 화면](https://quynhnhu137.com/dat-lich)의 1군 지점 주소와 이름·전화·날짜·시간·서비스·수량 선택 항목이 유지된다. 다른 지점 번호와 혼합하지 않고 기존 연결·확인일 유지, 2027-01-18 재확인. 양식 제출·잔여 시간·실제 확정 여부는 확인하지 않았다. |

새로 검증된 경로 변경이나 새로 확정된 중요한 주소 불일치·끊어진 링크는 없었다. 운영 코드·업체 데이터는 유지하고 점검 결과·미확인 사유·다음 확인일만 기록했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제·이메일 발송을 하지 않았다. 실제 브라우저 검사를 수행한 것으로 보고하지 않는다.

## 2026-12-17

기준 main: `e6f4f0f4befa76032690c9283ed1815ffdc62ca0`. 공개 업체 170곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 오늘 재확인 예정인 미연결 3곳과 기존 경로 2곳을 점검했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 돈탐 - Dontam Thảo Điền (44 Nguyễn Cừ) | [후보 Instagram](https://www.instagram.com/dontamtaodien/)은 열람 실패. 지역 식당 목록·이용자의 예약 권유 외에 운영자 원문 예약 안내를 확인하지 못했다. 제3자 번호나 번호에서 추측한 메신저를 추가하지 않고 보류, 2026-12-31 재확인. |
| RaRa Massage (21–23 Hưng Phước 2) | [호텔 공식 서비스 페이지](https://thestarhotel.com.vn/services/rara-massage-and-beauty/)·[별도 사이트 후보](https://rarabeauty.com.vn/)는 공개 열람 실패. 제3자 체험기·중개 예약·공통 광고 카카오 ID를 운영자 직접 채널로 채택하지 않았다. 호텔 객실 예약으로 대체하지 않고 보류, 2026-12-31 재확인. |
| Red Bison Grill (56 Phó Đức Chính) | [소개 후보](https://redbisongrill.my.canva.site/)는 Reservation 0901162860을 유지한다. 그러나 [브랜드 Linktree](https://linktr.ee/redbisongrill)가 연결한 [Canva 페이지](https://theironbanksaigon.my.canva.site/website-red-bison-grill-sai-gon-i-m)의 공개 HTML에는 여전히 Reservation 0996 655 188과 tel:0901162860이 함께 남아 있다. [Facebook](https://www.facebook.com/redbisongrill)은 열람 실패. 기존 번호 충돌을 해소하지 못해 임의 번호를 선택하거나 새 문제로 중복 보고하지 않고 보류, 2026-12-31 재확인. |
| Cơm Niêu Sài Gòn (59 Hồ Xuân Hương) | [공식 예약 화면](https://comnieusaigon.com/dat-ban-com-nieu-sai-gon)의 지점 주소와 이름·전화·이메일·인원·날짜·시간·지점 선택 항목이 유지된다. 다른 지점과 구분하고 실제 제출·잔여석·확정 여부는 확인하지 않았다. 기존 연결·확인일 유지, 2027-01-17 재확인. |
| 엘 가우초 하이바쯩점 (74/1 Hai Bà Trưng) | [공식 지점 페이지](https://elgaucho.asia/vn/en/location/hai-ba-trung)의 지점 주소와 Reserve Now가 유지된다. 기존 `?booking=true` URL은 검색 도구 열람 실패였으나 일반 HTTP 요청으로 200을 확인했다. 동적 예약 양식·로그인 이후 조건은 재검증하지 못했으며 연결 실패로 단정하지 않았다. 기존 연결·확인일 유지, 2026-12-31 재확인. |

새로 검증된 경로 변경이나 새로 확정된 주소 불일치·끊어진 링크는 없었다. 운영 코드·업체 데이터는 유지하고 조사 결과·미확인 사유·다음 확인일만 기록했다. 최신 사용자 지시에 맞춰 유지관리 문서의 보고 규칙을 정상 완료는 운영 기록에만 남기고 조치가 필요한 문제만 채팅으로 알리도록 정정했다. 이메일은 발송하지 않는다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제를 하지 않았다.

## 2026-12-16

기준 main: `2e6e3bddd19a2269b4a204865978ef2f72b05c07`. 현재 공개 업체 170곳과 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 재확인 예정인 미연결 9곳과 기존 경로 3곳을 점검했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 베테랑 (126B Hồng Bàng) | [브랜드 공식 사이트](https://veteranbbq.com/)에 나트랑 주소는 유지되지만 전화·단체 예약 양식·소셜 안내는 여전히 하노이 Hoàn Kiếm용이다. 다른 지점 예약 경로를 연결하지 않고 보류, 2026-12-30 재확인. |
| EmoSpa | [공식 지점 목록](https://www.emospa.vn/en/branches)은 CN2를 193A/7 Nam Kỳ Khởi Nghĩa로 안내하지만 현재 등록 주소는 도로명뿐이다. 동일 지점 확정 근거가 부족한 기존 보류 유지, 2026-12-30 또는 등록 정보 변경 시 재확인. |
| 비엔동 마사지 (275A Phạm Ngũ Lão) | [운영사 스파·사우나 안내](https://haithanhgroup.com/dich-vu-spa-va-xong-hoi/)에서 해당 지점·0818 08 33 88은 유지된다. 일반 지점 연락처 외 마사지 예약 접수 목적은 미확인. 호텔 객실 예약을 대신 연결하지 않고 보류, 2026-12-30 재확인. |
| Orchid Spa (160 Hoàng Hoa Thám), JD68 (09 Biệt Thự) | Orchid는 제3자 목록·이용 후기만으로 운영자 직접 예약 경로를 검증하지 못했다. [JD68 소개 후보](https://nightclub.com.vn/en/jd68-skybar-nt)는 나트랑 바 목록으로 이동하며 검색에 보존된 본문도 공식 제휴가 아닌 대행 접수라고 명시한다. 제3자 번호·대행 Zalo를 추가하지 않고 두 곳 보류, 2026-12-30 재확인. |
| Palms Bistro (50 Lê Thánh Tôn), Ichibanken (161 Nguyễn Thiện Thuật) | [Palms Facebook 후보](https://www.facebook.com/PalmsBistroNhaTrang/)는 접근 제한 화면이며 [Ichibanken 지점 페이지](https://ichibanken.com/pages/restaurant)는 열람 실패. 다른 나라 동명 업소·제3자 전화·예약 가능 태그를 공식 경로로 채택하지 않았다. 두 곳 보류, 2026-12-30 재확인. |
| Dubai business Club (16 Mạc Thị Bưởi), BOSS Restaurant & KTV (27–29–31 Đường số 9A) | 지역 소개·중개·광고 목록 위주로 운영자 지정 예약 채널을 확인하지 못했다. BOSS의 제3자 목록이 별도 예약 도메인을 소개하더라도 업소가 지정한 공식 사이트라는 근거는 부족하다. 두 곳 보류, 2026-12-30 재확인. |
| 콴 부이 가든 | [공식 Garden 페이지](https://quan-bui.com/garden/)에 Garden (1) · 55 Ngô Quang Huy와 이름·전화·이메일·날짜·시간·인원·지점 선택 양식이 유지된다. 이전에 대조한 55A–55B 브랜드 안내와 등록 55A의 기존 연결을 유지하며 다른 Garden 지점을 섞지 않았다. 신청·잔여석·예약 확정은 확인하지 않았다. 기존 확인일 유지, 2027-01-16 재확인. |
| OM Nướng Trung Sơn | [기존 공식 예약 화면](https://booking.omnuong.vn/)의 OM 5 · 02-04-06 Đường 9A KDC Trung Sơn(로터리)와 지점·날짜·인원 검색 항목이 유지된다. 공개 본문의 날짜는 고정된 과거 표시이므로 실제 날짜별 예약 가능 여부는 단정하지 않았다. 기존 연결·확인일 유지, 2027-01-16 재확인. |
| 시크릿가든 158 Pasteur | [지점 예약 안내](https://secretgardensaigon.com/)에서 해당 주소·예약 전화 0909 904 621이 기존 연결과 일치한다. [기존 Facebook](https://www.facebook.com/secretgarden158pasteur/)은 접근 제한이라 내부 메시지 가능 여부는 미확인. 다른 지점 전화로 교체하지 않고 기존 연결·확인일 유지, 2027-01-16 재확인. |

새로 검증된 경로 변경이나 새로 확정된 주소 불일치·끊어진 링크는 없었다. 운영 코드·업체 데이터는 유지하고 조사 결과·미확인 사유·다음 확인일만 기록했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제를 하지 않았다. 이전 기록의 전체 CI 브라우저 설치 호환 문제는 별도 설정 변경 없이 남겨 두었으며 실제 브라우저 검사 완료라고 보고하지 않는다.

## 2026-12-15

기준 main: `155e632045076f7706317c2f46040cc60843dd00`. 공개 업체 170곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 재확인 예정인 미연결 7곳과 기존 경로 5곳을 점검했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| Dong Pho Restaurant (57 Hồ Xuân Hương), Onsi Spa | [Dong Pho 공식 연락 페이지](https://www.dongphorest.vn/contact-1)는 등록 주소·일반 전화·이메일을 유지하지만 운영자의 예약 접수 안내는 확인하지 못했다. [Onsi 공식 사이트](https://onsispa.com/)의 6/30 Nguyễn Thiện Thuật와 등록 08의 기존 주소 차이는 유지된다. 두 곳 보류, 2026-12-29 또는 등록 정보 변경 시 재확인. |
| 꽌 94 게요리 전문점 (94 Đinh Tiên Hoàng), 1군 맛찬들 (6–8 Tôn Thất Tùng) | Quán 94는 제3자 목록의 예약 가능·불가 표기가 엇갈리며 운영자 직접 안내는 미확인. 84번지 동명 업소는 제외했다. [맛찬들 Facebook 후보](https://www.facebook.com/Matchandeulbbq.hcm)·웹사이트는 열람 실패. 제3자 목록의 상이한 번호로 연결하지 않고 두 곳 보류, 2026-12-29 재확인. |
| Pearl 93 KTV, 넘버원 KTV, 서울 불고기 | KTV 두 곳은 중개·광고 목록 외에 등록 지점과 운영자 지정 예약 채널을 대조할 근거가 부족하다. [서울 불고기 사이트 후보](https://seoulbulgoginhatrang.lovable.app/)의 34 Trần Quang Khải·예약 전화는 유지되나 업소가 지정한 사이트인지 확인하지 못했고 연결된 Instagram은 열람 실패. 세 곳 보류, 2026-12-29 재확인. |
| NJ184 (184 Trần Hưng Đạo) | [공식 연락 페이지](https://nj184barbershop.com/lien-he)·홈페이지 직접 열람은 실패. 검색에 보존된 공식 본문은 동일 주소와 기존 0708 999 184를 Đặt lịch로 유지한다. 현재 사이트·외부 채널 전체는 재검증하지 못했으며 일반 번호로 교체하거나 접속 실패를 폐업·끊어진 링크로 단정하지 않았다. 기존 연결·확인일 유지, 2026-12-22 재확인. |
| 삼원정 (Mỹ Đình) | [공식 홈페이지](https://samwonjung.vn/home)의 Booking → My Dinh가 기존 [inline 지점](https://inline.app/booking/samwonjung/mydinh)으로 연결되고 [연락 안내](https://samwonjung.vn/contact)의 지점·한국어/VN·EN 전화가 유지된다. inline 공개 텍스트는 양식 본문을 반환하지 않아 날짜·인원·조건 전체는 재검증하지 못했다. 기존 연결·확인일 유지, 2026-12-29 재확인. |
| FOREMOST Bakery (CT6 Mỹ Đình Sông Đà) | [공식 연락·주문 안내](https://www.foremostbakery.com/lien-he/)에서 CT6 1층, 케이크 상담·주문 안내 및 기존 주문 전화 024 6689 9776을 대조했다. 같은 페이지의 운영자 게시 Zalo 목적지 `https://zalo.me/0964446362`를 원문 HTML에서도 확인해 주문 문의에 추가했다. 번호로 URL을 생성하지 않았다. 기존 전화·Facebook을 보존하고 공통 브랜드 채널에 CT6 지점·케이크·수량·수령일을 알리고 확정 답변을 확인하도록 안내했다. Zalo 내부 화면은 열람 실패하여 계정 내부·실제 대화/접수 가능 여부는 미확인. 기존 Facebook을 짧은 공유 URL로 교체하지 않았다. 2027-01-15 재확인. |
| 갈비로만 (20 Trần Văn Lai), Cua Nghị Nguyễn 2 (150A Lý Thái Tổ) | [갈비로만 공식 Facebook](https://www.facebook.com/galbiroman20tt4tvl/)과 [Cua Nghị Nguyễn 공식 Facebook](https://www.facebook.com/p/Cua-Ngh%E1%BB%8B-Nguy%E1%BB%85n-100075508165326/)은 공개 열람 실패. 운영자의 현행 예약 안내를 재검증하지 못해 기존 연결·확인일 유지, 2026-12-29 재확인. |

새로 검증한 FOREMOST 주문 문의 채널만 추가하고 나머지 운영 기능·업체 데이터는 보존했다. 새로 확정된 주소 불일치·끊어진 링크는 없다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제를 하지 않았다.

검증: 로컬 `booking-inquiries.test.cjs`(모바일/데스크톱 분기, 새 Zalo 링크·문의 화면 유지·뒤로가기 포함), `booking-links.test.cjs`, Pages 빌드·diff 검사는 통과했다. 커밋 `9ac0fdd9bd317a616017feab0a50914e1469a063`의 Cloudflare 배포와 운영 HTML/예약 JS 바이트 대조, production-assets 검사는 성공했다. 다만 [GitHub 전체 테스트](https://github.com/boston0415-design/viettrip-vietnam-map/actions/runs/49437007386/job/152176477836)는 ubuntu-26.04 실행기에서 기존 Playwright 1.55.0이 Chromium을 지원하지 않아 브라우저 설치 단계에서 실패했고 전체 회귀 검사는 실행되지 않았다. 예약 테스트 실패로 단정하지 않으며 전체 CI 통과·실제 브라우저 검증 완료라고 보고하지 않는다. 이번 예약 경로 변경 범위 밖인 CI 실행기·의존성 설정은 수정하지 않았다.

## 2026-12-14

기준 main: `bbf7223c306f78d5972c420804a7ed27b8999eef`. 공개 업체 170곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 재확인 예정인 미연결 7곳과 기존 경로 4곳을 점검했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| Wonton Noodles 44 (44 Lê Quốc Hưng), Cơm 48 (Vĩnh Hội) | Wonton의 [Facebook 후보](https://www.facebook.com/100043686416337)는 공개 열람 실패. Cơm 48은 지역 식당·배달·이용 후기만 확인됐으며 운영자가 직접 공개한 예약·주문 안내를 대조하지 못했다. 제3자 번호나 다른 주소의 동명 식당을 연결하지 않고 두 곳 보류, 2026-12-28 재확인. |
| 풍투이 (4 Đường Số 2, Hiệp Bình), Sen Trắng Spa (72 Trần Đình Xu) | 풍투이는 제3자 중개·소개 자료만 확인됐고 운영자가 지정한 예약 채널·서비스 범위는 미확인. Sen Trắng의 [Facebook 후보](https://www.facebook.com/profile.php?id=61558113301151)는 열람 실패이며 사업자 번호·소개 글은 예약 근거가 아니다. 두 곳 보류, 2026-12-28 재확인. |
| 마루카메 우동 (215 Lý Tự Trọng) | [운영사 공식 지점 목록](https://lotusgroup.com.vn/dia-chi/)에서 등록 주소는 유지된다. 제3자 목록의 예약 가능 표기만으로 현재 지점의 운영자 직접 예약·주문 문의 경로를 확인하지 못해 보류, 2026-12-28 재확인. |
| Pizza 4P’s Le Thanh Ton | [공식 지점 안내](https://pizza4ps.com/vn/location/931/)는 8/15 Lê Thánh Tôn이며 등록 주소 Vincom Building, Lê Thánh Tôn과 기존 불일치가 유지된다. 이미 보고한 보류를 유지하고 공통 브랜드 예약이나 임의 다른 지점을 붙이지 않았다. 2026-12-28 또는 등록 정보 변경 시 재확인. |
| 콩카페 The Manor | [공식 지점 안내](https://congcaphe.com/store-detail/ha-noi/307/cong-caphe-the-mannor)의 B011–B012 및 +84 911 866 509는 유지되나 예약·주문 접수 목적은 확인하지 못했다. 일반 지점 연락처만으로 예약 문의를 추가하지 않고 보류, 2026-12-28 재확인. |
| 로이스치과 (155 Phạm Thái Bường) | [기존 공식 상담 출처](https://roycedental-vn.com/Onlineconsultation)와 홈페이지 직접 열람은 실패. 검색에 보존된 공식 상담 본문에는 같은 주소와 기존 상담전화 035 511 2255가 유지된다. 함께 표시된 대표번호·구형 번호로 임의 교체하거나 양식 접수 가능이라고 단정하지 않고 기존 연결·확인일 유지, 2026-12-28 재확인. |
| FUME (74/7 Hai Bà Trưng), Hum Signature (34 Võ Văn Tần) | [FUME 공식 프로필](https://beacons.ai/dinewithfume)의 Dinner at FUME 및 [Hum 공식 사이트](https://hum-dining.vn/en/)의 Signature 예약이 각각 기존 TableCheck 지점으로 연결된다. 도착 화면의 상호는 일치하지만 공개 본문은 재개 화면·입력 자리표시뿐으로 날짜·인원·조건 전체를 재검증하지 못했다. 기존 연결·확인일 유지, 2026-12-28 재확인. |
| Shan Dimsum (57–59 Phù Đổng Thiên Vương) | [기존 공식 Facebook](https://www.facebook.com/p/SHAN-DIMSUM-61555667754674/)은 공개 열람 실패. 운영자 예약 안내를 재확인하지 못했으며 제3자 번호로 대체하지 않고 기존 연결·확인일 유지, 2026-12-28 재확인. |

새로 검증된 경로 변경이나 새로 확정된 주소 불일치·끊어진 링크는 없었다. 운영 코드·업체 데이터는 유지하고 점검 결과·미확인 사유·다음 확인일만 기록했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제를 하지 않았다.

## 2026-12-13

기준 main: `217ef9689854f2e1442abd30330b02156bd63e98`. 공개 업체 170곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 재확인 예정인 미연결 9곳과 기존 경로 3곳을 점검했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 기름진 멜로 (48 Hưng Phước 2), 쇼부 푸미흥 (49 Phạm Văn Nghị) | 기름진 멜로의 지역 식당·배달 목록과 쇼부 사업자 자료만으로 운영자가 직접 게시한 예약 채널을 확인하지 못했다. 제3자 일반 번호·사업자 연락처와 한국 동명 쇼부는 제외하고 두 곳 보류, 2026-12-27 재확인. |
| 전봇대 식당 (CT4), 클럽 하우스 (112-TT3 Trần Văn Lai) | 전봇대 [Facebook 후보](https://www.facebook.com/profile.php?id=61555590120381)는 열람 실패이며 이용 후기만으로 예약 안내를 대조하지 못했다. [VGD 동주소 Club House](https://vgd.com.vn/lien-he/)는 골프 안내이므로 등록 식당에 연결하지 않았다. 두 곳 보류, 2026-12-27 재확인. |
| Every Half Vinhomes Central Park (208 Nguyễn Hữu Cảnh) | [공식 지점 목록](https://www.everyhalf.vn/store)의 Store 22 주소·0838 999 020은 유지되지만 좌석 예약·주문 접수 목적은 확인하지 못했다. 일반 지점 번호로 예약 문의를 추가하지 않고 보류, 2026-12-27 재확인. |
| 산수갑산 (214 Phạm Thái Bường), Bun Moc Thanh Mai (14 Trương Định) | 산수갑산은 중개 예약·지역 목록 위주이며 운영자 직접 경로는 미확인. Bun Moc [Facebook 후보](https://www.facebook.com/629717840416280)는 열람 실패이며 배달 목록·일반 번호는 공식 예약 근거로 채택하지 않았다. 두 곳 보류, 2026-12-27 재확인. |
| BORNGA Lý Tự Trọng (45 Lý Tự Trọng) | [공식 지점 목록](https://www.bornga.kr/location/)의 등록 지점·090-131-7335 표기는 유지되지만 [지점 Facebook](https://www.facebook.com/borngaltt/)은 접근 제한 화면이다. 현재 예약 접수 안내를 검증하지 못해 일반 번호만으로 연결하지 않고 보류, 2026-12-27 재확인. |
| 닥터펫 (23 Nguyễn Văn Linh) | [등록 병원 Facebook](https://www.facebook.com/BenhvienDr.Pet/)은 접근 제한 화면이다. [별도 Doctor Pet 사이트](https://doctorpet.vn/)의 주소는 여전히 114 Lê Văn Lương이며 등록 병원과 운영 관계·이전 여부를 확인하지 못했다. 기존 주소 불일치 보류를 유지하고 별도 사이트 예약 양식을 연결하지 않았다. 2026-12-27 또는 등록 정보 변경 시 재확인. |
| Bánh Mì Huynh Hoa (26 Lê Thị Riêng) | [공식 연락 페이지](https://banhmihuynhhoa.vn/lien-he/)의 직접 열람은 실패했으나 검색에 보존된 공식 본문에 26–30–32 주소와 기존 033 8044 646이 유지된다. 다른 대표번호 병기만으로 기존 주문 번호 폐기를 단정하지 않고 연결·확인일 유지, 2026-12-27 재확인. |
| Hai Lua (648 Nguyễn Trãi) | [공식 홈페이지](https://hailuaq5.com/)가 열리고 해당 주소 및 Liên hệ đặt bàn 전화 0919 563 338이 기존 연결과 일치한다. [연락 페이지](https://hailuaq5.com/lien-he)의 일반 문의 양식을 직접 예약으로 바꾸거나 전화에서 소셜 URL을 추측하지 않았다. 기존 연결 유지, 2027-01-13 재확인. |
| 꽌웃웃 (168 Võ Văn Kiệt) | [기존 공식 예약 화면](https://www.quanutut.com/book)은 열리지만 공개 텍스트는 자바스크립트 앱 틀만 반환한다. 해당 페이지가 제공하는 공개 스크립트에서 168 Võ Văn Kiệt 지점과 예약 날짜·시간·인원 선택 항목을 확인했다. 실제 렌더링·날짜별 잔여석·양식 접수는 확인하지 않았다. 기존 목적지·확인일 유지, 2026-12-27 재확인. |

새로 검증된 경로 변경이나 새로 확정된 주소 불일치·끊어진 링크는 없었다. 운영 코드·업체 데이터는 유지하고 조사 결과·실패 원인·다음 확인일만 기록했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제를 하지 않았다.

## 2026-12-12

기준 main: `a44b842611af614ca5dfa39c0cb7f33f9e97c03b`. 공개 업체 170곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 재확인 예정인 미연결 14곳과 기존 경로 5곳을 점검했다. 부뚜막 타오디엔은 더 최근인 12월 8일 기록의 12월 22일 일정을 유지했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| Uraetei (545 Trần Hưng Đạo) | [공식 사이트](https://www.uraetei-yakiniku.com.vn/)와 [공식 Facebook](https://www.facebook.com/uraeteiBBQJapan)은 열람 실패. 제3자 목록·이용자 게시물의 공통 예약 번호를 현재 운영자 원문으로 대조하지 못해 추가하지 않았다. 보류, 2026-12-26 재확인. |
| 더 챔버 (21 Nguyễn Như Uyên), Gardenia (CT5 Trần Văn Lai) | 챔버는 지역 목록·광고 제휴 글, Gardenia는 지역 식당 목록·사업자 자료만 확인됐다. 광고·대행 카카오톡이나 제3자 일반 번호를 운영자 예약 채널로 채택하지 않고 두 곳 보류, 2026-12-26 재확인. |
| 이가철판, 가마솥, 새우공장, 남매식당 (하노이) | 여행 후기·지역 업체 목록·배달 소개·사업자 자료 위주이며 운영자 직접 예약 안내를 확인하지 못했다. 새우공장 CT4 사업자 자료의 잘린 전화는 추측하지 않았고 한국 동명 업체는 제외했다. 네 곳 보류, 2026-12-26 재확인. |
| 꾹각꽌 (10 Đặng Tất), Tib (187 Ter Hai Bà Trưng) | [꾹각꽌 공식 길 안내](https://cucgachquan.com/vi/an-bua-com-nha/duong-den-cuc-gach-quan.html)는 구형 전화 표기이며 [Chọn bàn](https://cucgachquan.com/vi/mam-com-gia-dinh-viet-nam/chon-ban.html)은 좌석 소개만 있다. 현재 예약 전화·신청 양식을 확정하지 못했다. [Tib 공식 연락 페이지](https://www.tib-huerestaurant.com.vn/lien-he/)는 열람 실패. 두 곳 보류, 2026-12-26 재확인. |
| 행님아 푸미흥·빈홈, 보배반점 (S36 Sky Garden 1), 바다마트, Quán 79 (44 Đề Thám) | 지점 방문기·지역 목록·배달 소개의 번호는 운영자 직접 예약 안내로 대조하지 못했다. [보배반점 공식 해외 목록](https://bobaebanjum.co.kr/store/foreign_find.php)에도 등록 지점의 예약 연락처를 확인하지 못했으며 본사 가맹 문의는 제외했다. 다섯 곳 보류, 2026-12-26 재확인. |
| 포한푹 (19 Ngô Gia Tự) | [기존 공식 Facebook](https://www.facebook.com/phohanhphuc/)과 제3자 목록이 제시한 [웹사이트 후보](https://phohanhphuc.com/)는 공개 열람 실패. 제3자 식당 목록의 전화·예약 표기를 공식 변경으로 간주하지 않고 기존 연결·확인일 유지, 2026-12-26 재확인. |
| MZ Club (56 Bùi Thị Xuân) | [기존 예약·연락 화면](https://mzentertainment.vn/lien-he)은 검색 도구 열람 실패. 일반 HTTP 본문에서는 지점 주소와 예약 이름·전화·인원·날짜·시간 항목 및 확정 연락 요청을 확인했다. 초기 제출 버튼은 비활성 상태이며 전체 양식 동작·접수 가능 여부는 재검증하지 않았다. 검색의 [공식 홈페이지](https://mzentertainment.vn/index.php)도 같은 지점·ĐẶT BÀN을 유지한다. 기존 연결·확인일 유지, 2026-12-26 재확인. |
| 사이공 프린세스 | [공식 달력](https://www.saigonprincess.com.vn/calendar)과 [연락 안내](https://www.saigonprincess.com.vn/contact)의 승선 장소 05 Nguyễn Tất Thành와 예약 문의가 유지된다. 공개 달력의 날짜·잔여석은 여전히 동적 템플릿이므로 매진·예약 가능 여부를 단정하지 않았다. 기존 연결·확인일 유지, 2026-12-26 재확인. |
| Another Bake Shop (25/27 Nguyễn Bỉnh Khiêm) | [기존 Facebook](https://www.facebook.com/another.sgbakeshop/)과 [Instagram 후보](https://www.instagram.com/another.bakeshop/)의 운영자 게시 내용을 열람하지 못했다. 제3자 목록마다 전화가 달라 기존 공식 주문 문의를 교체할 근거가 부족하다. 기존 연결·확인일 유지, 2026-12-26 재확인. |
| 오니스시 하노이 (21 Ngõ 39 Đình Thôn) | [기존 Facebook](https://www.facebook.com/onisushihanoi/)과 [카카오 오픈채팅](https://open.kakao.com/o/gxpspU3b)은 공개 열람 실패. 접근 오류만으로 폐업·채널 폐기라고 판단하거나 다른 업소 번호를 연결하지 않았다. 기존 연결·확인일 유지, 2026-12-26 재확인. |

새로 검증된 경로 변경이나 새로 확정된 주소 불일치·끊어진 링크는 없었다. 운영 코드·업체 데이터는 유지하고 조사 결과·실패 원인·다음 확인일만 기록했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제를 하지 않았다.

## 2026-12-11

기준 main: `20bf8d05cc50705e7decf8a46a26051aceef9483`. 현재 공개 업체 170곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 재확인 예정인 미연결 1곳과 기존 경로 7곳(12월 10일 예정 호텔 3곳 포함)을 점검했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| Miyakoyaお好み焼き本舗 みやこ屋 (등록 8/6 Lê Thánh Tôn) | [브랜드 공식 지점 안내](https://sple.jp/miyakoya/info.html)는 여전히 8/11 LE THANH TON을 게시한다. 제3자 목록의 이전 표기만으로 등록 8/6과 현재 운영 관계를 확정하지 않았다. [Instagram](https://www.instagram.com/miyakoya.hiramatsu.92/)·[Facebook](https://www.facebook.com/Miyakoya-Ho-Chi-Minh-1547373408841100/)은 열람 실패. 이미 기록한 주소 불일치 보류를 유지하고 예약 연결·등록 주소를 수정하지 않았다. 2026-12-25 또는 등록 정보 변경 시 재확인. |
| 냐 항 응온 (160 Pasteur) | [공식 사이트](https://nhahangngon.com.vn/)는 해당 지점의 Gọi Đặt Bàn Ngay 번호 028 3827 7131을 유지한다. 공개 본문에서 실제 날짜·시간·인원 신청 양식은 확인되지 않아 기존 전화 예약 문의를 유지했다. 다른 지점 번호와 예약 성공 안내 텍스트만으로 직접 예약을 추가하지 않았다. 2027-01-11 재확인. |
| 벱메인 1·2 (136/9 Lê Thánh Tôn, 165/50 Nguyễn Thái Bình) | [공식 홈페이지 예약 안내](https://bep.mein.vn/)의 각 지점 Messenger 및 공통 예약 전화 +84 28 2211 1119가 유지된다. [연락 페이지](https://bep.mein.vn/contact/)도 두 주소를 확인하며 2호점 일반 Dining 번호는 별도로 표시한다. 예약 안내의 기존 공통 번호를 임의 교체하지 않았다. Messenger 내부는 열람 실패. 공식 홈페이지가 게시한 [카카오 경유 경로](https://bep.mein.vn/kakao)는 [벱메인(메인그룹) 채널](https://pf.kakao.com/_IxjTyG)로 이동하지만 공개 본문·예약 문의 안내를 열람하지 못했다. 채널 존재만으로 예약 경로를 추가하지 않고 카카오 후보는 2026-12-25 재확인. 기존 연결은 유지, 2027-01-11 재확인. |
| MIUMIU SPA 2 (2B Chu Mạnh Trinh) | [공식 사이트](https://miumiuspa.com/)의 주소·028.6680.2652와 Booking Via Whatsapp의 Miumiu 2 목적지 `https://wa.me/84971769659`, 공통 Facebook이 기존 연결과 같다. 다른 지점 번호를 섞지 않고 기존 연결 유지, 2027-01-11 재확인. 앱 내부·실제 예약 가능 시간은 확인하지 않았다. |
| Wink Saigon Centre (75 Nguyễn Bỉnh Khiêm) | [Wink 지점 안내](https://wink-hotels.com/hotel/wink-hotel-saigon-centre/)와 기존 [Hyatt 지점 화면](https://www.hyatt.com/unscripted-by-hyatt/en-US/vn100-wink-saigon-centre)의 상호·주소를 대조했다. Wink의 객실·날짜 예약 진입점은 유지되지만 Hyatt 공개 텍스트만으로 동적 예약 위젯 전체를 재검증하지 못했다. 기존 목적지·확인일 유지, 2026-12-25 재확인. |
| 뉴월드 사이공 호텔 (76 Lê Lai), 베이 호텔 호치민 (7 Ngô Văn Năm) | [뉴월드 공식 사이트](https://saigon.newworldhotels.com/en/)의 BOOK NOW 및 [지점 주소](https://saigon.newworldhotels.com/en/location/), [베이 호텔 공식 사이트](https://www.bayhotelhcm.com/)의 주소·체크인/체크아웃·성인/어린이 인원·CHECK AVAILABILITY를 확인했다. 기존 공식 진입점 유지, 2027-01-11 재확인. 실제 객실 재고·최종 예약 조건·결제는 확인하지 않았다. |

새로 검증된 경로 변경이나 새로 확정된 주소 불일치·끊어진 링크는 없었다. 운영 코드·업체 데이터·기존 확인일은 유지하고 결과·미확인 사유·다음 확인일만 기록했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제를 하지 않았다.

## 2026-12-09

기준 main: `b75ada44ba229b53acbedf86f1745a2079629710`. 현재 공개 업체 170곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 미연결 업체는 최근 기록의 재확인일이 아직 도래하지 않아 보류 일정을 유지하고, 오늘 재확인 예정인 기존 경로 3곳을 점검했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| Sushi Hokkaido Sachi (139 A–B Nguyễn Trãi) | [공식 지점 목록](https://sushihokkaidosachi.com.vn/en/location/)의 주소와 [예약 화면](https://sushihokkaidosachi.com.vn/en/reservation/)의 Ho Chi Minh · Nguyen Trai, 이름·전화·인원·날짜·시간 항목을 대조했다. 기존 양식 연결 유지, 2027-01-09 재확인. 신청·잔여석·확정 여부는 확인하지 않았다. |
| Yakiniku Yazawa Saigon (219 Điện Biên Phủ) | [공식 사이트](https://yazawameat.vn/vi/)의 지점 주소 및 ĐẶT BÀN ONLINE이 연결하는 기존 [TableCheck](https://www.tablecheck.com/ja/yazawa-saigon/reserve/landing)를 확인했다. 도착 화면의 상호·인원·날짜·시간과 지각·당일 확인 전화 안내를 대조했다. 기존 연결 유지, 2027-01-09 재확인. 예약 진행·잔여석 조회는 하지 않았다. |
| 라 브라세리 (235 Nguyễn Văn Cừ, 호텔 2층) | [호텔 공식 식당 페이지](https://hotelnikkosaigon.com.vn/dining/la-brasserie-restaurant/)의 지점·층수, 식당 전용 +84 28 3929 5520 및 기존 Zalo 목적지가 유지된다. 식당 전화와 객실 대표 예약을 구분했다. Zalo 목적지의 도구 열람은 실패하여 내부 화면·실제 대화 가능 여부는 미확인. 기존 연결 유지, 2027-01-09 재확인. |

새로 검증된 경로 변경이나 새로 확정된 주소 불일치·끊어진 링크는 없었다. 운영 코드·업체 데이터·기존 확인일은 유지하고 점검 기록만 갱신했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제를 하지 않았다.

## 2026-12-08

기준 main: `0d80a65ec3ff9153bbb76a27bd0677ef278fb27b`. 현재 공개 업체 170곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 오늘 재확인 예정인 미연결 2곳과 기존 경로 2곳을 점검했다. 아일라스파·템플리프는 더 최근 기록의 12월 26일·1월 4일 재확인 일정을 유지했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 부뚜막 타오디엔 (22 Đường Số 10) | [DOYA 공식 연락처](https://doya.vn/lien-he/)는 여전히 Thảo Điền 지점을 같은 22 Đường số 10으로 안내한다. 부뚜막 지역 목록·이용기는 남아 있으나 현재 두 상호의 운영 관계·같은 건물 입점·이전 여부는 확인되지 않았다. 이미 보고한 주소·상호 충돌 보류를 유지하고 DOYA 전화나 제3자 메신저를 붙이지 않았다. 2026-12-22 또는 등록 정보 변경 시 재확인. |
| 진순대& 진설렁탕 (17/9 Lê Thánh Tôn) | [브랜드 Facebook](https://www.facebook.com/nhahangjinsundae/)은 열람 실패. 기존 운영 주체 불일치를 해소할 운영자 안내는 확인하지 못했다. 제3자 목록마다 전화가 다르며 [PATO 목록](https://pato.com.vn/products/jin-sundae-17-9-le-thanh-ton)은 이 식당의 예약을 지원하지 않는다고 명시한다. 연결·업체 정보 수정 없이 기존 보류 유지, 2026-12-22 재확인. |
| NJ184 (184 Trần Hưng Đạo) | [공식 연락 페이지](https://nj184barbershop.com/lien-he)는 HTTP 503, 홈페이지·서비스 페이지도 공개 열람 실패. 검색에 보존된 공식 홈페이지는 0708 999 184를 Đặt lịch로 계속 안내하지만 현재 사이트·외부 채널 전체는 재검증하지 못했다. 일반 번호로 교체하거나 일시 오류를 폐기 근거로 삼지 않고 기존 연결·확인일 유지, 2026-12-15 재확인. |
| Haidilao Crescent Mall (6층) | [쇼핑몰 공식 지점 안내](https://www.crescentmall.com.vn/tenants/haidilao)는 6층 지점을 유지한다. [기존 예약 화면](https://haidilaohotpot.vn/en/dat-ban)은 이번에도 공개 텍스트에 로딩 표시만 반환해 지점 선택·예약 양식 전체를 재검증하지 못했다. 일반 연락처나 제3자 예약으로 대체하지 않고 기존 연결·확인일 유지, 2026-12-22 재확인. |

새로 검증된 경로 변경이나 새로 확정된 주소 불일치·끊어진 링크는 없었다. 운영 코드·업체 데이터는 유지하고 조사 결과·실패 원인·다음 확인일만 기록했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제를 하지 않았다.

## 2026-12-07

기준 main: `59f32190820b0d3acfb48eca3a616f615b19f39f`. 현재 공개 업체 170곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 재확인 예정인 미연결 7곳과 기존 경로 5곳을 점검했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 배베식당 (182 Dương Đình Nghệ) | [지역 업체 목록](https://www.ekoreatown.net/home/b/korearestaurant/3127)은 주소·전화·배달 가능 여부를 안내하지만 운영자가 직접 게시한 현재 좌석 예약 경로는 확인하지 못했다. 제3자 번호·대행 예약은 연결하지 않고 보류, 2026-12-21 재확인. |
| 하나이발관 (108 Thăng Long), 112 Thăng Long (파티) | 여행·중개 소개의 예약 안내만 확인됐다. 업소가 지정한 공식 채널인지 검증하지 못한 대행 카카오톡·한국 전화는 추가하지 않고 두 곳 보류, 2026-12-21 재확인. |
| 고향이발관 본점 (16–18 Hậu Giang) | 지역 목록이 제시한 [웹사이트 후보](https://quehuongbarbershop.vercel.app/)는 읽을 수 있는 공개 본문이 없었다. 운영자의 사이트 지정·등록 지점 예약 안내를 확인하지 못해 보류. 다른 고향이발관 지점 번호는 제외, 2026-12-21 재확인. |
| 배트맨이발소 (41 Hưng Gia 2), MANONG (40 Hưng Gia 4), 헤어소울 (R2-32 Lý Long Tường) | 배트맨은 여행·중개 안내와 영상 소개의 예약 후보, MANONG·헤어소울은 업체·지역 목록의 번호를 찾았으나 운영자 직접 게시 경로와 대조하지 못했다. 번호로 Zalo·Messenger URL을 만들지 않고 세 곳 보류, 2026-12-21 재확인. |
| 로이스치과 (155 Phạm Thái Bường) | [기존 공식 상담 출처](https://roycedental-vn.com/Onlineconsultation)를 공개 열람하지 못해 현재 상담 전화·양식을 재검증하지 못했다. 접근 오류만으로 기존 번호 폐기를 단정하거나 다른 번호로 바꾸지 않았다. 기존 연결·확인일 유지, 2026-12-14 재확인. |
| PAPI Saigon (123 Lê Lợi), CINÉ Saigon (148 Cống Quỳnh) | [PAPI Instagram](https://www.instagram.com/papi.sgn/)·[Facebook](https://www.facebook.com/p/PAPI-61584855027300/) 및 [CINÉ Instagram](https://www.instagram.com/cine.sgn/) 모두 공개 본문 열람 실패. 현 예약 안내 전체는 미확인이며 기존 경로·확인일 유지, 2026-12-21 재확인. |
| Opera, Square One (Park Hyatt Saigon) | [Opera 공식 안내](https://www.parkhyattsaigonrestaurants.com/opera)·[Square One 공식 안내](https://www.parkhyattsaigonrestaurants.com/square-one)의 Reserve Now는 각각 기존 TableCheck 지점 목적지로 연결된다. 두 도착 화면에서 상호·인원·날짜·시간 선택 초기 화면을 대조했다. 실제 잔여석·전체 예약 조건·신청 완료는 확인하지 않았으며 기존 연결 유지, 2027-01-07 재확인. |

새로 검증된 경로 변경이나 새로 확정된 주소 불일치·끊어진 링크는 없었다. 운영 코드·업체 데이터는 유지하고 조사 결과·실패 원인·다음 확인일만 기록했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제를 하지 않았다.

## 2026-12-06

기준 main: `dfaecd70805d01416634f90abb0381f9bdb6f0a9`. 현재 공개 업체 170곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 재확인 예정인 미연결 7곳과 기존 문의 경로 3곳을 점검했다. 골든로터스의 동적 양식은 더 최근인 12월 4일 기록의 12월 18일 재확인 일정을 유지했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 삼원숯불불고기전문점 (49 Hưng Gia 3), 퍼 푸 브엉 (120 Nguyễn Thái Bình) | 삼원의 지역 업소 목록과 퍼 푸 브엉의 이용·배달 목록만으로 운영자 직접 예약 안내를 확인하지 못했다. 하노이 삼원정·다른 퍼 푸 브엉 지점 경로와 제3자 전화는 연결하지 않고 두 곳 보류, 2026-12-20 재확인. |
| 분팃느엉 끼에우 바오 (139 Đề Thám), 한솔식당 (114 Thăng Long) | [끼에우 바오 후보 Facebook](https://www.facebook.com/BunthitnuongKieuBao/)과 [한솔 후보 Facebook](https://www.facebook.com/hansol114a/)은 로그인·열람 제한 화면이다. 현재 지점 운영자의 예약·주문 안내를 검증하지 못해 두 곳 보류, 2026-12-20 재확인. |
| THE 조선 (11 Phan Khiêm Ích), 금강 식당 (915/9 Lê Thị Kỉnh), D7 spa (77 Lê Văn Thiêm) | THE 조선·금강은 중개·홍보 안내 위주이며 [금강 사이트 후보](https://xn--939az0bf4xe1r85i.com/)는 접근 실패. D7은 제3자 목록의 일반 전화만 확인됐다. 운영자가 지정한 예약 채널을 검증하지 못해 대행 계정·추정 URL을 추가하지 않고 세 곳 보류, 2026-12-20 재확인. |
| Bánh Mì Huynh Hoa (26 Lê Thị Riêng) | [공식 연락 페이지](https://banhmihuynhhoa.vn/lien-he/) 직접 열람은 실패. 검색에 보존된 공식 본문에는 등록 지점을 포함한 26–30–32 주소와 기존 033 8044 646이 유지된다. 다른 대표번호도 함께 표시되지만 기존 주문 문의 번호가 폐기됐다고 단정하지 않았다. 기존 연결·확인일 유지, 2026-12-13 재확인. |
| Hai Lua Restaurant (648 Nguyễn Trãi) | [공식 연락 페이지](https://hailuaq5.com/lien-he)의 지점 주소·0919 563 338은 기존 연결과 같다. 홈페이지는 HTTP 503으로 예약 안내 전체를 재검증하지 못했다. 일반 문의 양식을 직접 예약 양식으로 바꾸거나 번호에서 소셜 URL을 만들지 않고 기존 전화 연결·확인일 유지, 2026-12-13 재확인. |
| Sailing Club (72–74 Trần Phú) | [공식 사이트](https://sailingclubnhatrang.com/)의 주소·예약 문의 전화 +84 85 830 6679 및 BOOK NOW의 기존 [Messenger 목적지](https://m.me/sailingclubnhatrang)가 유지된다. Messenger 내부는 공개 열람 실패로 실제 대화 가능 여부는 미확인. 기존 연결 유지, 2027-01-06 재확인. |

새로 검증된 경로 변경이나 새로 확정된 주소 불일치·끊어진 링크는 없었다. 운영 코드·업체 데이터는 유지하고 조사 결과·실패 원인·다음 확인일만 기록했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제를 하지 않았다.

## 2026-12-05

기준 main: `fa9ce810cb7295d0ce3422f6b6c156deed8a574a`. 현재 공개 업체 170곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 오늘 재확인 예정인 미연결 3곳과 기존 경로 4곳을 점검했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 맛찬들 7군 (49 Cao Triều Phát) | [브랜드 사이트](https://matchandeul.vn/)의 예약 안내는 여전히 4 Trường Sơn 탄빈 지점용이며 [7군 후보 Facebook](https://www.facebook.com/matchandeulQ7/)은 열람 제한이다. 제3자 게시물 모음의 7군 예약 번호를 운영자 원문으로 대조하지 못했으므로 다른 지점·추정 Zalo URL을 연결하지 않고 보류, 2026-12-19 재확인. |
| 괭이부리마을 (48 Cao Triều Phát) | 현재 검색에서도 지점 방문기·지역 목록만 확인됐으며 운영자가 게시한 예약 경로는 검증하지 못했다. 54 Trần Não 동명 업소나 한국 지점의 번호로 대체하지 않고 보류, 2026-12-19 재확인. |
| 오딧세이 KTV (13 Yersin) | [기존 사이트 후보](https://odysseyktv.com/)는 주소·예약 연락처를 게시하지만 현지 운영자가 지정한 목적지인지 입증할 근거는 추가 확보하지 못했다. 사이트의 유료 동석 서비스 포함 안내도 일반 노래방 예약과 구분이 필요하므로 해당 패키지·상담 채널을 추가하지 않았다. 기존 연결 보류 유지, 2026-12-19 재확인. |
| 포한푹 (19 Ngô Gia Tự) | [기존 공식 Facebook](https://www.facebook.com/phohanhphuc/)의 현재 본문은 공개 열람 실패. 접속 제한만으로 폐업·문의 중단이라고 판단하거나 기존 경로를 제3자 번호로 바꾸지 않았다. 기존 연결·확인일 유지, 2026-12-12 재확인. |
| 스카이라이트 (38 Trần Phú) | [공식 예약 화면](https://skylightnhatrang.com/rooftop-beach-club/booking/)의 지점 주소·날짜·시간·연락처·인원 입력, 최소 3시간 전 신청·최소 주류 주문·15분 테이블 보관·확정 이메일 대기 조건이 기존 안내와 일치한다. 신청하지 않고 기존 연결 유지, 2027-01-05 재확인. |
| Lousiane Brewhouse (Lot 29 Trần Phú) | [공식 예약·연락 페이지](https://louisianebrewhouse.com.vn/contact-us-reservations/)의 등록 지점 주소와 테이블 예약용 이름·전화·이메일·날짜·시간·인원 양식이 유지된다. 신청하지 않고 기존 연결 유지, 2027-01-05 재확인. |
| MZ Club (56 Bùi Thị Xuân) | [공식 예약·연락 페이지](https://mzentertainment.vn/lien-he)는 검색 도구에서 열람 실패. 일반 HTTP 본문에서 지점 주소와 예약 입력 항목을 읽었으나 추가 조회는 시간 초과·부분 응답으로 전체 양식 동작을 재검증하지 못했다. 일시 오류를 운영 링크 중단으로 단정하지 않고 기존 연결·확인일 유지, 2026-12-12 재확인. |

새로 검증된 경로 변경이나 새로 확정된 주소 불일치·끊어진 링크는 없었다. 운영 코드·업체 데이터는 유지하고 조사 결과·실패 원인·다음 확인일만 기록했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제를 하지 않았다.

## 2026-12-04

기준 main: `c361dd942e8da1df494d553ec3dfabe6bcc610a5`. 현재 공개 업체 170곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 재확인 예정인 미연결 2곳과 기존 스파 경로 2곳을 점검했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| Weeknd Saigon (66 Huỳnh Thúc Kháng) | [예약 후보 A](https://weekndsaigon.com/en/book)의 0905 806 518과 [후보 B](https://weekndclubsaigon.com.vn/en/dat-ban)의 0907 434 139가 계속 다르다. [기존 공식 Facebook 후보](https://www.facebook.com/weeknd.sgn/)는 로그인·접근 제한, 연결된 Instagram도 열람 실패로 운영자가 지정한 사이트·현재 예약 번호를 확정하지 못했다. 기존 보류 유지, 2026-12-18 재확인. |
| 퍼 레 쌀국수 2호점 (303–305 Võ Văn Tần) | [브랜드 공식 연락 페이지](https://phole.vn/lien-he)의 2호점 주소·0908 130 100은 유지된다. 다만 예약 접수 목적은 확인되지 않았고 [공식 사이트가 연결한 Facebook](https://www.facebook.com/pholechinhgoc)도 열람 제한이다. 일반 연락 양식을 직접 예약으로 표시하거나 일반 번호로 예약 문의 버튼을 추가하지 않고 보류, 2026-12-18 재확인. |
| 골든로터스 스파 & 마사지 클럽 (15 Thái Văn Lung) | [공식 사이트](https://saigonwellness.vn/)의 028 3822 1515 및 온라인 24시간 전 신청·당일 전화 권장·주말 신청 월요일 확정 정책이 기존 안내와 같다. 공개 본문에는 동적 예약 템플릿만 보여 서비스·실제 시간 선택은 재검증하지 못했다. 이를 예약 중단으로 단정하지 않고 기존 경로·확인일 유지, 동적 양식 2026-12-18 재확인. |
| 템플리프 사우나 & 스파 (32 Thái Văn Lung) | [공식 예약 화면](https://templeleafsauna.com/bookingonline)의 지점 주소와 이름·전화·이메일·연락수단·인원·희망시간·서비스 입력 항목이 유지된다. 양식 제출 없이 기존 연결 유지, 2027-01-04 재확인. |

새로 검증된 경로 변경이나 새로 확정된 주소 불일치·끊어진 링크는 없었다. 운영 코드·업체 데이터는 유지하고 조사 결과·실패 원인·다음 확인일만 기록했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제를 하지 않았다.

## 2026-12-03

기준 main: `84dffdffc7c917fbf5efa3a25c4e96c8ed94644d`. 현재 공개 업체 170곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 오늘 재확인 예정인 미연결 3곳과 기존 문의 경로 1곳을 점검했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 돈탐 - Dontam Thảo Điền (44 Nguyễn Cừ) | [후보 Instagram](https://www.instagram.com/dontamtaodien/)을 읽지 못했다. 지역 목록의 주소·전화·예약 권유만으로 운영자가 게시한 현재 예약 안내를 검증할 수 없어 기존 보류 유지. 제3자 번호나 번호에서 만든 Zalo·WhatsApp 경로를 추가하지 않았다. 2026-12-17 재확인. |
| RaRa Massage - 라라 마사지 (21–23 Hưng Phước 2) | [호텔 공식 서비스 페이지](https://thestarhotel.com.vn/services/rara-massage-and-beauty/)와 [별도 사이트 후보](https://rarabeauty.com.vn/)는 이번 공개 열람에서도 접근 실패(HTTP 503). 체험단의 예약 전화·카카오 ID는 운영자 원문 안내와 대조하지 못해 채택하지 않았다. 호텔 객실 예약으로 대체하지 않고 보류, 2026-12-17 재확인. |
| Red Bison Grill (56 Phó Đức Chính) | [브랜드 소개 후보](https://redbisongrill.my.canva.site/)는 Reservation 0901162860을 표시한다. 그러나 [브랜드 Linktree](https://linktr.ee/redbisongrill)가 연결한 [다른 Canva 페이지](https://theironbanksaigon.my.canva.site/website-red-bison-grill-sai-gon-i-m)의 공개 초기 HTML에는 Reservation 0996 655 188과 tel:0901162860이 함께 남아 있다. [Facebook](https://www.facebook.com/redbisongrill)도 접근 실패로 기존 번호 충돌을 해소하지 못했다. 새 문제로 중복 보고하거나 임의 번호를 고르지 않고 보류, 2026-12-17 재확인. |
| Mắm Restaurant - Hidden Vietnamese Flavors (72 Nguyễn Thiện Thuật) | [공식 연락 페이지](https://www.mamrestaurant.com/pages/lien-he)의 주소·0938881618 및 [홈페이지](https://www.mamrestaurant.com/) GỌI ĐẶT BÀN 버튼의 tel:0938881618이 기존 문의 전화와 일치한다. 일반 문의 양식을 직접 예약으로 표시하지 않고 기존 전화 문의 연결 유지, 2027-01-03 재확인. |

새로 검증된 경로 변경이나 새로 확정된 주소 불일치·끊어진 링크는 없었다. 운영 코드·업체 데이터는 유지하고 조사 결과·실패 원인·다음 확인일만 기록했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제를 하지 않았다.

## 2026-12-02

기준 main: `74c2ec60ba7a8bc4b436093f4bb2feb9ae675238`. 현재 공개 업체 170곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 오늘 재확인 예정인 미연결 9곳과 기존 연결 2곳을 순환 점검했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 베테랑 (126B Hồng Bàng) | [브랜드 공식 사이트](https://veteranbbq.com/)는 나트랑 주소를 계속 안내하지만 예약 전화·양식·소셜 안내는 하노이 Hoàn Kiếm 지점용이다. Book Your Table Now의 [DiningCity 도착 화면](https://book.diningcity.asia/)에서는 대상 지점을 검증하지 못했다. 다른 지점 예약 경로를 붙이지 않고 보류, 2026-12-16 재확인. |
| EmoSpa | [공식 지점 목록](https://www.emospa.vn/en/branches)의 CN2는 193A/7 Nam Kỳ Khởi Nghĩa이며 예약·연락 경로를 제공한다. 등록 주소는 도로명뿐이므로 정확히 같은 지점인지 확정할 수 없어 기존 보류 유지, 2026-12-16 또는 등록 정보 변경 시 재확인. |
| 비엔동 마사지 (275A Phạm Ngũ Lão) | [운영사 스파·사우나 페이지](https://haithanhgroup.com/dich-vu-spa-va-xong-hoi/)를 이번에는 읽을 수 있었고 해당 지점·0818 08 33 88을 대조했다. 다만 일반 지점 연락처 외 마사지 예약 접수 목적의 안내는 확인하지 못했다. 호텔 객실 예약 양식을 대신 연결하지 않고 보류, 2026-12-16 재확인. |
| Orchid Spa (160 Hoàng Hoa Thám), JD68 (09 Biệt Thự) | Orchid의 전화는 제3자 목록에만 확인됐으며 운영자가 게시한 현재 예약 안내는 검증하지 못했다. [JD68 예약 소개](https://nightclub.com.vn/en/jd68-skybar-nt)는 공식 제휴가 아닌 대행 확인 방식이라고 명시하므로 운영자 채널로 채택하지 않았다. 두 업체 보류, 2026-12-16 재확인. |
| Palms Bistro (50 Lê Thánh Tôn), Ichibanken (161 Nguyễn Thiện Thuật) | [Palms 후보 Facebook](https://www.facebook.com/PalmsBistroNhaTrang/)은 열람 제한 화면이며 [Ichibanken 운영사 지점 페이지](https://ichibanken.com/pages/restaurant)는 접근 실패. 제3자 주소·전화·예약 가능 표기만으로 운영자 예약 목적지를 확정하지 않고 보류, 2026-12-16 재확인. |
| Dubai business Club (16 Mạc Thị Bưởi), BOSS Restaurant & KTV (27–29–31 Đường số 9A) | 제3자 소개·중개 목록과 사업자 주소 결과만으로 현재 지점 운영자가 지정한 예약 채널을 확인하지 못했다. 대행 전화·WhatsApp을 추가하지 않고 두 업체 보류, 2026-12-16 재확인. |
| Kim spa (F11 Đường 3A) | [공식 사이트](https://kimmassagequan7.com/)의 지점 주소와 Book us 예약 양식(이름·국가·전화·날짜/시간·요청)이 유지된다. 양식 제출이나 문의는 하지 않았으며 기존 예약 연결 유지, 2027-01-02 재확인. |
| XLIII Specialty Coffee (178A Pasteur) | [공식 지점 예약 화면](https://xliiicoffee.com/en/location/xliii-coffee-hcmc/)의 주소와 이름·연락처·날짜·시간·인원·장소 선택 양식이 기존 연결과 일치한다. 신청하지 않고 기존 예약 연결 유지, 2027-01-02 재확인. |

새로 검증된 경로 변경이나 새로 확정된 주소 불일치·끊어진 링크는 없었다. 운영 코드·업체 데이터는 유지하고 조사 결과·실패 원인·다음 확인일만 기록했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제를 하지 않았다.

## 2026-12-01

기준 main: `98a0062bb001ce6c8f2d06a266a99900f0ef1c96`. 현재 공개 업체 170곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록·최근 업체 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 재확인 예정인 미연결 7곳·기존 연결 3곳을 점검하고, 조사 중 같은 주소의 상호 충돌이 발견된 부뚜막 타오디엔을 추가 보류 기록했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| Dong Pho Restaurant (57 Hồ Xuân Hương) | [공식 연락 페이지](https://www.dongphorest.vn/contact-1)와 홈페이지의 지점 주소·전화·이메일은 유지되나 예약 접수 안내·목적지는 새로 확인하지 못했다. 일반 연락처만으로 예약 버튼을 추가하지 않고 보류, 2026-12-15 재확인. |
| Onsi Spa (등록 08 Nguyễn Thiện Thuật) | [공식 사이트](https://onsispa.com/)는 6/30 Nguyễn Thiện Thuật로 기존 주소 차이가 유지된다. 공식 연락처의 존재만으로 등록 지점과 동일하다고 단정하지 않고 연결 보류, 2026-12-15 또는 등록 정보 변경 시 재확인. |
| 꽌 94 게요리 전문점 (94 Đinh Tiên Hoàng) | 제3자 목록·검색된 도메인만으로 현재 94번지 운영자의 공식 예약 경로를 검증하지 못했다. 다른 주소의 Quán 94·동명 업소 연락처를 추가하지 않고 보류, 2026-12-15 재확인. |
| 1군 맛찬들 (6–8 Tôn Thất Tùng) | [후보 Facebook](https://www.facebook.com/Matchandeulbbq.hcm)은 접근 제한, 후보 matchandeulbbq.com은 403. 제3자 게시물 모음에는 Q1 공사 안내가 있으나 원문·현재 재개 여부를 확인하지 못해 영업 중지나 폐업으로 단정하지 않았다. 현 지점 예약 경로는 보류, 2026-12-15 재확인. |
| Pearl 93 KTV, 넘버원 KTV (104 Ký Con) | 제3자 예약 사이트와 자칭 업소 사이트를 찾았으나 등록 지점의 운영자가 지정한 채널임을 독립적으로 검증하지 못했다. 중개·광고 계정이나 미확인 사이트의 번호를 연결하지 않고 보류, 2026-12-15 재확인. |
| 서울 불고기 (34 Trần Quang Khải) | [기존 사이트 후보](https://seoulbulgoginhatrang.lovable.app/)는 등록 주소·예약 전화를 표시하지만 운영자가 게시한 공식 사이트인지 확인되지 않았다. 연결된 Instagram(seoulbulgogi_nhatrang)·Facebook 공유 목적지는 열람 제한. 기존 보류 유지, 2026-12-15 재확인. |
| NJ184 (184 Trần Hưng Đạo) | [공식 연락 페이지](https://nj184barbershop.com/lien-he)는 시간 초과, 홈페이지는 502. 검색에 보존된 공식 본문은 여전히 0708 999 184를 Đặt lịch로 표기하지만 현재 사이트·외부 계정 본문은 재검증하지 못했다. 일시 오류로 기존 채널을 폐기하거나 일반 번호로 교체하지 않고 연결·확인일 유지, 2026-12-08 재확인. |
| 삼원정 Mỹ Đình | [공식 홈페이지](https://samwonjung.vn/home)의 Booking → My Dinh은 기존 [inline 지점 예약 화면](https://inline.app/booking/samwonjung/mydinh)으로 연결된다. [공식 연락처](https://samwonjung.vn/contact)의 Lô 08-TT4 주소·한국어 086 548 8548·VN/EN 086 546 6946이 일치한다. inline 동적 양식 본문·잔여석은 이번 공개 열람에서 재확인하지 못했다. 기존 온라인·Facebook·전화 연결과 확인일 유지, 2026-12-15 재확인. |
| Doya Jjambbong 7군점 (14 Nội Khu Sky Garden 3) | [공식 연락 페이지](https://doya.vn/lien-he/)의 지점 주소와 079 777 8877이 기존 연결과 같다. Midtown·Thảo Điền·가맹 문의 번호로 대체하지 않고 기존 문의 경로 유지, 2027-01-01 재확인. |
| 부뚜막 타오디엔 (`6a2b3011-8b11-4ee9-a30e-84696bea1c4a`) / 새 주소·상호 충돌 후보 | 등록 주소 22 Đường Số 10, An Khánh에 대해 [DOYA 공식 지점 연락처](https://doya.vn/lien-he/)도 Thảo Điền 지점 주소를 22 Đường số 10, Thảo Điền로 안내한다. 제3자 목록에는 두 상호가 모두 남아 있어 같은 건물 입점·상호 변경·이전·운영 관계는 미확인이다. 부뚜막에 DOYA 전화·예약을 붙이거나 등록 상호·주소를 바꾸지 않고 연결 보류. 2026-12-08 재확인. |

공식 근거가 충분한 새 경로 추가·교체는 없었다. 운영 코드는 유지하고 위 조사 결과·실패 원인·재확인 날짜만 기록했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 업체 데이터 수정·통화·메시지·예약·결제를 하지 않았다.

## 2026-11-30

기준 main: `92f30755e07369b4a7f21be16f00e52ac655d2cd`. 현재 공개 업체 170곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규·최근 등록 정보 변경·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 오늘 재확인 예정인 미연결 7곳과 기존 연결 8곳을 순환 점검했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| Wonton Noodles 44 (44 Lê Quốc Hưng), Cơm 48 (Vĩnh Hội) | Wonton의 제3자 목록이 제시한 Facebook(100043686416337)은 접근 제한으로 운영자·예약/주문 안내를 확인하지 못했다. Cơm 48은 배달·이용 후기뿐이며 등록 장소와 공식 예약 경로를 함께 확인할 근거가 부족하다. 제3자 번호나 동명 업소를 추가하지 않고 보류, 2026-12-14 재확인. |
| 풍투이 (4 Đường Số 2, Hiệp Bình), Sen Trắng Spa (72 Trần Đình Xu) | 풍투이는 중개성 자료만 확인되며 운영자 공식 채널·서비스 범위가 미확인이라 연결하지 않았다. Sen Trắng의 제3자 소개가 연결한 Facebook(profile.php?id=61558113301151)은 열람 제한으로 해당 지점의 예약 목적을 확인하지 못했다. 두 업체 모두 보류, 2026-12-14 재확인. |
| 마루카메 우동 (215 Lý Tự Trọng) | [운영사 공식 지점 목록](https://lotusgroup.com.vn/dia-chi/)의 등록 지점은 유지되지만 해당 지점의 예약·주문 문의 접수 안내를 확인하지 못했다. 일반 지점 정보만으로 예약 버튼을 추가하지 않고 보류, 2026-12-14 재확인. |
| Pizza 4P’s Le Thanh Ton | [공식 지점](https://pizza4ps.com/vn/location/931/)은 여전히 8/15 Lê Thánh Tôn이며 등록 주소는 Vincom Building, Lê Thánh Tôn이다. 기존에 기록·보고한 주소 불일치로 연결 보류를 유지하고 업체·후기는 수정하지 않았다. 2026-12-14 또는 등록 정보 변경 시 재확인. |
| 콩카페 The Manor | [공식 지점 안내](https://congcaphe.com/store-detail/ha-noi/307/cong-caphe-the-mannor)의 The Manor B011–B012와 +84 911 866 509는 유지되나 좌석 예약·주문 접수 목적은 미확인. 보류, 2026-12-14 재확인. |
| 로이스치과 (155 Phạm Thái Bường) | [기존 공식 상담 출처](https://roycedental-vn.com/Onlineconsultation)는 502로 현재 본문·상담 전화를 재검증하지 못했다. 한 번의 접속 오류를 연락처 폐기 근거로 삼지 않고 기존 연결·확인일 유지, 2026-12-07 재확인. |
| 꽌부이 Original, 더 데크 사이공 | [Original 공식 예약 양식](https://quan-bui.com/original/)의 19 Ngô Văn Năm 지점·이름·연락처·날짜·시간·인원 선택과 직원 확정 안내가 유지된다. [The Deck 공식 사이트](https://www.thedecksaigon.com/)의 Reservation은 [기존 TableCheck](https://www.tablecheck.com/en/the-deck-saigon/reserve/landing)로 연결되며 상호·인원·날짜·시간 및 예약 정책이 표시된다. 신청·예약하지 않았으며 두 연결 유지, 2026-12-30 재확인. |
| Tam Quan CN7, Phở Việt Nam (14 Phạm Hồng Thái) | [Tam Quan 공식 사이트](https://www.bunquayphuquoc.com.vn/)의 CN7 · 355 Lê Văn Lương·038 985 6780·기존 Facebook 목적지가 유지된다. [Phở Việt Nam 공식 지점 안내](https://phovietnam.vn/mach-ban-quan-pho-dem-giua-trung-tam-quan-1)의 주소·028 3820 1237·기존 Zalo 목적지도 유지되나 Facebook/Zalo 내부는 열람 제한·로그인 요구로 미확인. 기존 연결 유지, 2026-12-30 재확인. |
| Nha Khoa Blossom, Steak Love The Villa | [Blossom 공식 연락처](https://nhakhoablossom.vn/ve-blossom/thong-tin-lien-he/)의 119–121 Võ Văn Tần·028 2210 3280·기존 Messenger 목적지가 유지된다. Messenger 도착 화면은 로그인 요구로 대화 여부 미확인. [Steak Love 공식 지점 안내](https://steaklove.vn/pages/lien-he)의 290 Điện Biên Phủ·0944 565 557을 대조했다. 다른 지점·공통 대표 번호로 대체하지 않고 기존 연결 유지, 2026-12-30 재확인. |
| Vinpearl Landmark 81, Autograph Collection | [Marriott 공식 예약 화면](https://www.marriott.com/en-us/hotels/sgnak-vinpearl-landmark-81-autograph-collection/overview/)의 720A Điện Biên Phủ와 숙박 날짜·객실·인원 조회가 유지된다. 숙박 운영 주체가 특정되지 않은 별도 Landmark 81·Landmark 1 건물 등록에는 이 경로를 부여하지 않았다. 기존 호텔 예약 연결 유지, 2026-12-30 재확인. |

새로 검증된 경로 변경이나 새로 확정된 주소 불일치·끊어진 링크는 없었다. 운영 코드·업체 데이터는 변경하지 않고 확인 결과·실패 원인·다음 확인일만 기록했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제를 하지 않았다.

## 2026-11-29

기준 main: `c080f2c4553926b3ed3aeb3e8211ed7d31dacf6c`. 현재 공개 업체 170곳과 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록·연결 지점 불일치·기록 없는 미조사 업체는 없었다. 재확인 예정인 미연결 9곳과 기존 문의 경로 3곳을 순환 점검했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 기름진 멜로 Wok of love (48 Hưng Phước 2), 쇼부 푸미흥 (49 Phạm Văn Nghị) | 기름진 멜로의 지점 전화는 [제3자 게시물 모음](https://www.findglocal.com/VN/Ho-Chi-Minh-City/104710352249910/%EA%B8%B0%EB%A6%84%EC%A7%84-%EB%A9%9C%EB%A1%9C-Wok-Of-Love)과 식당 목록에만 확인됐고 운영자의 원문 예약 목적지를 검증하지 못했다. 쇼부는 사업자 주소·과거 이용 후기만으로 현 지점의 공식 예약 채널을 확인하지 못했다. 국내 동명 업소·세무/사업자 번호는 제외. 두 업체 모두 보류, 2026-12-13 재확인. |
| 전봇대 식당 (CT4), 클럽 하우스 (112-TT3 Trần Văn Lai) | 전봇대의 제3자 목록이 연결하는 Facebook 후보(profile.php?id=61555590120381)는 로그인·접근 제한으로 운영자와 예약 목적 미확인. [VGD의 동주소 Club House](https://vgd.com.vn/lien-he/)는 골프 안내이며 등록 식당의 예약 근거로 사용하지 않았다. 두 업체 모두 보류, 2026-12-13 재확인. |
| Every Half Vinhomes Central Park | [공식 지점 목록](https://www.everyhalf.vn/store)의 Store 22 · 208 Nguyễn Hữu Cảnh와 0838 999 020은 유지되나 해당 번호의 좌석 예약·주문 접수 목적을 확인하지 못했다. 일반 연락처만으로 예약 문의 버튼을 추가하지 않고 보류, 2026-12-13 재확인. |
| 산수갑산 (214 Phạm Thái Bường), Bun Moc Thanh Mai (14 Trương Định) | 산수갑산의 예약·상담 결과는 중개 사이트로 운영자 공식 채널이 아니므로 제외. Bun Moc의 제3자 목록이 연결한 Facebook(629717840416280)은 열람 제한으로 지점·예약/주문 안내를 확인하지 못했다. 두 업체 모두 보류, 2026-12-13 재확인. |
| BORNGA Lý Tự Trọng (45 Lý Tự Trọng) | [본가 공식 지점 목록](https://www.bornga.kr/location/)의 주소와 090-131-7335 표기는 유지된다. 지점별 예약 접수 안내를 새로 확인하지 못했으므로 일반 지점 번호만으로 예약 경로를 부여하지 않았다. 기존 보류 유지, 2026-12-13 재확인. |
| 닥터펫 동물병원 (23 Nguyễn Văn Linh) | [등록 병원 Facebook](https://www.facebook.com/BenhvienDr.Pet/)은 접근 제한. [별도 Doctor Pet 사이트](https://doctorpet.vn/)는 여전히 114 Lê Văn Lương으로 기존 주소 불일치가 유지되며 운영 관계·이전 여부는 미확인. 별도 병원의 예약 양식을 연결하지 않고 보류, 2026-12-13 재확인. |
| Phở Thìn Mỹ Đình | [운영사 공식 지점 안내](https://phothinhanoi.vn/gioi-thieu)의 CT9 Mỹ Đình 1층 및 024 3200 6379가 기존 연결과 일치한다. 기존 전화·Facebook 연결 유지, 실제 전화·계정 내부 검증은 하지 않았다. 2026-12-29 재확인. |
| Bánh Mì Huynh Hoa – Lê Thị Riêng | [공식 연락 페이지](https://banhmihuynhhoa.vn/lien-he/) 직접 열람은 403이며 검색에 보존된 공식 본문은 26–30–32 Lê Thị Riêng과 기존 033 8044 646을 포함한다. 일반 영역의 다른 대표 번호를 기존 주문 문의 번호의 폐기 근거로 삼지 않았다. 일시 열람 제한으로 현재 도착 화면 전체는 미확인, 기존 연결·확인일 유지. 2026-12-06 재확인. |
| THREE TABOM SPA | [공식 사이트](https://www.threetabomspa.com/eng)의 The Garden Shopping Mall G+1층·+84 38 430 8587 및 Book Now의 기존 [Facebook 목적지](https://web.facebook.com/threetabomspa)를 확인했다. Facebook 도착 화면은 열람 제한으로 대화 가능 여부는 미확인. 기존 연결 유지, 2026-12-29 재확인. |

검증된 경로 변경이나 새로 확정된 주소 불일치·끊어진 링크는 없었다. 운영 코드와 업체 데이터는 변경하지 않고 점검 결과·실패 원인·다음 확인일만 기록했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 통화·메시지·예약·결제를 하지 않았다.

## 2026-11-28

기준 main: `d7e2486ef04934436f0d3815e865b9da57fe93a5`. 현재 공개 업체 170곳을 읽고 기존 예약·문의 연결 74곳의 id/name/category/address를 대조했다. 신규 등록과 연결 지점 불일치는 없으며, 이전 167곳의 등록 정보 및 11월 27일 기록의 신규 3곳도 유지된다. 기록에 없는 미조사 업체는 없어 확인일이 지난 미연결 후보 15곳과 기존 연결 12곳을 순환 점검했다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| Uraetei Japanese BBQ (545 Trần Hưng Đạo) | [공식 사이트](https://www.uraetei-yakiniku.com.vn/)는 403, [브랜드 Facebook](https://www.facebook.com/uraeteiBBQJapan)은 열람 제한. 제3자 주소·예약 가능 표기만으로 현재 운영자 채널을 추가하지 않았다. 보류, 2026-12-12 재확인. |
| 부뚜막 타오디엔 (22 Đường Số 10), 더 챔버 (21 Nguyễn Như Uyên), Gardenia (CT5 Trần Văn Lai) | 지역 목록·이용자 글·광고 제휴 글·사업자 조회 결과만 발견했다. [부뚜막 지역 목록](https://thaodien.app/vi/venue/butoomac-thao-dien)의 번호와 챔버 광고 문의 계정을 운영자 공식 예약 채널로 간주하지 않았다. 세 지점 모두 보류, 2026-12-12 재확인. |
| 이가철판, 가마솥, 새우공장, 남매식당 (하노이) | 지점별 여행 후기·지역 목록·배달 소개는 있으나 운영자의 공식 예약 안내는 확인하지 못했다. [남매식당 배달 소개](https://welcome.deliveryk.com/top-nha-hang-han-quoc-chuan-vi-tai-ha-noi-deliveryk/)는 좌석 예약 근거가 아니며 국내 동명 새우공장은 제외했다. 네 업체 모두 보류, 2026-12-12 재확인. |
| 꾹각꽌 (10 Đặng Tất), Tib - Hue Restaurant (187 Ter Hai Bà Trưng) | [꾹각꽌 공식 안내](https://cucgachquan.com/vi/an-bua-com-nha/duong-den-cuc-gach-quan.html)는 구형 전화 표기이며 현재 예약 목적의 연락처를 새로 확정하지 못했다. [Tib 연락 페이지](https://www.tib-huerestaurant.com.vn/lien-he/)는 시간 초과. 보류, 2026-12-12 재확인. |
| 행님아 푸미흥·빈홈점, 보배반점 (S36 Sky Garden 1), 바다마트, Quán 79 (44 Đề Thám) | 행님아 지점 자료와 바다마트 공급사 목록·Quán 79 후기만으로 운영자 예약 목적지를 확인하지 못했다. [보배반점 공식 해외 목록](https://bobaebanjum.co.kr/store/foreign_find.php) 공개 목록에는 등록 지점의 주소·전화가 없으며 본사 가맹 문의는 식당 예약이 아니다. 다섯 지점 모두 연결 보류, 2026-12-12 재확인. |
| 바익당 선착장 · 사이공 워터버스 | [공식 선착장](https://saigonwaterbus.com/ben-tau-bach-dang)의 10B Tôn Đức Thắng과 [온라인 예매 안내](https://saigonwaterbus.com/dat-ve-truc-tuyen)의 출발·도착·날짜·좌석·결제 및 편도별 예매 안내가 유지된다. 동적 잔여석·실제 결제는 확인하지 않았다. 기존 연결 유지, 2026-12-28 재확인. |
| 사이공 프린세스 | [공식 달력](https://www.saigonprincess.com.vn/calendar)과 [연락 페이지](https://www.saigonprincess.com.vn/contact)의 승선 장소 05 Nguyễn Tất Thành·예약 문의가 유지된다. 달력 본문은 동적 템플릿으로 실제 날짜별 예약 가능 여부는 미확인. 기존 연결·확인일 유지, 2026-12-12 재확인. |
| 시티투어 버스 · 호치민 2곳 / 하노이 2곳 | [호치민 공식 상품](https://hopon-hopoff.vn/tour/1-round-ho-chi-minh-city-panoramic-bus-tour/)의 낮 중앙우체국·야간 92–96 Nguyễn Huệ, [하노이 공식 상품](https://hopon-hopoff.vn/tour/1-round-hanoi-panoramic-bus-tour/)의 호안끼엠·오페라하우스 집결 안내와 Book Now 목적지가 유지된다. 하노이는 금요일 19:30 이후 오페라하우스로 안내하므로 기존 날짜별 집결 장소 확인 문구를 유지했다. 상품·전자표 진입만 확인했으며 신청·결제하지 않았다. 기존 연결 유지, 2026-12-28 재확인. |
| 렉스 호텔 | [공식 직접 예약 화면](https://www.rexhotelsaigon.com/discover-benefits-of-direct-booking/)의 141 Nguyễn Huệ와 체크인·체크아웃 입력이 유지된다. 기존 연결 유지, 2026-12-28 재확인. |
| NJ184 (184 Trần Hưng Đạo) | [공식 연락 페이지](https://nj184barbershop.com/lien-he)와 홈페이지 직접 응답은 503/시간 초과. 검색에 보존된 공식 페이지는 일반 번호 0938930196과 별도로 기존 0708 999 184를 Đặt lịch(예약)로 명시하므로 일반 번호로 교체하지 않았다. 현행 사이트·외부 채널의 도착 화면 전체는 재검증하지 못했으며 일시 오류를 폐기 근거로 삼지 않았다. 기존 연결·확인일 유지, 2026-12-01 재확인. |
| The View Rooftop Bar, SH Garden Thảo Điền | [The View 공식 안내](https://ducvuonghotel.com/en/restaurant-2/)의 195 Bùi Viện·예약 전화 +84 944 795 522와 [SH Garden 공식 안내](https://shgarden.com.vn/vi/)의 26 Ngô Quang Huy·예약 전화 0965 596 266이 유지된다. SH Garden Facebook 도착 화면은 이번에 재검증하지 않았다. The View Facebook은 접근 제한이고 TikTok은 공식 프로필의 예약 안내를 열람하지 못했으므로 추가하지 않았다. 기존 연결 유지, 2026-12-28 재확인. |
| 카라벨 사이공, 파크 하얏트 사이공 | [Caravelle 공식 연락처](https://www.caravellehotel.com/contact-us/)의 19–23 Lam Son Square·+84 28 3823 4999·객실 예약 이메일과 [Hyatt 공식 안내](https://www.hyatt.com/park-hyatt/en-US/saiph-park-hyatt-saigon)의 2 Lam Son Square·+84 28 3824 1234가 유지된다. 기존 대표전화 안내 유지, 2026-12-28 재확인. |

예약 경로·운영 코드는 변경하지 않고 이번 확인 결과와 다음 확인일만 기록했다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 업체 데이터 수정·통화·메시지·예약·결제를 하지 않았다.

## 2026-11-27

기준 main: `56cfba708e629aaa62211913c20bd9c77a11ae62`. 현재 공개 업체 170곳을 읽고 기존 167곳 및 예약·문의 연결 72곳의 id/name/category/address를 대조했다. 기존 업체의 등록 정보 변경은 없었고 신규 3곳을 우선 조사했다. 기존 순환 점검 대기 항목은 다음 실행으로 이어가며 이번에 재검증한 것으로 처리하지 않는다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| Mayonaka Sushi (`8190a405-b068-4be3-bb6d-1517cb54064f`) | [공식 사이트](https://mayonakasushi.com/en/sushi/)의 175 Đề Thám, 예약 Hotline or Chat 안내와 +84 76 7447999를 확인했다. 운영자가 직접 연결한 [Messenger](https://m.me/215286331667084)·[WhatsApp](https://wa.me/84767447999) 및 전화만 예약 문의로 추가. Messenger 도착 화면은 로그인 요구이며 메시지 전송 가능 여부는 미확인. 2026-12-27 재확인. |
| Yuugatei Mutsumian (`f7a48b65-d56c-475c-8a32-2b67fc2bec44`) | [공식 지점 목록](https://yuugatei.vn/en/he-thong-nha-hang-yuugatei-en/)의 HCM 1 · 15/7 Lê Thánh Tôn과 [공식 예약 양식](https://yuugatei.vn/en/dat-ban-yuugatei-en/)의 지점·이름·전화·날짜·시간·인원 입력을 확인해 예약하기 추가. 신청 접수와 확정을 구분한다. 검색에 나온 booking.mutsumian.vn은 15/1의 다른 지점이므로 제외. 2026-12-27 재확인. |
| Miyakoyaお好み焼き本舗 みやこ屋 (`a3456250-c487-4f64-9a54-bba546461eee`) | 등록 주소는 8/6 Lê Thánh Tôn이나 [브랜드 공식 지점 안내](https://sple.jp/miyakoya/info.html)는 8/11 LE THANH TON이다. 제3자 목록의 8/6과 같은 전화번호만으로 이전·운영 관계를 확정하지 않았다. Instagram(miyakoya.hiramatsu.92)은 열람 제한, Facebook(Miyakoya-Ho-Chi-Minh-1547373408841100)은 접근 불가여서 현 지점·예약 목적 미확인. 연결·등록 주소 수정 없이 보류, 2026-12-11 재확인. |

회원·후기 개인정보나 비밀키를 조회하지 않았고 통화·메시지·예약·결제를 하지 않았다. 공개 업체 데이터는 수정하지 않았다.

## 2026-11-26

기준 main: `6864469f080b997e12d79294867b5da9cbc2eed3`. 공개 업체 167곳과 기존 예약·문의 연결 72곳을 대조했다. 신규·미조사 업체, 등록 정보 변경 및 연결 지점 불일치는 없었다. 미연결 후보는 기록된 다음 확인일에 따라 순환한다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 골든로터스 힐링 월드 (16A Street No. 10) | [공식 지점 안내](https://goldenlotus.world/en/branches)의 주소·전화 028 3823 9000 및 [기존 Zalo](https://zalo.me/2553481319661089451)·[Messenger](https://m.me/JjimJilBangQ3) 목적지가 유지된다. Messenger 도착 화면은 로그인 요구이며 대화 가능 여부는 검증하지 않았다. 기존 연결 유지, 2026-12-26 재확인. |
| 아일라스파 사이공 (141–143 Lê Thị Riêng) | [공식 사이트](https://aylaspa.com/)의 Central Saigon 주소·지점 전화 +84 888 545 767이 기존 연결과 같다. 다른 지점·채용 문의 번호는 적용하지 않았다. 기존 연결 유지, 2026-12-26 재확인. |
| East West Brewing – Sai Gon | [공식 호치민 탭룸 페이지](https://eastwestbrewing.vn/taproom/ho-chi-minh)의 Book a table이 [기존 Facebook](https://www.facebook.com/eastwestbrewing.saigon/)으로 연결된다. Facebook 본문은 접근 제한이므로 실제 메시지 단계는 미확인. 기존 연결 유지, 2026-12-26 재확인. |
| 사이공역 | [베트남철도 공식 사이트](https://vr.com.vn/)의 온라인 예매 버튼은 계속 [dsvn.vn](https://dsvn.vn/)으로 연결된다. 공개 텍스트는 예전 안내 문구를 포함하므로 현행 요금·환불 조건이나 동적 열차 검색 전체를 검증했다고 간주하지 않았다. 기존 예매 연결 유지, 2026-12-26 재확인. |

운영 코드와 업체 데이터는 변경하지 않았다. 회원·후기 개인정보나 비밀키를 조회하지 않았고 통화·메시지·예약·결제를 하지 않았다.

## 2026-11-25

기준 main: `068c8d6390d913e387551e987f341e08b3fddb85`. 공개 업체 167곳과 기존 예약·문의 연결 72곳을 대조했다. 신규·미조사 업체, 등록 정보 변경 및 연결 지점 불일치는 없었다. 미연결 업체는 기록된 다음 확인일에 따라 순환하며 동일 후보를 조기 반복하지 않았다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 강남비비큐 (50 Phan Khiêm Ích) | [공식 사이트](https://gangnambbqhouse.com/)의 지점 주소, 날짜·인원·시간 예약 입력과 직원 확인 후 연락 안내가 유지된다. 예약 요청만으로 확정되지 않는다는 기존 안내·연결 유지. 실제 제출하지 않았으며 2026-12-25 재확인. |
| 떤하이번 (152 Nguyễn Trãi) | [공식 예약 양식](https://tanhaivan.com/dat-ban-tan-hai-van)의 지점 선택과 이름·인원·날짜·시간·연락처 입력이 유지된다. [지점 연락 안내](https://tanhaivan.com/lien-he)의 152–154 Nguyễn Trãi가 등록 152와 일치한다. 일반 연락 블록의 162 표기는 지점 주소를 대체하는 근거로 사용하지 않았다. 기존 연결 유지, 2026-12-25 재확인. |

운영 코드와 업체 데이터는 변경하지 않았다. 회원·후기 개인정보나 비밀키를 조회하지 않았고 통화·메시지·예약·결제를 하지 않았다.

## 2026-11-24

기준 main: `6e196d7f43d89350dc67089bec8fe6d6d918fe1b`. 공개 업체 167곳과 기존 예약·문의 연결 72곳을 대조했다. 신규·미조사 업체, 등록 정보 변경 및 연결 지점 불일치는 없었다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 진순대& 진설렁탕 (17/9 Lê Thánh Tôn) | 기존 운영 주체 불일치 보류 유지. [브랜드 Facebook](https://www.facebook.com/nhahangjinsundae/)은 열람 제한이고 같은 주소의 Jinhan Gukbap 관련 배달·프로필·제3자 목록은 기존 등록 업체와의 운영 관계 및 예약 목적을 입증하지 못한다. [PATO 목록](https://pato.com.vn/products/jin-sundae-17-9-le-thanh-ton)은 이 식당의 예약을 지원하지 않는다고 명시한다. 연결·업체 정보 수정 없이 2026-12-08 재확인. |
| Phong Cua 2 (1067 Bình Quới) | [공식 예약 양식](https://phongcua.com/Booking/Index/3)의 Phong Cua 2 주소와 날짜·시간·인원 입력 항목이 유지된다. 실제 제출하지 않았으며 기존 연결 유지. 2026-12-24 재확인. |
| Haidilao Crescent Mall (6층) | [공식 쇼핑몰 지점 안내](https://www.crescentmall.com.vn/tenants/haidilao)의 6층 지점은 유지되나 [기존 예약 화면](https://haidilaohotpot.vn/en/dat-ban)은 공개 텍스트에서 로딩 표시만 반환해 지점 선택·양식 전체를 재검증하지 못했다. 접속 결과만으로 폐기하지 않고 기존 연결·확인일 유지. 2026-12-08 재확인. |

운영 코드와 업체 데이터는 변경하지 않았다. 회원·후기 개인정보나 비밀키를 조회하지 않았고 통화·메시지·예약·결제를 하지 않았다.

## 2026-11-23

기준 main: `274dafff310565126631546e46a9923a6a5d05ea`. 공개 업체 167곳과 기존 예약·문의 연결 72곳을 대조했다. 신규·미조사 업체, 등록 정보 변경 및 연결 지점 불일치는 없었다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 배베식당 (182 Dương Đình Nghệ) | [지역 업체 목록](https://ekoreatown.net/home/b/korearestaurant/3127)과 여행·배달 소개는 있으나 운영자가 직접 게시한 좌석 예약 채널을 확인하지 못했다. 보류 유지, 2026-12-07 재확인. |
| 하나이발관 (108 Thăng Long), 112 Thăng Long (파티), 고향이발관 본점 (16–18 Hậu Giang) | [하나 소개](https://hcmhp.com/massage/?mod=document&pageid=1&uid=15), [파티 소개](https://vvg-vietnam.com/city/hochiminh/partybar)는 중개·여행 경로이며 고향은 제3자 목록·방문기뿐이다. 등록 지점 운영자 직접 예약 목적지 미확인. 2026-12-07 재확인. |
| 배트맨이발소 (41 Hưng Gia 2), MANONG (40 Hưng Gia 4), 헤어소울 (R2-32 Lý Long Tường) | 배트맨의 여행·예약 중개 계정, [MANONG 업체 목록](https://www.viet-biz.com/en/manong-hair-salon-academy-028-5410-7978), [헤어소울 리뷰 목록](https://topaz.vn/toplist/salon-lam-toc-quan-7)의 번호를 공식 예약 채널로 추가하지 않았다. 운영자가 공개한 지점별 예약 안내 미확인. 2026-12-07 재확인. |
| The Log Restaurant (GEM Center 루프톱) | [공식 예약 안내](https://thelog.com.vn/home/reservations)의 주소와 직접 예약 전화 0975 002 288이 기존 연결과 일치한다. 기존 경로 유지, 2026-12-23 재확인. |
| PAPI Saigon (123 Lê Lợi), CINÉ Saigon (148 Cống Quỳnh) | 기존 [PAPI Instagram](https://www.instagram.com/papi.sgn/)·[Facebook](https://www.facebook.com/p/PAPI-61584855027300/) 및 [CINÉ Instagram](https://www.instagram.com/cine.sgn/)은 요청 제한으로 본문 재확인 불가. 이를 폐업·전화 폐기 근거로 삼지 않았고 기존 경로·확인일 유지. 2026-12-07 재확인. |

운영 코드와 업체 데이터는 변경하지 않았다. 회원·후기 개인정보나 비밀키를 조회하지 않았고 통화·메시지·예약·결제를 하지 않았다.

## 2026-11-22

기준 main: `8f226be8028867555a414f4f6403aeee4ea10941`. 공개 업체 167곳과 기존 예약·문의 연결 72곳을 대조했다. 신규·미조사 업체, 등록 정보 변경 및 연결 지점 불일치는 없었다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 삼원숯불불고기전문점 (49 Hưng Gia 3), 퍼 푸 브엉 (120 Nguyễn Thái Bình) | 등록 주소의 제3자·배달 목록은 있으나 운영자 직접 예약 안내는 미확인. 하노이 삼원정이나 다른 퍼 푸 브엉 지점의 예약 경로를 적용하지 않았다. 보류 유지, 2026-12-06 재확인. |
| 분팃느엉 끼에우 바오 (139 Đề Thám), 한솔식당 (114 Thăng Long) | [끼에우 바오 후보 Facebook](https://www.facebook.com/BunthitnuongKieuBao/)과 [한솔 후보 Facebook](https://www.facebook.com/hansol114a/)은 접근 제한. 제3자 번호·추측 계정 URL은 추가하지 않았다. 2026-12-06 재확인. |
| THE 조선 (11 Phan Khiêm Ích), 금강 식당 (915/9 Lê Thị Kỉnh), D7 spa (77 Lê Văn Thiêm) | 후기·중개·업체 목록만으로 운영자 예약 채널을 검증하지 못했다. [금강 사이트 후보](https://xn--939az0bf4xe1r85i.com/)는 공개 열람 실패로 운영 주체와 현재 주소 표기를 확인하지 못했다. 보류 유지, 2026-12-06 재확인. |
| 드마리스 푸미흥, 경복궁 (52 Hai Bà Trưng) | [드마리스 공식 지점](https://www.dmaris.vn/dmaris-phu-my-hung)의 Lotte Mart 3층 주소와 예약 버튼의 [기존 Zalo 목적지](https://zalo.me/dmarisbuffet)가 유지된다. [경복궁 공식 사이트](https://kbgung.com/)의 주소·전화도 기존 연결과 같다. 경복궁 Facebook 본문은 접근 제한이며 기존 경로 유지. 2026-12-22 재확인. |
| 골든로터스 (15 Thái Văn Lung) | [공식 예약 안내](https://saigonwellness.vn/)의 24시간 전 신청·주말 신청 다음 월요일 확정·당일 전화 안내는 유지된다. 공개 텍스트는 동적 양식 템플릿을 표시해 서비스·시간 선택 완료 여부는 미확인이다. 기존 경로·주의 문구 유지, 2026-12-06 동적 양식 재확인. |

운영 코드와 업체 데이터는 변경하지 않았다. 회원·후기 개인정보나 비밀키를 조회하지 않았고 통화·메시지·예약·결제를 하지 않았다.

## 2026-11-21

기준 main: `5e35fe508724d25d52f27046f68fbfcd2357e9de`. 공개 업체 167곳과 기존 예약·문의 연결 72곳을 대조했다. 신규·미조사 업체, 등록 정보 변경 및 연결 지점 불일치는 없었다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 맛찬들 7군 (49 Cao Triều Phát) | [브랜드 사이트](https://matchandeul.vn/)는 여전히 4 Trường Sơn 탄빈 지점의 예약 안내다. [7군 후보 Facebook](https://www.facebook.com/matchandeulQ7/)은 접근 제한으로 예약 안내를 재확인하지 못했다. 제3자 목록의 번호는 추가하지 않았다. 보류 유지, 2026-12-05 재확인. |
| 괭이부리마을 (48 Cao Triều Phát) | 등록 주소의 방문기는 있으나 운영자가 게시한 예약 채널은 확인하지 못했다. 검색에 함께 나오는 54 Trần Não 동명 업소와 한국 지점 연락처는 제외했다. 이전 동일 주소 타 상호와의 관계도 미확인 상태로 유지한다. 2026-12-05 재확인. |
| 오딧세이 KTV (13 Yersin) | [사이트 후보](https://odysseyktv.com/)의 주소·카카오 예약 표시는 유지되지만 현지 운영자가 지정한 사이트·채널인지 입증할 근거를 확보하지 못했다. 중개 경로는 연결하지 않았다. 보류 유지, 2026-12-05 재확인. |
| 포한푹 (19 Ngô Gia Tự) | [기존 공식 Facebook](https://www.facebook.com/phohanhphuc/) 본문은 공개 열람 실패. 접속 제한만으로 기존 링크를 폐기하거나 제3자 전화번호로 교체하지 않았다. 2026-12-05 재확인. |
| Kim spa (F11 Đường 3A), XLIII Coffee (178A Pasteur) | [Kim 공식 사이트](https://kimmassagequan7.com/)의 주소와 Book us 양식(날짜·시간·요청), [XLIII 공식 지점](https://xliiicoffee.com/en/location/xliii-coffee-hcmc/)의 주소와 인원·날짜·시간·지점 선택 예약 양식이 유지된다. 제출하지 않았고 기존 연결 유지. 2026-12-21 재확인. |

운영 코드와 업체 데이터는 변경하지 않았다. 회원·후기 개인정보나 비밀키를 조회하지 않았고 통화·메시지·예약·결제를 하지 않았다.

## 2026-11-20

기준 main: `9712d82b0d0c1465dcd58087a51f9139ffcae0a9`. 공개 업체 167곳과 기존 예약·문의 연결 72곳을 대조했다. 신규·미조사 업체, 등록 정보 변경 및 연결 지점 불일치는 없었다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| Luxury Anna Spa (172/8A Bạch Đằng) | [기존 공식 예약 문의 화면](https://annaspa.com.vn/ko_KR/contactus)의 주소·전화와 시간·서비스 입력 양식을 재확인했다. 제출하지 않았으며 기존 연결 유지. 2026-12-20 재확인. |
| Weeknd Saigon (66 Huỳnh Thúc Kháng) | [예약 사이트 후보 A](https://weekndsaigon.com/en/book)는 0905806518, [후보 B](https://weekndclubsaigon.com.vn/en/dat-ban)는 0907434139를 안내한다. 같은 주소를 표시하지만 운영 주체와 번호 차이를 해소하지 못해 기존 보류 유지. [wkndsaigon Linktree](https://linktr.ee/wkndsaigon)는 27 Tống Hữu Định의 다른 업소여서 제외했다. 2026-12-04 재확인. |
| 퍼 레 쌀국수 2호점 (303–305 Võ Văn Tần) | [브랜드 사이트](https://phole.vn/)의 주소·일반 연락 전화 0908130100은 확인했지만 좌석 예약 접수 목적을 확인하지 못했다. 예약 문의 경로 추가 보류, 2026-12-04 재확인. |

운영 코드와 공개 업체 데이터는 변경하지 않았다. 데스크톱·모바일 조건의 예약·문의 자동 검사(URL 안전성, 지점 검증, 복사, Back/X/Escape)와 Pages 빌드를 통과했다. 실제 기기·예약 제출 검사는 하지 않았다. 회원·후기 개인정보나 비밀키를 조회하지 않았고 통화·메시지·예약·결제를 하지 않았다.

## 2026-11-19

기준 main: `698f7ccbb60d7954cc88ab346aa7b6c9d9de5ed1`. 공개 업체 167곳과 기존 예약·문의 연결 72곳을 대조했다. 신규·미조사 업체, 등록 정보 변경 및 연결 지점 불일치는 없었다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 담센 문화공원 (워터파크, 3 Hòa Bình) | [기존 공식 예매 화면](https://booking.damsenwaterpark.com.vn/)의 상품 목록과 전자티켓 사용 기한·환불 조건 안내가 유지된다. 결제·발급은 수행하지 않았고 기존 연결 유지. 2026-12-19 재확인. |
| 돈탐 (44 Nguyễn Cừ) | 이용자 방문기·여행 목록은 있으나 [후보 Instagram](https://www.instagram.com/dontamtaodien/) 본문 열람 실패로 운영자가 게시한 예약 안내를 재확인하지 못했다. 제3자 번호는 추가하지 않았다. 2026-12-03 재확인. |
| RaRa Massage (21–23 Hưng Phước 2) | [호텔 공식 서비스 페이지](https://thestarhotel.com.vn/services/rara-massage-and-beauty/)는 502, [별도 사이트 후보](https://rarabeauty.com.vn/)도 열람 실패. 체험단의 사전 예약 지시는 확인됐지만 운영자 직접 안내를 대조하지 못했다. 호텔 객실 예약이나 카카오 ID에서 만든 URL은 추가하지 않았다. 2026-12-03 재확인. |
| Red Bison Grill (56 Phó Đức Chính) | [브랜드 소개 후보](https://redbisongrill.my.canva.site/)는 예약 전화 0901162860을 표시한다. [브랜드 Linktree](https://linktr.ee/redbisongrill)가 연결하는 다른 Canva 페이지의 공개 초기 데이터에는 예약 표시 0996 655 188과 전화 링크 0901162860이 여전히 함께 있다. [Facebook](https://www.facebook.com/redbisongrill)도 접근 제한으로 기존 번호 불일치를 해소하지 못해 보류 유지. 2026-12-03 재확인. |

운영 코드와 공개 업체 데이터는 변경하지 않았다. 회원·후기 개인정보나 비밀키를 조회하지 않았고 통화·메시지·예약·결제를 하지 않았다.

## 2026-11-18

기준 main: `d7578b85f0ee07658684830e27380343c0289a8d`. 공개 업체 167곳과 기존 예약·문의 72곳을 대조했다. 신규·미조사 업체, 등록 정보 변경 및 연결 지점 불일치는 없었다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| Gành Hào Seafood Restaurant (03 Trần Phú) | [공식 예약·연락 안내](https://ganhhao.com.vn/ganhhao/lien-he/)가 Gành Hào 1 주소와 공통 예약 핫라인 `1900 3332`를 게시한다. 이전 지점 전화는 현재 페이지에 없어 현행 핫라인으로 교체하고 베트남 국내용·1호점 지정 안내를 추가했다. 사이트가 게시하는 [지점 Zalo](https://zalo.me/641762361488430095)는 유지. 가짜 페이지·선입금 요구에 대한 운영자의 경고를 안내에 반영했다. 전화 URL은 공식 그대로 사용하고 국제번호를 추측하지 않았다. 2026-12-18 재확인. |
| 137 마사지 (147–149 Hàm Nghi) | [공식 예약 화면](https://quynhnhu137.com/dat-lich)의 지점 주소·날짜·시간·서비스 선택 항목이 유지된다. 실제 제출은 하지 않았고 기존 연결 유지. 2026-12-18 재확인. |
| 베테랑 (126B Hồng Bàng) | [브랜드 사이트](https://veteranbbq.com/)의 나트랑 지점 주소는 확인했다. 다만 Book Your Table Now의 DiningCity 도착 화면은 지점을 확인할 수 없었고 공개 예약 전화·소셜 안내는 하노이 지점용이다. 나트랑 Instagram도 열람 실패. 연결 보류, 2026-12-02 재확인. |
| EmoSpa, 비엔동 마사지 | [EmoSpa 공식 지점](https://www.emospa.vn/en/branches)의 CN2는 193A/7 Nam Kỳ Khởi Nghĩa지만 등록 주소는 도로명뿐이어서 지점 확정 불가. [Hải Thanh Group](https://haithanhgroup.com/)의 비엔동 지점 일반 안내와 호텔 객실 예약은 마사지 예약 근거가 아니며 스파 안내도 재확인하지 못했다. 연결 보류, 2026-12-02 재확인. |
| Orchid Spa, JD68, Palms Bistro, Ichibanken, Dubai KTV, BOSS Restaurant & KTV | 제3자 목록·대행 예약 경로는 제외했다. [Palms 후보 Facebook](https://www.facebook.com/PalmsBistroNhaTrang/)은 접근 제한이며 [Ichibanken 운영사 지점 페이지](https://ichibanken.com/pages/restaurant)는 접근 실패. 등록 지점 운영자가 게시한 현재 예약 경로를 확인하지 못해 보류, 2026-12-02 재확인. |

전화 URL 허용 범위는 기존 국제번호 규칙 외에 검증된 국내 핫라인 `tel:19003332`만 추가한다. 다른 국내 번호·내선·쿼리·해시는 허용하지 않는다. 공개 업체 데이터는 수정하지 않았고 회원·후기 개인정보나 비밀키 조회, 통화·메시지·예약·결제를 하지 않았다.

## 2026-11-17

기준 main: `fa975aa49299644d9f4d504fb282c9ad58d0c9bc`. 공개 업체 167곳과 기존 예약·문의 72곳을 대조했다. 신규·미조사 업체, 등록 정보 변경 및 코드와 등록 정보 간 지점 불일치는 없었다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| Cơm Niêu Sài Gòn (59 Hồ Xuân Hương), 엘 가우초 하이바쯩점 (74/1 Hai Bà Trưng) | [Cơm Niêu 공식 예약 화면](https://comnieusaigon.com/dat-ban-com-nieu-sai-gon)의 지점 주소와 날짜·시간·인원 입력이 유지된다. [El Gaucho 공식 지점](https://elgaucho.asia/vn/en/location/hai-ba-trung)의 주소와 예약 버튼이 유지되며 기존 예약 URL도 HTTP 200으로 지점 페이지를 반환한다. 인증 이후 단계는 미확인. 기존 연결 유지, 2026-12-17 재확인. |
| Dong Pho Restaurant (57 Hồ Xuân Hương), Onsi Spa | [Dong Pho 공식 연락 페이지](https://www.dongphorest.vn/contact-1)는 일반 전화·이메일만 안내하고 예약 목적은 미확인. [Onsi 공식 사이트](https://onsispa.com/)는 6/30 Nguyễn Thiện Thuật로 등록 08과 차이가 유지된다. 연결 보류, 2026-12-01 재확인. |
| 꽌 94 게요리 전문점, 1군 맛찬들 | 94 Đinh Tiên Hoàng의 현재 운영자를 확인하지 못했다. [84번지 업주의 이전 설명](https://znews.vn/chu-quan-tphcm-nho-cuoc-goi-email-cua-michelin-guide-vi-so-lua-dao-post1483520.html)은 94번지에 현재 등록된 업소의 예약 근거가 아니다. [1군 맛찬들 후보 Facebook](https://www.facebook.com/Matchandeulbbq.hcm)은 열람 제한. 연결 보류, 2026-12-01 재확인. |
| Pearl 93 KTV, 넘버원 KTV, 서울 불고기 | KTV 두 곳은 중개·업체 목록과 운영자 공식 경로를 구분할 근거가 부족했다. [서울 불고기 사이트 후보](https://seoulbulgoginhatrang.lovable.app/)는 등록 주소와 예약 전화를 표시하지만 업소가 게시·지정한 사이트인지 확인되지 않았으며 연결된 소셜도 열람 제한. 연결 보류, 2026-12-01 재확인. |
| Millennium Apartment | 공개 등록은 단지명·주소뿐이므로 숙소 운영 주체를 특정할 수 없다. 임의 호스트는 연결하지 않았으며 운영 숙소명 등록 시 재확인. |

운영 코드와 업체 데이터는 변경하지 않았다. 공개 업체 정보만 읽었으며 통화·메시지·예약·결제를 하지 않았다.

## 2026-11-16

기준 main: `8e9f1cad544147dd3f4ec8e9c003f34960b2389d`. 공개 업체 167곳을 기존 예약·문의 연결 71곳 및 점검 이력과 대조했다. 신규·미조사 업체나 등록 정보 변경은 없었다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 콴 부이 가든 / `4eccf861-1154-461b-b257-20a48f8850c6` | [브랜드 지점 소개](https://quan-bui.com/)와 [브랜드 게시물](https://quan-bui.com/co-do-sao-vang-niem-vui-ron-rang/)이 Garden을 55A–55B Ngô Quang Huy로 안내한다. 등록 주소 55A가 포함되며, [공식 지점 페이지](https://quan-bui.com/garden/) 예약 양식의 Garden (1)에는 같은 지점을 55로 표기한다. 기존 보류를 해제하고 Garden 1 지점 예약 신청으로 연결했다. 날짜·시간·인원 입력 후 식당 확정을 확인하도록 안내. 2026-12-16 재확인. |
| OM Nướng Trung Sơn, 시크릿가든 158 Pasteur | [OM 공식 예약 화면](https://booking.omnuong.vn/)에 OM 5 지점·주소와 검색 입력 항목이 유지된다. [시크릿가든 지점 안내](https://secretgardensaigon.com/)의 158 Pasteur 예약 전화는 기존 번호와 일치하며 Facebook 본문은 열람 제한. 기존 연결 유지, 2026-12-16 재확인. |
| 로이스치과 155 Phạm Thái Bường | [기존 온라인상담 출처](https://roycedental-vn.com/Onlineconsultation)의 본문을 공개 열람으로 재확인하지 못했다. 기존 상담 전화를 변경하지 않았다. 2026-11-30 재확인. |
| Wonton Noodles 44, Cơm 48, 풍투이, Sen Trắng Spa (72 Trần Đình Xu) | 후보 Facebook은 공개 열람 제한 또는 제3자 정보뿐이다. Sen Trắng의 사업장 목록은 예약 목적지가 아니며 동명 지점 경로는 제외했다. 2026-11-30 재확인. |
| 마루카메 우동, 랜드마크 81, Landmark 1 | [운영사 지점 목록](https://lotusgroup.com.vn/dia-chi/)에 마루카메 215 Lý Tự Trọng은 확인되지만 공식 브랜드 사이트의 예약 안내는 미확인. 랜드마크 두 곳은 건물 등록만으로 숙소 운영 주체를 특정할 수 없어 임의 호스트를 연결하지 않았다. 마루카메 2026-11-30, 랜드마크는 운영 숙소명 등록 시 재확인. |

공개 업체 데이터만 읽었으며 업체·회원·후기 데이터는 변경하지 않았다. 통화·메시지·예약·결제를 하지 않았다.

## 2026-11-15

기준 main: `228cc8fed5b2786b9b2df2ec285ecf8568a91f21`. 공개 업체 167곳과 기존 예약·문의 연결 71곳을 대조했다. 신규·미조사 업체, 등록 정보 변경, 연결 지점 불일치는 없었다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| FOREMOST Bakery (CT6 Mỹ Đình Sông Đà) | [공식 지점 목록](https://foremostbakery.com/gioi-thieu/)의 CT6 1층과 [공식 주문 안내](https://www.foremostbakery.com/)의 브랜드 공통 주문 전화 `024 6689 9776`을 대조했다. 기존 Facebook은 유지하고 전화 주문 문의를 추가했다. CT6 지점·케이크·수량·수령일을 전달하고 확정 답변을 확인하도록 안내. Facebook 본문은 열람 제한, 2026-12-15 재확인. |
| 갈비로만 미딩점, Cua Nghị Nguyễn 2 (150A Lý Thái Tổ) | 기존 공식 Facebook은 공개 열람 제한. 제3자 번호로 교체하거나 예약 조건을 바꾸지 않았다. 2026-12-15 재확인. |
| 기름진 멜로, 쇼부 푸미흥, 전봇대 식당, 클럽 하우스 | 결제·여행·제3자 업체 목록의 정보만으로 공식 예약 연결을 확인하지 못했다. [클럽 하우스 동주소 골프 안내](https://vgd.com.vn/lien-he/)는 등록 식당의 예약 근거가 아니며 후보 Facebook도 열람 제한. 2026-11-29 재확인. |
| Every Half Vinhomes Central Park | [공식 지점 목록](https://www.everyhalf.vn/store)에 208 Nguyễn Hữu Cảnh 지점 전화는 있으나 예약·주문 접수 목적은 미확인. 2026-11-29 재확인. |
| 산수갑산, Bun Moc Thanh Mai, BORNGA Lý Tự Trọng, 닥터펫 동물병원 | 제3자 상담·배달 경로는 제외. [BORNGA 공식 지점 목록](https://www.bornga.kr/location/)의 45 Lý Tự Trọng 표기는 남아 있으나 현지 예약 접수는 미확인. 닥터펫의 등록 병원 Facebook은 열람 제한이고 [별도 Doctor Pet 사이트](https://doctorpet.vn/)는 114 Lê Văn Lương으로 등록 주소와 다르다. 기존 보류 유지, 2026-11-29 재확인. |

업체 데이터는 변경하지 않았다. 회원·후기 개인정보나 비밀키는 조회하지 않았고 메시지·통화·예약·결제를 하지 않았다.

## 2026-11-14

기준 main: `67e8ac1faa2603400ce95d80a55a252be755dfe8`. 공개 업체 167곳과 기존 예약·문의 연결 71곳을 대조했다. 신규·미조사 업체, 등록 정보 변경 및 연결 지점 불일치는 없었다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| FUME (74/7 Hai Bà Trưng), Hum Signature (34 Võ Văn Tần) | [FUME 공식 프로필](https://beacons.ai/dinewithfume)과 [Hum 공식 사이트](https://hum-dining.vn/en/)에서 각 지점의 기존 TableCheck 목적지를 확인했다. 도착 화면의 상호는 일치하나 공개 열람으로 양식·조건 전체를 재확인하지 못했다. 기존 경로 및 확인일 유지, 2026-12-14 재확인. |
| Shan Dimsum (57–59 Phù Đổng Thiên Vương) | [기존 Facebook](https://www.facebook.com/p/SHAN-DIMSUM-61555667754674/)은 열람 제한. 제3자 전화 정보는 변경 근거로 사용하지 않았다. 기존 연결 유지, 2026-12-14 재확인. |
| 꾹각꽌 (10 Đặng Tất), Tib - Hue Restaurant (187 Ter Hai Bà Trưng) | [꾹각꽌 공식 주소·전화 안내](https://cucgachquan.com/vi/an-bua-com-nha/duong-den-cuc-gach-quan.html)는 여전히 구형 전화 표기이며 좌석 소개는 예약 양식이 아니다. [Tib 연락 페이지](https://www.tib-huerestaurant.com.vn/lien-he/)는 시간 초과로 공식 주소 표기·예약 경로를 재확인하지 못했다. 연결 보류, 2026-11-28 재확인. |
| 행님아 푸미흥·빈홈점, 보배반점 (S36 Sky Garden 1), 바다마트, Quán 79 Restaurant (44 Đề Thám) | 이용자 글·제3자 목록 및 [보배반점 브랜드 소식](https://bobaebanjum.co.kr/community/news_detail.php?id=199)만으로 등록 지점별 운영자 예약 목적지를 확인하지 못했다. 연결 보류, 2026-11-28 재확인. |
| 선라이즈 아파트 (27 Nguyễn Hữu Thọ) | 등록 정보에 예약 대상 숙소명과 공식 운영 주체가 없어 임의 호스트는 연결하지 않았다. 등록 정보 변경 시 재확인. |

운영 코드와 업체 데이터는 변경하지 않았다. 회원·후기 개인정보나 비밀키는 조회하지 않았으며 통화·메시지·예약·결제를 하지 않았다.

## 2026-11-13

기준 main: `da83a37da3929bbecff0a7fbdb9b186ee8a643d0`. 공개 업체 167곳과 기존 예약·문의 71곳을 대조했다. 신규·미조사 업체, 등록 정보 변경 및 코드와 등록 정보 간 지점 불일치는 없었다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 꽌웃웃 (168 Võ Văn Kiệt) | [공식 예약 페이지](https://www.quanutut.com/book)가 열리고 공개 페이지 스크립트에 지점 주소·전화, 예약 양식의 시간·인원 선택과 이메일 확정 안내가 남아 있다. 실제 양식 제출·잔여석은 확인하지 않았다. 기존 연결 유지, 2026-12-13 재확인. |
| Uraetei Japanese BBQ (545 Trần Hưng Đạo) | [브랜드 사이트](https://www.uraetei-yakiniku.com.vn/)는 접근 확인 화면 또는 403만 반환했고 [브랜드 Facebook](https://www.facebook.com/uraeteiBBQJapan)도 열람 제한. [Foody의 지점 정보·2024년 게시물](https://www.foody.vn/ho-chi-minh/uraetei-bbq-pho-dinh-tran-hung-dao/binh-luan)만으로 현재 지점 예약 경로를 확정하지 않았다. 2026-11-27 재확인. |
| 부뚜막 타오디엔 (22 Đường Số 10), 더 챔버 (21 Nguyễn Như Uyên), Gardenia (CT5 Trần Văn Lai) | [부뚜막 지역 목록](https://thaodien.app/vi/venue/butoomac-thao-dien) 등 제3자 자료의 번호·메신저나 배달 정보는 현재 운영자 예약 안내가 아니다. 세 업체 모두 공식 경로 미확인, 2026-11-27 재확인. |
| 이가철판, 가마솥, 새우공장, 남매식당 (하노이) | 이용자 글·지역 식당 목록 및 국내 동명 업체를 제외하면 하노이 등록 지점과 예약 목적지를 함께 검증할 운영자 출처가 없었다. 2026-11-27 재확인. |

운영 코드와 업체 데이터는 변경하지 않았다. 회원·후기 개인정보나 비밀키는 조회하지 않았고 통화·메시지·예약·결제는 하지 않았다.

## 2026-11-12

기준 main: `af93f3525be0854b82a7c75219d50667cf87e637`. 공개 업체 167곳과 기존 예약·문의 71곳을 대조했다. 신규·미조사 업체, 등록 정보 변경 및 코드와 등록 정보 간 지점 불일치는 없었다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| Another Bake Shop (25/27 Nguyễn Bỉnh Khiêm) | [기존 Facebook](https://www.facebook.com/another.sgbakeshop/)과 Instagram의 운영자 게시 내용을 공개 열람으로 재확인하지 못했다. 제3자 목록은 같은 주소에 기존 전화와 다른 번호를 표시하지만 운영자 변경 근거는 아니다. 기존 주문 문의 유지, 2026-12-12 또는 운영자 안내 확인 시 재점검. |
| 오니스시 초밥&참치 하노이점 (21 Ngõ 39 Đình Thôn) | [기존 카카오 오픈채팅](https://open.kakao.com/o/gxpspU3b)의 공개 페이지에 `oni/한끼해`와 기존 참여코드가 표시된다. 이 화면만으로 지점 예약 접수나 채팅 내부는 확인할 수 없으며 [기존 Facebook](https://www.facebook.com/onisushihanoi/)도 접근 제한으로 재확인하지 못했다. 기존 연결 유지, 2026-12-12 또는 운영자 안내 확인 시 재점검. |

운영 코드와 업체 데이터는 변경하지 않았다. 회원·후기 개인정보나 비밀키를 조회하지 않았으며 채팅 참여·통화·예약·결제를 하지 않았다.

## 2026-11-11

기준 main: `02a7a7dc382eaec3d30c5a910eb17823cf801770`. 공개 업체 167곳과 기존 예약·문의 71곳을 대조했다. 신규·미조사 업체, 등록 정보 변경 및 코드와 등록 정보 간 지점 불일치는 없었다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 냐 항 응온 / `acbc3ab7-57bd-474a-86c3-9d62e97db797` | [공식 사이트](https://nhahangngon.com.vn/)의 160 Pasteur 지점 예약 버튼은 `#booking-section`의 전화 안내로 이동한다. 현재 공개 HTML에는 기존 안내의 날짜·시간·인원 입력 양식이 없으며, 스크립트의 양식 처리 함수만으로 실제 신청 가능이라고 판단하지 않았다. 기존 직접 예약을 **예약 문의**로 전환하고 해당 지점이 `Gọi Đặt Bàn Ngay`로 게시한 `028 3827 7131`만 연결했다. 다른 지점 번호·확인하지 않은 소셜 계정은 제외. 2026-12-11 재확인. |
| 벱메인 1·2 (136/9 Lê Thánh Tôn, 165/50 Nguyễn Thái Bình) | [공식 예약 안내](https://bep.mein.vn/)에서 각 지점 Messenger 목적지와 공통 전화 `+84 28 2211 1119`가 유지된다. 1호점 Facebook도 공식 사이트의 게시 링크와 일치. 외부 앱 내부·메시지 전달은 확인하지 않았다. 기존 연결 유지, 2026-12-11 재확인. |
| MIUMIU SPA 2 (2B Chu Mạnh Trinh) | [공식 사이트](https://miumiuspa.com/)의 2호점 주소·전화 `028.6680.2652`, 2호점 WhatsApp 및 브랜드 Facebook 목적지가 기존 연결과 일치. 외부 앱 내부는 미확인. 기존 연결 유지, 2026-12-11 재확인. |

직접 예약 31곳·예약 문의 40곳·교통 예약 7곳. ID·이름·분류·주소 검증과 나머지 연결·지도·회원·후기·혜택 기능을 유지한다. PC·모바일 크기의 JSDOM 예약/문의·URL·전화 복사·뒤로가기 회귀 검사를 수행하며 실제 기기·통화·메시지·예약·결제는 수행하지 않는다. 공개 업체 데이터만 읽었고 데이터베이스는 수정하지 않았다.

## 2026-11-10

기준 main: `7a0706d3972cf8cf745f6c5eefa62b7fab08ffc4`. 공개 업체 167곳과 기존 예약·문의 연결 71곳을 대조했다. 신규·미조사 업체, 등록 정보 변경 또는 연결 지점 불일치는 없었다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 진순대& 진설렁탕 (17/9 Lê Thánh Tôn) | 이전 기록의 운영 주체 불일치 보류를 유지했다. 검색된 후기·배달 목록으로는 현재 운영자를 확정할 수 없고 [브랜드 Facebook](https://www.facebook.com/nhahangjinsundae/)은 공개 열람으로 재확인하지 못했다. 연결·업체 정보 수정 없이 2026-11-24 재확인. |
| Wink Saigon Centre (75 Nguyễn Bỉnh Khiêm) | [Wink 지점 안내](https://wink-hotels.com/hotel/wink-hotel-saigon-centre/)와 [Hyatt 지점 화면](https://www.hyatt.com/unscripted-by-hyatt/en-US/vn100-wink-saigon-centre)의 기존 예약 진입점 유지. 2026-12-10 재확인. |
| 뉴월드 사이공 호텔 (76 Lê Lai), 베이 호텔 호치민 (7 Ngô Văn Năm) | [뉴월드 공식 사이트](https://saigon.newworldhotels.com/en/)와 [베이 호텔 공식 사이트](https://www.bayhotelhcm.com/)의 지점 주소와 예약 버튼을 확인했다. 객실 재고·결제는 확인하지 않았고 기존 연결을 유지했다. 2026-12-10 재확인. |

운영 코드와 업체 데이터는 변경하지 않았다. 회원·후기 개인정보나 비밀키를 조회하지 않았고 통화·메시지·예약·결제를 하지 않았다.

## 2026-11-09

기준 main: `9125ea8d9c93e1e4bb2bb87df1746631b6354cda`. 공개 업체 167곳 및 기존 예약·문의 연결 71곳을 대조했다. 신규·미조사 업체, 이름·분류·주소 변경 및 연결 지점 불일치는 없었다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 배베식당 (182 Dương Đình Nghệ) | [지역 업체 목록](https://ekoreatown.net/home/b/korearestaurant/3127)의 전화·배달 정보와 사이트 공통 예약 문구만 확인됐다. 운영자가 공개한 좌석 예약 목적지는 미확인. 2026-11-23 재확인. |
| 하나이발관 (108 Thăng Long), 112 Thăng Long (파티), 고향이발관 본점 (16–18 Hậu Giang) | [하나이발관 소개](https://hcmhp.com/massage/?mod=document&uid=15), [파티 소개](https://vvg-vietnam.com/city/hochiminh/partybar) 등 제3자 경로는 운영자 예약 근거가 아니다. 고향이발관은 다낭 동명 업체도 검색되어 제외했다. 세 지점 모두 2026-11-23 재확인. |
| 배트맨이발소 (41 Nội Khu Hưng Gia 2), MANONG (40 Hưng Gia 4), 헤어소울 (R2-32 Lý Long Tường) | [채용 목록](https://vn.joboko.com/batman-barber-shop-xci775001), [업체 목록](https://www.viet-biz.com/en/manong-hair-salon-academy-028-5410-7978), [리뷰 목록](https://topaz.vn/toplist/salon-lam-toc-quan-7)에서 주소 후보는 확인되나 운영자 공식 예약 경로는 미확인. 2026-11-23 재확인. |
| Sushi Hokkaido Sachi (139 A–B Nguyễn Trãi) | [공식 지점 목록](https://sushihokkaidosachi.com.vn/en/location/)과 [예약 양식](https://sushihokkaidosachi.com.vn/en/reservation/)의 Nguyễn Trãi 선택·인원·날짜·시간 항목 확인. 기존 연결 유지, 2026-12-09 재확인. |
| Yakiniku Yazawa Saigon | [공식 사이트](https://yazawameat.vn/vi/)에서 기존 [TableCheck](https://www.tablecheck.com/ja/yazawa-saigon/reserve/landing)로 연결되며 식당명과 초기 예약 화면을 확인했다. 기존 연결 유지, 2026-12-09 재확인. |
| 라 브라세리 (235 Nguyễn Văn Cừ, 호텔 2층) | [호텔 공식 식당 페이지](https://hotelnikkosaigon.com.vn/dining/la-brasserie-restaurant/)의 예약 전화와 기존 Zalo 목적지가 유지된다. Zalo 내부 화면은 로그인 제한으로 미확인. 기존 연결 유지, 2026-12-09 재확인. |

운영 코드와 업체 데이터는 변경하지 않았으며, 회원·후기 개인정보나 비밀키를 조회하지 않았다. 통화·메시지·예약·결제는 하지 않았다.

## 2026-11-08

기준 main: `5e2e56113e6496bf10ba04039a5de0c8dfa03cdd`. 공개 업체 167곳과 기존 예약·문의 71곳을 대조했다. 신규·미조사 업체, 등록 정보 변경, 연결 지점 불일치는 없었다. 다음 미연결 후보는 공식 예약 근거가 확보될 때까지 보류한다.

| 업체 | 결과 / 다음 확인 |
| --- | --- |
| 삼원숯불불고기전문점 (49 Hưng Gia 3) | 제3자 목록·채용 안내에서 주소는 확인되나 공식 예약 안내는 미확인. 하노이 삼원정 예약을 적용하지 않았다. 2026-11-22 재확인. |
| 분팃느엉 끼에우 바오 (139 Đề Thám) | 배달 목록은 좌석 예약 근거가 아니며 [브랜드 후보 Facebook](https://www.facebook.com/BunthitnuongKieuBao/)은 접근 제한. 2026-11-22 재확인. |
| 퍼 푸 브엉 (120 Nguyễn Thái Bình) | 검색된 연락처는 제3자 목록 또는 다른 지점 자료. 등록 지점 공식 예약 안내 미확인. 2026-11-22 재확인. |
| THE 조선 (11 Phan Khiêm Ích), 금강 식당 (915/9 Lê Thị Kỉnh) | 등록 주소를 안내하는 자료는 후기·중개 위주이며 운영자 직접 예약 경로 미확인. 2026-11-22 재확인. |
| D7 spa (77 Lê Văn Thiêm) | 같은 지역의 다른 스파 공식 페이지와 제3자 리뷰는 확인됐으나 등록 지점 운영자의 예약 안내 미확인. 2026-11-22 재확인. |
| 한솔식당 (114 Thăng Long) | [지점 후보 Facebook](https://www.facebook.com/hansol114a/)은 접근 제한. 제3자 번호는 추가하지 않았다. 2026-11-22 재확인. |
| 골든로터스 (15 Thái Văn Lung) | [공식 사이트](https://saigonwellness.vn/)의 예약 신청 안내 및 전화가 유지된다. 공개 텍스트로는 동적 양식의 서비스·시간 선택을 끝까지 검증하지 못했다. 기존 경로 유지, 2026-11-22 동적 양식 재확인. |
| 템플리프 사우나 & 스파 (32 Thái Văn Lung) | [공식 예약 양식](https://templeleafsauna.com/bookingonline)의 지점 주소와 날짜·시간·서비스 등 신청 항목 확인. 기존 연결 유지, 2026-12-08 재확인. |
| 아일라스파 사이공 (141–143 Lê Thị Riêng) | [공식 사이트](https://aylaspa.com/)의 지점 전화 유지. 채용용 Zalo·양식은 예약이 아니며 별도 예약 양식은 미확인. 2026-12-08 재확인. |

운영 코드·업체 데이터는 변경하지 않았으며 연락·예약·결제는 하지 않았다.

## 2026-11-07

기준 main: `ddf68dbd7c7589546370160305cc8c604e737215`. 공개 업체 167곳을 기존 기록과 대조했다. 신규 등록, 미조사 업체, 이름·분류·주소 변경 및 기존 예약·문의 71곳의 지점 불일치는 없었다. 운영 코드와 업체 데이터는 변경하지 않았다.

| 업체 / ID | 확인 결과 | 근거 / 다음 확인 |
| --- | --- | --- |
| 맛찬들 - Matchandeul BBQ Quận 7 / `d7614b35-e405-44b4-baf5-21b1bd836c6e` | 브랜드 예약 사이트는 4 Trường Sơn 탄빈 지점을 안내한다. 49 Cao Triều Phát 후보 Facebook은 접근 제한으로 지점과 예약 안내를 확인하지 못해 연결하지 않았다. | https://matchandeul.vn/ · https://www.facebook.com/matchandeulQ7/ · 2026-11-21 또는 7군 공식 예약 안내 확인 시 |
| 괭이부리마을 / `a64e5c03-93ae-4d39-8247-d7a1043db460` | 제3자 목록에는 같은 48 Cao Triều Phát에 우몽이 표시된다. 기존 업체와 동일 운영자인지 또는 입점이 바뀌었는지 공식 출처로 확인하지 못해 상호·연락처를 변경하지 않았다. | https://chintaisaigon.com/buildings/hung-gia/ (제3자 후보) · 2026-11-21 또는 운영자·지점 변경 확인 시 |
| 호치민 가라오케 오딧세이 KTV / `cfcea983-088e-4208-ac22-7fc00b9ba9a6` | 13 Yersin과 카카오 예약 문의를 표시한 사이트는 읽혔지만 현지 운영자가 해당 사이트·채널을 지정했다는 근거를 확인하지 못했다. 중개 경로는 제외했다. | https://odysseyktv.com/ (후보) · 2026-11-21 또는 운영자 공식 연결 확인 시 |
| Opera / `590758f4-d650-4195-a583-15930d8b8632` | 호텔 공식 지점 안내 및 TableCheck의 상호·인원·날짜·시간 선택 초기 화면을 확인했다. 전체 예약 조건과 실제 잔여석은 확인하지 않았으며 기존 연결을 유지했다. | https://www.parkhyattsaigonrestaurants.com/opera · https://www.tablecheck.com/en/park-hyatt-saigon-opera/reserve/landing · 2026-12-07 또는 경로 변경 시 |
| Square One / `4d17d5da-5f7b-4dc0-b49d-01ca48fcd3bd` | 호텔 공식 지점 페이지의 Reserve Now가 기존 TableCheck 목적지로 연결되고 상호·인원·날짜·시간 선택 초기 화면이 표시된다. 전체 예약 조건과 잔여석은 확인하지 않았으며 기존 연결을 유지했다. | https://www.parkhyattsaigonrestaurants.com/square-one · https://www.tablecheck.com/en/park-hyatt-saigon-square-one/reserve/landing · 2026-12-07 또는 경로 변경 시 |

회원·후기 개인정보와 비밀키는 조회하지 않았고 통화·메시지·예약·결제를 하지 않았다.

## 2026-11-06

기준 main: `391f72901f1a1b6ce56e3794fcf96a56ef325664`. 공개 업체 167곳을 전일 목록·기존 확인 항목과 대조했다. 신규 등록, 이름·분류·주소 변경, 미조사 업체 및 기존 연결의 지점 불일치는 없었다.

| 업체 / ID | 확인 결과 | 근거 / 다음 확인 |
| --- | --- | --- |
| Hai Lua Restaurant (구 짬찐) / `e80f3905-28b2-489d-b9f6-dff397f78d9e` | 648 Nguyễn Trãi의 공식 소개와 예약 안내에서 0919 563 338을 확인했다. 국제형 전화만 예약 문의로 추가했다. 중개 사이트·추정 메신저는 연결하지 않았다. | https://hailuaq5.com/ · https://hailuaq5.com/lien-he · 2026-12-06 또는 지점·경로 변경 시 |
| Weeknd Saigon / `99f18bc2-2484-443a-a62a-c6bcfb1644ec` | 두 예약 페이지 모두 66 Huỳnh Thúc Kháng을 표기하나 예약 전화가 각각 0905 806 518과 0907 434 139로 다르다. 운영자가 지정한 현재 목적지와 3층 지점 여부를 추가 대조할 때까지 양식·전화·Zalo를 보류한다. | https://weekndsaigon.com/en/book · https://weekndclubsaigon.com.vn/en/dat-ban · 2026-11-20 또는 공식 계정의 예약 링크 확인 시 |
| 퍼 레 쌀국수 2호점 / `6eefa6d2-42d0-4d03-ac7c-7ff5dd6d962f` | 공식 홈페이지에서 303–305 Võ Văn Tần의 지점 전화는 확인되지만 좌석 예약 접수 안내는 확인하지 못했다. 일반 연락처는 추가하지 않았다. | https://phole.vn/ · 2026-11-20 또는 운영자 예약 안내 확인 시 |
| Sailing Club / `43394a14-497e-4ad9-8c91-062bd48f313a` | 공식 사이트의 72–74 Trần Phú, BOOK NOW Messenger 연결, 예약 문의 전화 +84 85 830 6679를 재확인했다. 기존 경로 유지. | https://sailingclubnhatrang.com/ · 2026-12-06 또는 지점·경로 변경 시 |

회원·후기 개인정보나 비밀키를 조회하지 않았고, 업체 정보 수정·연락·예약·결제를 하지 않았다.

## 2026-11-05

기준 main: `2b273c92fadd201382a2d51c49e9c2b0cf1d2a3f`. 공개 업체 167곳을 다시 읽어 전일 공개 목록·현재 코드·기존 기록과 대조했다. 신규 등록·이름·분류·주소 변경과 미조사 업체는 없으며, 기존 예약·문의 70곳의 ID·이름·분류·주소도 일치한다. 재확인일이 된 미연결 업체와 오래된 기존 경로부터 순환 조사했다. 회원·후기 개인정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 기존 예약 안내 보강 — 목적지 유지

| 업체 / ID | 확인 및 변경 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| 스카이라이트 / `4dd4eb44-4e31-4ec3-b0c7-c5b68913cb29` | 공식 예약 페이지의 `38 Tran Phu` 주소, 이름·날짜·시간·이메일·전화·인원 양식과 VIP 테이블 정책을 확인했다. 기존 URL은 유지하며 최소 3시간 전 신청, 테이블별 최소 주류 주문 조건, VIP 테이블 15분 보관, 신청 후 확정 이메일 대기를 안내에 추가했다. 기존의 ‘테이블 종류 입력’ 표현은 현재 양식의 실제 입력 항목과 구분하여 정리했다. 신청 접수만으로 예약이 확정된다고 표시하지 않는다. | https://skylightnhatrang.com/rooftop-beach-club/booking/ · 2026-12-05 또는 업체명·주소·예약 조건 변경 시 |

### 미연결 업체 순환 조사 — 미반영

| 업체 / ID | 보류 사유 | 근거·후보 출처 / 재확인일 |
| --- | --- | --- |
| 돈탐 - Dontam Thảo Điền / `1c8301f3-df2e-48e6-b275-c692743760f1` | 제3자 목록은 `44 Nguyễn Cừ`와 Instagram 후보 `dontamtaodien`을 안내하지만 프로필 본문을 읽지 못해 운영자가 게시한 현재 예약 안내와 대조하지 못했다. 제3자의 예약 권장·번호를 대신 연결하지 않았다. | https://www.instagram.com/dontamtaodien/ · 2026-11-19 또는 운영자 공식 예약 안내 확인 시 |
| RaRa Massage - 라라 마사지 / `5a5c1eb1-4806-41d8-8010-7aa0308d3c1c` | The Star Hotel의 공식 서비스 페이지에서 `21–23 Hung Phuoc 2`, 전화 `076 35 35 350`, 카카오 ID `rara3535`를 대조했다. 다만 서비스 연락처가 실제 예약 접수용이라는 안내는 확인하지 못했다. 별도 `rarabeauty.com.vn` 후보는 웹 도구에서 접근되지 않고 일반 HTTP 요청은 503이었다. 호텔 객실 Reservation이나 호텔 공통 카카오 경로를 마사지 예약으로 연결하지 않았고, ID에서 카카오 URL도 만들지 않았다. 일회성 오류를 폐업으로 단정하지 않았다. | https://thestarhotel.com.vn/services/rara-massage-and-beauty/ · https://rarabeauty.com.vn/ · 2026-11-19 또는 마사지 예약 안내 확인 시 |
| Red Bison Grill / `80753943-468e-4c76-a10f-eb813d7ce992` | `56 Pho Duc Chinh`의 브랜드 소개 페이지가 `Reservation: 0901162860`과 전화 링크를 제공한다. 그러나 브랜드 Linktree가 연결한 다른 Canva 페이지의 공개 초기 데이터에는 예약 표시 번호 `0996 655 188`과 전화 링크 `0901162860`이 함께 있어 번호가 일치하지 않는다. Facebook은 접근 제한, Instagram은 읽기 오류로 현재 운영자 예약 번호를 교차 확인하지 못했다. 후보 번호·Order Now Messenger를 예약 문의로 추가하지 않았다. | https://redbisongrill.my.canva.site/ · https://linktr.ee/redbisongrill · https://theironbanksaigon.my.canva.site/website-red-bison-grill-sai-gon-i-m · 2026-11-19 또는 운영자 예약 번호 일치 확인 시 |

### 오래된 기존 경로 재확인 — 유지

| 업체 / ID | 결과 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| Lousiane Brewhouse Nha Trang Restaurant & Craft Beer / `d1d8099f-8864-43ef-8025-7f77771b92d1` | 검색 도구는 시간 초과했지만 일반 HTTP 본문에서 `Lot 29 Tran Phu Park`와 테이블 예약 안내, 이름·전화·이메일·날짜·시간·인원 양식을 다시 확인했다. 기존 URL·코드 확인일은 유지했다. | https://louisianebrewhouse.com.vn/contact-us-reservations/ · 2026-12-05 또는 업체명·주소·경로 변경 시 |
| MZ Club - Live Music / `a3c685fa-2d7d-459c-a0bc-f5d6d3cac080` | 검색 도구는 redirect loop 오류였으나 일반 HTTP 본문은 정상으로 `56 Bùi Thị Xuân`과 테이블 예약 신청의 고객명·전화·인원·날짜·시간 항목을 확인했다. 기존 URL·코드 확인일은 유지하고 도구 오류를 끊어진 운영 링크로 단정하지 않았다. | https://mzentertainment.vn/lien-he · 2026-12-05 또는 업체명·주소·경로 변경 시 |

직접 예약 32곳·문의 38곳·교통 예약 7곳의 기존 목적지·연락 채널·지점 검증은 모두 보존했으며, 이번 운영 변경은 스카이라이트 안내·확인일과 스크립트 캐시 버전뿐이다. `booking-links`, `booking-inquiries`, `business-share`, `review-preservation`, `review-vault`, `recommendations` 자동검사와 JavaScript 문법 검사·Pages 빌드를 통과했다. PC·모바일 분기, 안내 표시, 안전한 URL·지점 변경 시 연결 중지, 번호 복사 성공·대체·실패, 뒤로가기·닫기·Escape 및 기존 공유·후기 보존을 검사했다. 지도 UI 검사는 jsdom 자동검사이며 실제 브라우저·실기기 검사나 양식 제출·통화·메시지·예약·결제는 하지 않았다.

## 2026-11-04

기준 main: `a3fb0ac05f369c1a7bcf82186c78b09a90759bba`. 공개 업체 167곳을 다시 읽어 전일 공개 목록·기존 기록과 대조했다. 신규 등록·이름·분류·주소 변경과 미조사 업체는 없으며, 기존 예약·문의 항목 70곳의 ID·이름·분류·주소도 일치한다. 오래된 미연결 업체부터 순환 조사했다. 회원·후기 개인정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 기존 예약 안내 보강 — 목적지 유지

| 업체 / ID | 확인 및 변경 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| 골든로터스 스파 & 마사지 클럽 / `264290b4-1b37-4f6d-bde8-79b54ec467a1` | 공식 페이지 HTTP 본문의 `15 Thai Van Lung` 주소·핫라인 `028 3822 1515`와 한국어·영어 예약 주의사항을 대조했다. 기존 예약 URL을 유지하면서 ‘온라인 신청은 24시간 전’, ‘주말 신청은 다음 월요일 오전 확정 처리 안내’, ‘당일·주말은 공식 전화 +84 28 3822 1515 문의 권장’을 안내에 추가했다. 신청 접수와 예약 확정을 구분한다. 웹 검색에는 동적 예약 템플릿만 읽혀 서비스·시간 선택의 실제 완료 동작은 재검증하지 못했으므로 코드의 기존 전체 경로 확인일은 그대로 두고 이번 정책 확인일만 이 기록에 남긴다. 연도 불명확한 설날 일시 중단 공지는 현재 예약 중단으로 해석하지 않았다. | https://saigonwellness.vn/ · 동적 예약 양식 2026-11-08 또는 접근 가능 시 재확인; 정책 2026-12-04 또는 변경 시 |

### 미연결 업체 순환 조사 — 미반영

| 업체 / ID | 보류 사유 | 근거·후보 출처 / 재확인일 |
| --- | --- | --- |
| 베테랑 / `0baa661e-1952-4b6d-86ea-fccb4727b41f` | `126B Hồng Bàng`의 전화·Instagram 후보는 제3자 소개에서 확인됐지만 후보 프로필 본문을 읽지 못해 현재 운영자 예약 안내와 대조하지 못했다. 제3자 번호는 추가하지 않았다. | https://www.instagram.com/veteran.nt/ · 2026-11-18 또는 운영자 공식 안내 확인 시 |
| Orchid Spa / `2960a6fd-0ce1-4bf5-9155-00b47ff8f8de` | `160 Hoàng Hoa Thám`의 번호는 제3자 목록에서만 확인됐고, 게시된 과거 business.site 후보는 접근되지 않았다. 현재 운영자 예약 출처를 확인하지 못했으며 동명 타지역 스파 경로를 연결하지 않았다. | https://spa-orchid-nha-trang.business.site/ · https://www.viet-biz.com/orchid-spa_8R-092-242-47-77 · 2026-11-18 또는 운영자 공식 안내 확인 시 |
| 비엔동 마사지 / `ac1027bd-ad76-4acf-ac3c-eab085c2beea` | Hải Thanh Group 사이트가 `Massage Viễn Đông · 275A Phạm Ngũ Lão`와 지점 전화를 안내한다. 다만 홈페이지 예약 양식은 Minh Tâm 호텔 객실용이며 연결된 스파·사우나 안내는 404였다. 마사지 예약 접수용이라는 공식 안내를 확인하지 못해 호텔 예약 양식·일반 연락처를 대신 연결하지 않았다. | https://haithanhgroup.com/ · https://haithanhgroup.com/dich-vu-spa-va-xong-hoi/ · 2026-11-18 또는 스파 예약 안내 복구 시 |
| EmoSpa / `d409c044-29b6-42e4-943d-6687441ee97a` | 브랜드 사이트는 CN2 `193A/7 Nam Kỳ Khởi Nghĩa`의 예약 양식·전화·게시된 Zalo 경로를 제공한다. 하지만 등록 주소는 도로명뿐이어서 정확히 같은 지점인지 확정하지 못했다. 후보 연락처를 연결하거나 회원 등록 주소를 보완·수정하지 않았다. | https://www.emospa.vn/ · https://www.emospa.vn/en/branches · 2026-11-18 또는 정확한 지점 일치 확인 시 |
| JD68 Skybar Live music / `04837257-b449-4732-bf1b-1af5bf29a081` | `09 Biệt Thự`의 예약 안내는 제3자 사이트 위주였다. 검색된 Nightclub.com.vn은 직접 ‘공식 제휴 업소가 아님’과 대행 확인 절차를 안내하므로 해당 핫라인을 운영자 공식 채널로 추가하지 않았다. | https://nightclub.com.vn/en/jd68-skybar-nt · 2026-11-18 또는 운영자 공식 예약 안내 확인 시 |
| Nhà Hàng Palms Bistro Nhatrang / `41609e6e-168c-44f3-b405-ce401583acb8` | `50 Lê Thánh Tôn`의 Facebook 후보는 로그인·접근 제한 화면뿐이었다. 제3자 목록마다 전화가 달라 운영자 예약 안내로 대조하기 전 번호·Facebook·Messenger를 추가하지 않았다. | https://www.facebook.com/PalmsBistroNhaTrang/ · 2026-11-18 또는 공식 안내 접근 가능 시 |
| 一番軒 Ramen Ichibanken【Nha Trang】 / `6b45f811-303d-49da-9c60-9f70a815f8db` | 기존 운영사 지점 페이지를 다시 읽으려 했으나 접근 오류로 본문을 확보하지 못했다. `161 Nguyễn Thiện Thuật` 지점의 예약 접수용이라는 근거를 추가 확인하지 못해 보류했다. 일회성 오류를 폐업·예약 중단으로 단정하지 않았다. | https://ichibanken.com/pages/restaurant · 2026-11-18 또는 공식 지점·예약 안내 접근 가능 시 |
| 호치민 두바이 가라오케 (Dubai business Club) / `d7cf7e7f-8257-4ce5-8721-93b54db3c535` | `16 Mạc Thị Bưởi` 관련 결과는 여행·커뮤니티·예약 중개 목록 위주였다. 운영자가 직접 제공한 지점 예약 목적지를 확인하지 못해 대행 연락처를 추가하지 않았다. | https://en.hcmntalk.com/partner/dubai-karaoke · 2026-11-18 또는 운영자 공식 안내 확인 시 |
| BOSS Restaurant & KTV / `75651b0f-953e-46bb-92b1-95aeab31bd94` | `27-29-31 Đường số 9A`의 예약 번호가 여러 중개·목록 사이트에 있으나 운영 주체가 게시한 예약 안내는 확인하지 못했다. 서로 다른 대행 번호와 WhatsApp을 추가하지 않았다. | https://en.hcmntalk.com/partner/boss-ktv · 2026-11-18 또는 운영자 공식 안내 확인 시 |

### 기존 경로 재확인 — 유지

| 업체 / ID | 결과 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| 템플리프 사우나 & 스파 / `ab1794e5-1897-4a13-920d-688b6cdffaa7` | 공식 예약 페이지에서 `32 Thai Van Lung`과 이름·전화·이메일·연락수단·인원·희망시간·서비스 입력 양식을 다시 확인했다. 기존 예약 목적지를 유지하며 양식 제출은 하지 않았다. | https://templeleafsauna.com/bookingonline · 2026-12-04 또는 업체명·주소·경로 변경 시 |

기존 직접 예약 32곳·문의 38곳·교통 예약 7곳의 목적지·채널·지점 검증과 기존 확인일은 모두 보존했다. 이번 운영 코드 변경은 골든로터스 1곳의 안내 문구뿐이며 신규 경로 추가는 없다. `booking-links`, `booking-inquiries`, `business-share`, `review-preservation`, `review-vault`, `recommendations` 검사와 JavaScript 문법 검사·Pages 빌드를 통과했다. 문의 이력 검사는 첫 병렬 실행에서 불일치가 있어 검사 기준·이력 코드를 바꾸지 않고 단독 재실행하여 통과했다. PC·모바일 분기, URL·지점 검증, 확정 안내, 번호 복사·뒤로가기·닫기·Escape 및 공유·후기 보존을 점검했다. 지도 UI 검사는 jsdom 자동검사이며 실제 브라우저·실기기 검사는 아니다. 실제 통화·메시지·예약·결제는 하지 않았다.

## 2026-11-03

기준 main: `426122db5b6c21ad7560dc6e47f6b1b8a2a5ef07`. 공개 업체 167곳을 다시 읽고 전일 공개 목록과 대조했다. 신규 등록·이름·분류·주소 변경은 없고, 기존 예약·문의 항목 69곳의 ID·이름·분류·주소도 일치한다. 신규 미조사 업체가 없어 오래된 미연결 업체를 순환 조사했다. 회원·후기 개인정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 공식 예약 문의 추가

| 업체 / ID | 검증 및 변경 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| Mắm Restaurant - Hidden Vietnamese Flavors / `ba762ccb-09a4-4bed-9211-6fc7c90ed68f` | 공식 연락 페이지의 `72 Nguyễn Thiện Thuật` 주소가 등록 지점과 일치한다. 홈페이지의 `GỌI ĐẶT BÀN` 버튼은 `tel:0938881618`로 연결되고, 운영자 게시물의 테이블 예약 안내도 같은 주소·전화 `093 888 1618`을 명시한다. 국제 형식 전화 `+84 93 888 1618`만 ‘예약 문의’로 추가했다. 방문 날짜·시간·인원을 알리고 확정 답변을 확인하도록 안내한다. 일반 문의 양식을 직접 예약 양식으로 표시하거나 전화번호로 Zalo·메신저 URL을 만들지 않았다. | https://www.mamrestaurant.com/ · https://www.mamrestaurant.com/pages/lien-he · https://www.mamrestaurant.com/blogs/news/mot-ngay-kham-pha-nha-trang-va-bua-com-am-long-tai-nha-hang-mam · 2026-12-03 또는 업체명·주소·경로 변경 시 |

### 미연결 업체 순환 조사 — 미반영

| 업체 / ID | 보류 사유 | 근거·후보 출처 / 재확인일 |
| --- | --- | --- |
| Millennium Apartment / `875f7d7b-8bcf-4ce1-a024-215f931a58d5` | 현재 공개 등록 정보가 여전히 아파트 단지명·주소뿐이어서 숙박 운영 주체를 특정할 수 없다. 임의 호스트·중개인 경로를 대신 연결하지 않았다. | 현재 공개 업체명·분류·주소 대조 · 2026-11-17 또는 운영 숙소명 등록 시 |
| Dong Pho Restaurant / `daf724d4-6645-4c93-a49b-a0e44509e5b5` | 공식 홈페이지·연락 페이지는 `57 Hồ Xuân Hương`과 기존 전화를 안내하지만 예약 접수용이라는 운영자 안내를 확인하지 못했다. 제3자의 예약 권장 문구만으로 연결하지 않았다. | https://www.dongphorest.vn/ · https://www.dongphorest.vn/contact-1 · 2026-11-17 또는 운영자 예약 안내 확인 시 |
| 꽌 94 게요리 전문점 / `b0d7d3fd-7187-46ad-a4d5-3b77a973691b` | 등록 주소 `94 Đinh Tiên Hoàng`의 정보는 제3자 목록 위주였다. `84 Đinh Tiên Hoàng`의 Quán Thuý 94와 등록 지점의 운영 주체를 동일하다고 확정하지 않아 다른 지점 연락처는 연결하지 않았다. | https://www.momo.vn/page/9810136 · 2026-11-17 또는 등록 지점의 운영자 공식 안내 확인 시 |
| Onsi Spa / `3ba7e578-703e-4766-b00a-2e20129c1c50` | 공식 사이트가 현재도 `6/30 Nguyen Thien Thuat`을 안내하며 등록 주소 `08 Nguyễn Thiện Thuật`과 차이가 있다. 2026-09-18 별도 감사 기록의 주소 불일치 보류를 유지한다. 공식 번호·카카오 ID가 있어도 등록 지점에 연결하거나 업체 주소를 수정하지 않았다. | https://onsispa.com/ · docs/booking-facebook-audit-20260918.md · 2026-11-17 또는 지점 주소 일치 확인 시 |
| 1군 맛찬들 / `f0edaaeb-47d5-40cd-b638-55a99ebb1d6b` | `6-8 Tôn Thất Tùng` 지점의 예약 홍보는 제3자 재게시 페이지에서 확인됐지만 Facebook 후보는 접근 제한으로 읽지 못했다. 재게시된 전화·Zalo 번호만으로 공식 채널을 추가하지 않았다. | https://www.facebook.com/Matchandeulbbq.hcm · 2026-11-17 또는 운영자 공식 예약 안내 접근 가능 시 |
| Nhà Hàng Pearl - 93 ktv (구 스카이) / `1d3b7912-0bd4-437c-aaf1-3fd184504c92` | `93 An Dương Vương` 예약 소개는 여러 업소를 취급하는 중개 사이트 위주였다. 등록 Plus Code 위치·운영 주체·공식 예약 목적지를 함께 확인하지 못해 중개 연락처를 제외했다. | https://ezbooking.com.vn/dia-diem/karaoke-pearl-93-an-duong-vuong/ · 2026-11-17 또는 운영자 공식 안내 확인 시 |
| 호치민 가라오케 넘버원 KTV NO1 KARAOKE / `5853e6a2-c8dc-4e1d-aadb-0baac67468f3` | `104 Ký Con` 주소·예약 안내는 제3자 여행·중개 목록에서 확인됐다. 등록 업소 운영자가 직접 제공한 예약 경로를 확인하지 못해 카카오톡·텔레그램 대행 연락처를 추가하지 않았다. | https://perfectviet.com/ho-chi-minh/ktv/numberone-karaoke-ho-chi-minh/ · 2026-11-17 또는 운영자 공식 안내 확인 시 |
| 서울 불고기 / `0d587bab-fd3b-4c76-84e8-dd91c69dd706` | `34 Trần Quang Khải` 관련 검색 결과는 여행·후기 자료 위주였다. 이전 사이트 제작 플랫폼 후보의 공식 운영자 관계를 추가 입증할 예약 안내를 찾지 못해 보류했다. | https://kr.trip.com/restaurant/vietnam/nha-trang/detail/seoul-bulgogi-150985894/ · 2026-11-17 또는 운영자 공식 연결 확인 시 |

### 오래된 기존 경로 재점검 — 유지

| 업체 / ID | 결과 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| Opera / `590758f4-d650-4195-a583-15930d8b8632` | 공식 지점 페이지의 Park Hyatt Saigon·예약 문의 안내와 기존 TableCheck 목적지가 유지된다. 연결 대상은 검색 도구에서 시간 초과하여 예약 양식을 재확인하지 못했다. 기존 URL·이전 확인일을 유지하고 일회성 접속 실패를 예약 중단으로 단정하지 않았다. | https://www.parkhyattsaigonrestaurants.com/opera · https://www.tablecheck.com/en/park-hyatt-saigon-opera/reserve/landing · 2026-11-07 또는 예약 양식 접근 가능 시 |
| Square One / `4d17d5da-5f7b-4dc0-b49d-01ca48fcd3bd` | 공식 지점 페이지의 Park Hyatt Saigon·예약 문의 안내가 기존 TableCheck 화면으로 계속 연결된다. 대상에서 상호·인원·날짜·시간 선택 초기 화면만 읽혔으므로 전체 예약 조건을 다시 검증했다고 표시하지 않았다. 기존 URL·이전 확인일을 유지했다. | https://www.parkhyattsaigonrestaurants.com/square-one · https://www.tablecheck.com/en/park-hyatt-saigon-square-one/reserve/landing · 2026-11-07 또는 전체 예약 양식 접근 가능 시 |

기존 직접 예약 32곳·문의 37곳·교통 예약 7곳의 데이터와 채널은 모두 보존하고 문의 1곳만 추가했다(직접 예약 32·문의 38·교통 7). 추가 후 70개 업체의 지점 정보가 현재 공개 정보와 일치한다. `booking-links`, `booking-inquiries`, `business-share`, `review-preservation`, `review-vault`, `recommendations` 검사와 JavaScript 문법 검사·Pages 빌드를 통과했다. 문의·직접 예약 구분, URL·지점 검증, 전화번호 복사 성공·대체·실패, 뒤로가기·닫기·Escape, 기존 공유 및 후기 보존을 점검했다. 지도 내부 PC·모바일 분기는 jsdom 자동검사이며 실제 브라우저·실기기 검사는 아니다. 실제 통화·메시지·예약·결제는 하지 않았다.

## 2026-11-02

기준 main: `887eca5c1fd94d3b879b15481b2ae5c4f91899f3`. 공개 업체 167곳을 다시 읽었으며 전일 이후 신규 등록·이름·주소 변경은 없다. 현재 업체 ID 전체에 조사 이력이 있고 기존 예약·문의 항목 69곳의 ID·이름·분류·주소도 공개 등록 정보와 일치한다. 오래된 미연결 업체부터 순환 조사했다. 회원·후기 개인정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 미연결 업체 순환 조사 — 연결 보류 유지

| 업체 / ID | 결과 | 근거·후보 출처 / 재확인일 |
| --- | --- | --- |
| Wonton Noodles 44 / `9fec28d7-5d32-4660-8fcb-0beccc643b88` | `44 Lê Quốc Hưng` 관련 검색 결과는 제3자 안내 위주이며 기존 Facebook 후보는 접근 제한으로 내용을 읽지 못했다. 운영자의 현재 예약·문의 안내를 확인하지 못해 번호·계정을 추가하지 않았다. | https://www.facebook.com/p/Hủ-Tiếu-Mì-Hoành-Thánh-44-100043686416337/ · 2026-11-16 또는 운영자 공식 안내 확인 시 |
| Cơm 48 / `a4669782-fc0d-442c-8896-4aef59e04532` | 제3자 자료의 `K28 Cư Xá Vĩnh Hội`와 등록된 Vĩnh Hội 지도 위치를 운영자 공식 출처로 함께 대조하지 못했다. 기존 Facebook 후보도 읽지 못해 연결을 보류했다. | https://www.facebook.com/100027918353286/ · 2026-11-16 또는 운영자·지점 확인 시 |
| 마루카메 우동 / `8048b1f0-8bf8-4103-8391-4cdacfd83c3c` | 운영사 Lotus Group의 지점 목록에서 `215 Lý Tự Trọng`을 확인하여 이전의 ‘현재 공식 지점 목록에 없음’ 사유를 정정한다. 운영사가 직접 연결하는 브랜드 사이트는 `www.marukameudon.vn`이며 접근 시 403, 공식 Facebook·TikTok도 내용을 읽지 못했다. 운영사 연결 Lotus Delivery의 공통 주문 전화는 배달 주문용이므로 좌석 예약 경로로 추가하지 않았다. `marukameudon.com` 목록만으로 현재 지점 유무를 판단하지 않는다. | https://lotusgroup.com.vn/dia-chi/ · https://lotusgroup.com.vn/thuong-hieu/thuong-thuc-mon-an-nhat-ban-chuan-vi-cung-marukame-udon/ · https://lotusdelivery.vn/pages/phuong-thuc-dat-hang-va-giao-hang · 2026-11-16 또는 공식 좌석 예약 안내 확인 시 |
| 풍투이 / `e523f843-7a83-4477-bcd1-11c047f520cb` | 공식 Facebook 후보에서 접근 제한 화면만 읽혔다. `4 Đ. Số 2`의 제3자 스파 소개·다른 번호를 운영자 예약 안내로 채택하지 않았다. | https://www.facebook.com/massagephungthuy.net/ · 2026-11-16 또는 운영자 공식 예약 안내 확인 시 |
| 콴 부이 가든 / `4eccf861-1154-461b-b257-20a48f8850c6` | 등록 주소 `55A Ngô Quang Huy`와 공식 지점 페이지의 `55 Ngo Quang Huy` 차이가 유지된다. 기존 주소 불일치 보류를 유지하고 업체·후기 정보는 수정하지 않았다. | https://quan-bui.com/garden/ · 2026-11-16 또는 업체 주소 변경 시 |
| Sen Trắng Spa & Wellness-GỘI ĐẦU DƯỠNG SINH & MASSAGE BODY QUẬN 1 / `51c33dbd-d6ff-4232-9e1f-af36dae3495d` | `72 Trần Đình Xu` 검색은 제3자 사업자·스파 목록 위주였다. 검색된 예약 이메일·Facebook은 `7/2 Phùng Khắc Khoan`의 동명 스파가 안내하는 경로여서 등록 지점에 연결하지 않았다. 채용 연락처도 제외했다. | https://www.tripadvisor.com/Attraction_Review-g293925-d2417715-Reviews-Sen_Trang_Spa-Ho_Chi_Minh_City.html · 2026-11-16 또는 등록 지점의 운영자 공식 안내 확인 시 |
| 랜드마크 81 / `56fcf9f7-2d0b-48a2-b472-a6d95f36056b`, Landmark 1 – Vinhomes Central Park / `763cbbd5-4c92-48de-9c57-bc68309bde60` | 현재 공개 등록 정보가 여전히 건물명·주소뿐이어서 숙박 운영 주체를 특정할 수 없다. 같은 건물의 호텔·임의 호스트·중개인 경로를 대신 연결하지 않았다. | 현재 공개 업체명·분류·주소 대조 · 2026-11-16 또는 운영 숙소명 등록 시 |

### 오래된 기존 경로 재점검 — URL·채널 변경 없음

| 업체 / ID | 결과 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| XLIII Specialty Coffee / `b028e325-1bbf-41a7-967a-384cfe78b4d9` | 공식 지점 페이지의 `178A Pasteur`와 이름·전화·날짜·시간·인원·지점을 입력하는 Reservation information 양식을 다시 확인했다. 기존 직접 예약 경로를 유지했다. | https://xliiicoffee.com/en/location/xliii-coffee-hcmc/ · 2026-12-02 또는 업체명·주소·경로 변경 시 |
| Kim spa / `bedc2ca1-07b3-4c7f-b49a-8d5f5cc4d1cd` | 공식 페이지의 `F11 3A Street`와 Book us 양식의 이름·국가·전화·Date & Time, Requests 및 BOOK NOW를 다시 확인했다. 검색 도구는 시간 초과했지만 일반 HTTP 본문은 읽혔다. 기존 직접 예약 경로를 유지했다. 공개 카카오 ID나 WhatsApp 번호에서 별도 계정 URL을 추측하지 않았다. | https://kimmassagequan7.com/ · 2026-12-02 또는 업체명·주소·경로 변경 시 |
| 로이스치과 호치민 / `bad22e55-f097-4202-beb2-f2aa82893110` | 공식 사이트의 공개 검색 결과에는 `155 Phạm Thái Bường`과 기존 상담전화 `035.511.2255`가 유지된다. 온라인상담 본문은 403으로 직접 재확인하지 못해 기존 경로와 코드의 이전 확인일을 유지하고 다른 번호를 추가하지 않았다. | https://roycedental-vn.com/ · https://roycedental-vn.com/Onlineconsultation · 2026-11-16 또는 공식 본문 접근 가능 시 |

새 예약·문의 경로나 새 주소 불일치·끊어진 경로가 확인되지 않아 운영 코드·기존 확인일은 바꾸지 않고 이 순환 점검 기록만 갱신한다. 직접 예약 32곳·문의 37곳·교통 예약 7곳은 그대로다. `booking-links`, `booking-inquiries`, `business-share`, `review-preservation`, `review-vault`, `recommendations` 검사와 JavaScript 문법 검사·Pages 빌드를 통과했다. URL·지점 검증, 전화번호 복사 성공·대체·실패, 뒤로가기·닫기·Escape, 기존 공유 및 후기 보존을 점검했다. 관련 PC·모바일 분기는 jsdom 자동검사이며 실기기 검사는 아니다. 양식 제출·실제 통화·메시지·예약·결제는 하지 않았다.

## 2026-11-01

기준 main: `18c0c4f0847f9bbfa85cbe8445b955711a2c1125`. 공개 업체 167곳을 다시 읽었으며 전일 이후 신규 등록·이름·주소 변경은 없다. 현재 ID 전체에 조사 이력이 있고 기존 예약·문의 항목은 ID·이름·분류·주소가 공개 등록 정보와 일치한다. 미연결 업체 중 마지막 확인일이 오래된 대상을 순환 조사했다. 회원·후기 개인정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 공식 온라인 예약 추가 — 기존 문의 경로 병행

| 업체 / ID | 검증 및 변경 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| 삼원정 / `949be81f-6a88-4b1c-a187-426c4a1e2c95` | 운영자 홈페이지의 Booking → My Dinh 목적지를 그대로 사용했다. 실제 브라우저의 공개 예약 화면에서 `Lô 08-TT4 Mỹ Đình – Mễ Trì, Trần Văn Lai` 주소, 1~10인 선택 항목, 날짜 변경 및 시간 선택 버튼 표시를 확인했다. 날짜만 2026-11-03으로 바꾸어 확인했으며 시간 선택·연락처 입력·예약 신청은 하지 않았다. 기존 문의 화면에 별도 ‘예약하기’를 추가하고 Facebook·한국어 전화·VN/EN 전화를 모두 보존했다. 예약 화면의 ‘당일 예약은 전화’ 안내를 반영하고 온라인 확정 내용과 업소의 확정 답변을 구분하도록 안내했다. | https://samwonjung.vn/home · https://samwonjung.vn/contact · https://inline.app/booking/samwonjung/mydinh · 2026-12-01 또는 업체명·주소·경로 변경 시 |

삼원정의 문의 화면에 공식 예약 링크를 함께 표시하는 `booking` 채널을 추가했다. 승인된 `inline.app`의 지점 예약 경로만 허용하고 쿼리·해시·유사 도메인·인증정보·비표준 포트는 차단한다. 신규 지점이나 회원 입력 URL에 예약 링크를 추측해 부여하지 않는다. 기존 직접 예약 목록 32곳·문의 목록 37곳·교통 예약 7곳은 유지하며, 삼원정 1곳은 문의 화면에서 직접 예약도 병행한다.

### 기존 문의 재확인

| 업체 / ID | 결과 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| Doya Jjambbong 도야짬뽕 / `94f96d79-adf6-492f-9929-c41c6c67d9fb` | 공식 연락 페이지에서 `14 Nội Khu Sky Garden 3`와 지점 전화 `079 777 8877`을 다시 확인했다. 기존 전화 문의 경로를 유지했다. | https://doya.vn/lien-he/ · 2026-12-01 또는 업체명·주소·경로 변경 시 |
| 갈비로만 Galbi roman / `1a0a4dee-cb01-496e-8b88-cfb2d3589972`, FOREMOST Bakery / `7576a9e9-d3c0-48c8-849b-9306dda2079c` | 공식 Facebook 접근 제한으로 현재 예약·주문 안내를 다시 읽지 못했다. 기존 경로와 이전 확인일을 유지하고 번호·계정을 추측해 교체하지 않았다. | https://www.facebook.com/galbiroman20tt4tvl/ · https://www.facebook.com/foremostbakery/ · 2026-11-15 또는 공식 안내 접근 가능 시 |

### 미연결 업체 순환 조사 — 미반영

| 업체 / ID | 보류 사유 | 근거·후보 출처 / 재확인일 |
| --- | --- | --- |
| 기름진 멜로 Wok of love / `8a223915-df17-415e-a160-13e8b57f5e62` | `48 Hưng Phước 2`의 예약 가능 표시는 제3자 식당·결제 목록에서 확인됐고 채용 공고에도 연락처가 있으나, 실제 예약 접수용이라는 운영자 안내는 확인하지 못했다. 채용 연락처나 중개 번호는 추가하지 않았다. | https://www.momo.vn/page/10056965 · 2026-11-15 또는 운영자 공식 예약 안내 확인 시 |
| 쇼부_푸미흥(shobu) / `29619f89-a828-4575-9db3-31c9aa0b34ec` | `49 Phạm Văn Nghị`의 제3자 여행·사업자 목록만 확인됐다. 여러 과거 운영 법인 표기만으로 현재 운영 주체·공식 예약 계정을 확정하지 않았다. | https://www.tripadvisor.com/Restaurant_Review-g293925-d26999896-Reviews-Sho_Bu-Ho_Chi_Minh_City.html · 2026-11-15 또는 운영자 공식 안내 확인 시 |
| 전봇대 식당 / `67d5c6b6-4691-44d9-be94-69e198002658` | 하노이 미딩 지점의 이용자·여행 소개만 확인됐고 운영자가 직접 게시한 예약·문의 목적지는 찾지 못했다. 여행·카지노 대행사의 연락처는 제외했다. | https://star.purplesky.kr/305 · 2026-11-15 또는 운영자 공식 안내 확인 시 |
| 클럽 하우스(CLUB HOUSE) / `dfc92c65-d462-4414-839c-fbda28d2974b` | 기존 Facebook 후보는 접근 제한으로 내용을 읽지 못했다. 같은 `112 TT3 Trần Văn Lai`를 골프 Club House로 안내하는 운영자 사이트도 있어 등록 식당과 운영 주체·예약 용도가 같은지 확정하지 못했다. | https://www.facebook.com/clup.house.2024/ · https://vgd.com.vn/gioi-thieu/ · 2026-11-15 또는 운영자·예약 용도 확인 시 |
| Every Half Coffee Roasters - Vinhomes Central Park / `05a66481-b681-4396-a6e4-a26a52dee87b` | 공식 지점 페이지에서 `208 Nguyễn Hữu Cảnh`와 지점 전화를 다시 확인했지만 예약·주문 접수용이라는 안내는 찾지 못했다. 일반 지점 연락처만으로 예약 버튼은 추가하지 않았다. | https://www.everyhalf.vn/store · https://www.everyhalf.vn/location · 2026-11-15 또는 공식 예약 안내 확인 시 |
| 산수갑산 / `fa132895-394c-4ccc-b375-e3664ee4d49c` | `214 Phạm Thái Bường`의 제3자 예약 상담 소개 외에 등록 지점의 현재 운영자 공식 예약 목적지를 확인하지 못했다. 다른 도시·동명 업소 연락처는 제외했다. | 등록 지점·공식 채널 검색 · 2026-11-15 또는 운영자 공식 안내 확인 시 |
| Bun Moc Thanh Mai / `b0519cbc-5bbe-41f6-a5c3-9c963a1e089e` | `14 Trương Định`의 전화·배달 후보는 제3자 목록에서만 확인됐다. 운영자가 공개한 예약·주문 안내와 대조하지 못해 번호와 Facebook 주소를 추측해 추가하지 않았다. | https://www.viet-biz.com/b%C3%BAn-m%E1%BB%99c-thanh-mai_10-0838-232-885 · 2026-11-15 또는 운영자 공식 안내 확인 시 |
| BORNGA LÝ TỰ TRỌNG (본가) / `6eedea50-86b9-4597-8947-a116200ad934` | 브랜드 공식 국제 지점 목록에는 `45 Ly Tu Trong`이 계속 남아 있지만 현재 예약 접수 안내·현지 영업 여부를 공식 출처로 재확인하지 못했다. Facebook 접근 제한과 제3자 목록의 상충 정보를 이유로 기존 보류를 유지하며 폐업으로 단정하지 않았다. | https://www.bornga.kr/location/ · https://www.facebook.com/Nhahang.BorngaVietNam/ · 2026-11-15 또는 현지 운영자 공식 예약 안내 확인 시 |
| 닥터펫 동물병원 / `b25dd726-99e3-4b06-925d-a79c57c09ca8` | `23 Nguyễn Văn Linh`의 기존 공식 Facebook은 접근 제한으로 재확인되지 않았다. 검색된 Doctor Pet 예약 홈페이지는 `114 Lê Văn Lương`의 다른 주소를 안내하며 등록 병원과 운영 주체가 같다는 근거를 확인하지 못해 연결하지 않았다. | https://www.facebook.com/BenhvienDr.Pet/ · https://doctorpet.vn/ · 2026-11-15 또는 등록 병원의 운영자 공식 안내 확인 시 |

실제 브라우저에서 확인한 것은 삼원정의 공개 온라인 예약 화면이다. 운영 지도 내부 PC·모바일 분기는 jsdom 자동검사이며 실기기 검사는 아니다. `booking-links`, `booking-inquiries`, `business-share`, `review-preservation`, `review-vault`, `recommendations` 자동검사와 JavaScript 문법 검사·Pages 빌드를 통과했다. 온라인 예약/문의 라벨 구분, URL·지점 검증, 전화번호 복사 성공·대체·실패, 뒤로가기·닫기·기존 공유 및 후기 보존을 검사했다. 실제 통화·메시지·예약·결제는 하지 않았다.

## 2026-10-31

기준 main: `cabe7dbe392687895d13926a825ad64a283e144c`. 공개 업체 167곳을 다시 읽었으며 전일 이후 신규 등록·이름·주소 변경은 없다. 모든 현재 업체 ID에 조사 이력이 있고, 직접 예약·문의 항목의 ID·이름·분류·주소가 현재 공개 정보와 일치한다. 오래된 미연결 업체와 재확인일이 된 업체를 우선 조사했다. 회원·후기 개인정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 공식 예약·문의 경로 개선

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| 꽌부이-오리지널 / `c6b8a22b-f577-42ca-8381-37218a4677c5` | `19 Ngô Văn Năm` 주소와 지점 페이지의 Reservations·예약 양식을 대조했다. 공통 홈페이지 대신 해당 지점 페이지로 예약 URL을 구체화했다. 날짜·시간·인원과 Original 지점을 선택하고 식당의 확정 연락을 기다리도록 안내한다. 양식 제출·실제 예약은 하지 않았다. | https://quan-bui.com/original/ · 2026-11-30 또는 업체명·주소·경로 변경 시 |
| Tam Quan - Phu Quoc Noodle Soup - District 7 / `3d1f25fa-91cd-442e-80ac-7f14311d6e7b` | 공식 사이트의 CN7 `355 Lê Văn Lương`, 공통 전화 `038 985 6780`, 공식 사이트가 직접 제공하는 기존 Facebook 목적지를 재확인했다. 기존 채널은 그대로 두고 공통 브랜드 계정·전화에 CN7 지점 문의임을 밝히도록 안내를 보강했다. Facebook 내부 내용은 접근 제한으로 재확인하지 못했다. | https://www.bunquayphuquoc.com.vn/ · 2026-11-30 또는 업체명·주소·경로 변경 시 |

### 기존 경로 재확인·보류

| 업체 / ID | 결과 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| 더 데크 사이공 / `890c1003-06f9-482b-b601-bfa9a8b6e2ff` | 공식 사이트의 `38 Nguyễn Ư Dĩ` 주소와 Reservation이 연결하는 기존 TableCheck 화면의 인원·날짜·시간 선택 및 예약 정책을 확인했다. 기존 예약 URL을 유지했다. | https://www.thedecksaigon.com/ · https://www.tablecheck.com/en/the-deck-saigon/reserve/landing · 2026-11-30 또는 경로 변경 시 |
| Hum Signature / `6eb2c0b0-8052-4d23-8753-ef143725ae6a` | 공식 사이트는 `34 Võ Văn Tần`과 Hum Signature TableCheck 연결을 계속 제공한다. 연결 대상에서는 상호·초기 로딩 화면만 읽혔고 기존 베트남어 예약 양식의 조건을 재확인하지 못했다. 경로와 이전 확인일을 유지하며 접속 실패를 예약 중단으로 단정하지 않았다. | https://hum-dining.vn/en/homepage/ · 2026-11-14 또는 예약 양식 접근 가능 시 |
| Shan Dimsum / `5994cfb9-ba8c-485b-b4ed-7a3e4a4740dc` | 공식 Facebook 접근 제한으로 지점·연락처를 재확인하지 못했다. 기존 경로·이전 확인일은 유지하고 다른 계정·번호를 추가하지 않았다. | https://www.facebook.com/p/SHAN-DIMSUM-61555667754674/ · 2026-11-14 또는 운영자 공식 안내 확인 시 |

### 미연결 업체 순환 조사 — 미반영

| 업체 / ID | 보류 사유 | 근거·후보 출처 / 재확인일 |
| --- | --- | --- |
| Pizza 4P’s Le Thanh Ton / `a229bbfc-41eb-4749-8da2-4cedecaff5e7` | 공식 주소는 여전히 `8/15 Le Thanh Ton`이고 등록 주소는 `Vincom Building, Lê Thánh Tôn`이다. 기존에 보고한 불일치로 예약 연결 보류를 유지하며 업체·후기는 변경하지 않았다. | https://pizza4ps.com/vn/location/931/ · 2026-11-30 또는 등록 주소 변경 시 |
| 콩카페(코코넛커피) / `32013328-bd5c-4240-943a-a9d1c013755f` | 공식 The Manor 지점 주소와 전화는 유지되나 예약·주문 문의 용도는 확인하지 못했다. 일반 지점 연락처만으로 예약 버튼을 추가하지 않았다. | https://congcaphe.com/store-detail/ha-noi/307/cong-caphe-the-mannor · 2026-11-30 또는 서비스·등록 정보 변경 시 |
| 바다마트 / `0eb12884-1311-42c1-9946-cb7ecc19be48` | 등록 하노이 지점 주소와 연락처 후보는 제3자 업소록·이용자 글에서만 확인됐다. 운영자가 직접 공개한 예약·주문 목적지는 찾지 못했다. | https://www.vietgogo.net/bd · 2026-11-14 또는 운영자 공식 안내 확인 시 |
| Quán 79 Restaurant / `e8105420-72b1-4ada-ab63-ac61281dc530` | `44 Đề Thám`의 전화·예약 가능 표시는 제3자 목록에서 확인되지만 운영자 공식 목적지로 검증하지 못했다. 동주소 다른 업소의 Facebook은 연결하지 않았다. | https://restaurantguru.com/Quan-79-Ho-Chi-Minh-City-4 · 2026-11-14 또는 운영자 공식 안내 확인 시 |
| 행님아 푸미흥점 / `51674249-5744-4afb-8e83-871e4c4572a8`, 행님아 빈홈점 / `9c41a143-ca03-44a4-b7f6-b00a7af09a31` | `55 Hưng Phước 4`·Landmark 6 지점의 이용자 글·여행 목록만 확인됐다. 공통 운영 주체와 현재 지점별 공식 예약 목적지를 확인하지 못해 제3자 번호는 추가하지 않았다. | https://triple.guide/restaurants/ebeed6cd-852e-49ce-8389-c809b5dc89e4 · 2026-11-14 또는 운영자 공식 안내 확인 시 |
| 보배반점 (bao vat) / `c47b7eda-0056-4b7e-a8c8-d9b33af22296` | 검색된 한국 브랜드의 해외 진출 안내와 타 지점 이용자 글만으로 `S36 Sky Garden 1` 등록 업소의 운영 주체·예약 경로를 확정할 수 없어 연결하지 않았다. | https://bobaebanjum.co.kr/community/news_detail.php?id=199 · 2026-11-14 또는 등록 지점의 운영자 공식 안내 확인 시 |
| 꾹각꽌 / `faddd6f0-e059-482e-82d5-d65802b3b34f` | 공식 사이트에서 `10 Đặng Tất`을 대조했지만 연락처는 과거 지역번호 표기이고 Chọn bàn은 좌석 소개일 뿐 예약 양식이 아니다. 현재 번호·예약 방법을 운영자 공식 출처로 재확인하지 못했고 Facebook도 접근 제한이다. 제3자 번호나 번호 변환을 추측해 추가하지 않았다. | https://cucgachquan.com/vi/an-bua-com-nha/duong-den-cuc-gach-quan.html · https://cucgachquan.com/vi/mam-com-gia-dinh-viet-nam/chon-ban.html · 2026-11-14 또는 현재 공식 예약 안내 확인 시 |
| Tib - Hue Restaurant / `403ffc4a-8096-4bbc-8c19-f207d013c5a1` | 등록 주소 `187 Ter Hai Bà Trưng`과 공식 안내 `187 Hai Bà Trưng`이 같은 지점 표기인지 여전히 확정하지 못했다. 공식 연락 페이지에는 502·시간초과도 관찰되어 기존 보류를 유지했다. | https://www.tib-huerestaurant.com.vn/lien-he/ · 2026-11-14 또는 공식 주소 설명 확인 시 |
| 선라이즈 아파트 / `62ce61c8-090a-4e5e-a603-134cdbe11ab0` | 현재 공개 등록 정보도 주거단지명·주소뿐이며 운영 숙소명·공식 예약 주체가 없다. 임의 호스트·중개인 경로는 조사·추가하지 않았다. | 공개 등록 정보 재대조 · 2026-11-14 또는 운영 숙소명·공식 예약 주체 등록 시 |

직접 예약 32곳, 문의 37곳, 교통 예약 7곳을 유지한다. `booking-links`, `booking-inquiries`, `business-share`, `review-preservation`, `review-vault`, `recommendations` 자동검사와 JavaScript 문법 검사·Pages 빌드를 통과했다. jsdom에서 PC·모바일 분기의 예약·문의 UI, 외부 URL·지점 일치 검증, 전화번호 복사 성공·대체·실패, 뒤로가기·닫기와 기존 주소 복사·공유·후기 보존을 검사했다. 실제 기기·외부 앱 응답·예약 확정 검사는 아니며 통화·메시지·예약·결제를 하지 않았다.

## 2026-10-30

기준 main: `bd63c73f5273ec83e7dc2e5869cd90b027f76fe1`. 공개 업체는 167곳이며 2026-10-29 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 모든 현재 업체 ID에 조사 이력이 있어 가장 오래 미확인 상태로 남은 업체와 재확인일이 도래한 업체를 우선 조사하고, 오래된 공식 경로도 함께 점검했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 공식 문의 경로 추가·근거 개선

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| Nha Khoa Blossom / `0de5fe8b-8033-4b7c-a6c8-085d826f8e51` | 등록 주소 `119 Võ Văn Tần`을 운영자 공식 사이트의 `119-121 Võ Văn Tần` 및 운영 법인 안내와 대조했다. 공식 사이트에 직접 게시된 Messenger 목적지와 대표전화 `028 2210 3280`을 예약 문의에 추가하고, 기존 Facebook은 유지했다. 근거는 과거 Facebook 게시물에서 공식 연락 페이지로 교체했다. 사이트의 상담 신청은 진료 확정이 아니므로 직접 예약으로 표시하지 않는다. Messenger는 로그인 화면으로 연결되어 계정 내부 내용·응답 여부는 확인하지 못했다. | https://nhakhoablossom.vn/ve-blossom/thong-tin-lien-he/ · https://nhakhoablossom.vn/ve-blossom/ · 2026-11-30 또는 업체명·주소 변경 시 |
| Steak Love The Villa / `16846a28-1150-4a14-9502-484af685e13f` | 운영자 공식 연락 페이지에서 `290 Điện Biên Phủ`와 지점 전화 `0944 565 557`, 공통 Facebook 연결을 재확인했다. 근거를 과거 행사 게시물에서 지점별 공식 연락 페이지로 교체하고 기존 문의 경로는 유지했다. Facebook 계정 내부 내용은 접근 제한으로 재확인하지 못했다. | https://steaklove.vn/pages/lien-he · 2026-11-30 또는 업체명·주소 변경 시 |

### 기존 경로 재확인

| 업체 / 경로 | 재확인 결과 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| Vinpearl Landmark 81, Autograph Collection / 직접 예약 | 공식 Marriott 페이지에 `720A Điện Biên Phủ` 지점과 날짜·인원·객실 조회가 유지된다. 기존 예약 URL은 변경하지 않았다. | https://www.marriott.com/en-us/hotels/sgnak-vinpearl-landmark-81-autograph-collection/overview/ · 2026-11-30 또는 경로 변경 시 |
| Phở Việt Nam / 예약 문의 | 공식 사이트에서 `14 Phạm Hồng Thái` 지점, 전화 `028 3820 1237`, 기존 Zalo 목적지를 재확인했다. Zalo 계정 내부 내용은 로그인 화면으로 확인하지 못했으며, 기존 공식 사이트가 제공한 경로만 유지했다. | https://phovietnam.vn/mach-ban-quan-pho-dem-giua-trung-tam-quan-1 · 2026-11-30 또는 업체명·주소 변경 시 |

### 미연결 업체 순환 조사 — 미반영

| 업체 / ID | 확인하지 못한 부분 | 재확인일 |
| --- | --- | --- |
| The Chamber Pub & Bar / `a4698bdc-e9b8-4fd2-b061-8f65cf431877` | `21 Nguyễn Như Uyên`의 연락처 후보는 제3자 식당 목록과 예약 대행사에서만 확인됐다. 서로 다른 후보 번호를 운영자 공식 예약 경로로 인정하지 않았다. | 2026-11-13 또는 운영자 공식 안내 확인 시 |
| Gardenia / `b92714e9-f6d9-49e6-bbf3-0b720105e906` | `CT5 Trần Văn Lai`의 배달 플랫폼·사업자 정보만 확인됐다. 운영자가 공개한 예약 문의 목적지가 없고, 제3자 사업자 표기를 폐업 근거로 단정하지 않았다. | 2026-11-13 또는 운영자 공식 안내 확인 시 |
| 이가철판 / `72abddb1-e9c5-4f2b-9892-a81a15c32d02` | Đình Thôn·Trần Văn Lai 일대 이용자 여행 게시물만 확인됐고, 등록 지점과 예약 연락 경로를 함께 입증하는 운영자 공식 출처는 찾지 못했다. | 2026-11-13 또는 운영자 공식 안내 확인 시 |
| 가마솥 / `4c615d96-7159-4871-a41d-8fb701ca142d`, 새우공장 / `bb3e3275-db27-4664-a3b3-bb25422e0515`, 남매식당 / `653b75e4-38d5-48a1-a816-bac0621ebacb` | 등록된 하노이 지점의 이용자 블로그·제3자 소개만 확인됐다. 한국 소재 동명 브랜드나 비공식 연락처는 제외했으며 현재 운영자의 공식 예약·문의 경로는 확인하지 못했다. | 2026-11-13 또는 운영자 공식 안내 확인 시 |
| Uraetei Japanese BBQ / `fa8772d6-b3eb-4b32-ac9f-a17b4c0dbc5f` | 공식 사이트가 403 또는 접속 실패로 지점 목록을 읽을 수 없었다. 제3자 목록의 `543-545-547 Trần Hưng Đạo`와 브랜드 전화만으로 등록 지점의 예약 문의 경로를 추가하지 않았다. 접근 제한을 우회하지 않았다. | 2026-11-13 또는 공식 지점 안내 접근 가능 시 |
| 부뚜막 타오디엔 / `6a2b3011-8b11-4ee9-a30e-84696bea1c4a` | `22 Đường Số 10`의 전화·Zalo·WhatsApp 후보는 제3자 목록에서만 확인됐다. 운영자가 직접 공개한 목적지가 없어 연결하지 않았다. | 2026-11-13 또는 운영자 공식 안내 확인 시 |

Blossom 공식 연락 페이지는 내용을 확인한 뒤 재접속 시 일시적인 503·시간초과도 관찰됐다. 연락처 폐기나 폐업으로 단정하지 않으며 출처 접근 상태는 2026-11-06에 먼저 재확인한다.

직접 예약 32곳, 문의 37곳, 교통 예약 7곳을 유지한다. 현재 공개 업체 목록과 ID·이름·분류·주소가 모두 일치했다. `booking-inquiries`, `booking-links`, `business-share`, `review-preservation`, `review-vault`, `recommendations` 자동검사와 JavaScript 문법 검사·Pages 빌드를 통과했다. jsdom에서 PC·모바일 분기의 예약·문의 UI, 안전한 URL·외부 링크 속성, 전화번호 복사 성공·대체·실패, 뒤로가기·닫기, 기존 주소 복사·공유와 후기 보존 동작을 검사했으며 실제 기기·외부 앱 응답 검사는 아니다. 실제 통화·메시지·예약·결제는 수행하지 않았다.

## 2026-10-29

기준 main: `5d0384322e628b7534bd8c17dbde54f9a675ea62`. 공개 업체는 167곳이며 2026-10-28 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 운영 기록과 예약 데이터에 모든 현재 업체 ID가 남아 있어 마지막 확인일이 오래된 공식 문의 경로를 순차 점검했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 공식 근거 경로 개선·재확인

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| Phở Thìn Mỹ Đình / `500ccf1c-201f-4837-abd1-f465c4317a21` | 운영사 공식 사이트에서 CT9 Mỹ Đình 지점 주소와 전화 `024 3200 6379`를 다시 확인했다. 기존 Facebook 페이지 대신 지점 목록이 있는 공식 사이트를 근거 페이지로 사용하고, 기존 공식 Facebook·전화 문의 경로는 유지했다. | https://phothinhanoi.vn/gioi-thieu · 2026-11-29 또는 업체명·주소 변경 시 |
| Bánh Mì Huynh Hoa - Lê Thị Riêng / `af1acd65-08fc-4f97-8040-83aa2b90f1d2` | 운영사 공식 연락 페이지에서 `26–30–32 Lê Thị Riêng` 지점과 주문 전화 `033 8044 646`을 다시 확인했다. 기존 Facebook 게시물 대신 공식 연락 페이지를 근거로 사용하고 Facebook·전화 문의 경로는 유지했다. | https://banhmihuynhhoa.vn/lien-he/ · 2026-11-29 또는 업체명·주소 변경 시 |
| THREE TABOM SPA / `e29a5622-8556-4fee-9814-85089929cbd7` | 공식 사이트의 The Garden Shopping Mall G+1층 주소, `Book Now` Facebook 목적지, 전화 `+84 38 430 8587`이 유지되는 것을 확인했다. | https://www.threetabomspa.com/eng · 2026-11-29 또는 업체명·주소 변경 시 |

### 이번 재확인 — 변경 보류

| 업체 / ID | 확인하지 못한 부분 | 재확인일 |
| --- | --- | --- |
| Another Bake Shop / `2508c6e3-494f-43b9-811f-fcd4096894c9` | 공식 Facebook 프로필 내용을 다시 읽지 못했다. 제3자 공개 목록의 전화가 기존 검증 번호와 달라 공식 변경으로 단정하지 않고 기존 경로를 유지했다. | 2026-11-12 또는 운영자 공식 안내 확인 시 |
| 오니스시 초밥&참치 하노이점 / `f5bdf96e-c292-46ae-bbd6-4b5bdebe25d7` | 공식 Facebook 프로필이 검색·접근 제한으로 재확인되지 않았다. 이용자 게시물의 전화가 기존 검증 번호와 달라 운영자 공식 변경 근거가 확인될 때까지 기존 경로를 유지했다. | 2026-11-12 또는 운영자 공식 안내 확인 시 |

직접 예약 32곳, 문의 37곳, 교통 예약 7곳을 대상으로 지점 ID·이름·분류·주소 일치, 공식 URL 제한, PC·모바일 예약·문의 UI, 외부 링크 속성, 전화번호 복사, 뒤로가기·닫기를 관련 테스트와 빌드로 검사한다. 실제 통화·메시지·예약·결제는 수행하지 않는다.

## 2026-10-28

기준 main: `7a2ac6b4d07a71d6d80c3778f264900a76c6fb3b`. 공개 업체는 167곳이며 2026-10-27 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 운영 기록에 모든 현재 업체 ID가 남아 있어 마지막 확인일이 오래된 공식 예약·문의 경로를 순차 점검했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 공식 직접 예약 경로 개선

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| 렉스 호텔 / `d2a04f77-2218-4101-b9be-3fdf172a8958` | 등록 주소 `141 Nguyễn Huệ`를 공식 호텔 주소와 대조했다. 기존 공식 홈페이지 대신 체크인·체크아웃 날짜를 입력하고 객실을 조회할 수 있으며 직접 예약 혜택과 즉시 확인 메일을 안내하는 공식 예약 화면으로 연결을 구체화했다. | https://www.rexhotelsaigon.com/discover-benefits-of-direct-booking/ · 2026-11-28 또는 경로 변경 시 |

### 기존 예약·문의 경로 재확인

| 업체 / 경로 | 재확인 결과 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| NJ184 Vietnam Head Spa & Massage / 예약 문의 | 공식 사이트에서 `184 Trần Hưng Đạo` 주소와 예약 전화 `0708 999 184`가 유지되는 것을 확인했다. Zalo·WhatsApp·Facebook은 외부 서비스 접근 제한으로 이번 실행에서 프로필 내용을 다시 읽지 못해 이전 검증 경로를 유지했다. | https://nj184barbershop.com/ · 2026-11-28 또는 업체명·주소 변경 시 |
| The View Rooftop Bar / 예약 문의 | Duc Vuong Hotel 공식 식당 페이지에서 `195 Bùi Viện`의 7~9층 지점과 테이블 예약 전화 `+84 944 795 522`가 유지되는 것을 확인했다. Facebook은 로그인 제한으로 프로필 내용을 다시 확인하지 못해 이전 검증 경로를 유지했다. | https://ducvuonghotel.com/en/restaurant-2/ · 2026-11-28 또는 업체명·주소 변경 시 |
| SH Garden Thảo Điền / 예약 문의 | 공식 사이트에서 `26 Ngô Quang Huy` 지점, 예약 전화 `0965 596 266`, 공통 공식 Facebook 계정이 유지되는 것을 확인했다. | https://shgarden.com.vn/vi/ · 2026-11-28 또는 업체명·주소 변경 시 |
| 카라벨 사이공 / 예약 문의 | 공식 연락 페이지에서 `19-23 Lam Son Square`, 대표전화 `+84 28 3823 4999`, 객실 예약 담당 이메일이 유지되는 것을 확인했다. Facebook은 접근 제한으로 프로필 내용을 다시 확인하지 못해 이전 검증 경로를 유지했다. | https://www.caravellehotel.com/contact-us/ · 2026-11-28 또는 업체명·주소 변경 시 |
| 파크 하얏트 사이공 / 예약 문의 | Hyatt 공식 호텔 페이지에서 `2 Lam Son Square` 주소와 대표전화 `+84 28 3824 1234`가 유지되는 것을 확인했다. | https://www.hyatt.com/park-hyatt/en-US/saiph-park-hyatt-saigon · 2026-11-28 또는 업체명·주소 변경 시 |

직접 예약 32곳, 문의 37곳, 교통 예약 7곳을 대상으로 지점 ID·이름·분류·주소 일치, 공식 URL 제한, PC·모바일 예약·문의 UI, 외부 링크 속성, 전화번호 복사, 뒤로가기·닫기를 관련 테스트와 빌드로 검사한다. 실제 통화·메시지·예약·결제는 수행하지 않는다.

## 2026-10-27

기준 main: `cd511882e0e6c908487d57bb99d7d0a09776d031`. 공개 업체는 167곳이며 2026-10-26 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 운영 기록과 예약 데이터에 업체 ID가 남지 않은 오래된 대상을 우선 조사하고, 마지막 확인일이 가장 오래된 교통 예약 경로를 순차 점검했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 끊어진 예매 URL 교체

| 업체 / 경로 | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| 바익당 선착장 · 사이공 워터버스 / 승선권 예약 | 등록 지점인 Bạch Đằng 선착장의 공식 안내 주소 `10B Tôn Đức Thắng`을 대조했다. 기존 예매 URL `/trang-chu`는 404로 중지되어, 출발·도착 선착장과 날짜·좌석을 선택하고 연락처·결제를 진행하는 현재 공식 온라인 예매 페이지로 교체했다. 왕복은 편도 두 장을 각각 예매해야 한다는 안내를 유지한다. | https://saigonwaterbus.com/ben-tau-bach-dang · https://saigonwaterbus.com/dat-ve-truc-tuyen · 2026-11-27 또는 경로 변경 시 |

### 주소·운영주체 불일치 — 미반영

| 업체 / ID | 확인 결과 | 공식 근거 / 재확인일 |
| --- | --- | --- |
| 진순대& 진설렁탕 / `51f7cc6b-4dfe-4a38-905a-c9d249deed9c` | 등록 주소 `17/9 Lê Thánh Tôn`은 과거 진순대 지점 주소와 일치하지만, 브랜드 공식 Facebook은 현재 이 주소의 식당이 진순대 정식 운영점이 아니며 자사 소유·관리가 아니라고 명시한다. 현재 주소의 실제 운영주체와 공식 예약 목적지를 확인할 수 없어 예약 경로를 연결하지 않고 업체 정보도 수정하지 않았다. | https://www.facebook.com/nhahangjinsundae/ · 2026-11-10 또는 등록 정보·운영자 공식 안내 변경 시 |

### 기존 교통 예약 재확인

| 업체 / 경로 | 재확인 결과 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| 사이공 프린세스 · 디너 유람선 승선 | 공식 예약 달력과 연락 페이지가 유지되며, 날짜별 온라인 예약과 예약 문의 경로를 확인했다. | https://www.saigonprincess.com.vn/calendar · https://www.saigonprincess.com.vn/contact · 2026-11-27 또는 경로 변경 시 |
| 시티투어 버스 · 호치민 낮·야간 출발 2곳 | 공식 상품 페이지에 중앙우체국 낮 출발과 `92-96 Nguyễn Huệ` 야간 출발, 모바일 전자표와 `Book Now`가 유지된다. | https://hopon-hopoff.vn/tour/1-round-ho-chi-minh-city-panoramic-bus-tour/ · 2026-11-27 또는 경로 변경 시 |
| 시티투어 버스 · 하노이 출발 2곳 | 공식 상품 페이지에 평일 Hoàn Kiếm 인근 출발과 주말 하노이 오페라하우스 출발, 모바일 전자표와 `Book Now`가 유지된다. | https://hopon-hopoff.vn/tour/1-round-hanoi-panoramic-bus-tour/ · 2026-11-27 또는 경로 변경 시 |

### 이번 조사 — 예약 버튼 제외

| 업체 / ID | 제외 사유 | 다음 확인 |
| --- | --- | --- |
| 꾸찌 땅굴 / `d076449f-9c3e-456a-a683-d4e465b73801` | 공식 유적 사이트에서 관람권 가격·방문 안내는 확인했지만 등록 지점의 온라인 직접 예매 경로는 확인하지 못했다. 여행사 투어 상품은 운영자 공식 예약 경로가 아니므로 연결하지 않았다. | https://diadaocuchi.com.vn/ · 운영자 공식 온라인 예매 안내 확인 시 |
| 주호치민 대한민국 총영사관 / `945fc865-4594-4401-a2be-0988a92382fc`, 빈컴센터 동커이점 / `a5fd60fb-02fc-465b-b58c-7c87cccb9c4b`, 사이공 스퀘어 / `8c1e00b7-3e6e-48bf-95fc-e850198c1b29`, 벤탄시장 / `ff8e0771-8e47-4ca6-854e-ba86a743323c` | 일반 공공·쇼핑·시장 시설로 등록되어 있으며 지도 예약 버튼의 적용 대상에서 제외했다. | 업체 성격 또는 등록 정보 변경 시 |
| Hung Long Money Exchange / `625c8683-d60c-4cd9-91cb-0887812e1f22`, 스타벅스 / `1566d8f3-ec1b-4713-a7ef-388d6ce1f9c2`, 콩까페 / `630f13e1-a8c0-4c6e-8300-a715bbdd7622`, 파리바게트 스카이가든점 / `34876af6-a3b9-41a2-882b-0e0c29ed478e`, Tony Fruit / `a9fe2e16-ec1e-4965-b442-428c39dbc940`, 아티산 베이커리 / `1f719d82-968f-4a22-96c6-e6a204d66374`, 우리약국 / `eb22ab72-e2e0-4db3-929b-fddc610e457d` | 일반 환전·카페·약국으로 등록되어 있으며 사전 예약이 필요한 공식 서비스 안내를 확인하지 못해 예약 버튼 적용 대상에서 제외했다. 기존 기록에 없던 업체 ID를 보강했다. | 업체 성격 또는 등록 정보 변경 시 |

직접 예약 32곳, 문의 37곳, 교통 예약 7곳을 대상으로 지점 ID·이름·분류·주소 일치, 공식 URL 제한, PC·모바일 예약·문의 UI, 외부 링크 속성, 전화번호 복사, 뒤로가기·닫기를 관련 테스트와 빌드로 검사한다. 실제 통화·메시지·예약·결제는 수행하지 않는다.

## 2026-10-26

기준 main: `bdbdc936747a40a82c159aeae3d232826dbd13ac`. 공개 업체는 167곳이며 2026-10-25 기록 이후 신규 등록 1곳을 우선 조사했다. 기존 업체의 이름·주소 변경은 없다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 신규 등록 — 미반영

| 업체 / ID | 확인하지 못한 부분 | 후보 출처 / 재확인일 |
| --- | --- | --- |
| 배베식당 / `8bc6b3f2-1d3f-44a7-8f84-485694dc24b6` | 등록 주소 `182 Dương Đình Nghệ, Đà Nẵng`과 상호·메뉴는 지역 한인 업체 목록과 이용자 게시물에서 대조했지만, 운영자가 직접 공개한 예약 홈페이지·공식 계정·예약 연락 목적지를 확인하지 못했다. 제3자 목록의 배달·카카오톡 표기나 동주소의 다른 업소 연락처는 연결하지 않았다. | https://ekoreatown.net/?bid=yellowpage&m=bbs&r=home&recnum=15&uid=3128 · 2026-11-09 또는 운영자 공식 예약 안내 확인 시 |

### 기존 경로 재확인

| 업체 / 경로 | 재확인 결과 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| 골든로터스 힐링 월드 / 예약 문의 | 공식 지점 페이지에서 `16A Street No. 10`, 전화 `028 3823 9000`, 단체 예약과 Messenger·Zalo 경로가 유지되는 것을 확인했다. | https://goldenlotus.world/en/branches · 2026-11-26 또는 업체명·주소 변경 시 |
| 아일라스파 사이공 / 예약 문의 | 공식 사이트에서 `141-143 Lê Thị Riêng` 지점과 전화 `+84 888 545 767`이 유지되는 것을 확인했다. | https://aylaspa.com/ · 2026-11-26 또는 업체명·주소 변경 시 |
| East West Brewing – Sai Gon / 예약 문의 | 공식 호치민 탭룸 페이지의 `Book a table` 경로가 공식 Facebook으로 계속 연결되는 것을 확인했다. | https://eastwestbrewing.vn/taproom/ho-chi-minh · 2026-11-26 또는 업체명·주소 변경 시 |
| 사이공역 / 기차표 예약 | 베트남철도 공식 사이트의 온라인 승차권 구매 경로가 `dsvn.vn`으로 유지되는 것을 확인했다. | https://vr.com.vn/ · https://dsvn.vn/ · 2026-11-26 또는 경로 변경 시 |

### 이번 조사 — 미반영

| 업체 / ID | 확인하지 못한 부분 | 재확인일 |
| --- | --- | --- |
| 하나이발관 / `5df9f5a0-ad52-49f3-97c2-03145b3fb1c4`, 112 Thăng Long (파티) / `11e769d2-7724-4fe9-896e-67c15c8b0f5b`, 고향이발관(본점ㆍ공항근처) / `9482c2fe-29fb-4a2c-8ec3-96c56f340985` | 등록 주소와 예약 연락처 후보는 한인 업체 소개·여행 정보 사이트에서만 확인됐다. 운영자가 직접 공개한 예약 목적지를 확인하지 못해 연결하지 않았다. | 2026-11-09 또는 운영자 공식 예약 안내 확인 시 |
| 배트맨이발소 / `f47dcf04-e45e-464b-b233-75bbd0bac194`, MANONG HAIR SALON & ACADEMY / `a750ea55-2446-4bc3-afc7-0c4e26a7f24b`, 헤어소울 / `00bd16dd-fb34-469a-8e3b-57af7210ecf4` | 제3자 게시물·영상·지역 목록의 연락처 후보만 확인됐고, 등록 지점과 예약 목적을 함께 입증하는 현재 운영자 공식 출처는 찾지 못했다. | 2026-11-09 또는 운영자 공식 예약 안내 확인 시 |

직접 예약 32곳, 문의 37곳, 교통 예약 7곳을 대상으로 지점 ID·이름·분류·주소 일치, 공식 URL 제한, PC·모바일 예약·문의 UI, 외부 링크 속성, 전화번호 복사, 뒤로가기·닫기를 관련 테스트와 빌드로 검사한다. 실제 통화·메시지·예약·결제는 수행하지 않는다.

## 2026-10-25

기준 main: `267171d8dd41abcdbe4f91eb35d7a064ba7a7867`. 공개 업체는 166곳이며 2026-10-24 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 운영 기록과 예약 데이터에 없던 기존 업체를 등록 시각이 오래된 순서로 조사했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 공식 직접 예약 추가

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| 강남비비큐 / `dc1444d1-7021-4c20-ad7d-6c86ec48ae54` | 등록 주소 `50 Phan Khiêm Ích`과 운영자 공식 사이트의 주소·예약 전화·카카오톡 ID를 대조했다. 날짜·시간·인원과 연락처를 받는 공식 테이블 예약 양식을 `예약하기`로 연결하고, 요청 접수만으로 확정되지 않는다는 공식 안내를 함께 표시한다. | https://gangnambbqhouse.com/ · 2026-11-25 또는 업체명·주소 변경 시 |
| 떤하이번 (24시간 운영) / `be61b659-bd4c-478a-8dbf-c448f8a6b977` | 등록 주소 `152 Nguyễn Trãi`와 운영자 공식 사이트의 `152-154 Nguyễn Trãi` 지점을 대조했다. 지점·날짜·시간·인원·연락처를 받는 공식 예약 양식을 `예약하기`로 연결하고 식당의 확정 답변을 확인하도록 안내한다. | https://tanhaivan.com/dat-ban-tan-hai-van · https://tanhaivan.com/lien-he · 2026-11-25 또는 업체명·주소 변경 시 |

### 이번 조사 — 미반영

| 업체 / ID | 확인하지 못한 부분 | 후보 출처 / 재확인일 |
| --- | --- | --- |
| 삼원숯불불고기전문점 / `de8d117a-093b-443d-923e-a13235ab756b` | 등록 주소 `49 Hưng Gia 3`과 전화가 표시된 한인 업체 목록만 확인됐다. 운영자가 직접 게시한 예약 목적지를 확인하지 못해 연결하지 않았다. | 2026-11-08 또는 운영자 공식 예약 안내 확인 시 |
| 분팃느엉 끼에우 바오 / `02e27db2-2e8e-4647-8fd4-3a97d69753e1`, 퍼 푸 브엉 / `1c836905-c4b2-4303-9bc5-984e588e7e21` | 등록 주소와 일치하는 이용자·배달 목록은 확인했지만 운영자 공식 예약 안내를 찾지 못했다. 배달·제3자 목록은 예약 경로로 연결하지 않았다. | 2026-11-08 또는 운영자 공식 예약 안내 확인 시 |
| THE 조선 / `3122d5ac-d934-4221-afe8-afe74630425f` | 등록 주소 `11 Phan Khiêm Ích`의 예약 연락처 후보는 여행·접객 중개 사이트에서만 확인됐다. 식당 운영자가 직접 공개한 공식 목적지를 확인하지 못해 연결하지 않았다. | 2026-11-08 또는 운영자 공식 예약 안내 확인 시 |
| 금강 식당 / `5a2ac1e2-dc9e-4483-ae0a-975df7cba268`, D7 spa / `1e61341b-d29c-4f44-87fd-ad06ff2bbb57`, Hansol Restaurant / `f5abeb91-36b5-4360-8987-56f3cf64bca4` | 등록 지점과 예약 목적을 함께 입증하는 운영자 공식 사이트·계정을 확인하지 못했다. 동명 업체·제3자 디렉터리의 연락처는 연결하지 않았다. | 2026-11-08 또는 운영자 공식 예약 안내 확인 시 |
| 파리바게트 스카이가든점, 아티산 베이커리, 스타벅스, 콩까페, Tony Fruit, Hung Long Money Exchange, 우리약국 | 일반 카페·환전소·약국으로 등록되어 있으며 사전 예약이 필요한 공식 서비스 안내를 확인하지 못해 예약·문의 버튼 적용 대상에서 제외했다. | 업체 성격 또는 등록 정보 변경 시 |

직접 예약 32곳, 문의 37곳, 교통 예약 7곳을 대상으로 지점 ID·이름·분류·주소 일치, 공식 URL 제한, PC·모바일 예약·문의 UI, 외부 링크 속성, 전화번호 복사, 뒤로가기·닫기를 관련 테스트와 빌드로 검사한다. 실제 통화·메시지·예약·결제는 수행하지 않는다.

## 2026-10-24

기준 main: `2ab0a4bb5fa1d3f1301fc9f2737bacf9e35a18bc`. 공개 업체는 166곳이며 2026-10-23 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 운영 기록과 예약 데이터에 없던 기존 업체를 등록 시각이 오래된 순서로 조사했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 공식 직접 예약 추가

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| Phong Cua 2 - Crab Restaurant / `eb4a66b2-a0ed-479a-b44b-f18a5a116ad7` | 등록 주소 `1067 Bình Quới`와 운영자 공식 예약 양식의 Phong Cua 2 지점 주소를 대조했다. 날짜·시간·인원과 지점을 받는 양식을 `예약하기`로 연결하고 식당의 확정 답변을 확인하도록 안내한다. | https://phongcua.com/Booking/Index/3 · 2026-11-24 또는 업체명·주소 변경 시 |
| Haidilao CrescentMall / `217a240f-8511-41d5-8a8f-24fc797854c2` | 등록 주소 `Crescent Mall 6층, 101 Tôn Dật Tiên`을 쇼핑몰 공식 지점 안내와 대조했다. Haidilao Vietnam 공식 예약 화면에서 `Haidilao Crescent Mall` 지점이 선택 가능한 것을 확인해 `예약하기`로 연결했다. | https://haidilaohotpot.vn/en/dat-ban · https://www.crescentmall.com.vn/tenants/haidilao · 2026-11-24 또는 업체명·주소 변경 시 |

### 이번 조사 — 미반영

| 업체 / ID | 확인하지 못한 부분 | 후보 출처 / 재확인일 |
| --- | --- | --- |
| 베트남 통일궁 / `cca959d0-c9f6-4518-bcde-464859028e5a` | 일반 관람 시설로 등록되어 있으며 사전 예약이 필요한 공식 경로를 확인하지 못해 예약 버튼 적용 대상에서 제외했다. | 운영자 공식 온라인 예매·예약 안내 확인 시 |
| 호치민 전쟁박물관 / `ea7253d7-4370-4b13-ba63-14d629c50a64` | 일반 관람 시설로 등록되어 있으며 사전 예약이 필요한 공식 경로를 확인하지 못해 예약 버튼 적용 대상에서 제외했다. | 운영자 공식 온라인 예매·예약 안내 확인 시 |
| 사이공 중앙우체국 / `418015dd-f089-4a3b-ab64-d57b408cbcda` | 일반 방문 시설로 등록되어 있으며 사전 예약이 필요한 공식 경로를 확인하지 못해 예약 버튼 적용 대상에서 제외했다. | 운영자 공식 온라인 예매·예약 안내 확인 시 |
| 크레센트몰 / `70cb8a5a-0c41-435b-922d-7db2dae11958`, SC 비보시티 / `582f6e2b-1f7e-4c93-bc0a-bb7559dcbbb2` | 일반 쇼핑 시설이므로 예약·문의 버튼 적용 대상에서 제외했다. | 업체 성격 또는 등록 정보 변경 시 |
| 맛찬들 - Matchandeul BBQ Quận 7 / `d7614b35-e405-44b4-baf5-21b1bd836c6e` | 검색된 공식 예약 양식은 `4 Trường Sơn` 탄빈 지점을 안내해 등록 주소 `49 Cao Triều Phát` 지점과 일치하지 않았다. 제3자 목록의 전화·Facebook 표기만으로 연결하지 않았다. | https://matchandeul.vn/ · 2026-11-07 또는 Q7 지점의 운영자 공식 예약 안내 확인 시 |
| 괭이부리마을 / `a64e5c03-93ae-4d39-8247-d7a1043db460` | 등록 주소 `48 Cao Triều Phát`와 예약 목적지를 함께 게시한 운영자 공식 출처를 확인하지 못했다. 동명·이용자 게시물은 연결하지 않았다. | 2026-11-07 또는 운영자 공식 예약 안내 확인 시 |
| 호치민 가라오케 오딧세이 KTV / `cfcea983-088e-4208-ac22-7fc00b9ba9a6` | 등록 주소 `13 Yersin`을 표시하는 여러 한국어 사이트가 검색됐지만 실제 지점 운영 주체와 예약 목적지의 공식 관계를 독립적으로 확인하지 못했다. 예약 대행·중개 가능성이 있는 연락처는 연결하지 않았다. | 2026-11-07 또는 운영자 공식 예약 안내 확인 시 |

직접 예약 30곳, 문의 37곳, 교통 예약 7곳을 대상으로 지점 ID·이름·분류·주소 일치, 공식 URL 제한, PC·모바일 예약·문의 UI, 외부 링크 속성, 전화번호 복사, 뒤로가기·닫기를 관련 테스트와 빌드로 검사한다. 실제 통화·메시지·예약·결제는 수행하지 않는다.

## 2026-10-23

기준 main: `1705c5e0cff479b1b73bc7a536f835ca656f9927`. 공개 업체는 166곳이며 2026-10-22 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 운영 기록과 예약 데이터에 없던 기존 업체를 등록 시각이 오래된 순서로 조사했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 공식 예약 문의 추가

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| The Log Restaurant / `02bba62d-d38e-4a65-9625-c9206e308c0d` | 등록 주소 `GEM Center 루프톱, 8 Nguyễn Bỉnh Khiêm`과 공식 예약 페이지의 주소를 대조했다. 공식 페이지가 사전 예약을 권장하며 전화 `0975 002 288`로 직접 예약하라고 안내하므로 지점 전화를 `예약 문의`로 연결했다. | https://thelog.com.vn/home/reservations · 2026-11-23 또는 업체명·주소 변경 시 |
| PAPI Saigon / `7f424760-bc7e-42a0-bd77-946d24385e45` | 등록 주소 `123 Lê Lợi`와 운영자 공식 Facebook·Instagram의 주소를 대조했다. 두 공식 계정이 RSVP 전화 `0909 766 969`를 함께 안내하므로 Facebook과 전화를 `예약 문의`로 연결했다. | https://www.facebook.com/p/PAPI-61584855027300/ · https://www.instagram.com/papi.sgn/ · 2026-11-23 또는 업체명·주소 변경 시 |
| CINÉ Saigon / `39c9b25b-08e5-4b36-831b-371ba2c0fc94` | 등록 주소 `148 Cống Quỳnh`과 운영자 공식 Instagram의 주소를 대조했다. 공식 프로필이 팬페이지 또는 Hotline으로 예약할 때의 혜택과 전화 `0901 866 336`을 안내하지만 팬페이지 목적지는 확인하지 못해 전화만 `예약 문의`로 연결했다. | https://www.instagram.com/cine.sgn/ · 2026-11-23 또는 업체명·주소 변경 시 |

### 이번 조사 — 미반영

| 업체 / ID | 확인하지 못한 부분 | 후보 출처 / 재확인일 |
| --- | --- | --- |
| Hai Lua Restaurant (구 짬찐) / `e80f3905-28b2-489d-b9f6-dff397f78d9e` | 등록 주소 `648 Nguyễn Trãi`와 예약 목적지를 함께 게시한 현재 운영자 공식 출처를 확인하지 못했다. 미국의 동명 식당과 제3자 목록은 연결하지 않았다. | 2026-11-06 또는 운영자 공식 예약 안내 확인 시 |
| Weeknd Saigon / `99f18bc2-2484-443a-a62a-c6bcfb1644ec` | 운영자 공식 Facebook에서 등록 주소 `66 Huỳnh Thúc Kháng`과 연락처는 대조했지만, 해당 연락처가 예약 접수용이라는 운영자 안내를 확인하지 못했다. 예약 대행·중개 사이트는 연결하지 않았다. | https://www.facebook.com/weeknd.sgn/ · 2026-11-06 또는 운영자 공식 예약 안내 확인 시 |
| 퍼 레 쌀국수 2호점 / `6eefa6d2-42d0-4d03-ac7c-7ff5dd6d962f` | 공식 사이트에서 등록 주소 `303-305 Võ Văn Tần`과 지점 전화 `0908 130 100`을 대조했지만, 해당 전화가 예약 접수용이라는 운영자 안내를 확인하지 못했다. | https://phole.vn/ · 2026-11-06 또는 운영자 공식 예약 안내 확인 시 |

직접 예약 28곳, 문의 37곳, 교통 예약 7곳을 대상으로 지점 ID·이름·분류·주소 일치, 공식 URL 제한, PC·모바일 예약·문의 UI, 외부 링크 속성, 전화번호 복사, 뒤로가기·닫기를 관련 테스트와 빌드로 검사한다. 실제 통화·메시지·예약·결제는 수행하지 않는다.

## 2026-10-22

기준 main: `860a52b9ffda164d7f79613d33868447baa0c566`. 공개 업체는 166곳이며 2026-10-21 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 운영 기록과 예약 데이터에 없던 기존 업체를 등록 시각이 오래된 순서로 조사했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 공식 예약 문의 추가

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| 드마리스 푸미흥 뷔페 / `b3c96e23-f811-4b3b-b4f6-166e497159e3` | 등록 주소 `Lotte Mart 3층, 469 Nguyễn Hữu Thọ`와 운영자 공식 Phú Mỹ Hưng 지점 페이지의 주소를 대조했다. 공식 `ĐẶT BÀN`·`BOOK TABLE NOW` 버튼이 각각 공개한 Zalo와 Messenger를 `예약 문의`로 연결하고 식당의 확정 답변을 확인하도록 안내한다. | https://www.dmaris.vn/dmaris-phu-my-hung · https://zalo.me/dmarisbuffet · https://m.me/dmarispremierbuffet · 2026-11-22 또는 업체명·주소 변경 시 |
| 한식당 경복궁 Kyung Bok Gung / `f635adbd-015f-4aea-be88-d333d8c8d6c1` | 등록 주소 `52 Hai Bà Trưng`과 운영자 공식 사이트·Facebook의 주소를 대조했다. 공식 게시물이 전화 또는 Inbox로 테이블을 예약하라고 안내하므로 Facebook과 지점 전화 `028 6682 7249`를 `예약 문의`로 연결했다. | https://kbgung.com/ · https://www.facebook.com/kyungbokgung/ · 2026-11-22 또는 업체명·주소 변경 시 |

### 이번 조사 — 미반영

| 업체 / ID | 확인하지 못한 부분 | 후보 출처 / 재확인일 |
| --- | --- | --- |
| Red Bison Grill / `80753943-468e-4c76-a10f-eb813d7ce992` | 등록 주소 `56 Phó Đức Chính`과 예약 목적지를 함께 게시한 현재 운영자 공식 출처를 확인하지 못했다. 오래된 제휴 안내와 제3자 목록은 연결하지 않았다. | 2026-11-05 또는 운영자 공식 예약 안내 확인 시 |
| RaRa Massage - 라라 마사지 / `5a5c1eb1-4806-41d8-8010-7aa0308d3c1c` | 등록 주소 `21-23 Khu Phố Hưng Phước 2`의 연락처 후보는 체험단·제3자 안내에서만 확인됐다. 운영자가 직접 게시한 예약 목적지를 확인하지 못해 연결하지 않았다. | 2026-11-05 또는 운영자 공식 예약 안내 확인 시 |
| 돈탐 - Dontam Thảo Điền / `1c8301f3-df2e-48e6-b275-c692743760f1` | 등록 주소 `44 Nguyễn Cừ`와 예약 목적지를 함께 확인할 운영자 공식 사이트·계정을 찾지 못했다. 이용자 게시물과 블로그는 연결하지 않았다. | 2026-11-05 또는 운영자 공식 예약 안내 확인 시 |
| 롯데마트 / `42d4280b-2778-4bbc-bd57-349f2b179014` | 등록 대상이 일반 쇼핑 시설이므로 예약·문의 버튼 적용 대상에서 제외했다. | 업체 성격 또는 등록 정보 변경 시 |
| 마이반 환전소 / `7a739475-0ee0-4fd0-a069-a5db62ab665b`, 하탐 환전소 / `923cf1c9-a99c-4b17-9256-23416b499c23` | 일반 환전소로서 사전 예약이 필요한 서비스라는 운영자 공식 안내를 확인하지 못해 예약·문의 버튼 적용 대상에서 제외했다. | 운영자 공식 사전 예약 안내 확인 시 |

직접 예약 28곳, 문의 34곳, 교통 예약 7곳을 대상으로 지점 ID·이름·분류·주소 일치, 공식 URL 제한, PC·모바일 예약·문의 UI, 외부 링크 속성, 전화번호 복사, 뒤로가기·닫기를 관련 테스트와 빌드로 검사한다. 실제 통화·메시지·예약·결제는 수행하지 않는다.

## 2026-10-21

기준 main: `71b91eb44aedf4f66d07d381c387b0265dd593e0`. 공개 업체는 166곳이며 2026-10-20 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 운영 기록과 예약 데이터에 없던 기존 업체를 등록 시각이 오래된 순서로 조사했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 공식 예약 문의 추가

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| 포한푹 (Phở Hạnh Phúc) / `7f3bb6d8-27f9-4547-be2a-99226eeb11ba` | 등록 주소 `19 Ngô Gia Tự, Nha Trang`과 운영자 공식 Facebook 페이지의 지점 주소를 대조했다. 공식 게시물이 테이블 예약을 위해 Fanpage로 연락하라고 안내하므로 Facebook을 `예약 문의`로 연결했다. 해당 게시물의 전화번호는 최근 공개 번호와 달라 전화 경로는 추가하지 않았다. | https://www.facebook.com/phohanhphuc/ · https://www.facebook.com/phohanhphuc/posts/1259449052874316/ · 2026-11-21 또는 업체명·주소 변경 시 |

### 이번 조사 — 미반영

| 업체 / ID | 확인하지 못한 부분 | 후보 출처 / 재확인일 |
| --- | --- | --- |
| BOSS Restaurant & KTV / `75651b0f-953e-46bb-92b1-95aeab31bd94` | 등록 주소 `27-29-31 Đ. số 9A`와 예약 목적지를 함께 게시한 운영자 공식 출처를 확인하지 못했다. 검색된 가라오케 예약 대행·중개 사이트는 연결하지 않았다. | 2026-11-04 또는 운영자 공식 예약 안내 확인 시 |
| Dubai business Club / `d7cf7e7f-8257-4ce5-8721-93b54db3c535` | 등록 주소 `16 Mạc Thị Bưởi`와 운영 주체를 함께 확인할 공식 예약·문의 출처를 찾지 못했다. 여행·커뮤니티·중개 안내는 연결하지 않았다. | 2026-11-04 또는 운영자 공식 예약 안내 확인 시 |
| Ramen Ichibanken Nha Trang / `6b45f811-303d-49da-9c60-9f70a815f8db` | 운영사 공식 지점 페이지에서 등록 주소 `161 Nguyễn Thiện Thuật`과 전화번호는 대조했지만, 해당 전화가 예약 접수용이라는 안내를 확인하지 못했다. | https://ichibanken.com/pages/restaurant · 2026-11-04 또는 운영자 예약 안내 확인 시 |
| Palms Bistro / `41609e6e-168c-44f3-b405-ce401583acb8` | 등록 주소 `50 Lê Thánh Tôn`의 운영자 공식 예약·문의 출처를 확인하지 못했다. 제3자 리뷰·예약 중개 페이지는 연결하지 않았다. | 2026-11-04 또는 운영자 공식 예약 안내 확인 시 |
| JD68 Skybar / `04837257-b449-4732-bf1b-1af5bf29a081` | 등록 주소 `09 Biệt Thự`와 예약 목적지를 함께 게시한 운영자 공식 출처를 확인하지 못했다. 여행 가이드와 제3자 목록은 연결하지 않았다. | 2026-11-04 또는 운영자 공식 예약 안내 확인 시 |

2026-10-20 미반영 기록 7곳의 ID가 실제 `public.places.id`와 다르게 적힌 것을 발견해 공개 업체 데이터와 일치하도록 바로잡았다. 업체 정보와 예약 상태는 변경하지 않았다.

직접 예약 28곳, 문의 32곳, 교통 예약 7곳을 대상으로 지점 ID·이름·분류·주소 일치, 공식 URL 제한, PC·모바일 예약·문의 UI, 외부 링크 속성, 전화번호 복사, 뒤로가기·닫기를 관련 테스트와 빌드로 검사한다. 실제 통화·메시지·예약·결제는 수행하지 않는다.

## 2026-10-20

기준 main: `789320a291bbedc1032307dc1c8b8b12570569ba`. 공개 업체는 166곳이며 2026-10-19 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 운영 기록과 예약 데이터에 없던 기존 업체를 등록 시각이 오래된 순서로 조사했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 공식 직접 예약 추가

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| Luxury Anna Spa / `a1376ed1-b365-40a6-b1b7-7c7e1355fa68` | 등록 주소 `172/8A Bạch Đằng`과 운영자 공식 한국어 페이지의 주소·전화 `0843 869 222`를 대조했다. 공식 `예약 문의` 양식에서 희망 시간·서비스와 연락처를 입력할 수 있어 `예약하기`로 연결하고 스파의 확정 답변을 확인하도록 안내한다. | https://annaspa.com.vn/ko_KR/contactus · 2026-11-20 또는 업체명·주소 변경 시 |

### 이번 조사 — 미반영

| 업체 / ID | 확인하지 못한 부분 | 후보 출처 / 재확인일 |
| --- | --- | --- |
| 호치민 가라오케 넘버원 KTV NO1 KARAOKE / `5853e6a2-c8dc-4e1d-aadb-0baac67468f3` | 등록 주소 `104 Ký Con`과 예약 목적지를 함께 게시한 운영자 공식 출처를 확인하지 못했다. 제3자 커뮤니티·업체 목록은 연결하지 않았다. | 2026-11-03 또는 운영자 공식 예약 안내 확인 시 |
| Nhà Hàng Pearl - 93 ktv (구 스카이) / `1d3b7912-0bd4-437c-aaf1-3fd184504c92` | 등록 주소가 건물 번호 없는 Plus Code이고 검색된 예약 안내는 중개 업체가 게시했다. 공식 운영 주체와 지점 주소·예약 목적지를 함께 확인하지 못했다. | 2026-11-03 또는 운영자 공식 예약 안내 확인 시 |
| EmoSpa / `d409c044-29b6-42e4-943d-6687441ee97a` | 등록 주소가 `Nam Kỳ Khởi Nghĩa` 도로명만 있어 검색 결과의 동명 스파와 같은 지점인지 대조할 수 없고, 운영자 공식 예약 목적지도 확인하지 못했다. | 2026-11-03 또는 정확한 지점 주소·공식 안내 확인 시 |
| 비엔동 마사지 / `ac1027bd-ad76-4acf-ac3c-eab085c2beea` | 등록 주소 `275A Phạm Ngũ Lão`와 일치하는 운영자 공식 예약·문의 출처를 확인하지 못했다. 제3자 식당·여행 목록은 연결하지 않았다. | 2026-11-03 또는 운영자 공식 예약 안내 확인 시 |
| Orchid Spa / `2960a6fd-0ce1-4bf5-9155-00b47ff8f8de` | 등록 주소 `160 Hoàng Hoa Thám`과 예약 목적지를 함께 입증하는 운영자 공식 출처를 확인하지 못했다. 동명 업체와 제3자 목록은 연결하지 않았다. | 2026-11-03 또는 운영자 공식 예약 안내 확인 시 |
| 서울 불고기 / `0d587bab-fd3b-4c76-84e8-dd91c69dd706` | 등록 주소 `34 Trần Quang Khải`와 예약 전화가 표시된 웹페이지는 확인했지만 독립 도메인이 아닌 사이트 제작 플랫폼 주소여서 운영자 공식 소유 관계를 검증하지 못했다. | 2026-11-03 또는 운영자 공식 계정의 연결 확인 시 |
| 베테랑 / `0baa661e-1952-4b6d-86ea-fccb4727b41f` | 등록 주소 `126B Hồng Bàng`과 일치하는 운영자 공식 예약·문의 출처를 확인하지 못했다. 여행·후기 사이트의 표기만으로 연결하지 않았다. | 2026-11-03 또는 운영자 공식 예약 안내 확인 시 |

직접 예약 28곳, 문의 31곳, 교통 예약 7곳을 대상으로 지점 ID·이름·분류·주소 일치, 공식 URL 제한, PC·모바일 예약·문의 UI, 외부 링크 속성, 전화번호 복사, 뒤로가기·닫기를 관련 테스트와 빌드로 검사한다. 실제 통화·메시지·예약·결제는 수행하지 않는다.

## 2026-10-19

기준 main: `8a2cac031bd9c79cb559f63ccb7f73cc8ce8671f`. 공개 업체는 166곳이며 2026-10-18 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 운영 기록과 예약 데이터에 없던 기존 업체를 등록 시각이 오래된 순서로 조사했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 공식 직접 예매 추가

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| 담센 문화공원 (워터파크) / `e1c67263-1b06-4582-b76b-83246c4a4051` | 등록 주소 `3 Hòa Bình`과 담센 워터파크 운영 법인 공식 사이트의 주소를 대조했다. 공식 안내가 온라인 예매 화면과 상품 선택·결제·QR 전자티켓 발급 절차를 직접 안내하므로 `예약하기`로 연결하고 상품·사용 기한·결제 조건을 확인하도록 안내한다. | https://damsenwaterpark.com.vn/chinh-thuc-phat-hanh-ve-combo-1-diem-den-2-cong-vien-dam-sen-2026/ · https://booking.damsenwaterpark.com.vn/ · 2026-11-19 또는 업체명·주소 변경 시 |

### 이번 조사 — 미반영

| 업체 / ID | 확인하지 못한 부분 | 후보 출처 / 재확인일 |
| --- | --- | --- |
| 1군 맛찬들 / `f0edaaeb-47d5-40cd-b638-55a99ebb1d6b` | 등록 주소 `6-8 Tôn Thất Tùng`과 예약 홍보 문구가 재게시된 페이지는 확인했지만 운영자 공식 계정의 현재 예약 목적지를 검증하지 못했다. 제3자 미러의 연락처는 연결하지 않았다. | 2026-11-02 또는 운영자 공식 예약 안내 확인 시 |
| Mắm Restaurant - Hidden Vietnamese Flavors / `ba762ccb-09a4-4bed-9211-6fc7c90ed68f` | 공식 사이트의 등록 주소 `72 Nguyễn Thiện Thuật`, 전화와 일반 문의 양식은 확인했지만 예약 접수용이라고 명시된 운영자 경로를 확인하지 못했다. Tripadvisor의 예약 가능 표기만으로 연결하지 않았다. | https://www.mamrestaurant.com/pages/lien-he · 2026-11-02 또는 운영자 예약 안내 확인 시 |
| Onsi Spa / `3ba7e578-703e-4766-b00a-2e20129c1c50` | 등록 주소 `08 Nguyễn Thiện Thuật`과 연락처·예약 언급은 제3자 지역 안내에서만 확인됐다. 운영자가 직접 게시한 공식 예약 목적지를 찾지 못해 연결하지 않았다. | 2026-11-02 또는 운영자 공식 예약 안내 확인 시 |

직접 예약 27곳, 문의 31곳, 교통 예약 7곳을 대상으로 지점 ID·이름·분류·주소 일치, 공식 URL 제한, PC·모바일 예약·문의 UI, 외부 링크 속성, 전화번호 복사, 뒤로가기·닫기를 관련 테스트와 빌드로 검사한다. 실제 로그인·통화·메시지·예매·결제는 수행하지 않는다.

## 2026-10-18

기준 main: `a22909dedb78e586f53fc543b9f41f4241a17e56`. 공개 업체는 166곳이며 2026-10-17 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 운영 기록과 예약 데이터에 없던 기존 업체를 등록 시각이 오래된 순서로 조사했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 공식 직접 예약 추가

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| 137 마사지 / `f1f1ca49-99e9-4ba8-9ca7-743a7fdfb04c` | 등록 주소 `147-149 Hàm Nghi`와 Quỳnh Như 137 공식 예약 화면의 1군 지점 주소를 대조했다. 공식 화면에서 서비스·날짜·시간을 선택할 수 있어 `예약하기`로 연결하고 업소의 확정 내용을 확인하도록 안내한다. | https://quynhnhu137.com/dat-lich · 2026-11-18 또는 업체명·주소 변경 시 |

### 공식 예약 문의 추가

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| Gành Hào Seafood Restaurant / `8a49b1b0-2824-4472-92e8-7e978bb37525` | 등록 주소 `03 Trần Phú`와 운영자 공식 Gành Hào 1 페이지의 주소를 대조했다. 같은 페이지가 `ĐẶT BÀN` 안내와 Gành Hào 1 Zalo, 전화 `0254 355 0909`를 함께 게시하므로 Zalo·전화를 `예약 문의`로 연결하고 매장의 확정 답변을 확인하도록 안내한다. 내부 운영자용으로 보이는 로그인 화면은 직접 예약 경로에서 제외했다. | https://ganhhao.com.vn/ganhhao/ · https://zalo.me/641762361488430095 · 2026-11-18 또는 업체명·주소 변경 시 |

### 이번 조사 — 미반영

| 업체 / ID | 확인하지 못한 부분 | 후보 출처 / 재확인일 |
| --- | --- | --- |
| 꽌 94 게요리 전문점 / `b0d7d3fd-7187-46ad-a4d5-3b77a973691b` | 등록 주소 `94 Đinh Tiên Hoàng`과 일치하는 운영자 공식 예약·문의 출처를 확인하지 못했다. 제3자 목록의 전화·Facebook 표기와 `84 Đinh Tiên Hoàng`으로 안내되는 동명 업체는 연결하지 않았다. | 2026-11-01 또는 운영자 공식 채널 발견 시 |
| Dong Pho Restaurant / `daf724d4-6645-4c93-a49b-a0e44509e5b5` | 공식 사이트에서 등록 주소 `57 Hồ Xuân Hương`과 전화는 확인했지만, 운영자 페이지에 전화·이메일이 예약 접수용이라고 명시되지 않아 연결하지 않았다. 제3자 Michelin 안내만으로 예약 목적을 확정하지 않았다. | https://www.dongphorest.vn/contact-1 · 2026-11-01 또는 운영자 예약 안내 확인 시 |
| 랜드마크 81 / `56fcf9f7-2d0b-48a2-b472-a6d95f36056b` | 건물명·주소만 등록되어 정확한 숙박 운영 주체가 없다. 같은 건물의 특정 호텔이나 임의 숙소 호스트 예약 경로를 연결하지 않았다. | 2026-11-01 또는 운영 숙소명 등록 시 |
| Millennium Apartment / `875f7d7b-8bcf-4ce1-a024-215f931a58d5` | 아파트 단지명·주소만 등록되어 정확한 숙박 운영 주체가 없다. 임의 호스트·중개인 예약 경로를 연결하지 않았다. | 2026-11-01 또는 운영 숙소명 등록 시 |
| Landmark 1 – Vinhomes Central Park / `763cbbd5-4c92-48de-9c57-bc68309bde60` | 주거동명·주소만 등록되어 정확한 숙박 운영 주체가 없다. 임의 호스트·중개인 예약 경로를 연결하지 않았다. | 2026-11-01 또는 운영 숙소명 등록 시 |
| Sen Trắng Spa & Wellness-GỘI ĐẦU DƯỠNG SINH & MASSAGE BODY QUẬN 1 / `51c33dbd-d6ff-4232-9e1f-af36dae3495d` | 사업자 주소는 등록 주소 `72 Trần Đình Xu`와 일치하지만 운영자가 직접 게시한 예약 목적지나 공식 계정을 확인하지 못했다. 제3자 스파 목록의 연락 경로는 채택하지 않았다. | 2026-11-01 또는 운영자 공식 예약 안내 확인 시 |

직접 예약 26곳, 문의 31곳, 교통 예약 7곳을 대상으로 지점 ID·이름·분류·주소 일치, 공식 URL 제한, PC·모바일 예약·문의 UI, 외부 링크 속성, 전화번호 복사, 뒤로가기·닫기를 관련 테스트와 빌드로 검사한다. 실제 로그인·통화·메시지·예약·결제는 수행하지 않는다.

## 2026-10-17

기준 main: `fb5c00b63a23b96630e04b8924f2b752d7e66fa7`. 공개 업체는 166곳이며 2026-10-16 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 운영 기록과 예약 데이터에 없던 기존 업체를 등록 시각이 오래된 순서로 조사했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 공식 직접 예약 추가

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| Cơm Niêu Sài Gòn / `45ff3d82-3609-4bce-85dc-2e869940ff87` | 등록 주소 `59 Hồ Xuân Hương`과 공식 예약 페이지의 같은 지점 주소·전화 `0901 301 728`을 대조했다. 공식 양식에서 지점·이름·인원·날짜·시간·연락처를 입력할 수 있어 `예약하기`로 연결하고 식당의 확정 답변을 확인하도록 안내한다. | https://comnieusaigon.com/dat-ban-com-nieu-sai-gon · 2026-11-17 또는 업체명·주소 변경 시 |
| 엘 가우초 - 하이바쯩점 / `7205f134-acfa-4be0-bb00-7028bf3318e9` | 등록 주소 `74/1 Hai Bà Trưng`과 공식 Hai Ba Trung 지점 페이지의 주소·전화 `+84 28 3827 2090`을 대조했다. 공식 `RESERVE NOW`가 같은 지점의 예약 진입 화면을 열며 로그인 또는 전화번호 인증이 필요할 수 있음을 안내한다. | https://elgaucho.asia/vn/en/location/hai-ba-trung · https://elgaucho.asia/vn/en/location/hai-ba-trung?booking=true · 2026-11-17 또는 업체명·주소 변경 시 |

### 이번 조사 — 미반영

| 업체 / ID | 확인하지 못한 부분 | 후보 출처 / 재확인일 |
| --- | --- | --- |
| 선라이즈 아파트 / `62ce61c8-090a-4e5e-a603-134cdbe11ab0` | 등록 내용이 주거단지명·주소뿐이고 운영 숙소명이나 공식 예약 주체가 없다. 임의 호스트·중개인 예약 경로를 연결하지 않았다. | 2026-10-31 또는 운영 숙소명·공식 예약 주체 등록 시 |
| Cục Gạch Quán / `faddd6f0-e059-482e-82d5-d65802b3b34f` | 공식 사이트와 Facebook은 확인했지만 접근 가능한 운영자 공식 출처에서 현재 예약 목적지와 `10 Đặng Tất` 지점 연락처를 함께 확인하지 못했다. | https://cucgachquan.com/ · https://www.facebook.com/CucGachQuan/ · 2026-10-31 |
| Tib - Hue Restaurant / `403ffc4a-8096-4bbc-8c19-f207d013c5a1` | 공식 사이트의 현재 주소는 `187 Hai Bà Trưng`이고 등록 주소는 `187 Ter Hai Bà Trưng`이다. 같은 지점의 이전·현재 표기인지 확정하지 못해 Hotline을 연결하지 않았다. | https://www.tib-huerestaurant.com.vn/lien-he/ · 2026-10-31 또는 공식 주소 설명 확인 시 |

직접 예약 25곳, 문의 30곳, 교통 예약 7곳을 대상으로 지점 ID·이름·분류·주소 일치, 공식 URL 제한, PC·모바일 예약·문의 UI, 외부 링크 속성, 뒤로가기·닫기를 관련 테스트와 빌드로 검사한다. 실제 로그인·전화번호 인증·통화·메시지·예약·결제는 수행하지 않는다.

## 2026-10-16

기준 main: `f68aae9d61fb56feda6e53d31c64dfb7f6b2fb7f`. 공개 업체는 166곳이며 2026-10-15 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 운영 기록과 예약 데이터에 없던 기존 업체를 등록 시각이 오래된 순서로 조사했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 공식 직접 예약 추가

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| OM Nướng - Trung Sơn / `96880ccd-6015-44a1-bd7a-16185782ae70` | 등록 주소의 `Vòng xoay Trung Sơn`과 공식 지점 주소 `02-04-06 Đường 9A KDC Trung Sơn (Vòng xoay Trung Sơn)`을 대조했다. 공식 온라인 예약 화면에서 `OM 5: OM Nướng Trung Sơn`, 날짜·인원을 선택할 수 있어 `예약하기`로 연결하고 식당의 확정 내용을 확인하도록 안내한다. | https://omnuong.vn/ · https://booking.omnuong.vn/ · 2026-11-16 또는 업체명·주소 변경 시 |

### 공식 예약 문의 추가

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| 시크릿가든 레스토랑 / `72025aba-fb46-40ba-8bb8-eaa3be381715` | 등록 주소 `158 Pasteur`와 운영자 공식 Facebook의 루프톱 지점 주소·예약 전화 `090 990 4621`을 대조했다. 별도 운영자 직접 예약 양식은 확인되지 않아 공식 Facebook과 전화만 `예약 문의`로 연결하고 식당의 확정 답변을 확인하도록 안내한다. | https://www.facebook.com/secretgarden158pasteur/ · 2026-11-16 또는 업체명·주소 변경 시 |

### 이번 조사 — 미반영

| 업체 / ID | 확인하지 못한 부분 | 후보 출처 / 재확인일 |
| --- | --- | --- |
| Uraetei Japanese BBQ / `fa8772d6-b3eb-4b32-ac9f-a17b4c0dbc5f` | 운영자 공식 사이트·Facebook에서 공통 예약 전화 `1900 633 302`는 확인했지만, 접근 가능한 운영자 공식 출처에서 등록 주소 `545 Trần Hưng Đạo` 지점까지 함께 대조하지 못했다. 제3자 지점 정보만으로 공통 번호를 연결하지 않았다. | https://uraetei-yakiniku.com.vn/vi/ · https://www.facebook.com/uraeteiBBQJapan/ · 2026-10-30 또는 운영자 지점 안내 확인 시 |
| 부뚜막 타오디엔 / `6a2b3011-8b11-4ee9-a30e-84696bea1c4a` | 등록 지점과 전화·Zalo·WhatsApp 후보는 제3자 지역 안내에서만 확인됐다. 운영자가 직접 게시한 예약 목적지와 지점 주소를 함께 확인하지 못해 연결하지 않았다. | 2026-10-30 또는 운영자 공식 예약 안내 확인 시 |

직접 예약 23곳, 문의 30곳, 교통 예약 7곳을 대상으로 지점 ID·이름·분류·주소 일치, 공식 URL 제한, PC·모바일 예약·문의 UI, 외부 링크 속성, 전화번호 복사, 뒤로가기·닫기를 관련 테스트와 빌드로 검사한다. 실제 통화·메시지·예약·결제는 수행하지 않는다.

## 2026-10-15

기준 main: `9dec47a781bd9cd1c7adca5f8261a55d15bb4139`. 공개 업체는 166곳이며 2026-10-14 기록 이후 신규 등록 1곳을 우선 조사했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 공식 예약 문의 추가

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| Cua Nghị Nguyễn 2 / `3d7ea892-3e75-4b26-b160-e09b53226635` | 등록 주소 `150A Lý Thái Tổ`와 운영자 공식 Facebook의 지점 주소·Hotline `091 222 9797`을 대조했다. 별도 예약 양식이나 예약 확정 안내는 확인되지 않아 공식 Facebook과 전화만 `예약 문의`로 연결하고, 날짜·시간·인원과 사전 주문 내용을 알린 뒤 테이블 예약 가능 여부와 매장의 확정 답변을 확인하도록 안내한다. | https://www.facebook.com/p/Cua-Ngh%E1%BB%8B-Nguy%E1%BB%85n-100075508165326/ · 2026-11-15 또는 업체명·주소 변경 시 |

직접 예약 22곳, 문의 29곳, 교통 예약 7곳을 대상으로 지점 ID·이름·분류·주소 일치, 공식 URL 제한, PC·모바일 예약·문의 UI, 외부 링크 속성, 전화번호 복사, 뒤로가기·닫기를 관련 테스트와 빌드로 검사한다. 실제 통화·메시지·예약·결제는 수행하지 않는다.

## 2026-10-14

기준 main: `b799df5add56f42824ff2eb656efffc52427beca`. 공개 업체는 165곳이며 2026-10-13 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 재확인 예정일이 된 보류 업체가 없어 예약·문의 확인 이력이 없는 기존 업체부터 순차 점검했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 공식 직접 예약 추가

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| FUME \| Japanese Modern Cuisine / `53a4df24-7cbc-4adb-ba39-6ac2c2ab7e1a` | 등록 주소 `74/7 Hai Bà Trưng`과 공식 프로필·Facebook의 세부 주소 `74/7L Hai Bà Trưng`, 예약 전화 `+84 938 494 954`를 대조했다. 공식 프로필의 `Book an experience`가 FUME 전용 TableCheck 화면으로 연결되고 날짜·시간·인원·코스를 선택할 수 있어 직접 예약 경로를 추가했다. `L`은 같은 골목 내 세부 호수로 안내문에 명시한다. | https://beacons.ai/dinewithfume · https://www.tablecheck.com/en/dinewithfume/reserve/message · https://www.facebook.com/DineWithFume/ · 2026-11-14 또는 업체명·주소 변경 시 |

Hair Soul, MANONG HAIR SALON & ACADEMY, Batman Barber, 고향이발관도 우선 조사했으나 검색 결과에서 등록 지점과 예약 목적을 함께 입증하는 운영자 공식 출처를 확인하지 못했다. 비슷한 이름의 계정이나 제3자 디렉터리는 연결하지 않고 다음 순차 점검 대상으로 남겼다.

직접 예약 22곳, 문의 28곳, 교통 예약 7곳을 대상으로 지점 ID·이름·분류·주소 일치, 공식 URL 제한, PC·모바일 예약·문의 UI, 외부 링크 속성, 전화번호 복사, 뒤로가기·닫기를 관련 테스트와 빌드로 검사한다. 실제 통화·메시지·예약·결제는 수행하지 않는다.

## 2026-10-13

기준 main: `9379ef965384d30c4cab2d53a4acfcb66a415fad`. 공개 업체는 165곳이며 2026-10-12 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 재확인 예정일이 된 보류 업체가 없어 확인일이 가장 오래된 기존 식당 문의 경로를 순차 점검했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 문의에서 공식 예약 신청으로 변경

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| 꽌웃웃 / `2fd8c945-2e8f-4e7c-a31f-5cfa39c32e47` | 공식 사이트가 등록 지점과 일치하는 `168 Võ Văn Kiệt` 주소와 지점 전화 `(028) 3914 4500`을 안내한다. 공식 `Book a Table` 양식에서 `168 Võ Văn Kiệt — Quận 1` 지점, 날짜·시간·인원을 선택할 수 있어 기존 공통 Facebook 문의를 예약 신청 화면으로 변경했다. 제출 후 2시간 이내 이메일로 오는 식당의 확정 답변을 확인하도록 안내한다. | https://www.quanutut.com/ · https://www.quanutut.com/book · 2026-11-13 또는 업체명·주소 변경 시 |

East West Brewing의 공식 Downtown Saigon 페이지도 다시 확인했다. 등록 주소 `181 Lý Tự Trọng`과 공식 `Book a table`이 기존 Facebook 문의로 연결되는 상태가 유지되어 경로는 변경하지 않았다.

직접 예약 21곳, 문의 28곳, 교통 예약 7곳을 대상으로 지점 ID·이름·분류·주소 일치, 공식 URL 제한, PC·모바일 예약·문의 UI, 외부 링크 속성, 전화번호 복사, 뒤로가기·닫기를 관련 테스트와 빌드로 검사한다. 실제 통화·메시지·예약·결제는 수행하지 않는다.

## 2026-10-12

기준 main: `36d741ec86b3b865f7354d3323088408c8d2f974`. 공개 업체는 165곳이며 2026-10-11 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 재확인 예정일이 된 보류 업체가 없어 확인일이 가장 오래된 기존 식당·스파 문의 경로를 순차 점검했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 문의에서 공식 예약 신청으로 변경

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| 냐 항 응온 / `acbc3ab7-57bd-474a-86c3-9d62e97db797` | 공식 사이트가 등록 주소와 일치하는 Ngon Sài Gòn 지점 `160 Pasteur`와 지점 전화 `028 3827 7131`을 안내한다. 같은 사이트의 `ĐẶT BÀN` 양식에서 지점·날짜·시간·인원·연락처를 입력할 수 있어 기존 Facebook 문의를 공식 예약 신청 화면으로 변경했다. 제출 후 식당의 확정 답변을 확인하도록 안내한다. | https://nhahangngon.com.vn/ · 2026-11-12 또는 업체명·주소 변경 시 |

### 기존 예약 문의 경로 보강

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| 벱메인 1- 레 탄 톤 / `ac3d368a-ae8b-458d-b4ae-a2302a0e86d7` | 공식 사이트의 예약 구역이 Bep Me In 1 · Lê Thánh Tôn과 기존 Messenger를 구분해 안내하고 예약 Hotline `+84 28 2211 1119`를 함께 게시한다. 지점 예약 문의 전화로 추가했다. | https://bep.mein.vn/ · 2026-11-12 또는 업체명·주소 변경 시 |
| 벱메인2- 응우옌 타이 빈 / `b4060ec5-a8a5-4566-ab5e-9bfca9701c22` | 공식 사이트의 예약 구역이 Bep Me In 2 · Nguyễn Thái Bình과 지점 Messenger를 구분해 안내하고 예약 Hotline `+84 28 2211 1119`를 함께 게시한다. 지점 예약 문의 전화로 추가했다. | https://bep.mein.vn/ · 2026-11-12 또는 업체명·주소 변경 시 |
| MIUMIU SPA 2 / `c445b290-232a-4252-8d91-97b5d864ffd0` | 공식 사이트가 Miu Miu 2 주소 `2B Chu Manh Trinh`과 지점 전화 `028 6680 2652`, 마지막 예약 가능 시각 안내를 함께 게시한다. 기존 Facebook·WhatsApp에 지점 전화를 추가했다. | https://miumiuspa.com/ · 2026-11-12 또는 업체명·주소 변경 시 |

직접 예약 20곳, 문의 29곳, 교통 예약 7곳을 대상으로 지점 ID·이름·분류·주소 일치, 공식 URL 제한, PC·모바일 예약·문의 UI, 외부 링크 속성, 전화번호 복사, 뒤로가기·닫기를 관련 테스트와 빌드로 검사한다. 실제 통화·메시지·예약·결제는 수행하지 않는다.

## 2026-10-11

기준 main: `b4a2ed7dae378e39f5502964beeb50251ab074a7`. 공개 업체는 165곳이며 2026-10-10 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 재확인 예정일이 된 보류 업체가 없어 확인일이 가장 오래된 기존 숙박 문의 경로를 순차 점검했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 문의에서 공식 숙박 예약으로 변경

아래 3곳은 운영자 공식 사이트에서 등록 주소와 숙박 날짜·인원·객실을 선택하는 예약 화면을 함께 확인했다. 기존 Facebook 문의 대신 공식 예약 화면으로 연결하고, 화면의 요금·취소·결제 조건을 직접 확인하도록 안내한다.

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| Wink Saigon Centre, part of Unscripted by Hyatt / `2e287163-0670-4370-a81a-f2904ff22bde` | Wink 공식 지점 페이지와 이 페이지가 연결하는 Hyatt 화면 모두 `75 Nguyễn Bỉnh Khiêm` 지점을 안내한다. 공식 BOOK NOW에서 날짜·인원·객실을 선택할 수 있어 공통 Facebook 문의를 지점 예약 화면으로 변경했다. | https://wink-hotels.com/hotel/wink-hotel-saigon-centre/ · https://www.hyatt.com/unscripted-by-hyatt/en-US/vn100-wink-saigon-centre · 2026-11-11 또는 업체명·주소 변경 시 |
| 뉴월드 사이공 호텔 / `961940f4-eb4d-4b5d-9363-692b570fd591` | 공식 사이트의 `76 Le Lai` 주소가 등록 주소와 일치하고 BOOK NOW에서 숙박 날짜·인원·객실을 선택할 수 있어 기존 Facebook 문의를 공식 예약 화면으로 변경했다. | https://saigon.newworldhotels.com/en/ · 2026-11-11 또는 업체명·주소 변경 시 |
| 베이 호텔 호치민 / `5e376d45-d6ec-49fe-b36a-2d13f86b387f` | 공식 사이트의 `7 Ngo Van Nam` 주소가 등록 주소와 일치한다. 날짜·성인·어린이 인원·프로모션 코드를 받는 CHECK AVAILABILITY 화면을 확인해 기존 Facebook 문의를 공식 예약 화면으로 변경했다. | https://www.bayhotelhcm.com/ · 2026-11-11 또는 업체명·주소 변경 시 |

직접 예약 19곳, 문의 30곳, 교통 예약 7곳을 대상으로 지점 ID·이름·분류·주소 일치, 공식 URL 제한, PC·모바일 예약 UI, 외부 링크 속성, 뒤로가기·닫기를 관련 테스트와 빌드로 검사한다. 실제 통화·메시지·예약·결제는 수행하지 않는다.

## 2026-10-10

기준 main: `19b827a423d6e7d6654c8702a20311487fed278c`. 공개 업체는 165곳이며 2026-10-09 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 재확인 예정일이 된 보류 업체가 없어 확인일이 가장 오래된 기존 식당 경로를 순차 점검했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 문의에서 공식 예약 신청으로 변경

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| Sushi Hokkaido Sachi / `8b625d7d-9da2-4aa0-ac03-43984b809ea4` | 공식 지점 목록의 `139 A-B Nguyen Trai` 주소가 등록 주소와 일치한다. 공식 예약 양식에서 Ho Chi Minh · Nguyen Trai 지점을 선택하고 날짜·시간·성인·어린이 인원을 입력할 수 있어 기존 Facebook 문의를 공식 예약 신청으로 변경했다. | https://sushihokkaidosachi.com.vn/en/location/ · https://sushihokkaidosachi.com.vn/en/reservation/ · 2026-11-10 또는 업체명·주소 변경 시 |
| Yakiniku Yazawa Saigon / `15eae798-a243-4241-a984-a885ae47d46e` | 공식 사이트의 `219 Điện Biên Phủ` 주소가 등록 주소와 일치하고, 사이트의 `ĐẶT BÀN ONLINE`이 Yazawa Saigon 전용 TableCheck 예약 화면으로 연결된다. 기존 Facebook 문의를 공식 예약 화면으로 변경했다. | https://yazawameat.vn/vi/ · https://www.tablecheck.com/ja/yazawa-saigon/reserve/landing · 2026-11-10 또는 업체명·주소 변경 시 |

### 기존 예약 문의 경로 보강

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| 라 브라세리 / `87318604-17e7-47a8-b411-e8a66d641d55` | Hotel Nikko Saigon 공식 La Brasserie 페이지의 호텔 주소 `235 Nguyen Van Cu`가 등록 주소와 일치한다. 식당 전용 Zalo `0932136277`과 Hotline `+84 28 3929 5520`을 확인해 기존 공통 Facebook 대신 해당 경로로 보강했다. | https://hotelnikkosaigon.com.vn/dining/la-brasserie-restaurant/ · 2026-11-10 또는 업체명·주소 변경 시 |

직접 예약 16곳, 문의 33곳, 교통 예약 7곳을 대상으로 지점 ID·이름·분류·주소 일치, 공식 URL 제한, PC·모바일 예약·문의 UI, 외부 링크 속성, 전화번호 복사, 뒤로가기·닫기를 관련 테스트와 빌드로 검사한다. 실제 통화·메시지·예약·결제는 수행하지 않는다.

## 2026-10-09

기준 main: `d3893ee6b6a6f869c48d8f345bfbf68d7c38e062`. 공개 업체는 165곳이며 2026-10-08 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 재확인 예정일이 된 보류 업체가 없어 확인일이 가장 오래된 기존 식음·공연 경로를 순차 점검했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 문의에서 공식 예약 신청으로 변경

아래 3곳은 운영자 공식 사이트에서 등록 지점과 날짜·시간·인원 등을 받는 테이블 예약 신청 양식을 함께 확인했다. 기존 소셜 문의 대신 공식 양식으로 연결하고, 양식 제출만으로 예약이 확정된다고 표시하지 않는다.

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| Lousiane Brewhouse Nha Trang Restaurant & Craft Beer / `d1d8099f-8864-43ef-8025-7f77771b92d1` | 공식 예약 페이지의 `Lot 29 Tran Phu Park` 주소가 등록 주소와 일치한다. 이름·전화·이메일·날짜·시간·인원을 받는 Reservations 양식으로 변경했다. | https://louisianebrewhouse.com.vn/contact-us-reservations/ · 2026-11-09 또는 업체명·주소 변경 시 |
| MZ Club - Live Music / `a3c685fa-2d7d-459c-a0bc-f5d6d3cac080` | 공식 연락 페이지의 `56 Bùi Thị Xuân` 주소가 등록 주소와 일치하고, 고객명·전화·인원·날짜·시간을 받는 테이블 예약 양식을 제공한다. | https://mzentertainment.vn/lien-he · 2026-11-09 또는 업체명·주소 변경 시 |
| 스카이라이트 / `4dd4eb44-4e31-4ec3-b0c7-c5b68913cb29` | 공식 Rooftop Beach Club 예약 페이지의 `38 Tran Phu` 주소가 등록 주소와 일치한다. 날짜·시간·인원·테이블 종류를 받는 예약 신청 양식으로 변경했다. | https://skylightnhatrang.com/rooftop-beach-club/booking/ · 2026-11-09 또는 업체명·주소 변경 시 |

### 기존 예약 문의 경로 보강

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| Sailing Club / `43394a14-497e-4ad9-8c91-062bd48f313a` | 공식 사이트의 `72 74 Trần Phú` 주소와 `BOOK NOW` Messenger가 유지된다. 같은 페이지가 예약 문의 전화 `+84 85 830 6679`를 명시해 전화 경로를 추가했다. | https://sailingclubnhatrang.com/ · 2026-11-09 또는 업체명·주소 변경 시 |

직접 예약 14곳, 문의 35곳, 교통 예약 7곳을 대상으로 지점 ID·이름·분류·주소 일치, 공식 URL 제한, PC·모바일 예약·문의 UI, 외부 링크 속성, 전화번호 복사, 뒤로가기·닫기를 관련 테스트와 빌드로 검사한다. 실제 통화·메시지·예약·결제는 수행하지 않는다.

## 2026-10-08

기준 main: `ff599acad333ab0df7677655aecf5926f43166b0`. 공개 업체는 165곳이며 2026-10-07 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 재확인 예정일이 된 보류 업체가 없어 확인일이 가장 오래된 기존 스파 경로를 순차 점검했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 문의에서 공식 예약 신청으로 변경

아래 2곳은 2026-10-08 운영자 공식 지점 주소와 예약 신청 양식을 다시 대조했다. 단순 연락 채널 대신 실제 날짜·시간·서비스 등을 입력하는 공식 양식으로 연결하며, 신청만으로 확정이라고 표시하지 않고 업소의 확정 답변을 확인하도록 안내한다.

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| 골든로터스 스파 & 마사지 클럽 / `264290b4-1b37-4f6d-bde8-79b54ec467a1` | 공식 사이트가 `15 Thái Văn Lung` 지점 전화 `028 3822 1515`와 서비스·날짜·시간을 선택하는 Make An Appointment 화면을 함께 제공한다. 기존 예약 문의를 공식 예약 신청으로 변경했다. | https://saigonwellness.vn/ · 2026-11-08 또는 업체명·주소 변경 시 |
| 템플리프 사우나 & 스파 / `ab1794e5-1897-4a13-920d-688b6cdffaa7` | 공식 사이트 주소 `32 Thai Van Lung`이 등록 주소와 일치하고, 이름·전화·이메일·연락수단·인원·희망시간·서비스를 입력하는 Bookingonline 양식을 제공한다. 기존 전화 문의를 공식 예약 신청으로 변경했다. | https://templeleafsauna.com/bookingonline · 2026-11-08 또는 업체명·주소 변경 시 |

### 기존 문의 경로 재확인

| 업체 / ID | 재확인 결과 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| 아일라스파 사이공 / `29a25657-68f0-437a-adcf-ffaff2d56f1a` | 공식 사이트의 Ayla Spa Central Saigon 주소 `141-143 Le Thi Rieng`과 Hotline `+84 888 545 767`이 유지된다. 직접 예약 양식은 확인되지 않아 기존 예약 문의 경로와 확인일을 유지했다. | https://aylaspa.com/ · 2026-11-08 또는 업체명·주소 변경 시 |

직접 예약 11곳, 문의 38곳, 교통 예약 7곳을 대상으로 지점 ID·이름·분류·주소 일치, 공식 URL 제한, PC·모바일 예약·문의 UI, 외부 링크 속성, 전화번호 복사, 뒤로가기·닫기를 관련 테스트와 빌드로 검사한다. 실제 통화·메시지·예약·결제는 수행하지 않는다.

## 2026-10-07

기준 main: `0f7dbe58dc3b62f8d223723f0aecedd87cfbf468`. 공개 업체는 165곳이며 2026-10-06 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 재확인 예정일이 된 보류 업체가 없어 마지막 확인일이 가장 오래된 직접 예약 2곳을 순차 점검했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 기존 직접 예약 재확인

아래 2곳은 2026-10-07 운영자 공식 지점 페이지와 해당 페이지가 직접 연결하는 예약 화면을 다시 대조했다. 주소·예약 URL 변경이나 끊어진 링크는 발견되지 않아 기존 연결을 유지하고 확인일만 갱신했다.

| 업체 / ID | 재확인 결과 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| Opera / `590758f4-d650-4195-a583-15930d8b8632` | Park Hyatt Saigon 공식 Opera 페이지의 `Reserve Now`가 기존 TableCheck 예약 화면으로 연결된다. 공식 페이지의 Park Hyatt Saigon 지점, 예약·문의 전화와 예약 화면이 모두 유지됨. | https://www.parkhyattsaigonrestaurants.com/opera · https://www.tablecheck.com/en/park-hyatt-saigon-opera/reserve/landing · 2026-11-07 또는 업체명·주소 변경 시 |
| Square One / `4d17d5da-5f7b-4dc0-b49d-01ca48fcd3bd` | Park Hyatt Saigon 공식 Square One 페이지의 `Reserve Now`가 기존 TableCheck 예약 화면으로 연결된다. 공식 페이지의 Park Hyatt Saigon 지점, 예약·문의 전화와 예약 화면이 모두 유지됨. | https://www.parkhyattsaigonrestaurants.com/square-one · https://www.tablecheck.com/en/park-hyatt-saigon-square-one/reserve/landing · 2026-11-07 또는 업체명·주소 변경 시 |

직접 예약 9곳, 문의 40곳, 교통 예약 7곳을 유지하고 두 업체의 ID·이름·분류·주소 일치, 공식 예약 URL 제한, PC·모바일 예약 UI, 외부 링크 속성, 뒤로가기·닫기를 관련 테스트와 빌드로 검사한다. 실제 통화·메시지·예약·결제는 수행하지 않는다.

## 2026-10-06

기준 main: `c2b2318d15a88bd5fd09336763354e2bceb3f52b`. 공개 업체는 165곳이며 2026-10-05 기록 이후 신규 등록 1곳을 우선 조사했다. 재확인 예정일이 된 기존 주소 불일치 업체 1곳도 현재 공개 업체 정보와 운영자 공식 출처를 다시 대조했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 이번 조사 — 미반영

운영자 공식 계정이나 공개 전화가 존재하는 것만으로 예약 가능 경로라고 판단하지 않는다. 예약 접수 용도가 확인되지 않은 번호와 제3자 사이트마다 값이 다른 번호는 연결하지 않았다.

| 업체 / ID | 확인하지 못한 부분 | 후보 출처 / 재확인일 |
| --- | --- | --- |
| 풍투이 / `e523f843-7a83-4477-bcd1-11c047f520cb` | 등록 주소 `4 Đ. Số 2, khu phố 3, Hiệp Bình`과 `Massage Phụng Thủy` 공식 Facebook 계정은 대조됐다. 공식 계정은 전화 `+84 28 3726 3716`을 공개하지만 예약 접수용이라는 안내를 확인하지 못했다. 제3자 안내의 다른 전화번호는 공식 목적지로 채택하지 않았다. | https://www.facebook.com/massagephungthuy.net/ · 2026-10-20 또는 운영자 예약 안내 확인 시 |

### 주소 불일치 재확인

| 업체 / ID | 재확인 결과 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| 콴 부이 가든 / `4eccf861-1154-461b-b257-20a48f8850c6` | 지도 등록 주소는 여전히 `55A Ngô Quang Huy`이며 공식 지점 페이지와 예약 양식은 `55 Ngô Quang Huy`를 안내한다. 주소 차이가 해소되지 않아 직접 예약 연결 보류를 유지하고 업체·후기 정보는 수정하지 않았다. | https://quan-bui.com/garden/ · 2026-10-20 또는 업체 주소 변경 시 |

예약 데이터와 UI 코드는 변경하지 않았으며 직접 예약 9곳, 문의 40곳, 교통 예약 7곳을 유지한다. 실제 Facebook 로그인·통화·메시지·예약·결제는 수행하지 않는다.

## 2026-10-05

기준 main: `c10f45eeea95a10860b5cf2f2795650523418907`. 공개 업체는 164곳이며 2026-10-04 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 재확인 예정일이 된 기존 보류 업체 4곳을 점검했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 반영한 경로

아래 1곳은 2026-10-05 운영자 공식 사이트에서 등록 지점과 실제 예약 요청 양식을 함께 확인했다. 양식 제출만으로 예약 확정이라고 표시하지 않고 업소의 확정 답변을 확인하도록 안내한다.

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| Kim spa / `bedc2ca1-07b3-4c7f-b49a-8d5f5cc4d1cd` | 공식 사이트 주소 `F11 3A Street, Tân Hưng, District 7`이 등록 주소와 일치한다. 같은 페이지의 Book us 양식은 이름·국가·전화·날짜/시간·요청사항을 입력해 `BOOK NOW`로 예약을 요청한다. 공식 예약 페이지를 추가하고 업소의 확정 답변을 확인하도록 안내했다. | https://kimmassagequan7.com/ · 2026-11-05 또는 업체명·주소 변경 시 |

### 이번 조사 — 미반영

제3자 전화번호·지도·배달 경로는 운영자가 직접 게시한 현재 예약 목적지로 검증되지 않아 연결하지 않았다. 과거 공식 게시물과 현재 공식 지점 목록이 충돌하는 지점은 계속 보류한다.

| 업체 / ID | 확인하지 못한 부분 | 후보 출처 / 재확인일 |
| --- | --- | --- |
| Wonton Noodles 44 / `9fec28d7-5d32-4660-8fcb-0beccc643b88` | `44 Lê Quốc Hưng` 주소와 전화·Facebook 후보는 제3자 목록에서 일치하지만 운영자가 게시한 예약·주문 문의 안내를 확인하지 못함. | https://www.facebook.com/p/Hủ-Tiếu-Mì-Hoành-Thánh-44-100043686416337/ · 2026-10-19 |
| Cơm 48 / `a4669782-fc0d-442c-8896-4aef59e04532` | 과거 Facebook 게시물은 `K28 Cư Xá Vĩnh Hội`와 배달 앱을 안내하지만 현재 예약·주문 문의 목적지와 등록 지도 좌표 주소를 함께 대조하지 못함. | https://www.facebook.com/100027918353286/ · 2026-10-19 |
| 마루카메 우동 / `8048b1f0-8bf8-4103-8391-4cdacfd83c3c` | 과거 공식 Facebook은 `215-217 Lý Tự Trọng` 지점을 안내하지만 현재 공식 지점 목록에는 등록 지점이 없다. 현재 영업·예약 경로를 확정하지 못해 연결을 계속 보류함. | https://marukameudon.com/ · 2026-10-19 또는 업체 정보 변경 시 |

직접 예약 9곳, 문의 40곳, 교통 예약 7곳을 대상으로 ID·이름·분류·주소 일치, 공식 예약 URL 제한, PC·모바일 예약 UI, 외부 링크 속성, 뒤로가기·닫기를 관련 테스트와 빌드로 검사한다. 실제 통화·메시지·예약·결제는 수행하지 않는다.

## 2026-10-04

기준 main: `5af45cf5e146b967abfb689782f3ee16ce59b240`. 공개 업체는 164곳이며 2026-10-03 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 재확인 예정일이 된 기존 보류 업체 7곳을 점검했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 반영한 경로

아래 2곳은 2026-10-04 운영자 공식 출처에서 등록 지점과 실제 예약 또는 진료 상담 경로를 함께 확인했다. XLIII는 공식 양식을 통한 예약 신청이고, 로이스치과는 병원의 확정 답변이 필요한 **진료 예약 문의**다.

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| XLIII Specialty Coffee / `b028e325-1bbf-41a7-967a-384cfe78b4d9` | 공식 지점 페이지의 주소 `178A Pasteur`가 등록 주소와 일치한다. 같은 페이지에 이름·전화·날짜·시간·인원·지점을 입력하는 Reservation information 양식이 있어 직접 예약을 추가했다. | https://xliiicoffee.com/en/location/xliii-coffee-hcmc/ · 2026-11-04 또는 업체명·주소 변경 시 |
| 로이스치과 호치민 / `bad22e55-f097-4202-beb2-f2aa82893110` | 공식 사이트 주소 `155 Phạm Thái Bường`이 등록 주소와 일치한다. 공식 온라인상담은 신청 접수 후 연락한다고 안내하고 사이트 전반에 상담전화 `035.511.2255`를 게시한다. 해당 전화로 희망 진료·일정을 알리고 확정 답변을 확인하도록 문의 경로를 추가했다. | https://roycedental-vn.com/Onlineconsultation · https://roycedental-vn.com/PatientInformation · 2026-11-04 또는 업체명·주소 변경 시 |

### 이번 조사 — 미반영

공식 지점 주소나 대표 연락처만 확인되고 예약·주문 목적지가 확인되지 않은 경우는 연결하지 않았다. BORNGA는 과거 공식 정보와 최근 폐업 표기가 계속 충돌하며, 제3자 번호는 현재 공식 경로로 채택하지 않았다.

| 업체 / ID | 확인하지 못한 부분 | 후보 출처 / 재확인일 |
| --- | --- | --- |
| Every Half Coffee Roasters - Vinhomes Central Park / `05a66481-b681-4396-a6e4-a26a52dee87b` | 공식 지점 페이지에서 `208 Nguyễn Hữu Cảnh`와 지점 전화는 확인했으나 예약·주문 문의 용도를 확인하지 못함. | https://www.everyhalf.vn/store · 2026-10-18 |
| 산수갑산 / `fa132895-394c-4ccc-b375-e3664ee4d49c` | `214 Phạm Thái Bường` 주소의 제3자 예약·상담 페이지만 검색되며 운영자 공식 목적지로 검증하지 못함. | 없음 · 2026-10-18 |
| Bun Moc Thanh Mai / `b0519cbc-5bbe-41f6-a5c3-9c963a1e089e` | `14 Trương Định` 주소와 전화는 제3자 목록에서 일치하지만 운영자가 게시한 예약·주문 안내를 확인하지 못함. | 없음 · 2026-10-18 |
| BORNGA LÝ TỰ TRỌNG / `6eedea50-86b9-4597-8947-a116200ad934` | 과거 공식·공공 자료는 `45 Lý Tự Trọng` 지점을 안내하지만 최근 제3자 자료는 폐업으로 표시한다. 최신 운영자 공식 영업·예약 공지를 확인하지 못해 연결을 보류함. | https://www.facebook.com/Nhahang.BorngaVietNam · 2026-10-18 |
| 닥터펫 동물병원 / `b25dd726-99e3-4b06-925d-a79c57c09ca8` | `23 Nguyễn Văn Linh` 지점의 최신 운영자 공식 예약 목적지를 다시 확인하지 못함. Facebook 접근 제한을 우회하지 않음. | https://www.facebook.com/BenhvienDr.Pet/ · 2026-10-18 |

직접 예약 8곳, 문의 40곳, 교통 예약 7곳을 대상으로 ID·이름·분류·주소 일치, 공식 예약 URL과 전화 URL 제한, PC·모바일 예약·문의 UI, 전화번호 복사, 뒤로가기·닫기·Escape를 관련 테스트와 빌드로 검사한다. 실제 로그인·통화·메시지·예약·결제는 수행하지 않는다.

## 2026-10-03

기준 main: `cc43bdb24df220223a47701d06846ce31b0c5a04`. 공개 업체는 164곳이며 2026-10-02 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 재확인 예정일이 된 기존 보류 업체 9곳을 점검했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 반영한 경로

아래 1곳은 2026-10-03 운영자 공식 사이트에서 등록 지점과 지점 전용 연락처를 함께 확인했다. 직접 예약이 아니라 업체의 확정 답변이 필요한 **예약 가능 여부 문의**다.

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| Doya Jjambbong 도야짬뽕 / `94f96d79-adf6-492f-9929-c41c6c67d9fb` | 공식 사이트가 7군 지점 주소 `14 Nội Khu Sky Garden 3`과 지점 Hotline `079 777 8877`을 함께 게시한다. 해당 전화로 날짜·시간·인원을 알리고 예약 가능 여부를 확인하도록 문의 경로를 추가했다. | https://doya.vn/lien-he/ · 2026-11-03 또는 업체명·주소 변경 시 |

### 이번 조사 — 미반영

제3자 지도·배달·블로그·전화번호 목록은 운영자 공식 예약 목적지로 채택하지 않았다. 주소가 일치하더라도 운영 주체나 예약 안내를 확인하지 못한 경우 연결을 보류한다.

| 업체 / ID | 확인하지 못한 부분 | 후보 출처 / 재확인일 |
| --- | --- | --- |
| 클럽 하우스(CLUB HOUSE) / `dfc92c65-d462-4414-839c-fbda28d2974b` | 공식 Facebook 후보에서 `112 TT3 Trần Văn Lai` 주소는 확인되지만 실제 예약·주문 안내를 확인하지 못했다. 같은 주소를 골프 시설로 소개하는 제3자 결과도 있어 운영 주체를 더 확인해야 한다. | https://www.facebook.com/clup.house.2024/ · 2026-10-17 |
| 전봇대 식당 / `67d5c6b6-4691-44d9-be94-69e198002658` | `112 CT4` 지점의 최근 이용 후기와 영업 흔적은 있으나 운영자 공식 예약·문의 목적지를 확인하지 못함. | 없음 · 2026-10-17 |
| 행님아 빈홈점 / `9c41a143-ca03-44a4-b7f6-b00a7af09a31` | Landmark 6 지점의 이용자 게시물과 단체 이용 안내는 확인했으나 운영자 공식 계정·현재 예약 목적지로 검증하지 못함. | 없음 · 2026-10-17 |
| 행님아 푸미흥점 / `51674249-5744-4afb-8e83-871e4c4572a8` | `55 Hưng Phước 4` 지점의 최근 제3자 업체 정보는 있으나 운영자 공식 예약 목적지를 확인하지 못함. | 없음 · 2026-10-17 |
| 쇼부_푸미흥(shobu) / `29619f89-a828-4575-9db3-31c9aa0b34ec` | `49 Phạm Văn Nghị` 지점의 과거 이용자 글 외에 현재 운영자 공식 예약·문의 출처를 확인하지 못함. | 없음 · 2026-10-17 |
| 기름진 멜로 Wok of love / `8a223915-df17-415e-a160-13e8b57f5e62` | `48 Hưng Phước 2` 주소와 예약 가능 표시는 중개·사업자 정보에서 확인되지만 운영자 공식 예약 목적지를 찾지 못함. | 없음 · 2026-10-17 |
| 보배반점 (bao vat) / `c47b7eda-0056-4b7e-a8c8-d9b33af22296` | S36 Sky Garden 1 지점의 운영자 공식 예약·문의 출처를 다시 찾지 못함. | 없음 · 2026-10-17 |
| Quán 79 Restaurant / `e8105420-72b1-4ada-ab63-ac61281dc530` | `44 Đề Thám` 주소와 전화는 여러 제3자 목록에서 일치하지만 운영자가 직접 게시한 예약 목적지로 대조하지 못함. | 없음 · 2026-10-17 |

직접 예약 7곳, 문의 39곳, 교통 예약 7곳을 대상으로 ID·이름·분류·주소 일치, 전화 URL 제한, PC·모바일 문의 UI, 전화번호 복사, 뒤로가기·닫기·Escape를 관련 테스트와 빌드로 검사한다. 실제 로그인·통화·메시지·예약·결제는 수행하지 않는다.

## 2026-10-02

기준 main: `7c184e40133536b80bccceb3abf7ee4c2667ebf5`. 공개 업체는 164곳이며 2026-10-01 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 재확인 예정일이 된 하노이 보류 업체 8곳을 점검했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 반영한 경로

아래 3곳은 2026-10-02 운영자 공식 출처에서 등록 지점과 실제 예약·주문 문의 안내를 함께 확인했다. 모두 직접 예약이 아니라 업체의 확정 답변이 필요한 **예약·주문 문의**다.

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| 갈비로만 Galbi roman / `1a0a4dee-cb01-496e-8b88-cfb2d3589972` | 공식 Facebook의 Mỹ Đình 주소 `Lô 20 TT4 Trần Văn Lai`가 등록 주소와 일치한다. 공식 예약 게시물의 4인 이상 예약 전화 `0963 013 989`와 Facebook을 추가했다. | https://www.facebook.com/galbiroman20tt4tvl/posts/251854524614046/ · 2026-11-02 또는 업체명·주소 변경 시 |
| FOREMOST Bakery / `7576a9e9-d3c0-48c8-849b-9306dda2079c` | 공식 Facebook이 CT6 Mỹ Đình Sông Đà 지점을 게시하고 케이크 주문은 페이지 메시지로 받는다고 안내한다. 공통 브랜드 Facebook에 CT6 지점을 지정하도록 안내해 주문 문의를 추가했다. | https://www.facebook.com/foremostbakery/posts/122167560878945250/ · 2026-11-02 또는 업체명·주소 변경 시 |
| 삼원정 / `949be81f-6a88-4b1c-a187-426c4a1e2c95` | 공식 홈페이지 주소 `Lô 08-TT4 Mỹ Đình – Mễ Trì`가 등록 주소와 일치한다. 공식 예약 안내의 한국어 전화 `086 548 8548`, 베트남어/영어 전화 `086 546 6946` 및 Facebook을 추가했다. | https://samwonjung.vn/contact · https://www.facebook.com/Samwonjung.vn/ · 2026-11-02 또는 업체명·주소 변경 시 |

### 이번 조사 — 미반영

공식 지점 페이지가 있어도 예약·주문 목적이 확인되지 않거나, 제3자 배달·지도 경로만 확인된 경우는 연결하지 않았다. 이름·전화번호만 비슷한 계정은 제외했다.

| 업체 / ID | 확인하지 못한 부분 | 후보 출처 / 재확인일 |
| --- | --- | --- |
| 바다마트 / `0eb12884-1311-42c1-9946-cb7ecc19be48` | Capichi 중개 페이지 외에 하노이 등록 지점의 운영자 공식 예약·주문 목적지를 확인하지 못함. | 없음 · 2026-10-16 |
| 남매식당 / `653b75e4-38d5-48a1-a816-bac0621ebacb` | `107 CT5 Mỹ Đình` 지점의 운영자 공식 예약·문의 출처를 다시 찾지 못함. | 없음 · 2026-10-16 |
| 새우공장 / `bb3e3275-db27-4664-a3b3-bb25422e0515` | CT4 등록 지점의 운영자 공식 예약·문의 출처를 다시 찾지 못함. | 없음 · 2026-10-16 |
| 가마솥 식당 / `4c615d96-7159-4871-a41d-8fb701ca142d` | `10A CT4` 주소에는 다른 상호의 과거 게시물이 함께 검색되어 현재 운영 주체와 예약 경로를 확정하지 못함. | 없음 · 2026-10-16 |
| 콩카페(코코넛커피) / `32013328-bd5c-4240-943a-a9d1c013755f` | 공식 The Manor 지점 페이지에서 주소와 공개 전화는 확인했으나 예약·주문 문의 용도는 확인되지 않아 연결하지 않음. | https://congcaphe.com/store-detail/ha-noi/307/cong-caphe-the-mannor · 2026-10-16 |

직접 예약 7곳, 문의 38곳, 교통 예약 7곳을 대상으로 ID·이름·분류·주소 일치, 공식 URL 제한, PC·모바일 문의 UI, 전화번호 복사, 뒤로가기·닫기·Escape를 관련 테스트와 빌드로 검사한다. 실제 로그인·통화·메시지·주문·예약·결제는 수행하지 않는다.

## 2026-10-01

기준 main: `d696eee736a858a0e74bc6653c5f6c346e96a4fa`. 공개 업체는 164곳이며 2026-09-29 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 재확인 예정일이 된 보류 업체 3곳을 점검했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 보류 업체 재확인

운영자 공식 예약·문의 출처는 새로 확인되지 않았다. 검색 결과의 제3자 전화번호·지도 링크·배달 중개 경로는 업체 운영 주체가 공개한 목적지로 검증되지 않아 지도에 연결하지 않는다.

| 업체 / ID | 재확인 결과 | 참고 근거 / 다음 확인 |
| --- | --- | --- |
| 더 챔버 The Chamber Pub & Bar / `a4698bdc-e9b8-4fd2-b061-8f65cf431877` | 제3자 업체 목록에서 `21 Nguyễn Như Uyên`과 전화번호가 노출되지만 다른 비공식 안내와 번호가 일치하지 않는다. 운영자 공식 페이지에서 예약 연락처를 대조하지 못해 연결을 보류한다. | https://www.viet-biz.com/%EB%8D%94-%EC%B1%94%EB%B2%84-the-chamber-pub-bar-097-390-14-12 · 2026-10-15 또는 공식 채널 발견 시 |
| 이가철판 / `72abddb1-e9c5-4f2b-9892-a81a15c32d02` | 최근 이용자 게시물에서 `Số 4 Ngõ 39 Trần Văn Lai` 영업 흔적과 지도 링크는 확인했으나 운영자 공식 예약 페이지·연락처는 확인하지 못했다. | https://kr.trip.com/moments/detail/hanoi-181-144178876/ · 2026-10-15 또는 공식 채널 발견 시 |
| 가드니아 돈까스/분식 / `b92714e9-f6d9-49e6-bbf3-0b720105e906` | 배달 중개 페이지와 이용자 게시물에서 영업 흔적은 확인했으나 운영자 공식 예약 안내를 확인하지 못했다. 이용자 게시물의 전화번호는 공식 연락처로 채택하지 않는다. | https://www.order.capichiapp.com/vi/ha-noi/phuong-tu-liem/restaurant/capichistorecd17f2 · 2026-10-15 또는 공식 채널 발견 시 |

예약 데이터와 UI 코드는 변경하지 않았으며 직접 예약 7곳, 문의 35곳, 교통 예약 7곳을 유지한다. 실제 통화·메시지·예약·결제는 수행하지 않는다.

## 2026-09-29

기준 main: `fa48f762ffa35a0ca3cac9adab43de293aa73c2b`. 공개 업체는 164곳이며 2026-09-28 기록 이후 신규 등록·이름 변경·주소 변경은 없다. 재확인 예정일이 된 보류 업체도 없어 마지막 확인일이 가장 오래된 직접 예약 4곳을 순차 점검했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 기존 직접 예약 재확인

아래 3곳은 2026-09-29 운영자 공식 사이트의 지점 주소와 예약 목적지를 다시 대조했다. 주소·예약 URL 변경이나 끊어진 링크는 발견되지 않아 기존 연결을 유지하고 확인일만 갱신했다.

| 업체 / ID | 재확인 결과 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| 더 데크 사이공 / `890c1003-06f9-482b-b601-bfa9a8b6e2ff` | 공식 사이트 주소 `38 Nguyễn Ư Dĩ`와 TableCheck 직접 예약 화면이 모두 유지됨. | https://www.thedecksaigon.com/ · https://www.tablecheck.com/en/the-deck-saigon/reserve/landing · 2026-10-29 또는 업체명·주소 변경 시 |
| 꽌부이-오리지널 / `c6b8a22b-f577-42ca-8381-37218a4677c5` | 공식 페이지 주소 `19 Ngô Văn Năm`과 공통 예약 양식의 Original 지점 선택 항목이 유지됨. | https://quan-bui.com/original/ · 2026-10-29 또는 업체명·주소 변경 시 |
| Hum Signature / `6eb2c0b0-8052-4d23-8753-ef143725ae6a` | 공식 사이트의 `34 Võ Văn Tần` 지점과 Hum Signature TableCheck 예약 연결이 유지됨. | https://hum-dining.vn/en/homepage/ · https://www.tablecheck.com/vi/hum-signature/reserve/message?utm_source=website · 2026-10-29 또는 업체명·주소 변경 시 |

### 주소 불일치로 연결 보류

| 업체 / ID | 확인된 문제와 조치 | 공식 근거 / 재확인일 |
| --- | --- | --- |
| 콴 부이 가든 / `4eccf861-1154-461b-b257-20a48f8850c6` | 지도 등록 주소는 `55A Ngô Quang Huy`이지만 현재 공식 지점 페이지와 예약 양식은 `55 Ngô Quang Huy`로 안내한다. 같은 지점인지 단정하지 않고 직접 예약 연결을 임시 중지했다. 업체·후기 정보는 수정하지 않는다. | https://quan-bui.com/garden/ · 2026-10-06 또는 업체 주소 변경 시 |

직접 예약 7곳, 문의 35곳, 교통 예약 7곳을 보존하고 ID·이름·분류·주소 일치, 주소 불일치 업체의 예약 버튼 미노출, 기존 외부 링크 속성, PC·모바일 상세 화면을 관련 테스트와 빌드로 재검사한다. 실제 통화·메시지·예약·결제는 수행하지 않는다.

## 2026-09-28

기준 main: `9d43055c60a6921da109d37367398c6a1b294f3a`. 공개 업체는 164곳이며 2026-09-27 기록 이후 신규 등록은 없다. 재확인일이 된 기존 보류 5곳을 다시 조사했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 반영한 경로

아래 1곳은 2026-09-28 확인했다. 직접 예약이 아니라 운영자 공식 **문의 경로**이며, 예약 가능 여부와 주문은 업체의 확정 답변을 확인해야 한다.

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| Tam Quan - Phu Quoc Noodle Soup - District 7 / `3d1f25fa-91cd-442e-80ac-7f14311d6e7b` | 공식 사이트의 7번 지점 주소가 등록 주소 `355 Lê Văn Lương`과 일치하고 공통 hotline `038 985 6780` 및 사이트에서 직접 연결한 공식 Facebook을 게시한다. Facebook·전화를 추가했으며, 방문·주문 내용과 예약 가능 여부를 문의하도록 안내한다. | https://www.bunquayphuquoc.com.vn/ · 2026-10-28 또는 업체명·주소 변경 시 |

### 이번 조사 — 미반영

제3자 디렉터리나 예약 중개 페이지의 전화번호는 운영자 공식 경로로 채택하지 않았다. 마루카메 우동은 현재 공식 사이트의 호치민 지점 목록에서 등록된 Lý Tự Trọng 지점을 확인할 수 없어, 지점 상태가 확인될 때까지 문의 경로를 연결하지 않는다.

| 업체 / ID | 확인하지 못한 부분 | 후보 출처 / 재확인일 |
| --- | --- | --- |
| Wonton Noodles 44 / `9fec28d7-5d32-4660-8fcb-0beccc643b88` | `44 Lê Quốc Hưng` 주소와 전화는 제3자 디렉터리에서만 확인되며 운영자가 게시한 예약·문의 목적지를 찾지 못함. | 없음 · 2026-10-05 |
| Cơm 48 / `a4669782-fc0d-442c-8896-4aef59e04532` | 등록 주소와 운영자를 함께 확인할 공식 예약·문의 출처를 다시 찾지 못함. | 없음 · 2026-10-05 |
| Kim spa / `bedc2ca1-07b3-4c7f-b49a-8d5f5cc4d1cd` | `F11 Đường 3A` 주소와 전화는 홍보성 목록·예약 중개 페이지에서 확인되지만 운영자 공식 예약 목적지를 검증하지 못함. 동명 업체 계정은 제외함. | 없음 · 2026-10-05 |
| 마루카메 우동 / `8048b1f0-8bf8-4103-8391-4cdacfd83c3c` | 현재 공식 사이트의 호치민 지점 목록에는 Vincom Đồng Khởi만 안내되고 등록 주소 `215 Lý Tự Trọng`은 없다. 오래된 공식 Facebook 게시물과 현재 지점 목록이 충돌하므로 지점 운영 상태와 문의 경로를 확정하지 않음. | https://marukameudon.com/ · 2026-10-05 또는 업체 정보 변경 시 |

### 검사 범위

예약 직접 연결 8곳, 문의 35곳, 교통 예약 7곳. 새 문의 지점의 ID·이름·분류·주소 일치, 공식 Facebook·전화 URL 제한, PC·모바일 문의 UI, 외부 링크 속성, 전화번호 복사, 뒤로가기·닫기·Escape를 관련 JSDOM 테스트로 검사한다. 실제 앱 실행·Facebook 로그인·통화·메시지·주문·예약·결제는 수행하지 않는다.

## 2026-09-27

기준 main: `91a7d0fc2aeecc68419e590e016b3fe77890bb64`. 공개 업체는 164곳이며 2026-09-26 기록 이후 신규 등록 5곳을 먼저 조사했다. 재확인일이 지난 기존 보류 7곳도 이어서 점검했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다.

### 반영한 경로

아래 5곳은 2026-09-27 확인했다. Vinpearl Landmark 81만 공식 숙박 예약 화면으로 직접 연결하며, 나머지는 업체의 확정 답변이 필요한 **예약 문의**다.

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| Vinpearl Landmark 81, Autograph Collection / `91b696af-588e-4a13-af5a-d50fb363172f` | Marriott 공식 호텔 페이지의 주소가 등록 주소 `720A Điện Biên Phủ`와 일치하고 객실·날짜·인원 선택 예약 화면을 제공한다. 공식 직접 예약을 추가했다. | https://www.marriott.com/en-us/hotels/sgnak-vinpearl-landmark-81-autograph-collection/overview/ · 2026-10-27 또는 업체명·주소 변경 시 |
| Shan Dimsum / `5994cfb9-ba8c-485b-b4ed-7a3e4a4740dc` | 공식 Facebook의 주소가 `57-59 Phù Đổng Thiên Vương`와 일치하고 대표 문의 전화 `+84 919 021 994`를 게시한다. Facebook·전화를 추가했다. | https://www.facebook.com/p/SHAN-DIMSUM-61555667754674/ · 2026-10-27 또는 업체명·주소 변경 시 |
| Phở Việt Nam / `0a6fd58f-dc5b-4fda-a975-45e5c98c0929` | 공식 사이트가 1군 `14 Phạm Hồng Thái` 지점과 공통 전화·Zalo 목적지를 함께 게시한다. 해당 지점을 지정하도록 안내하고 전화·Zalo 문의를 추가했다. | https://phovietnam.vn/mach-ban-quan-pho-dem-giua-trung-tam-quan-1 · 2026-10-27 또는 업체명·주소 변경 시 |
| Nha Khoa Blossom / `0de5fe8b-8033-4b7c-a6c8-085d826f8e51` | 2026-09-06 공식 Facebook 게시물이 등록 주소 `119-121 Võ Văn Tần`과 진료 예약 안내를 함께 게시한다. 공식 Facebook 문의를 추가했다. | https://www.facebook.com/NhaKhoaBlossom/photos/1558879026251799/ · 2026-10-27 또는 업체명·주소 변경 시 |
| Steak Love The Villa / `16846a28-1150-4a14-9502-484af685e13f` | 공식 사이트가 The Villa 지점 주소 `290 Điện Biên Phủ`와 지점 전화 `+84 944 565 557`, 공식 Facebook을 게시한다. Facebook·전화를 추가했다. | https://steaklove.vn/blogs/khuyen-mai/bo-viet-chuan-nhat · 2026-10-27 또는 업체명·주소 변경 시 |

### 이번 조사 — 미반영

검색 결과가 없거나 공식 페이지에 예약 안내가 없다는 이유만으로 폐업·예약 불가라고 판단하지 않았다. BORNGA는 오래된 공식 예약 안내와 최근 제3자 폐업 표기가 충돌하여 현재 운영자 확인 전에는 연결하지 않는다.

| 업체 / ID | 확인하지 못한 부분 | 후보 출처 / 재확인일 |
| --- | --- | --- |
| Every Half Coffee Roasters - Vinhomes Central Park / `05a66481-b681-4396-a6e4-a26a52dee87b` | 공식 Facebook은 확인했으나 `208 Nguyễn Hữu Cảnh` 지점의 예약·주문 문의 안내를 확인하지 못함. | https://www.facebook.com/everyhalf/ · 2026-10-04 |
| XLIII Specialty Coffee / `b028e325-1bbf-41a7-967a-384cfe78b4d9` | 공식 사이트의 연락처는 확인했으나 `178A Pasteur` 지점 주소와 예약 문의 목적지를 함께 대조하지 못함. | https://xliiicoffee.com/lien-he/ · 2026-10-04 |
| 산수갑산 / `fa132895-394c-4ccc-b375-e3664ee4d49c` | `214 Phạm Thái Bường` 지점의 운영자 공식 예약 목적지를 다시 찾지 못함. | 없음 · 2026-10-04 |
| Bun Moc Thanh Mai / `b0519cbc-5bbe-41f6-a5c3-9c963a1e089e` | `14 Trương Định` 지점의 운영자 공식 예약·주문 안내를 다시 확인하지 못함. | 없음 · 2026-10-04 |
| BORNGA LÝ TỰ TRỌNG / `6eedea50-86b9-4597-8947-a116200ad934` | 과거 공식 Facebook은 Book Now와 전화번호를 게시하지만 최근 제3자 목록은 지점을 폐업으로 표시한다. 최신 운영자 공지로 현재 영업·예약 경로를 확정하지 못해 연결하지 않음. | https://www.facebook.com/borngaltt/ · 2026-10-04 |
| 로이스치과 호치민 / `bad22e55-f097-4202-beb2-f2aa82893110` | 공식 도메인 접근 오류와 서로 다른 연락처 표기가 계속되어 현재 진료 예약 목적지를 확정하지 못함. | https://roycedental-vn.com/ · 2026-10-04 |
| 닥터펫 동물병원 / `b25dd726-99e3-4b06-925d-a79c57c09ca8` | `23 Nguyễn Văn Linh` 지점의 최신 운영자 공식 예약 목적지를 확인하지 못함. Facebook 접근 제한을 우회하지 않음. | https://www.facebook.com/BenhvienDr.Pet/ · 2026-10-04 |

### 검사 범위

예약 직접 연결 8곳, 문의 34곳, 교통 예약 7곳. 신규·재확인 5곳의 ID·이름·분류·주소 일치, 공식 URL 제한, PC·모바일 문의 UI, 외부 링크 속성, 전화번호 복사, 뒤로가기·닫기·Escape를 관련 JSDOM 테스트로 검사한다. 실제 앱 실행·Facebook/Zalo 로그인·통화·메시지·예약·결제는 수행하지 않는다.

## 2026-09-26

기준 main: `e83081c3e864081d5dcc2fb0e69db02b60cac1d3`. 공개 업체는 159곳이며 2026-09-25 기록 이후 신규 등록 2곳을 우선 조사했다. 직전 기록의 미조사 대기 9곳도 모두 이어서 확인했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다. 기존 미조사 대기는 0곳이며, 새 등록·변경 업체와 재확인일이 된 보류 업체를 다음 순환에서 다시 대조한다.

### 반영한 경로

아래 두 곳은 2026-09-26 확인했다. 모두 **주문 문의**이며 업소의 확정 답변이 필요하다. 전화번호와 Facebook 목적지는 운영자의 공식 페이지·게시물에 공개된 값만 사용했다.

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| Another Bake Shop / `2508c6e3-494f-43b9-811f-fcd4096894c9` | 공식 Facebook의 주소가 등록 주소 `25/27 Nguyễn Bỉnh Khiêm`과 일치하며, 케이크 주문은 페이지 메시지로 문의하도록 안내하고 전화 `+84 70 508 9598`을 함께 게시한다. 공식 Facebook·전화를 추가했다. | https://www.facebook.com/another.sgbakeshop/ · 2026-10-26 또는 업체명·주소 변경 시 |
| Bánh Mì Huynh Hoa - Lê Thị Riêng / `af1acd65-08fc-4f97-8040-83aa2b90f1d2` | 공식 홈페이지·Facebook이 `26 Lê Thị Riêng` 지점과 공통 주문 전화 `+84 33 804 4646`을 안내한다. 지점을 지정하도록 안내하고 공식 Facebook·전화를 추가했다. | https://www.facebook.com/banhmihuynhhoa/posts/1676118647849767/ · https://banhmihuynhhoa.vn/ · 2026-10-26 또는 업체명·주소 변경 시 |

### 이번 조사 — 미반영

공식 페이지가 있어도 예약·주문 안내를 확인하지 못한 경우와 제3자 번호만 보이는 경우는 연결하지 않았다. `행님아`와 관련된 다른 상호 `더:담다`의 연락처는 등록된 빈홈점·푸미흥점의 경로로 사용하지 않았다.

| 업체 / ID | 확인하지 못한 부분 | 후보 출처 / 재확인일 |
| --- | --- | --- |
| 클럽 하우스(CLUB HOUSE) / `dfc92c65-d462-4414-839c-fbda28d2974b` | 112 TT3 Trần Văn Lai의 공식 Facebook과 대표 연락처는 확인했으나 예약·주문 안내를 확인하지 못함. | https://www.facebook.com/clup.house.2024/ · 2026-10-03 |
| 전봇대 식당 / `67d5c6b6-4691-44d9-be94-69e198002658` | CT4 등록 지점의 운영자 공식 예약·문의 출처를 찾지 못함. | 없음 · 2026-10-03 |
| 행님아 빈홈점 / `9c41a143-ca03-44a4-b7f6-b00a7af09a31` | Landmark 6 등록 지점의 공식 예약 목적지를 검증하지 못함. 관련 브랜드·제3자 게시 연락처는 제외함. | 없음 · 2026-10-03 |
| 행님아 푸미흥점 / `51674249-5744-4afb-8e83-871e4c4572a8` | 55 Hưng Phước 4 등록 지점의 운영자 공식 예약 목적지를 검증하지 못함. | 없음 · 2026-10-03 |
| 쇼부_푸미흥(shobu) / `29619f89-a828-4575-9db3-31c9aa0b34ec` | 49 Phạm Văn Nghị의 사업자 주소는 대조됐으나 운영자가 게시한 예약 경로를 확인하지 못함. | 없음 · 2026-10-03 |
| Doya Jjambbong 도야짬뽕 / `94f96d79-adf6-492f-9929-c41c6c67d9fb` | 14 Nội Khu Sky Garden 지점의 운영자 공식 예약 출처를 찾지 못함. | 없음 · 2026-10-03 |
| 기름진 멜로 Wok of love / `8a223915-df17-415e-a160-13e8b57f5e62` | 48 Hưng Phước 2 지점의 운영자 공식 예약 출처를 찾지 못함. 동명 드라마 결과는 제외함. | 없음 · 2026-10-03 |
| 보배반점 (bao vat) / `c47b7eda-0056-4b7e-a8c8-d9b33af22296` | S36 Sky Garden 1 등록 지점의 운영자 공식 예약 출처를 찾지 못함. | 없음 · 2026-10-03 |
| Quán 79 Restaurant / `e8105420-72b1-4ada-ab63-ac61281dc530` | 44 Đề Thám 지점의 운영자 공식 예약 출처를 찾지 못함. | 없음 · 2026-10-03 |

### 검사 범위

예약 직접 연결 7곳, 문의 30곳, 교통 예약 7곳. 신규 두 지점의 ID·이름·분류·주소 일치, 공식 Facebook·전화 URL 제한, PC·모바일 문의 UI, 외부 링크 속성, 전화번호 복사, 뒤로가기·닫기·Escape를 관련 JSDOM 테스트로 검사한다. 실제 앱 실행·Facebook 로그인·통화·메시지·주문·예약·결제는 수행하지 않는다.

## 2026-09-25

기준 main: `452db7071a7f92f3580a19476c7aa14bf212742b`. 공개 업체는 157곳이며 2026-09-24 이후 신규 등록은 없다. 직전 기록의 미조사 대기 17곳 중 등록 시각이 오래된 8곳을 조사했다. 새로 확정한 예약·문의 경로와 이름·주소 불일치 또는 끊어진 기존 링크는 없다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스와 예약 스크립트는 수정하지 않았다. 미조사 대기는 9곳이다.

### 이번 조사 — 미반영

검색 결과가 없거나 공식 페이지에 예약 안내가 없다는 이유만으로 폐업·예약 불가라고 판단하지 않는다. 지도·후기·개인 블로그의 번호는 운영자 공식 경로로 채택하지 않았다.

| 업체 / ID | 확인하지 못한 부분 | 후보 출처 / 재확인일 |
| --- | --- | --- |
| 갈비로만 Galbi roman / `1a0a4dee-cb01-496e-8b88-cfb2d3589972` | 20 Trần Văn Lai의 공식 Facebook 페이지는 확인했으나 접근 가능한 예약 안내와 운영자 게시 연락 목적지를 확인하지 못함. | https://www.facebook.com/galbiroman20tt4tvl/ · 2026-10-02 |
| FOREMOST Bakery / `7576a9e9-d3c0-48c8-849b-9306dda2079c` | 등록 주소와 운영자를 함께 대조할 공식 예약·문의 출처를 찾지 못함. | 없음 · 2026-10-02 |
| 삼원정 / `949be81f-6a88-4b1c-a187-426c4a1e2c95` | 공식 Facebook에서 TT4 Mỹ Đình 지점은 확인했으나 공개 검색 결과의 전화번호가 잘렸고 예약 안내를 확인하지 못함. 잘린 번호를 추측하지 않음. | https://www.facebook.com/Samwonjung.vn/ · 2026-10-02 |
| 바다마트 / `0eb12884-1311-42c1-9946-cb7ecc19be48` | 하노이 등록 지점의 운영자 공식 출처를 찾지 못했으며 동명 한국 업체 결과는 제외함. | 없음 · 2026-10-02 |
| 남매식당 / `653b75e4-38d5-48a1-a816-bac0621ebacb` | 107 CT5 지점의 공식 예약·문의 출처를 찾지 못함. | 없음 · 2026-10-02 |
| 새우공장 / `bb3e3275-db27-4664-a3b3-bb25422e0515` | CT4 지점의 공식 예약·문의 출처를 찾지 못함. | 없음 · 2026-10-02 |
| 가마솥 식당 / `4c615d96-7159-4871-a41d-8fb701ca142d` | 10A CT4 지점의 공식 예약·문의 출처를 찾지 못함. | 없음 · 2026-10-02 |
| 콩카페(코코넛커피) / `32013328-bd5c-4240-943a-a9d1c013755f` | The Manor 지점과 일치하는 운영자 공식 예약 안내를 확인하지 못함. 브랜드명만으로 공통 연락처를 연결하지 않음. | 없음 · 2026-10-02 |

예약 코드가 바뀌지 않아 예약 UI 검사는 다시 실행하지 않았다. 공개 운영 기록만 갱신하며 실제 로그인·통화·메시지·예약·결제는 수행하지 않는다.

## 2026-09-24

기준 main: `296416b2a180f323e942da70b711041a93e20abd`. 공개 업체는 157곳이다. 2026-09-21 기록 이후 신규 2곳을 먼저 조사하고, 당시 남은 미조사 21곳 중 등록 시각이 오래된 4곳을 이어서 점검했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다. 미조사 대기는 17곳이다.

### 반영한 경로

아래 3곳은 2026-09-24 확인. 모두 **예약 문의**이며 업소의 확정 답변이 필요하다. Facebook 본문은 로그인 제한으로 직접 열지 못했으나, 공식 페이지의 공개 검색 결과에 지점 주소와 예약 문구·연락처가 함께 노출된 경우만 사용했다.

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| THREE TABOM SPA / `e29a5622-8556-4fee-9814-85089929cbd7` | 등록 주소와 공식 홈페이지의 The Garden Shopping Mall G+1층 주소가 일치한다. 홈페이지의 `Book Now`가 직접 연결하는 Facebook과 공식 전화 +84 38 430 8587을 추가했다. | https://www.threetabomspa.com/ · 2026-10-24 또는 업체명·주소 변경 시 |
| Phở Thìn Mỹ Đình / `500ccf1c-201f-4837-abd1-f465c4317a21` | CT9 Mỹ Đình 지점을 명시한 공식 Facebook의 `Gọi đặt bàn ngay` 예약 전화 +84 24 3200 6379와 공식 페이지를 추가했다. | https://www.facebook.com/61579495108369/ · 2026-10-24 또는 업체명·주소 변경 시 |
| 오니스시 초밥&참치 (하노이점) / `f5bdf96e-c292-46ae-bbd6-4b5bdebe25d7` | 공식 Facebook이 21 Ngõ 39 Đình Thôn 주소와 예약 전화 +84 36 468 2281, 카카오 오픈채팅 `gxpspU3b` 및 참여코드 `onisushi`를 함께 안내한다. 공식 Facebook·카카오톡·전화를 추가했다. | https://www.facebook.com/onisushihanoi/ · https://open.kakao.com/o/gxpspU3b · 2026-10-24 또는 업체명·주소 변경 시 |

### 이번 조사 — 미반영

| 업체 / ID | 확인하지 못한 부분 | 재확인일 |
| --- | --- | --- |
| 더 챔버 The Chamber Pub & Bar / `a4698bdc-e9b8-4fd2-b061-8f65cf431877` | 21 Nguyễn Như Uyên 지점의 지도·리뷰 정보는 있으나 운영자 공식 예약 안내를 확인하지 못함. | 2026-10-01 |
| 이가철판 / `72abddb1-e9c5-4f2b-9892-a81a15c32d02` | Đình Thôn 관련 전화가 제3자 게시물에 있으나 운영자 공식 예약 출처로 대조하지 못함. | 2026-10-01 |
| 가드니아 돈까스/분식 / `b92714e9-f6d9-49e6-bbf3-0b720105e906` | CT5 지점 정보와 배달 중개 페이지는 확인했으나 운영자 공식 예약 안내를 확인하지 못함. | 2026-10-01 |

### 검사 범위

예약 직접 연결 7곳, 문의 28곳, 교통 예약 7곳. 새 세 지점의 ID·이름·분류·주소 일치, 공식 채널 URL 제한, PC·모바일 문의 UI, 외부 링크 속성, 전화번호 복사, 뒤로가기·닫기·Escape를 관련 JSDOM 테스트로 검사한다. 실제 앱 실행·Facebook 로그인·통화·메시지·예약·결제는 수행하지 않는다.

## 2026-09-21

기준 main: `3321773414dff44d78ff0fd34aa8f9f0ad5bd944`. 공개 업체는 155곳이며, 직전 기록의 127곳 이후 등록된 28곳 가운데 가장 최근 7곳(`created_at` 최종값 `2026-09-20T23:51:11.464026+00:00`)을 우선 대조했다. 회원·후기 정보와 비밀키는 조회하지 않았고 데이터베이스는 수정하지 않았다. 나머지 21곳은 미조사 대기 상태이며 다음 실행에서 이력이 없는 순서로 처리한다.

### 반영한 경로

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 / 다음 확인 |
| --- | --- | --- |
| NJ184 Vietnam Head Spa & Massage / `12579ac9-0154-40f9-b58c-bc666ed78451` | 등록 주소 `184 Trần Hưng Đạo`와 공식 주소가 일치한다. 공식 사이트가 `0708 999 184`를 `Đặt lịch`(예약) 번호로 명시하고 직접 게시한 Zalo·WhatsApp·Facebook 및 전화를 **예약 문의**로 연결했다. 문의만으로 예약 확정이라고 표시하지 않는다. | https://nj184barbershop.com/lien-he · https://nj184barbershop.com/dich-vu · 2026-10-21 또는 업체명·주소 변경 시 |

### 이번 우선 조사 — 미반영

검색 결과가 없다는 이유만으로 폐업·예약 불가라고 판단하지 않는다. 아래 업체는 지점과 운영 주체가 일치하는 예약 안내를 확인하지 못했거나 예약 대상 서비스가 아니어서 링크를 넣지 않았다. 지도·리뷰·중개 사이트의 번호는 공식 경로로 채택하지 않았다.

| 업체 / ID | 결과 | 재확인일 |
| --- | --- | --- |
| Wonton Noodles 44 / `9fec28d7-5d32-4660-8fcb-0beccc643b88` | 44 Lê Quốc Hưng 지점의 운영자 게시 예약 안내 미확인. | 2026-09-28 |
| Cơm 48 / `a4669782-fc0d-442c-8896-4aef59e04532` | 등록 주소와 운영자를 함께 확인할 공식 예약 출처 미확인. | 2026-09-28 |
| Kim spa / `bedc2ca1-07b3-4c7f-b49a-8d5f5cc4d1cd` | F11 Đường 3A 지점의 공식 예약 목적지를 검증하지 못함. | 2026-09-28 |
| Tiệm Vàng Hiếu Nhân / `d411ee30-cd76-4f6a-a567-f472e1ba7ea7` | 환전소로 예약 대상 서비스가 아니며 운영자 공식 문의 경로도 미확인. | 업체 정보 변경 시 |
| 마루카메 우동 / `8048b1f0-8bf8-4103-8391-4cdacfd83c3c` | 215 Lý Tự Trọng 지점의 공식 예약 안내 미확인. | 2026-09-28 |
| Tam Quan - Phu Quoc Noodle Soup - District 7 / `3d1f25fa-91cd-442e-80ac-7f14311d6e7b` | 355 Lê Văn Lương 지점의 운영자 공식 예약 경로 미확인. | 2026-09-28 |

기존 Pizza 4P’s Le Thanh Ton의 등록 주소는 여전히 `Vincom Building, Lê Thánh Tôn`으로, 아래 2026-09-19 기록의 공식 주소 불일치가 해소되지 않았다. 예약 연결 보류를 유지하며 같은 문제를 신규 변경으로 중복 보고하지 않는다.

### 검사 범위

예약 직접 연결 7곳, 문의 25곳, 교통 예약 7곳. NJ184의 네 채널 URL 허용 규칙, 지점 ID·이름·분류·주소 불일치 시 차단, PC·모바일 문의 UI, 외부 링크 속성, 전화번호 복사, 뒤로가기·닫기·Escape를 관련 JSDOM 테스트로 검사한다. 실제 앱 실행·로그인·통화·메시지·예약·결제는 수행하지 않는다.

## 2026-09-19

기준 main: `5c2d541d518b4ea526757037b0e5a9aca91bc4dd`. 공개 업체 127곳의 ID·업체명·분류·주소를 읽어 기존 경로 27곳과 대조했다. 최근 등록 20곳의 등록 시각으로 우선순위를 정했다. 회원·후기 정보와 비밀키는 조회하지 않았고, 데이터베이스는 수정하지 않았다.

기존 27곳의 **등록 데이터와 코드 사이** 이름·주소 변경은 없었다. 이는 공식 주소가 모두 맞다는 뜻은 아니다. 공식 출처 재점검은 아래 Pizza 4P’s와 Golden Lotus 2곳만 수행했다. 나머지 기존 경로의 확인일을 임의로 갱신하지 않았다.

### 반영한 경로

아래 5곳은 2026-09-19 확인. 다음 정기 재확인 목표일은 2026-10-19이며, 이름·주소 변경 시 그보다 먼저 재확인한다. 모든 문의는 업소의 확정 답변이 필요하다.

| 업체 / ID | 변경 및 지점 대조 | 공식 근거 |
| --- | --- | --- |
| 렉스 호텔 / `d2a04f77-2218-4101-b9be-3fdf172a8958` | 141 Nguyễn Huệ. 공식 홈페이지의 Book Now 예약 양식으로 연결. 외부 엔진의 상태 확인은 실패하여 엔진 URL을 직접 넣지 않았다. | https://www.rexhotelsaigon.com/ |
| The View Rooftop Bar / `4a33bd0b-9bd7-433e-879b-00348ff6e15c` | 195 Bùi Viện, Duc Vuong Hotel 상층부. 공식 예약 전화 +84 944 795 522 및 운영 사이트가 연결하는 Facebook. 호텔 객실과 구별하도록 안내. | https://ducvuonghotel.com/en/restaurant-2/ |
| 에스에이치 가든 / `00c49c81-8085-43b9-a7a1-284bc2550cd2` | Thảo Điền · 26 Ngô Quang Huy. 지점 예약 전화 +84 965 596 266, 공통 Facebook. 다른 지점의 전화는 제외. 웹 검색 도구는 시간 초과했으나 공식 사이트 HTTP 본문과 게시된 링크를 읽어 확인. | https://shgarden.com.vn/ |
| 카라벨 사이공 / `e6acd5e1-242d-4d45-9195-953dcb0b9306` | 19–23 Lam Son Square. 대표전화 +84 28 3823 4999 및 공식 사이트의 Facebook. 객실 예약 담당 연결을 요청하도록 안내. | https://www.caravellehotel.com/contact-us/ |
| 파크 하얏트 사이공 / `3b69b891-1c6e-465a-9379-b1dd61ce1c38` | 2 Lam Son Square. 공식 대표전화 +84 28 3824 1234. 객실 예약 담당 연결 요청 방식. 검증하지 못한 소셜 링크는 제외. | https://www.hyatt.com/park-hyatt/en-US/saiph-park-hyatt-saigon · https://www.hyatt.com/park-hyatt/en-US/saiph-park-hyatt-saigon/faqs |

### 기존 경로 재점검

| 업체 / ID | 결과 | 근거 / 다음 확인 |
| --- | --- | --- |
| Pizza 4P’s Le Thanh Ton / `a229bbfc-41eb-4749-8da2-4cedecaff5e7` | **주소 불일치로 예약 연결 보류.** 등록 주소는 `Vincom Building, Lê Thánh Tôn`; 공식 지점 주소는 `8/15 Le Thanh Ton`. 기존 curated 예약 항목만 제외했다. 회원 업체 정보·지도 좌표·후기는 변경하지 않았다. 주소와 운영 주체를 다시 대조하기 전 링크를 복원하지 않는다. 브랜드 예약 사이트 자체는 열림. | https://pizza4ps.com/vn/location/931/ · 2026-09-20 또는 등록 주소 변경 시 |
| 골든로터스 힐링 월드 / `4150f0a4-0dc5-4454-8b8e-e32c1c4fc092` | 16A Street No.10 지점 주소·전화와 게시된 Zalo/Messenger/Facebook 목적지 모두 유지됨. 변경 없음. 로그인 후 메시지 전달 여부는 확인하지 않음. | https://goldenlotus.world/en/branches · 2026-10-19 |

### 미확인 후보 — 반복 조사 방지

모두 이번 실행에서 조사했으나 **예약 경로를 추가하지 않았다.** 검색 결과가 없거나 접근하지 못했다는 이유만으로 폐업·예약 불가라고 판단하지 않는다. 아래 재확인일까지는 이력 없는 다른 업체를 우선한다.

| 업체 / ID | 확인하지 못한 부분 | 후보 출처 / 재확인일 |
| --- | --- | --- |
| 산수갑산 / `fa132895-394c-4ccc-b375-e3664ee4d49c` | 214 Phạm Thái Bường 관련 소셜 게시물은 있으나 운영자의 예약 연락처까지 검증하지 못함. | https://www.instagram.com/p/C-mh67hyJnu/ · 2026-09-26 |
| Bun Moc Thanh Mai / `b0519cbc-5bbe-41f6-a5c3-9c963a1e089e` | 검색 결과는 여행·리뷰 자료 위주. 운영자 공식 예약 안내 미확인. | 없음 · 2026-09-26 |
| BORNGA LÝ TỰ TRỌNG / `6eedea50-86b9-4597-8947-a116200ad934` | 공식성·현재 지점 예약 연락처 확인 부족. 소셜에서 발견한 bornga.info는 판매용 도메인으로 이동하여 연결하지 않음. 소셜 검색 요약만으로 전화나 Messenger 주소를 만들지 않음. | https://www.facebook.com/borngaltt/ · 2026-09-26 |
| Nha Khoa Blossom / `0de5fe8b-8033-4b7c-a6c8-085d826f8e51` | 119 Võ Văn Tần 지점의 접근 가능한 공식 예약 근거를 찾지 못함. | 없음 · 2026-09-26 |
| 로이스치과 호치민 / `bad22e55-f097-4202-beb2-f2aa82893110` | 공식 도메인 검색 요약에는 연락처가 있으나 사이트 본문 접근 403/오류. 페이지별 전화 표기가 달라 확인 보류. 접근 제한을 우회하지 않음. | https://roycedental-vn.com/ · 2026-09-22 |
| 닥터펫 동물병원 / `b25dd726-99e3-4b06-925d-a79c57c09ca8` | 검색 요약은 23 Nguyễn Văn Linh와 예약 언급을 보여주지만 Facebook 본문은 로그인 화면뿐. 현재 예약 채널 확인 보류. | https://www.facebook.com/BenhvienDr.Pet/ · 2026-09-22 |
| Steak Love The Villa / `16846a28-1150-4a14-9502-484af685e13f` | 290 Điện Biên Phủ 지점의 접근 가능한 공식 예약 근거를 찾지 못함. | 없음 · 2026-09-26 |

이전 미확인 후보는 [2026-09-18 기록](booking-facebook-audit-20260918.md)을 함께 읽는다. 신규 업체는 이 표에 없으면 미조사 상태다. 다음 조사 후보: 진순대&진설렁탕, 헤어소울, MANONG, 배트맨이발소, 고향이발관, 112 Thăng Long. 등록 데이터는 다음 실행에서 다시 읽고, 이미 변경된 업체명·주소를 이 기록으로 덮어쓰지 않는다. 시장·쇼핑몰·공공기관은 예약 대상 서비스와 공식 운영 주체가 확인될 때만 연결한다.

### 검사 범위

예약 직접 연결 7곳(기존 6 + 신규 1), 문의 24곳(기존 20 + 신규 4), 교통 예약 7곳. 기존 ID/name/category/address 검증과 URL 제한 로직은 그대로 유지했다. PC·모바일 상태의 예약 UI, 문의 창 열기·닫기·뒤로가기·Escape 및 전화번호 복사는 관련 JSDOM 테스트로 검사한다. 실제 휴대폰, Facebook 로그인, 앱 실행, 통화·메시지·결제는 수행하지 않는다.
