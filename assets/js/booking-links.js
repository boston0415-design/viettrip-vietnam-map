// Curated official booking destinations; see each entry's verification date.
// Never infer a reservation URL from a place name or accept arbitrary member URLs.
// A changed business identity/address suspends its link until checked again.
const VERIFIED_BUSINESS_BOOKINGS=Object.freeze([
{
  "id": "7d229543-26da-5787-ad27-4b824b5738b0",
  "name": "안푸 로터스 골프센터 · Lotus Golf Center",
  "category": "golf",
  "address": "9 Liên Phường, Bình Trưng, TP. Hồ Chí Minh",
  "url": "https://www.lotusgolfcenter.com/dat-lich",
  "sourceUrl": "https://www.lotusgolfcenter.com/dat-lich",
  "note": "9 Liên Phường의 Lotus Golf Center 공식 예약 신청 화면입니다. 골프·레슨·식당 중 원하는 서비스와 날짜·시간·인원·연락처를 확인하세요. 현장 결제 안내이며 신청만으로 예약이 확정되지는 않습니다. 센터의 확인 전화를 확인하세요.",
  "verifiedOn": "2027-01-02"
},
{
  "id": "f8adac08-c69a-4d57-87be-6cf2a14a3e84",
  "name": "로즈마리 마사지 (Rosemary Spa)",
  "category": "spa",
  "address": "418 Lê Hồng Phong, Vũng Tàu, Việt Nam",
  "url": "https://rosemaryspavungtau.com/dat-lich-hen/",
  "sourceUrl": "https://rosemaryspavungtau.com/",
  "note": "418 Lê Hồng Phong의 Rosemary Spa 공식 예약 신청 양식입니다. 이름·전화·방문일·인원·서비스를 입력하고 원하는 시간을 업소와 확인하세요. 신청만으로 예약이 확정되지는 않으며 업소의 확정 답변을 확인하세요.",
  "verifiedOn": "2027-01-02"
},
  {
    "id": "f7a48b65-d56c-475c-8a32-2b67fc2bec44",
    "name": "Yuugatei Mutsumian",
    "category": "restaurant",
    "address": "15/7 Lê Thánh Tôn, Sài Gòn, Hồ Chí Minh 700000 베트남",
    "url": "https://yuugatei.vn/en/dat-ban-yuugatei-en/",
    "sourceUrl": "https://yuugatei.vn/en/he-thong-nha-hang-yuugatei-en/",
    "note": "공식 예약 양식에서 HCM Cơ Sở 1 · 15/7 Lê Thánh Tôn 지점을 확인하고 날짜·시간·인원과 연락처를 입력하세요. 15/1의 다른 식당 예약 화면과 혼동하지 마세요. 신청 접수만으로 예약이 확정되지는 않으며 식당의 확정 답변을 확인하세요.",
    "verifiedOn": "2026-11-27"
  },
  {
    "id": "4eccf861-1154-461b-b257-20a48f8850c6",
    "name": "콴 부이 가든",
    "category": "restaurant",
    "address": "55A Ngô Quang Huy, An Khánh, Hồ Chí Minh 70000 베트남",
    "url": "https://quan-bui.com/garden/",
    "sourceUrl": "https://quan-bui.com/garden/",
    "note": "공식 지점 페이지의 Reservation을 누르고 Garden 1 · 55 Ngô Quang Huy(브랜드 안내 55A–55B)를 선택하세요. 날짜·시간·인원을 입력한 뒤 식당의 확정 연락을 확인하세요. 신청 접수만으로 예약이 확정되지는 않습니다.",
    "verifiedOn": "2026-11-16"
  },
  {
    "id": "dc1444d1-7021-4c20-ad7d-6c86ec48ae54",
    "name": "강남비비큐",
    "category": "restaurant",
    "address": "50 Phan Khiêm Ích, Khu đô thị Phú Mỹ Hưng, Quận 7, Hồ Chí Minh 700000 베트남",
    "url": "https://gangnambbqhouse.com/",
    "sourceUrl": "https://gangnambbqhouse.com/",
    "note": "50 Phan Khiêm Ích의 Gangnam BBQ 공식 테이블 예약 신청 화면입니다. 날짜·시간·인원과 연락처를 입력하고 식당의 예약 확정 연락을 확인하세요. 요청 접수만으로 예약이 확정되지는 않습니다.",
    "verifiedOn": "2026-10-25"
  },
  {
    "id": "be61b659-bd4c-478a-8dbf-c448f8a6b977",
    "name": "떤하이번 (24시간 운영)",
    "category": "restaurant",
    "address": "152 Nguyễn Trãi, Bến Thành, Hồ Chí Minh 700000 베트남",
    "url": "https://tanhaivan.com/dat-ban-tan-hai-van",
    "sourceUrl": "https://tanhaivan.com/dat-ban-tan-hai-van",
    "note": "공식 예약 양식에서 Tân Hải Vân · 152-154 Nguyễn Trãi 지점을 선택하고 날짜·시간·인원과 연락처를 입력하세요. 신청 후 식당의 예약 확정 답변을 확인하세요.",
    "verifiedOn": "2026-10-25"
  },
  {
    "id": "eb4a66b2-a0ed-479a-b44b-f18a5a116ad7",
    "name": "Phong Cua 2 - Crab Restaurant",
    "category": "restaurant",
    "address": "1067 Bình Quới, Hồ Chí Minh, 베트남",
    "url": "https://phongcua.com/Booking/Index/3",
    "sourceUrl": "https://phongcua.com/Booking/Index/3",
    "note": "공식 예약 양식에서 Phong Cua 2 · 1067 Bình Quới 지점을 선택하고 날짜·시간·인원을 입력하세요. 신청 후 식당의 예약 확정 답변을 확인하세요.",
    "verifiedOn": "2026-10-24"
  },
  {
    "id": "217a240f-8511-41d5-8a8f-24fc797854c2",
    "name": "Haidilao CrescentMall",
    "category": "restaurant",
    "address": "Tầng 6 TTTM, 크레센트몰 101 Đ. Tôn Dật Tiên, Khu đô thị Phú Mỹ Hưng, Tân Mỹ, Hồ Chí Minh, 베트남",
    "url": "https://haidilaohotpot.vn/en/dat-ban",
    "sourceUrl": "https://haidilaohotpot.vn/en/dat-ban",
    "note": "Haidilao Vietnam 공식 예약 화면에서 Haidilao Crescent Mall 지점을 선택하고 날짜·시간·인원을 입력하세요. 6층 지점과 예약 확정 내용을 확인하세요.",
    "verifiedOn": "2026-10-24"
  },
  {
    "id": "a1376ed1-b365-40a6-b1b7-7c7e1355fa68",
    "name": "Luxury Anna Spa",
    "category": "spa",
    "address": "172/8A Bạch Đằng, Nha Trang, Khánh Hòa 650000 베트남",
    "url": "https://annaspa.com.vn/ko_KR/contactus",
    "sourceUrl": "https://annaspa.com.vn/ko_KR/contactus",
    "note": "172/8A Bạch Đằng의 Luxury Anna Spa 공식 한국어 예약 문의 양식입니다. 희망 시간·서비스와 연락처를 입력한 뒤 스파의 예약 확정 답변을 확인하세요.",
    "verifiedOn": "2026-10-20"
  },
  {
    "id": "e1c67263-1b06-4582-b76b-83246c4a4051",
    "name": "담센 문화공원 (워터파크)",
    "category": "attraction",
    "address": "3 Hòa Bình, Bình Thới, Hồ Chí Minh 70000 베트남",
    "url": "https://booking.damsenwaterpark.com.vn/",
    "sourceUrl": "https://damsenwaterpark.com.vn/chinh-thuc-phat-hanh-ve-combo-1-diem-den-2-cong-vien-dam-sen-2026/",
    "note": "3 Hòa Bình의 담센 워터파크 공식 온라인 예매 화면입니다. 이용할 상품·인원과 결제 조건을 확인하고 발급된 QR 전자티켓의 사용 기한을 확인하세요.",
    "verifiedOn": "2026-10-19"
  },
  {
    "id": "f1f1ca49-99e9-4ba8-9ca7-743a7fdfb04c",
    "name": "137 마사지",
    "category": "spa",
    "address": "147-149 Hàm Nghi, Bến Thành, Hồ Chí Minh 700000 베트남",
    "url": "https://quynhnhu137.com/dat-lich",
    "sourceUrl": "https://quynhnhu137.com/dat-lich",
    "note": "Quỳnh Như 137의 1군 지점 공식 예약 화면입니다. 서비스·날짜·시간을 선택한 뒤 업소의 확정 내용을 확인하세요.",
    "verifiedOn": "2026-10-18"
  },
  {
    "id": "45ff3d82-3609-4bce-85dc-2e869940ff87",
    "name": "Cơm Niêu Sài Gòn",
    "category": "restaurant",
    "address": "59 Hồ Xuân Hương, Xuân Hòa, Hồ Chí Minh, 베트남",
    "url": "https://comnieusaigon.com/dat-ban-com-nieu-sai-gon",
    "sourceUrl": "https://comnieusaigon.com/dat-ban-com-nieu-sai-gon",
    "note": "공식 예약 양식에서 Cơm Niêu Sài Gòn · 59 Hồ Xuân Hương 지점을 선택하고 이름·인원·날짜·시간·연락처를 입력하세요. 신청 후 식당의 예약 확정 답변을 확인하세요.",
    "verifiedOn": "2026-10-17"
  },
  {
    "id": "7205f134-acfa-4be0-bb00-7028bf3318e9",
    "name": "엘 가우초 - 하이바쯩점",
    "category": "restaurant",
    "address": "74/1 Hai Bà Trưng, Sài Gòn, Hồ Chí Minh 100000 베트남",
    "url": "https://elgaucho.asia/vn/en/location/hai-ba-trung?booking=true",
    "sourceUrl": "https://elgaucho.asia/vn/en/location/hai-ba-trung",
    "note": "74/1 Hai Bà Trưng의 El Gaucho 공식 지점 예약 진입 화면입니다. 로그인 또는 전화번호 인증이 필요할 수 있으며, 해당 지점과 날짜·시간·인원을 확인한 뒤 예약 확정 내용을 확인하세요.",
    "verifiedOn": "2026-10-17"
  },
  {
    "id": "96880ccd-6015-44a1-bd7a-16185782ae70",
    "name": "OM Nướng - Trung Sơn",
    "category": "restaurant",
    "address": "Vòng xoay Trung Sơn, Khu dân cư Trung Sơn, Bình Hưng, Hồ Chí Minh 70000 베트남",
    "url": "https://booking.omnuong.vn/",
    "sourceUrl": "https://omnuong.vn/",
    "note": "공식 예약 화면에서 OM 5 · OM Nướng Trung Sơn 지점과 날짜·인원을 선택하세요. 공식 지점 주소는 02-04-06 Đường 9A KDC Trung Sơn(Trung Sơn 로터리)이며, 신청 뒤 식당의 예약 확정 내용을 확인하세요.",
    "verifiedOn": "2026-10-16"
  },
  {
    "id": "53a4df24-7cbc-4adb-ba39-6ac2c2ab7e1a",
    "name": "FUME | Japanese Modern Cuisine",
    "category": "restaurant",
    "address": "74/7 Hai Bà Trưng, Sài Gòn, Hồ Chí Minh 700000 베트남",
    "url": "https://www.tablecheck.com/en/dinewithfume/reserve/message",
    "sourceUrl": "https://beacons.ai/dinewithfume",
    "note": "공식 프로필이 연결하는 FUME 전용 TableCheck 예약 화면입니다. 공식 안내의 74/7L Hai Bà Trưng 지점을 확인하고 날짜·시간·인원과 코스·취소 조건을 선택한 뒤 예약 확정 내용을 확인하세요.",
    "verifiedOn": "2026-10-14"
  },
  {
    "id": "2fd8c945-2e8f-4e7c-a31f-5cfa39c32e47",
    "name": "꽌웃웃",
    "category": "restaurant",
    "address": "168 Võ Văn Kiệt, P, Bến Thành, Hồ Chí Minh 70000 베트남",
    "url": "https://www.quanutut.com/book",
    "sourceUrl": "https://www.quanutut.com/",
    "note": "공식 예약 양식에서 168 Võ Văn Kiệt · Quận 1 지점을 선택하고 날짜·시간·인원을 입력하세요. 신청 후 식당이 이메일로 보내는 예약 확정 답변을 확인하세요.",
    "verifiedOn": "2026-10-13"
  },
  {
    "id": "2e287163-0670-4370-a81a-f2904ff22bde",
    "name": "Wink Saigon Centre, part of Unscripted by Hyatt",
    "category": "stay",
    "address": "75 Nguyễn Bỉnh Khiêm, Ward, Hồ Chí Minh 700000 베트남",
    "url": "https://www.hyatt.com/unscripted-by-hyatt/en-US/vn100-wink-saigon-centre",
    "sourceUrl": "https://wink-hotels.com/hotel/wink-hotel-saigon-centre/",
    "note": "75 Nguyễn Bỉnh Khiêm의 Wink Saigon Centre 공식 Hyatt 예약 화면입니다. 숙박 날짜·인원·객실과 취소 조건을 확인하세요.",
    "verifiedOn": "2026-10-11"
  },
  {
    "id": "961940f4-eb4d-4b5d-9363-692b570fd591",
    "name": "뉴월드 사이공 호텔",
    "category": "stay",
    "address": "76 Lê Lai, Bến Thành, Hồ Chí Minh 700000 베트남",
    "url": "https://saigon.newworldhotels.com/en/",
    "sourceUrl": "https://saigon.newworldhotels.com/en/",
    "note": "76 Lê Lai의 New World Saigon Hotel 공식 예약 화면입니다. BOOK NOW에서 숙박 날짜·인원·객실과 취소 조건을 확인하세요.",
    "verifiedOn": "2026-10-11"
  },
  {
    "id": "5e376d45-d6ec-49fe-b36a-2d13f86b387f",
    "name": "베이 호텔 호치민",
    "category": "stay",
    "address": "7 Ngô Văn Năm, Sài Gòn, Hồ Chí Minh 700000 베트남",
    "url": "https://www.bayhotelhcm.com/",
    "sourceUrl": "https://www.bayhotelhcm.com/",
    "note": "7 Ngô Văn Năm의 Bay Hotel Ho Chi Minh 공식 예약 화면입니다. 날짜·성인·어린이 인원·프로모션 코드를 입력해 객실 가능 여부와 예약 조건을 확인하세요.",
    "verifiedOn": "2026-10-11"
  },
  {
    "id": "8b625d7d-9da2-4aa0-ac03-43984b809ea4",
    "name": "Sushi Hokkaido Sachi",
    "category": "restaurant",
    "address": "139 A-B Nguyễn Trãi, Bến Thành, Hồ Chí Minh, 베트남",
    "url": "https://sushihokkaidosachi.com.vn/en/reservation/",
    "sourceUrl": "https://sushihokkaidosachi.com.vn/en/location/",
    "note": "공식 예약 양식에서 Ho Chi Minh · Nguyen Trai 지점을 선택하고 날짜·시간·인원을 입력하세요. 신청 후 식당의 예약 확정 답변을 확인하세요.",
    "verifiedOn": "2026-10-10"
  },
  {
    "id": "15eae798-a243-4241-a984-a885ae47d46e",
    "name": "Yakiniku Yazawa Saigon",
    "category": "restaurant",
    "address": "219 Điện Biên Phủ, Xuân Hòa, Hồ Chí Minh 70000 베트남",
    "url": "https://www.tablecheck.com/ja/yazawa-saigon/reserve/landing",
    "sourceUrl": "https://yazawameat.vn/vi/",
    "note": "219 Điện Biên Phủ의 Yazawa Saigon 공식 사이트가 연결하는 TableCheck 예약 화면입니다. 날짜·시간·인원을 선택하고 식당의 예약 조건과 확정 내용을 확인하세요.",
    "verifiedOn": "2026-10-10"
  },
  {
    "id": "d1d8099f-8864-43ef-8025-7f77771b92d1",
    "name": "Lousiane Brewhouse Nha Trang Restaurant & Craft Beer",
    "category": "bar",
    "address": "Lô 29 Trần Phú, Nha Trang, Khánh Hòa 650000 베트남",
    "url": "https://louisianebrewhouse.com.vn/contact-us-reservations/",
    "sourceUrl": "https://louisianebrewhouse.com.vn/contact-us-reservations/",
    "note": "Lot 29 Trần Phú의 Lousiane Brewhouse 공식 예약 신청 양식입니다. 날짜·시간·인원을 입력하고 업소의 예약 확정 답변을 확인하세요.",
    "verifiedOn": "2026-10-09"
  },
  {
    "id": "a3c685fa-2d7d-459c-a0bc-f5d6d3cac080",
    "name": "MZ Club - Live Music",
    "category": "bar",
    "address": "56 Bùi Thị Xuân, Bến Thành, Hồ Chí Minh 71009 베트남",
    "url": "https://mzentertainment.vn/lien-he",
    "sourceUrl": "https://mzentertainment.vn/lien-he",
    "note": "56 Bùi Thị Xuân의 MZ Club 공식 테이블 예약 신청 양식입니다. 날짜·시간·인원을 입력하고 업소의 예약 확정 연락을 확인하세요.",
    "verifiedOn": "2026-10-09"
  },
  {
    "id": "4dd4eb44-4e31-4ec3-b0c7-c5b68913cb29",
    "name": "스카이라이트",
    "category": "bar",
    "address": "38 Trần Phú, Phường, Nha Trang, Khánh Hòa 650000 베트남",
    "url": "https://skylightnhatrang.com/rooftop-beach-club/booking/",
    "sourceUrl": "https://skylightnhatrang.com/rooftop-beach-club/booking/",
    "note": "38 Trần Phú의 Skylight Rooftop Beach Club 공식 VIP 테이블 예약 신청 양식입니다. 날짜·시간·인원을 입력하고 최소 3시간 전에 신청하세요. 테이블별 최소 주류 주문 조건이 있으며 VIP 테이블 보관 시간은 15분입니다. 신청 접수만으로 예약이 확정되지는 않으므로 업소의 확정 이메일을 기다리세요.",
    "verifiedOn": "2026-11-05"
  },
  {
    "id": "264290b4-1b37-4f6d-bde8-79b54ec467a1",
    "name": "골든로터스 스파 & 마사지 클럽",
    "category": "spa",
    "address": "15 Thái Văn Lung, Sài Gòn, Hồ Chí Minh, 베트남",
    "url": "https://saigonwellness.vn/",
    "sourceUrl": "https://saigonwellness.vn/",
    "note": "15 Thái Văn Lung 지점의 공식 예약 신청 화면입니다. 온라인 신청은 24시간 전에 진행하세요. 주말(토·일) 신청은 다음 월요일 오전에 확정 처리된다고 안내되어 있어, 당일·주말 예약은 공식 전화 +84 28 3822 1515로 문의하는 것이 좋습니다. 신청 접수만으로 예약이 확정되지는 않으므로 업소의 확정 답변을 확인하세요.",
    "verifiedOn": "2026-10-08"
  },
  {
    "id": "ab1794e5-1897-4a13-920d-688b6cdffaa7",
    "name": "템플리프 사우나 & 스파",
    "category": "spa",
    "address": "32 Thái Văn Lung, Sài Gòn, Hồ Chí Minh, 베트남",
    "url": "https://templeleafsauna.com/bookingonline",
    "sourceUrl": "https://templeleafsauna.com/",
    "note": "32 Thái Văn Lung 지점의 공식 예약 신청 양식입니다. 인원·희망 시간·서비스와 연락 수단을 입력하고 업소의 예약 확정 답변을 확인하세요.",
    "verifiedOn": "2026-10-08"
  },
  {
    "id": "bedc2ca1-07b3-4c7f-b49a-8d5f5cc4d1cd",
    "name": "Kim spa",
    "category": "spa",
    "address": "F11 Đ. 3A, Tân Hưng, Hồ Chí Minh 700000 베트남",
    "url": "https://kimmassagequan7.com/",
    "sourceUrl": "https://kimmassagequan7.com/",
    "note": "F11 Đường 3A의 Kim Spa Massage 공식 사이트입니다. Book us 양식에 날짜·시간·요청사항을 입력하고 업소의 예약 확정 답변을 확인하세요.",
    "verifiedOn": "2026-10-05"
  },
  {
    "id": "b028e325-1bbf-41a7-967a-384cfe78b4d9",
    "name": "XLIII Specialty Coffee",
    "category": "cafe",
    "address": "178a Pasteur, Sài Gòn, Hồ Chí Minh, 베트남",
    "url": "https://xliiicoffee.com/en/location/xliii-coffee-hcmc/",
    "sourceUrl": "https://xliiicoffee.com/en/location/xliii-coffee-hcmc/",
    "note": "178A Pasteur의 XLIII Coffee 공식 예약 양식입니다. 날짜·시간·인원과 Location 항목을 확인한 뒤 신청하세요.",
    "verifiedOn": "2026-10-04"
  },
  {
    "id": "91b696af-588e-4a13-af5a-d50fb363172f",
    "name": "Vinpearl Landmark 81, Autograph Collection",
    "category": "stay",
    "address": "720A Điện Biên Phủ, Vinhomes Tân Cảng, Thạnh Mỹ Tây, Hồ Chí Minh 700000 베트남",
    "url": "https://www.marriott.com/en-us/hotels/sgnak-vinpearl-landmark-81-autograph-collection/overview/",
    "sourceUrl": "https://www.marriott.com/en-us/hotels/sgnak-vinpearl-landmark-81-autograph-collection/overview/",
    "note": "720A Điện Biên Phủ의 Vinpearl Landmark 81 공식 Marriott 예약 화면입니다. 날짜·인원·객실과 취소 조건을 확인하세요.",
    "verifiedOn": "2026-10-30"
  },
  {
    "id": "d2a04f77-2218-4101-b9be-3fdf172a8958",
    "name": "렉스 호텔",
    "category": "stay",
    "address": "141 Nguyễn Huệ, Sài Gòn, Hồ Chí Minh 700000 베트남",
    "url": "https://www.rexhotelsaigon.com/discover-benefits-of-direct-booking/",
    "sourceUrl": "https://www.rexhotelsaigon.com/discover-benefits-of-direct-booking/",
    "note": "141 Nguyễn Huệ의 Rex Hotel Saigon 공식 직접 예약 화면입니다. 숙박 날짜·인원·객실과 취소 조건을 확인하세요.",
    "verifiedOn": "2026-10-28"
  },
  {
    "id": "890c1003-06f9-482b-b601-bfa9a8b6e2ff",
    "name": "더 데크 사이공",
    "category": "restaurant",
    "address": "38 Nguyễn Ư Dĩ, St, An Khánh, Hồ Chí Minh 10000 베트남",
    "url": "https://www.tablecheck.com/en/the-deck-saigon/reserve/landing",
    "sourceUrl": "https://www.thedecksaigon.com/",
    "note": "The Deck Saigon · 38 Nguyễn Ư Dĩ",
    "verifiedOn": "2026-10-31"
  },
  {
    "id": "c6b8a22b-f577-42ca-8381-37218a4677c5",
    "name": "꽌부이-오리지널",
    "category": "restaurant",
    "address": "19 Ngô Văn Năm, Sài Gòn, Hồ Chí Minh 700000 베트남",
    "url": "https://quan-bui.com/original/",
    "sourceUrl": "https://quan-bui.com/original/",
    "note": "공식 지점 페이지의 Reservations를 누르고 예약 양식에서 Original · 19 Ngô Văn Năm을 선택하세요. 날짜·시간·인원을 입력한 뒤 식당의 확정 연락을 확인하세요. 신청 접수만으로 예약이 확정되지는 않습니다.",
    "verifiedOn": "2026-10-31"
  },
  {
    "id": "6eb2c0b0-8052-4d23-8753-ef143725ae6a",
    "name": "Hum Signature",
    "category": "restaurant",
    "address": "34 Võ Văn Tần, Xuân Hòa, Hồ Chí Minh 700000 베트남",
    "url": "https://www.tablecheck.com/vi/hum-signature/reserve/message?utm_source=website",
    "sourceUrl": "https://hum-dining.vn/en/homepage/",
    "note": "Hum Signature의 코스·연령 등 예약 조건을 확인하세요.",
    "verifiedOn": "2026-09-29"
  },
  {
    "id": "590758f4-d650-4195-a583-15930d8b8632",
    "name": "Opera",
    "category": "restaurant",
    "address": "2 Công trường Lam Sơn, Sài Gòn, Hồ Chí Minh 700000 베트남",
    "url": "https://www.tablecheck.com/en/park-hyatt-saigon-opera/reserve/landing",
    "sourceUrl": "https://www.parkhyattsaigonrestaurants.com/opera",
    "note": "Park Hyatt Saigon의 Opera 레스토랑입니다.",
    "verifiedOn": "2026-10-07"
  },
  {
    "id": "4d17d5da-5f7b-4dc0-b49d-01ca48fcd3bd",
    "name": "Square One",
    "category": "restaurant",
    "address": "2 Công trường Lam Sơn, Sài Gòn, Hồ Chí Minh 700000 베트남",
    "url": "https://www.tablecheck.com/en/park-hyatt-saigon-square-one/reserve/landing",
    "sourceUrl": "https://www.parkhyattsaigonrestaurants.com/square-one",
    "note": "Park Hyatt Saigon의 Square One 레스토랑입니다.",
    "verifiedOn": "2026-10-07"
  }
]);
// Booking/contact channels are copied from the operator site, never inferred from a phone/name.
const VERIFIED_BUSINESS_CONTACTS=Object.freeze([
{
  "id": "1297e63d-c7c8-424b-9790-23325830a8ae",
  "name": "꾸엔깓 스파 1호점 (Quyên Cát Spa)",
  "category": "spa",
  "address": "209 Thống Nhất Mới, Vũng Tàu, Việt Nam",
  "mode": "inquiry",
  "sourceUrl": "https://quyencat.com/language/ko/lien-he-4/",
  "note": "Quyên Cát 브랜드 공통 문의 채널입니다. 반드시 붕따우 1호점 · 209 Thống Nhất Mới와 성함·희망 날짜/시간·서비스·인원을 알려주세요. 전화는 해당 지점 번호이며 다른 Ba Cu·Phan Thiết 지점과 혼동하지 마세요. 문의만으로 예약이 확정되지는 않습니다.",
  "channels": [
    {
      "kind": "zalo",
      "url": "https://zalo.me/791740368815891368"
    },
    {
      "kind": "kakao",
      "url": "https://open.kakao.com/o/sEfLAi6f"
    },
    {
      "kind": "messenger",
      "url": "https://m.me/duongsinhquyencatvungtau"
    },
    {
      "kind": "whatsapp",
      "url": "https://wa.me/84822799111"
    },
    {
      "kind": "phone",
      "url": "tel:+84828499111",
      "display": "+84 828 499 111"
    }
  ],
  "verifiedOn": "2027-01-02"
},
{
  "id": "074bfdf7-5b0a-58b8-aec9-6c271fd7c461",
  "name": "사파 그랜드 골프장 · Sapa Grand Golf Course",
  "category": "golf",
  "address": "Bát Xát, Lào Cai",
  "mode": "inquiry",
  "sourceUrl": "https://www.sapagrandgolfcourse.com/lien-he",
  "note": "Bát Xát, Lào Cai의 Sapa Grand Golf Course 공식 Booking 핫라인입니다. 방문 날짜·희망 티타임·인원·장비 대여 여부를 알리고 요금·취소 조건·확정 답변을 확인하세요. 문의만으로 예약이 확정되지는 않습니다.",
  "channels": [
    {
      "kind": "phone",
      "url": "tel:+84866824824",
      "display": "+84 866 824 824"
    }
  ],
  "verifiedOn": "2027-01-02"
},
  {
    "id": "9d2807f0-6dc9-43ea-b76b-1061e61e3769",
    "name": "74 - Bánh Mì, Cafe & Tea",
    "category": "restaurant",
    "address": "74/7 Hai Bà Trưng, Bến Nghé, Quận 1, Hồ Chí Minh 700000 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://hthousevn.com/delivery-catering/",
    "note": "HT House 운영사의 74 Bánh Mì 공식 주문 문의입니다. 공통 연락 번호로 문의할 때 74/7 Hai Bà Trưng의 74 Bánh Mì 지점이라고 알리고 수량·날짜·시간·수령 방법을 확인하세요. Facebook 내부 접수는 재검증하지 못했으며 로그인이 필요할 수 있습니다. 좌석 예약 가능 여부는 별도로 문의하세요. 문의만으로 예약이 확정되지는 않습니다.",
    "channels": [
      {"kind": "facebook", "url": "https://www.facebook.com/74banhmicafe"},
      {"kind": "phone", "url": "tel:+842838251676", "display": "+84 28 3825 1676"}
    ],
    "verifiedOn": "2026-12-29"
  },
  {
    "id": "8190a405-b068-4be3-bb6d-1517cb54064f",
    "name": "Mayonaka Sushi",
    "category": "restaurant",
    "address": "175 Đề Thám, Bến Thành, Hồ Chí Minh, 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://mayonakasushi.com/en/sushi/",
    "note": "175 Đề Thám의 Mayonaka Sushi 공식 예약 문의 채널입니다. 방문 날짜·시간·인원을 알리고 식당의 확정 답변을 확인하세요. Messenger는 로그인이 필요할 수 있습니다. 문의만으로 예약이 확정되지는 않습니다.",
    "channels": [
      { "kind": "phone", "url": "tel:+84767447999", "display": "+84 76 744 7999" },
      { "kind": "messenger", "url": "https://m.me/215286331667084" },
      { "kind": "whatsapp", "url": "https://wa.me/84767447999" }
    ],
    "verifiedOn": "2026-11-27"
  },
  {
    "id": "acbc3ab7-57bd-474a-86c3-9d62e97db797",
    "name": "냐 항 응온",
    "category": "restaurant",
    "address": "160 Pasteur, Quận 1, Hồ Chí Minh, 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://nhahangngon.com.vn/",
    "note": "Ngon Sài Gòn · 160 Pasteur의 공식 예약 전화입니다. 방문 날짜·시간·인원을 알리고 식당의 확정 답변을 확인하세요. 문의만으로 예약이 확정되지는 않습니다.",
    "channels": [
      {
        "kind": "phone",
        "url": "tel:+842838277131",
        "display": "+84 28 3827 7131"
      }
    ],
    "verifiedOn": "2026-11-11"
  },
  {
    "id": "e80f3905-28b2-489d-b9f6-dff397f78d9e",
    "name": "Hai Lua Restaurant (구 짬찐)",
    "category": "restaurant",
    "address": "648 Nguyễn Trãi, Chợ Lớn, Hồ Chí Minh, 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://hailuaq5.com/",
    "note": "648 Nguyễn Trãi의 Hai Lúa 공식 테이블 예약 문의 전화입니다. 방문 날짜·시간·인원을 알리고 식당의 확정 답변을 확인하세요. 문의만으로 예약이 확정되지는 않습니다.",
    "channels": [
      {
        "kind": "phone",
        "url": "tel:+84919563338",
        "display": "+84 919 563 338"
      }
    ],
    "verifiedOn": "2026-11-06"
  },
  {
    "id": "ba762ccb-09a4-4bed-9211-6fc7c90ed68f",
    "name": "Mắm Restaurant - Hidden Vietnamese Flavors",
    "category": "restaurant",
    "address": "72 Nguyễn Thiện Thuật, Nha Trang, Khánh Hòa 650000 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://www.mamrestaurant.com/",
    "note": "나트랑 72 Nguyễn Thiện Thuật의 Mắm Restaurant 공식 예약 문의 전화입니다. 방문 날짜·시간·인원을 알리고 식당의 확정 답변을 확인하세요. 문의만으로 예약이 확정되지는 않습니다.",
    "channels": [
      {
        "kind": "phone",
        "url": "tel:+84938881618",
        "display": "+84 93 888 1618"
      }
    ],
    "verifiedOn": "2026-11-03"
  },
  {
    "id": "02bba62d-d38e-4a65-9625-c9206e308c0d",
    "name": "The Log Restaurant",
    "category": "restaurant",
    "address": "Rooftop, Gem Center, 8 Nguyễn Bỉnh Khiêm, Sài Gòn, Hồ Chí Minh 700000 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://thelog.com.vn/home/reservations",
    "note": "GEM Center 루프톱의 The Log 공식 예약 문의 전화입니다. 방문 날짜·시간·인원과 식사 유형을 알리고 식당의 확정 답변을 확인하세요.",
    "channels": [
      {
        "kind": "phone",
        "url": "tel:+84975002288",
        "display": "+84 975 002 288"
      }
    ],
    "verifiedOn": "2026-10-23"
  },
  {
    "id": "7f424760-bc7e-42a0-bd77-946d24385e45",
    "name": "PAPI Saigon",
    "category": "bar",
    "address": "123 Lê Lợi, Bến Thành, Hồ Chí Minh 700000 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://www.facebook.com/p/PAPI-61584855027300/",
    "note": "123 Lê Lợi의 PAPI Saigon 공식 RSVP 문의 경로입니다. 방문 날짜·시간·인원과 원하는 테이블을 알리고 업소의 확정 답변을 확인하세요.",
    "channels": [
      {
        "kind": "facebook",
        "url": "https://www.facebook.com/p/PAPI-61584855027300/"
      },
      {
        "kind": "phone",
        "url": "tel:+84909766969",
        "display": "+84 909 766 969"
      }
    ],
    "verifiedOn": "2026-10-23"
  },
  {
    "id": "39c9b25b-08e5-4b36-831b-371ba2c0fc94",
    "name": "CINÉ Saigon",
    "category": "bar",
    "address": "148 Cống Quỳnh, Bến Thành, Hồ Chí Minh 70000 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://www.instagram.com/cine.sgn/",
    "note": "148 Cống Quỳnh의 CINÉ Saigon 공식 예약 문의 전화입니다. 방문 날짜·시간·인원과 원하는 테이블을 알리고 업소의 확정 답변을 확인하세요.",
    "channels": [
      {
        "kind": "phone",
        "url": "tel:+84901866336",
        "display": "+84 901 866 336"
      }
    ],
    "verifiedOn": "2026-10-23"
  },
  {
    "id": "b3c96e23-f811-4b3b-b4f6-166e497159e3",
    "name": "드마리스 푸미흥 뷔페",
    "category": "restaurant",
    "address": "Lô 3F-01, Tòa Lotte Mart, 469 Nguyễn Hữu Thọ, Tân Hưng, Hồ Chí Minh, 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://www.dmaris.vn/dmaris-phu-my-hung",
    "note": "Lotte Mart 3층의 D'Maris Phú Mỹ Hưng 공식 예약 문의 경로입니다. 방문 날짜·시간·인원을 알리고 식당의 확정 답변을 확인하세요.",
    "channels": [
      {
        "kind": "zalo",
        "url": "https://zalo.me/dmarisbuffet"
      },
      {
        "kind": "messenger",
        "url": "https://m.me/dmarispremierbuffet"
      }
    ],
    "verifiedOn": "2026-10-22"
  },
  {
    "id": "f635adbd-015f-4aea-be88-d333d8c8d6c1",
    "name": "한식당 경복궁 Kyung Bok Gung",
    "category": "restaurant",
    "address": "52 Hai Bà Trưng, Sài Gòn, Hồ Chí Minh, 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://www.facebook.com/kyungbokgung/",
    "note": "52 Hai Bà Trưng의 Kyung Bok Gung 공식 예약 문의 경로입니다. 방문 날짜·시간·인원을 알리고 식당의 확정 답변을 확인하세요.",
    "channels": [
      {
        "kind": "facebook",
        "url": "https://www.facebook.com/kyungbokgung/"
      },
      {
        "kind": "phone",
        "url": "tel:+842866827249",
        "display": "+84 28 6682 7249"
      }
    ],
    "verifiedOn": "2026-10-22"
  },
  {
    "id": "7f3bb6d8-27f9-4547-be2a-99226eeb11ba",
    "name": "포한푹",
    "category": "restaurant",
    "address": "19 Ngô Gia Tự, P, Nha Trang, Khánh Hòa 650000 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://www.facebook.com/phohanhphuc/",
    "note": "19 Ngô Gia Tự의 Phở Hạnh Phúc 공식 예약 문의 경로입니다. 방문 날짜·시간·인원을 알리고 식당의 확정 답변을 확인하세요.",
    "channels": [
      {
        "kind": "facebook",
        "url": "https://www.facebook.com/phohanhphuc/"
      }
    ],
    "verifiedOn": "2026-10-21"
  },
  {
    "id": "8a49b1b0-2824-4472-92e8-7e978bb37525",
    "name": "Gành Hào Seafood Restaurant",
    "category": "restaurant",
    "address": "03 Trần Phú, Vũng Tàu, Hồ Chí Minh, 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://ganhhao.com.vn/ganhhao/lien-he/",
    "note": "03 Trần Phú의 Gành Hào 1 지점 Zalo 또는 브랜드 공통 예약 전화 1900 3332(베트남 국내용)로 문의하세요. 전화로는 Gành Hào 1 지점을 지정하고 날짜·시간·인원을 알린 뒤 확정 답변을 확인하세요. 공식 사이트는 선입금을 요구하지 않는다고 경고하므로 가짜 페이지의 예약금 요구에 주의하세요.",
    "channels": [
      {
        "kind": "zalo",
        "url": "https://zalo.me/641762361488430095"
      },
      {
        "kind": "phone",
        "url": "tel:19003332",
        "display": "1900 3332"
      }
    ],
    "verifiedOn": "2026-11-18"
  },
  {
    "id": "72025aba-fb46-40ba-8bb8-eaa3be381715",
    "name": "시크릿가든 레스토랑",
    "category": "restaurant",
    "address": "158 Pasteur, Sài Gòn, Hồ Chí Minh 70000 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://www.facebook.com/secretgarden158pasteur/",
    "note": "158 Pasteur 루프톱 Secret Garden의 공식 예약 문의 경로입니다. 방문 날짜·시간·인원을 알리고 해당 지점의 예약 가능 여부와 식당의 확정 답변을 확인하세요.",
    "channels": [
      {
        "kind": "facebook",
        "url": "https://www.facebook.com/secretgarden158pasteur/"
      },
      {
        "kind": "phone",
        "url": "tel:+84909904621",
        "display": "+84 90 990 4621"
      }
    ],
    "verifiedOn": "2026-10-16"
  },
  {
    "id": "3d7ea892-3e75-4b26-b160-e09b53226635",
    "name": "Cua Nghị Nguyễn 2",
    "category": "restaurant",
    "address": "150A Lý Thái Tổ, Bàn Cờ, Hồ Chí Minh 700000 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://www.facebook.com/p/Cua-Ngh%E1%BB%8B-Nguy%E1%BB%85n-100075508165326/",
    "note": "공식 페이지가 안내하는 150A Lý Thái Tổ 지점 문의 경로입니다. 방문 날짜·시간·인원과 해산물 사전 주문 여부를 알리고 테이블 예약 가능 여부 및 매장의 확정 답변을 확인하세요.",
    "channels": [
      {
        "kind": "facebook",
        "url": "https://www.facebook.com/p/Cua-Ngh%E1%BB%8B-Nguy%E1%BB%85n-100075508165326/"
      },
      {
        "kind": "phone",
        "url": "tel:+84912229797",
        "display": "+84 91 222 9797"
      }
    ],
    "verifiedOn": "2026-10-15"
  },
  {
    "id": "bad22e55-f097-4202-beb2-f2aa82893110",
    "name": "로이스치과 호치민 Royce nha khoa 罗伊斯奇瓜胡志明市 ロイス歯科 ホーチミン",
    "category": "hospital",
    "address": "155 Phạm Thái Bường, Khu đô thị Phú Mỹ Hưng, Tân Hưng, Hồ Chí Minh 700000 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://roycedental-vn.com/Onlineconsultation",
    "note": "155 Phạm Thái Bường의 로이스치과 공식 진료 상담 전화입니다. 희망 진료와 날짜·시간을 알리고 병원의 예약 확정 답변을 확인하세요.",
    "channels": [
      {
        "kind": "phone",
        "url": "tel:+84355112255",
        "display": "+84 35 511 2255"
      }
    ],
    "verifiedOn": "2026-10-04"
  },
  {
    "id": "94f96d79-adf6-492f-9929-c41c6c67d9fb",
    "name": "Doya Jjambbong 도야짬뽕",
    "category": "restaurant",
    "address": "14 Đ. Nội Khu Sky Garden, 3, Tân Hưng, Hồ Chí Minh 700000 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://doya.vn/lien-he/",
    "note": "14 Nội Khu Sky Garden 3의 Doya Jjambbong 7군점 공식 문의 전화입니다. 방문 날짜·시간·인원을 알리고 예약 가능 여부와 매장의 확정 답변을 확인하세요.",
    "channels": [
      {
        "kind": "phone",
        "url": "tel:+84797778877",
        "display": "+84 79 777 8877"
      }
    ],
    "verifiedOn": "2026-11-01"
  },
  {
    "id": "1a0a4dee-cb01-496e-8b88-cfb2d3589972",
    "name": "갈비로만 Galbi roman",
    "category": "restaurant",
    "address": "20 P. Trần Văn Lai, Từ Liêm, Hà Nội 10000 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://www.facebook.com/galbiroman20tt4tvl/posts/251854524614046/",
    "note": "Lô 20 TT4 Trần Văn Lai의 Galbi Roman Mỹ Đình 공식 예약 문의입니다. 공식 안내상 4인 이상 사전 예약을 받습니다. 날짜·시간·인원을 알리고 매장의 확정 답변을 확인하세요.",
    "channels": [
      {
        "kind": "facebook",
        "url": "https://www.facebook.com/galbiroman20tt4tvl/"
      },
      {
        "kind": "phone",
        "url": "tel:+84963013989",
        "display": "+84 96 301 3989"
      }
    ],
    "verifiedOn": "2026-10-02"
  },
  {
    "id": "7576a9e9-d3c0-48c8-849b-9306dda2079c",
    "name": "FOREMOST Bakery",
    "category": "cafe",
    "address": "베트남 12000 Hà Nội, Từ Liêm, Tổ 3 Sông Đà CT6 Khu Đô Thị Mỹ Đình - Sông Đà Trần Văn Lai",
    "mode": "inquiry",
    "sourceUrl": "https://www.foremostbakery.com/lien-he/",
    "note": "FOREMOST Bakery 공식 케이크 주문 문의입니다. 브랜드 공통 전화·Facebook·Zalo로 CT6 Mỹ Đình Sông Đà 지점 주문임을 밝히고 케이크·수량·수령 날짜를 알리세요. 주문 확정은 매장 답변을 확인하세요.",
    "channels": [
      {
        "kind": "facebook",
        "url": "https://www.facebook.com/foremostbakery/"
      },
      {
        "kind": "phone",
        "url": "tel:+842466899776",
        "display": "+84 24 6689 9776"
      },
      {
        "kind": "zalo",
        "url": "https://zalo.me/0964446362"
      }
    ],
    "verifiedOn": "2026-12-15"
  },
  {
    "id": "949be81f-6a88-4b1c-a187-426c4a1e2c95",
    "name": "삼원정",
    "category": "restaurant",
    "address": "Lô 08-TT4-KĐT Mỹ Đình – Mễ Trì, Đường Trần Văn Lai, Phường Mỹ Đình 1, Quận Nam Từ Liêm, Hà Nội, Từ Liêm, Hà Nội 10000 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://samwonjung.vn/home",
    "note": "Lô 08-TT4 Mỹ Đình 지점입니다. 온라인은 예약하기에서 날짜·시간·인원과 확정 내용을 확인하세요. 당일 예약은 전화로 문의하세요. 한국어·베트남어/영어 번호가 구분되며 문의 후 매장의 확정 답변을 확인하세요.",
    "channels": [
      {
        "kind": "booking",
        "url": "https://inline.app/booking/samwonjung/mydinh"
      },
      {
        "kind": "facebook",
        "url": "https://www.facebook.com/Samwonjung.vn/"
      },
      {
        "kind": "phone",
        "url": "tel:+84865488548",
        "display": "+84 86 548 8548 (한국어)"
      },
      {
        "kind": "phone",
        "url": "tel:+84865466946",
        "display": "+84 86 546 6946 (VN/EN)"
      }
    ],
    "verifiedOn": "2026-11-01"
  },
  {
    "id": "3d1f25fa-91cd-442e-80ac-7f14311d6e7b",
    "name": "Tam Quan - Phu Quoc Noodle Soup - District 7",
    "category": "restaurant",
    "address": "355 Lê Văn Lương, Quận 7, Hồ Chí Minh 100000 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://www.bunquayphuquoc.com.vn/",
    "note": "Tâm Quán 공통 브랜드 계정·전화에 7번 지점(CN7) · 355 Lê Văn Lương 문의라고 알려 주세요. 방문·주문 내용과 예약 가능 여부를 묻고 해당 지점의 확정 답변을 확인하세요.",
    "channels": [
      {
        "kind": "facebook",
        "url": "https://www.facebook.com/bunquaytphcm/"
      },
      {
        "kind": "phone",
        "url": "tel:+84389856780",
        "display": "+84 38 985 6780"
      }
    ],
    "verifiedOn": "2026-10-31"
  },
  {
    "id": "0de5fe8b-8033-4b7c-a6c8-085d826f8e51",
    "name": "Nha Khoa Blossom",
    "category": "hospital",
    "address": "119 Võ Văn Tần, Xuân Hòa, Hồ Chí Minh 72117 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://nhakhoablossom.vn/ve-blossom/thong-tin-lien-he/",
    "note": "119-121 Võ Văn Tần의 Blossom Dental Clinic 공식 진료 예약 문의입니다. 희망 진료와 날짜·시간을 알리고 병원의 확정 답변을 확인하세요.",
    "channels": [
      {
        "kind": "facebook",
        "url": "https://www.facebook.com/NhaKhoaBlossom/"
      },
      {
        "kind": "messenger",
        "url": "https://m.me/NhaKhoaBlossom/"
      },
      {
        "kind": "phone",
        "url": "tel:+842822103280",
        "display": "+84 28 2210 3280"
      }
    ],
    "verifiedOn": "2026-10-30"
  },
  {
    "id": "16846a28-1150-4a14-9502-484af685e13f",
    "name": "Steak Love The Villa",
    "category": "restaurant",
    "address": "290 Điện Biên Phủ, Xuân Hòa, Hồ Chí Minh 70000 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://steaklove.vn/pages/lien-he",
    "note": "290 Điện Biên Phủ의 Steak Love The Villa 공식 문의입니다. 방문 날짜·시간·인원을 알리고 The Villa 지점의 확정 답변을 확인하세요.",
    "channels": [
      {
        "kind": "facebook",
        "url": "https://www.facebook.com/SteakLove.vn/"
      },
      {
        "kind": "phone",
        "url": "tel:+84944565557",
        "display": "+84 944 565 557"
      }
    ],
    "verifiedOn": "2026-10-30"
  },
  {
    "id": "5994cfb9-ba8c-485b-b4ed-7a3e4a4740dc",
    "name": "Shan Dimsum",
    "category": "restaurant",
    "address": "57 - 59 Đ. Phù Đổng Thiên Vương, Chợ Lớn, Hồ Chí Minh 70000 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://www.facebook.com/p/SHAN-DIMSUM-61555667754674/",
    "note": "57-59 Phù Đổng Thiên Vương의 Shan Dimsum 공식 문의 경로입니다. 방문 날짜·시간·인원이나 주문 내용을 알리고 매장의 확정 답변을 확인하세요.",
    "channels": [
      {
        "kind": "facebook",
        "url": "https://www.facebook.com/p/SHAN-DIMSUM-61555667754674/"
      },
      {
        "kind": "phone",
        "url": "tel:+84919021994",
        "display": "+84 919 021 994"
      }
    ],
    "verifiedOn": "2026-09-27"
  },
  {
    "id": "0a6fd58f-dc5b-4fda-a975-45e5c98c0929",
    "name": "Phở Việt Nam",
    "category": "restaurant",
    "address": "14 Phạm Hồng Thái, Bến Thành, Hồ Chí Minh, 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://phovietnam.vn/mach-ban-quan-pho-dem-giua-trung-tam-quan-1",
    "note": "14 Phạm Hồng Thái의 Phở Việt Nam 1군 지점 문의입니다. 방문 날짜·시간·인원을 알리고 해당 지점의 예약 가능 여부와 확정 답변을 확인하세요.",
    "channels": [
      {
        "kind": "zalo",
        "url": "https://zalo.me/0943635050"
      },
      {
        "kind": "phone",
        "url": "tel:+842838201237",
        "display": "+84 28 3820 1237"
      }
    ],
    "verifiedOn": "2026-10-30"
  },
  {
    "id": "2508c6e3-494f-43b9-811f-fcd4096894c9",
    "name": "Another Bake Shop",
    "category": "cafe",
    "address": "25/27 Nguyễn Bỉnh Khiêm, Sài Gòn, Hồ Chí Minh, 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://www.facebook.com/another.sgbakeshop/",
    "note": "25/27 Nguyễn Bỉnh Khiêm의 Another Bake Shop 공식 주문 문의입니다. 원하는 케이크·수량·수령 날짜를 알리고 매장의 확정 답변을 확인하세요.",
    "channels": [
      {
        "kind": "facebook",
        "url": "https://www.facebook.com/another.sgbakeshop/"
      },
      {
        "kind": "phone",
        "url": "tel:+84705089598",
        "display": "+84 70 508 9598"
      }
    ],
    "verifiedOn": "2026-09-26"
  },
  {
    "id": "af1acd65-08fc-4f97-8040-83aa2b90f1d2",
    "name": "Bánh Mì Huynh Hoa - Lê Thị Riêng",
    "category": "restaurant",
    "address": "26 Lê Thị Riêng, Bến Thành, Hồ Chí Minh, 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://banhmihuynhhoa.vn/lien-he/",
    "note": "Bánh Mì Huynh Hoa 공식 주문 문의입니다. 26 Lê Thị Riêng 지점 주문이라고 알리고 수량·수령 방법과 확정 여부를 확인하세요.",
    "channels": [
      {
        "kind": "facebook",
        "url": "https://www.facebook.com/banhmihuynhhoa/"
      },
      {
        "kind": "phone",
        "url": "tel:+84338044646",
        "display": "+84 33 804 4646"
      }
    ],
    "verifiedOn": "2026-10-29"
  },
  {
    "id": "e29a5622-8556-4fee-9814-85089929cbd7",
    "name": "THREE TABOM SPA",
    "category": "spa",
    "address": "Tầng 1, TTTM The Garden, Đ. Mễ Trì, Từ Liêm, Hà Nội, 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://www.threetabomspa.com/",
    "note": "The Garden Shopping Mall G+1층의 Three Tabom Spa 공식 예약 문의입니다. 원하는 서비스와 날짜·시간을 알리고 업소의 확정 답변을 확인하세요.",
    "channels": [
      {
        "kind": "facebook",
        "url": "https://web.facebook.com/threetabomspa"
      },
      {
        "kind": "phone",
        "url": "tel:+84384308587",
        "display": "+84 38 430 8587"
      }
    ],
    "verifiedOn": "2026-10-29"
  },
  {
    "id": "500ccf1c-201f-4837-abd1-f465c4317a21",
    "name": "Phở Thìn Mỹ Đình",
    "category": "restaurant",
    "address": "CT9 Mỹ Đình Sông Đà, Từ Liêm, Hà Nội, 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://phothinhanoi.vn/gioi-thieu",
    "note": "CT9 Mỹ Đình 지점의 공식 예약 문의입니다. 방문 날짜·시간·인원을 알리고 업소의 확정 답변을 확인하세요.",
    "channels": [
      {
        "kind": "facebook",
        "url": "https://www.facebook.com/61579495108369/"
      },
      {
        "kind": "phone",
        "url": "tel:+842432006379",
        "display": "+84 24 3200 6379"
      }
    ],
    "verifiedOn": "2026-10-29"
  },
  {
    "id": "f5bdf96e-c292-46ae-bbd6-4b5bdebe25d7",
    "name": "오니스시 초밥&참치 (하노이점)",
    "category": "restaurant",
    "address": "21 Ngõ 39 Đ. Đình Thôn, Từ Liêm, Hà Nội, 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://www.facebook.com/onisushihanoi/",
    "note": "21 Ngõ 39 Đình Thôn의 오니스시 하노이점 공식 예약 문의입니다. 카카오 오픈채팅 참여코드는 onisushi이며, 날짜·시간·인원을 알리고 확정 답변을 확인하세요.",
    "channels": [
      {
        "kind": "kakao",
        "url": "https://open.kakao.com/o/gxpspU3b"
      },
      {
        "kind": "facebook",
        "url": "https://www.facebook.com/onisushihanoi/"
      },
      {
        "kind": "phone",
        "url": "tel:+84364682281",
        "display": "+84 36 468 2281"
      }
    ],
    "verifiedOn": "2026-09-24"
  },
  {
    "id": "12579ac9-0154-40f9-b58c-bc666ed78451",
    "name": "NJ184 Vietnam Head Spa & Massage | 호치민 마사지 | 越式洗頭按摩",
    "category": "barber",
    "address": "184 Trần Hưng Đạo, Cầu Ông Lãnh, Hồ Chí Minh 700000 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://nj184barbershop.com/lien-he",
    "note": "184 Trần Hưng Đạo의 NJ184 공식 예약 문의 채널입니다. 원하는 서비스와 날짜·시간을 알리고 업소의 확정 답변을 확인하세요.",
    "channels": [
      {
        "kind": "zalo",
        "url": "https://zalo.me/0708999184"
      },
      {
        "kind": "whatsapp",
        "url": "https://wa.me/message/HHXWKMM2B7MBB1"
      },
      {
        "kind": "facebook",
        "url": "https://www.facebook.com/profile.php?id=61569992383435"
      },
      {
        "kind": "phone",
        "url": "tel:+84708999184",
        "display": "+84 708 999 184"
      }
    ],
    "verifiedOn": "2026-10-28"
  },
  {
    "id": "4a33bd0b-9bd7-433e-879b-00348ff6e15c",
    "name": "The View Rooftop Bar",
    "category": "bar",
    "address": "On the 9th floor of Duc Vuong Hotel, 195 Bùi Viện, Bến Thành, Hồ Chí Minh 700000 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://ducvuonghotel.com/en/restaurant-2/",
    "note": "Duc Vuong Hotel · 195 Bùi Viện의 The View Rooftop Bar입니다. 객실이 아닌 루프톱 테이블 예약이라고 말하고 방문 날짜·시간·인원을 알려주세요.",
    "channels": [
      {
        "kind": "facebook",
        "url": "https://www.facebook.com/TheViewRooftopBarHCM/"
      },
      {
        "kind": "phone",
        "url": "tel:+84944795522",
        "display": "+84 944 795 522"
      }
    ],
    "verifiedOn": "2026-10-28"
  },
  {
    "id": "00c49c81-8085-43b9-a7a1-284bc2550cd2",
    "name": "에스에이치 가든",
    "category": "restaurant",
    "address": "26 Ngô Quang Huy, An Khánh, Hồ Chí Minh, 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://shgarden.com.vn/",
    "note": "SH Garden Thảo Điền · 26 Ngô Quang Huy 지점의 예약 전화입니다. 페이스북은 공통 계정이므로 Đồng Khởi점이 아닌 Thảo Điền점이라고 지정하세요.",
    "channels": [
      {
        "kind": "phone",
        "url": "tel:+84965596266",
        "display": "+84 965 596 266"
      },
      {
        "kind": "facebook",
        "url": "https://www.facebook.com/shgardenhcm"
      }
    ],
    "verifiedOn": "2026-10-28"
  },
  {
    "id": "e6acd5e1-242d-4d45-9195-953dcb0b9306",
    "name": "카라벨 사이공",
    "category": "stay",
    "address": "19-23 Công trường Lam Sơn, Sài Gòn, Hồ Chí Minh, 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://www.caravellehotel.com/contact-us/",
    "note": "19–23 Lam Son Square의 Caravelle Saigon 호텔 공식 연락처입니다. 객실 예약 담당 연결을 요청하고 숙박 날짜·인원·객실 및 취소 조건을 확인하세요.",
    "channels": [
      {
        "kind": "phone",
        "url": "tel:+842838234999",
        "display": "+84 28 3823 4999"
      },
      {
        "kind": "facebook",
        "url": "https://www.facebook.com/caravellesaigon"
      }
    ],
    "verifiedOn": "2026-10-28"
  },
  {
    "id": "3b69b891-1c6e-465a-9379-b1dd61ce1c38",
    "name": "파크 하얏트 사이공",
    "category": "stay",
    "address": "2 Công trường Lam Sơn, Bến Nghé, Sài Gòn, Hồ Chí Minh 700000 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://www.hyatt.com/park-hyatt/en-US/saiph-park-hyatt-saigon",
    "note": "2 Lam Son Square의 Park Hyatt Saigon 대표전화입니다. 객실 예약 담당 연결을 요청하고 날짜·인원·객실 및 예약 조건을 확인하세요.",
    "channels": [
      {
        "kind": "phone",
        "url": "tel:+842838241234",
        "display": "+84 28 3824 1234"
      }
    ],
    "verifiedOn": "2026-10-28"
  },
  {
    "id": "4150f0a4-0dc5-4454-8b8e-e32c1c4fc092",
    "name": "골든로터스 힐링 월드",
    "category": "spa",
    "address": "16A Đ. Số 10, An Khánh, Hồ Chí Minh 700000 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://goldenlotus.world/en/branches",
    "note": "16A Street No. 10 지점의 스파 문의 채널입니다. 원하는 이용권·서비스와 방문 일정을 알려주세요.",
    "channels": [
      {
        "kind": "zalo",
        "url": "https://zalo.me/2553481319661089451"
      },
      {
        "kind": "messenger",
        "url": "https://m.me/JjimJilBangQ3"
      },
      {
        "kind": "facebook",
        "url": "https://www.facebook.com/JjimJilBangQ3"
      },
      {
        "kind": "phone",
        "url": "tel:+842838239000",
        "display": "+84 28 3823 9000"
      }
    ],
    "verifiedOn": "2026-10-26"
  },
  {
    "id": "29a25657-68f0-437a-adcf-ffaff2d56f1a",
    "name": "아일라스파 사이공",
    "category": "spa",
    "address": "141-143 Lê Thị Riêng, Bến Thành, Hồ Chí Minh 10000 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://aylaspa.com/",
    "note": "Ayla Spa Central Saigon · 141–143 Lê Thị Riêng 지점을 지정해 문의하세요.",
    "channels": [
      {
        "kind": "facebook",
        "url": "https://www.facebook.com/aylaspasaigon/"
      },
      {
        "kind": "phone",
        "url": "tel:+84888545767",
        "display": "+84 888 545 767"
      }
    ],
    "verifiedOn": "2026-10-26"
  },
  {
    "id": "43394a14-497e-4ad9-8c91-062bd48f313a",
    "name": "Sailing Club",
    "category": "bar",
    "address": "72 74 Trần Phú, Nha Trang, Khánh Hòa 570000 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://sailingclubnhatrang.com/",
    "note": "72–74 Trần Phú 지점의 공식 예약 Messenger입니다. 방문 일시·인원과 원하는 좌석을 문의하세요.",
    "channels": [
      {
        "kind": "messenger",
        "url": "https://m.me/sailingclubnhatrang"
      },
      {
        "kind": "phone",
        "url": "tel:+84858306679",
        "display": "+84 85 830 6679"
      }
    ],
    "verifiedOn": "2026-10-09"
  },
  {
    "id": "6a01a7f0-3f2b-443b-92cb-468d085503aa",
    "name": "East West Brewing – Sai Gon 🍺",
    "category": "restaurant",
    "address": "181 Lý Tự Trọng, Bến Thành, Hồ Chí Minh, 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://eastwestbrewing.vn/taproom/ho-chi-minh",
    "note": "호치민 Downtown Saigon 지점의 공식 예약 안내에서 연결한 페이지입니다. 181 Lý Tự Trọng 지점으로 문의하세요.",
    "channels": [
      {
        "kind": "facebook",
        "url": "https://www.facebook.com/eastwestbrewing.saigon/"
      }
    ],
    "verifiedOn": "2026-10-26"
  },
  {
    "id": "87318604-17e7-47a8-b411-e8a66d641d55",
    "name": "라 브라세리",
    "category": "restaurant",
    "address": "235 Nguyễn Văn Cừ, Nguyễn Cư Trinh, 1, Hotel Nikko Saigon, 235 Nguyễn Văn Cừ, Cầu Ông Lãnh, Hồ Chí Minh 70000 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://hotelnikkosaigon.com.vn/dining/la-brasserie-restaurant/",
    "note": "Hotel Nikko Saigon 2층 La Brasserie의 전용 문의 경로입니다. 식사 날짜·시간·인원을 알리고 식당의 확정 답변을 확인하세요.",
    "channels": [
      {
        "kind": "zalo",
        "url": "https://zalo.me/0932136277"
      },
      {
        "kind": "phone",
        "url": "tel:+842839295520",
        "display": "+84 28 3929 5520"
      }
    ],
    "verifiedOn": "2026-10-10"
  },
  {
    "id": "ac3d368a-ae8b-458d-b4ae-a2302a0e86d7",
    "name": "벱메인 1- 레 탄 톤",
    "category": "restaurant",
    "address": "136/9 Lê Thánh Tôn, Bến Thành, Hồ Chí Minh, 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://bep.mein.vn/",
    "note": "벱메인 1호점 · 136/9 Lê Thánh Tôn의 공식 예약 문의 경로입니다. 방문 날짜·시간·인원을 알리고 매장의 확정 답변을 확인하세요.",
    "channels": [
      {
        "kind": "messenger",
        "url": "https://m.me/bepmein"
      },
      {
        "kind": "facebook",
        "url": "https://www.facebook.com/bepmein"
      },
      {
        "kind": "phone",
        "url": "tel:+842822111119",
        "display": "+84 28 2211 1119"
      }
    ],
    "verifiedOn": "2026-10-12"
  },
  {
    "id": "b4060ec5-a8a5-4566-ab5e-9bfca9701c22",
    "name": "벱메인2- 응우옌 타이 빈",
    "category": "restaurant",
    "address": "165/50 Nguyễn Thái Bình, Bến Thành, Hồ Chí Minh, 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://bep.mein.vn/",
    "note": "벱메인 2호점 · 165/50 Nguyễn Thái Bình의 공식 예약 문의 경로입니다. 방문 날짜·시간·인원을 알리고 매장의 확정 답변을 확인하세요.",
    "channels": [
      {
        "kind": "messenger",
        "url": "https://m.me/BepMeInNguyenThaiBinh"
      },
      {
        "kind": "phone",
        "url": "tel:+842822111119",
        "display": "+84 28 2211 1119"
      }
    ],
    "verifiedOn": "2026-10-12"
  },
  {
    "id": "c445b290-232a-4252-8d91-97b5d864ffd0",
    "name": "MIUMIU SPA 2",
    "category": "spa",
    "address": "2B Chu Mạnh Trinh, Sài Gòn, Hồ Chí Minh 700000 베트남",
    "mode": "inquiry",
    "sourceUrl": "https://miumiuspa.com/",
    "note": "Miu Miu 2 · 2B Chu Mạnh Trinh의 공식 예약 문의 경로입니다. 원하는 마사지·인원·시간을 알리고 지점의 확정 답변과 당일 운영 여부를 확인하세요.",
    "channels": [
      {
        "kind": "facebook",
        "url": "https://www.facebook.com/miumiuspa.com.vn"
      },
      {
        "kind": "whatsapp",
        "url": "https://wa.me/84971769659"
      },
      {
        "kind": "phone",
        "url": "tel:+842866802652",
        "display": "+84 28 6680 2652"
      }
    ],
    "verifiedOn": "2026-10-12"
  }
]);
const VERIFIED_POINT_BOOKINGS=Object.freeze([
  {
    "name": "사이공역",
    "type": "기차역",
    "sourceUrl": "https://vr.com.vn/",
    "url": "https://dsvn.vn/",
    "label": "기차표 예약",
    "note": "베트남철도 공식 예매: 출발역 Sài Gòn을 선택하고 도착역·날짜·좌석을 확인하세요. 잔여석·요금·결제 가능 여부는 예약 사이트에서 확인됩니다.",
    "verifiedOn": "2026-10-26"
  },
  {
    "name": "사이공 프린세스 · 디너 유람선 승선",
    "type": "유람선·수상버스",
    "sourceUrl": "https://www.saigonprincess.com.vn/contact",
    "url": "https://www.saigonprincess.com.vn/calendar",
    "note": "날짜·식사 포함 상품·승선 시간을 확인하세요.",
    "verifiedOn": "2026-10-27"
  },
  {
    "name": "바익당 선착장 · 사이공 워터버스",
    "type": "유람선·수상버스",
    "sourceUrl": "https://saigonwaterbus.com/ben-tau-bach-dang",
    "url": "https://saigonwaterbus.com/dat-ve-truc-tuyen",
    "note": "Waterbus 상품의 Bạch Đằng 출발편과 돌아오는 편을 확인하세요.",
    "verifiedOn": "2026-10-27"
  },
  {
    "name": "시티투어 버스 · 중앙우체국 낮 출발",
    "type": "시티투어 버스",
    "sourceUrl": "https://hopon-hopoff.vn/tour/1-round-ho-chi-minh-city-panoramic-bus-tour/",
    "url": "https://hopon-hopoff.vn/tour/1-round-ho-chi-minh-city-panoramic-bus-tour/",
    "note": "낮·야간 상품과 출발 장소를 확인하세요.",
    "verifiedOn": "2026-10-27"
  },
  {
    "name": "시티투어 버스 · 응우옌후에 야간 출발",
    "type": "시티투어 버스",
    "sourceUrl": "https://hopon-hopoff.vn/tour/1-round-ho-chi-minh-city-panoramic-bus-tour/",
    "url": "https://hopon-hopoff.vn/tour/1-round-ho-chi-minh-city-panoramic-bus-tour/",
    "note": "낮·야간 상품과 출발 장소를 확인하세요.",
    "verifiedOn": "2026-10-27"
  },
  {
    "name": "시티투어 버스 · 호안끼엠 호수 출발",
    "type": "시티투어 버스",
    "sourceUrl": "https://hopon-hopoff.vn/tour/1-round-hanoi-panoramic-bus-tour/",
    "url": "https://hopon-hopoff.vn/tour/1-round-hanoi-panoramic-bus-tour/",
    "note": "탑승 날짜의 집결 장소를 예약 안내에서 확인하세요.",
    "verifiedOn": "2026-10-27"
  },
  {
    "name": "시티투어 버스 · 하노이 오페라하우스 출발",
    "type": "시티투어 버스",
    "sourceUrl": "https://hopon-hopoff.vn/tour/1-round-hanoi-panoramic-bus-tour/",
    "url": "https://hopon-hopoff.vn/tour/1-round-hanoi-panoramic-bus-tour/",
    "note": "탑승 날짜의 집결 장소를 예약 안내에서 확인하세요.",
    "verifiedOn": "2026-10-27"
  }
]);

// Michelin venues are separate from member registration. Each curated route is
// tied to the guide identity/address, not inferred from its name or website.
// Sources checked 2026-12-20. "phone" is a contact, not an online booking.
const MICHELIN_BOOKING_ROUTES=Object.freeze([
  {
    "id": "hcmc-akuna",
    "name": "Akuna",
    "address": "9F, Le Méridien Hotel, 3C Ton Duc Thang Street, Saigon Ward, Ho Chi Minh City, 700000, Vietnam",
    "officialUrl": "https://guide.michelin.com/en/ho-chi-minh/ho-chi-minh_2978179/restaurant/akuna",
    "mode": "online",
    "url": "https://akunarestaurant.com/reservations-terms/",
    "source": "https://akunarestaurant.com/reservations-terms/",
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "hcmc-anan-saigon",
    "name": "Ănăn Saigon",
    "address": "89 Ton That Dam Street, Saigon Ward, Ho Chi Minh City, 710000, Vietnam",
    "officialUrl": "https://guide.michelin.com/us/en/ho-chi-minh/ho-chi-minh_2978179/restaurant/anan-saigon",
    "mode": "inquiry",
    "url": "https://anansaigon.com/booking/",
    "source": "https://anansaigon.com/booking/",
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "hcmc-ciel%C2%A0",
    "name": "CieL",
    "address": "50 6/3 Street, An Khanh Ward, Ho Chi Minh City, 713000, Vietnam",
    "officialUrl": "https://guide.michelin.com/vn/en/ho-chi-minh/ho-chi-minh_2978179/restaurant/ciel%C2%A0",
    "mode": "online",
    "url": "https://cieldining.com/reservations/",
    "source": "https://cieldining.com/reservations/",
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "hcmc-coco-dining",
    "name": "Coco Dining",
    "address": "143 Nam Ky Khoi Nghia Street, Xuan Hoa Ward, Ho Chi Minh City, 700000, Vietnam",
    "officialUrl": "https://guide.michelin.com/vn/en/ho-chi-minh/ho-chi-minh_2978179/restaurant/coco-dining",
    "mode": "online",
    "url": "https://cocosgn.com/reservation/",
    "source": "https://cocosgn.com/reservation/",
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "hcmc-long-trieu",
    "name": "Long Trieu",
    "address": "4F, The Reverie Saigon, Times Square Building, 22-36 Nguyen Hue Boulevard, Saigon Ward, Ho Chi Minh City, 700000, Vietnam",
    "officialUrl": "https://guide.michelin.com/gb/en/ho-chi-minh/ho-chi-minh_2978179/restaurant/long-trieu",
    "mode": "online",
    "url": "https://www.thereveriesaigondining.com/reservations",
    "source": "https://www.thereveriesaigondining.com/long-trieu",
    "note": "Long Trieu를 선택하고 예약하세요.",
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "hcmc-upstairs",
    "name": "Upstairs",
    "address": "36 Nguyen Ba Huan Street, An Khanh Ward, Ho Chi Minh City, 700000, Vietnam",
    "officialUrl": "https://guide.michelin.com/us/en/ho-chi-minh/ho-chi-minh_2978179/restaurant/upstairs",
    "mode": "phone",
    "url": "tel:+84859800586",
    "source": "https://upstairssgn.com/home/en",
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "hanoi-gia-1202148",
    "name": "Gia",
    "address": "61 Van Mieu Street, Quoc Tu Giam Ward, Hanoi, 100000, Vietnam",
    "officialUrl": "https://guide.michelin.com/us/en/ha-noi/ha-noi_2974158/restaurant/gia-1202148",
    "mode": "online",
    "url": "https://www.gia-hanoi.com/reservation",
    "source": "https://www.gia-hanoi.com/reservation",
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "hanoi-hibana-by-koki",
    "name": "Hibana by Koki",
    "address": "B1F, Capella Hanoi, 11 Le Phung Hieu Street, Hoan Kiem Ward, Hanoi, 100000, Vietnam",
    "officialUrl": "https://guide.michelin.com/us/en/ha-noi/ha-noi_2974158/restaurant/hibana-by-koki",
    "mode": "online",
    "url": "https://capellahotels.com/en/capella-hanoi/dining/koki",
    "source": "https://capellahotels.com/en/capella-hanoi/dining/koki",
    "note": "Reservations에서 Hibana by Koki를 선택하세요.",
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "hanoi-onvit",
    "name": "ONVIT",
    "address": "3F, Grand Plaza Hotel, 117 Tran Duy Hung Street, Yen Hoa Ward, Hanoi, 100000, Vietnam",
    "officialUrl": "https://guide.michelin.com/us/en/ha-noi/ha-noi_2974158/restaurant/onvit",
    "mode": "phone",
    "url": "tel:+84971688100",
    "source": "https://guide.michelin.com/us/en/ha-noi/ha-noi_2974158/restaurant/onvit",
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "hanoi-tam-vi",
    "name": "Tầm Vị",
    "address": "4B Yen The Street, Ba Dinh Ward, Hanoi, 100000, Vietnam",
    "officialUrl": "https://guide.michelin.com/us/en/ha-noi/ha-noi_2974158/restaurant/tam-vi",
    "mode": "phone",
    "url": "tel:+84966323131",
    "source": "https://guide.michelin.com/ca/en/ha-noi/ha-noi_2974158/restaurant/tam-vi",
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "danang-la-maison-1888",
    "name": "La Maison 1888",
    "address": "InterContinental Danang Sun Peninsula Resort, Son Tra Ward, Da Nang, 550000, Vietnam",
    "officialUrl": "https://guide.michelin.com/en/da-nang-region/da-nang_2984390/restaurant/la-maison-1888",
    "mode": "online",
    "url": "https://www.danang.intercontinental.com/dining/la-maison-1888/",
    "source": "https://www.danang.intercontinental.com/dining/la-maison-1888/",
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "hcmc-banh-xeo-46a",
    "name": "Bánh Xèo 46A",
    "address": "46 Dinh Cong Trang Street, Tan Dinh Ward, Ho Chi Minh City, 710776, Vietnam",
    "officialUrl": "https://guide.michelin.com/us/en/ho-chi-minh/ho-chi-minh_2978179/restaurant/banh-xeo-46a",
    "mode": "phone",
    "url": "tel:+842838241110",
    "source": "https://guide.michelin.com/us/en/ho-chi-minh/ho-chi-minh_2978179/restaurant/banh-xeo-46a",
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "hcmc-%C4%91ong-pho",
    "name": "Đông Phố",
    "address": "57 Ho Xuan Huong Street, Xuan Hoa Ward, Ho Chi Minh City, 72407, Vietnam",
    "officialUrl": "https://guide.michelin.com/en/ho-chi-minh/ho-chi-minh_2978179/restaurant/%C4%91ong-pho",
    "mode": "phone",
    "url": "tel:+842839307665",
    "source": "https://guide.michelin.com/en/ho-chi-minh/ho-chi-minh_2978179/restaurant/%C4%91ong-pho",
    "verifiedOn": "2026-12-20"
  }
]);
function michelinGuideUrl(value){
  try{
    const u=new URL(value);
    return u.protocol==='https:'&&u.hostname==='guide.michelin.com'&&!u.username&&!u.password&&!u.port&&/\/restaurant\/[^/]+\/?$/.test(u.pathname)?u.href:'';
  }catch{return ''}
}
function michelinPhone(value){
  const input=String(value||'').trim();
  if(!/^[+\d\s().-]+$/.test(input))return '';
  const compact=input.replace(/[\s().-]/g,'');
  const normalized=/^0\d{8,10}$/.test(compact)?'+84'+compact.slice(1):compact;
  return /^\+84[1-9]\d{7,10}$/.test(normalized)?'tel:'+normalized:'';
}
function michelinBookingRoute(official={},raw={},verifiedPlaceId=''){
  const guide=michelinGuideUrl(official.url||official.officialUrl);
  if(!guide)return null;
  const curated=MICHELIN_BOOKING_ROUTES.find(row=>row.id===official.id&&row.name===official.name&&row.address===official.address&&michelinGuideUrl(row.officialUrl)===guide);
  if(curated)return curated;
  // Details must belong to the same Google place that passed the venue/address
  // check. Do not present an unrelated or unverified number as a booking route.
  const phone=verifiedPlaceId&&raw.place_id===verifiedPlaceId?michelinPhone(raw.international_phone_number||raw.formatted_phone_number):'';
  if(phone)return {mode:'phone',url:phone,source:guide};
  // The official guide supplies contact/reservation information, not a
  // guaranteed booking. Some walk-in venues do not accept reservations.
  return {mode:'guide',url:guide,source:guide};
}
function michelinBookingLinkHtml(official,raw,verifiedPlaceId){
  const route=michelinBookingRoute(official,raw,verifiedPlaceId);
  if(!route)return '';
  const online=route.mode==='online',phone=route.mode==='phone';
  const label=online?'예약하기':route.mode==='guide'?'예약 확인':'예약 문의';
  const note=route.note||(online?'공식 예약 페이지 · 업소의 확정 답변을 확인하세요.':phone?'업소 전화 문의 · 예약 가능 여부를 확인하세요.':route.mode==='guide'?'온라인 예약 미확인 · 미쉐린 공식 가이드에서 연락처 및 예약 가능 여부 확인':'공식 예약 안내 · 업소에 직접 문의하세요.');
  return `<a class="bookingButton michelinBookingButton" data-booking-mode="${esc(route.mode)}" href="${esc(route.url)}" ${phone?'':'target="_blank" rel="noopener noreferrer"'} aria-label="${esc(official.name)} ${esc(label)}" title="${esc(note)}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="16" rx="3"/><path d="M8 3v4m8-4v4M4 10h16m-12 5 3 3 5-5"/></svg><span>${esc(label)}${phone?'':' ↗'}</span></a>`;
}
function michelinMemberBooking(feature){
  const official=window.MichelinDirectory?.officialForMember(feature);
  return official?michelinBookingLinkHtml(official):'';
}

function bookingIdentity(value){return String(value||'').normalize('NFKC').trim().replace(/\s+/g,' ').toLocaleLowerCase()}
const BOOKING_CONTACT_TYPES=Object.freeze({
  booking:{label:'예약하기',hosts:['inline.app']},
  zalo:{label:'Zalo로 문의',hosts:['zalo.me']},
  messenger:{label:'메신저로 문의',hosts:['m.me','www.messenger.com','messenger.com']},
  facebook:{label:'페이스북으로 문의',hosts:['www.facebook.com','facebook.com','m.facebook.com','web.facebook.com']},
  tiktok:{label:'틱톡 예약 안내',hosts:['www.tiktok.com','tiktok.com']},
  kakao:{label:'카카오톡으로 문의',hosts:['pf.kakao.com','open.kakao.com']},
  whatsapp:{label:'WhatsApp으로 문의',hosts:['wa.me','api.whatsapp.com']},
  phone:{label:'전화로 문의',hosts:[]}
});
function validBookingContact(channel){
  if(!channel || !BOOKING_CONTACT_TYPES[channel.kind])return false;
  if(channel.kind==='phone')return /^tel:\+[1-9]\d{7,14}$/.test(channel.url||'') || channel.url==='tel:19003332';
  try{
    const url=new URL(channel.url);
    const allowed=url.protocol==='https:' && !url.username && !url.password && !url.port &&
      BOOKING_CONTACT_TYPES[channel.kind].hosts.includes(url.hostname) && url.pathname.length>1;
    if(!allowed)return false;
    // A verified branch may offer an online form alongside its existing contacts.
    // Only canonical branch-booking paths on the approved provider are accepted.
    if(channel.kind==='booking')return /^\/booking\/[A-Za-z0-9_-]+\/[A-Za-z0-9_-]+\/?$/.test(url.pathname) && !url.search && !url.hash;
    // Curate canonical operator profiles; short links and arbitrary videos are not
    // reservation destinations. The operator must publish a booking inquiry route.
    if(channel.kind==='tiktok')return /^\/@[A-Za-z0-9._]+\/?$/.test(url.pathname) && !url.search && !url.hash;
    return true;
  }catch{return false}
}
function verifiedBookingFor(feature={}){
  const business=[...VERIFIED_BUSINESS_BOOKINGS,...VERIFIED_BUSINESS_CONTACTS].find(entry=>
    entry.id===feature.id &&
    ['name','category','address'].every(key=>bookingIdentity(entry[key])===bookingIdentity(feature[key])));
  if(business)return business.mode==='inquiry' && !business.channels.some(validBookingContact)?null:business;
  return VERIFIED_POINT_BOOKINGS.find(entry=>
    entry.name===feature.name && entry.type===feature.type && entry.sourceUrl===feature.sourceUrl)||null;
}
function bookingLinkHtml(feature){
  const booking=verifiedBookingFor(feature);
  if(!booking)return michelinMemberBooking(feature);
  if(booking.mode==='inquiry'){
    const channels=booking.channels.filter(validBookingContact);
    if(channels.length===1){
      const channel=channels[0],phone=channel.kind==='phone',label=channel.kind==='booking'?'예약하기':'예약 문의';
      return `<a class="bookingButton" href="${esc(channel.url)}" ${phone?'':'target="_blank" rel="noopener noreferrer"'} aria-label="${esc(feature.name)} ${esc(BOOKING_CONTACT_TYPES[channel.kind].label)}" title="${esc(booking.note)}"><span>${esc(label)}${phone?'':' ↗'}</span></a>`;
    }
  }
  if(booking.mode==='inquiry')return `<button type="button" class="bookingButton" data-booking-inquiry="${esc(booking.id)}" aria-haspopup="dialog" aria-controls="bookingInquiryDialog" aria-label="${esc(feature.name)} 예약 문의 방법 보기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 0 1-8 8H5l-3 3V11a9 9 0 0 1 18 0Z"/><path d="M7 10h8M7 14h5"/></svg><span>예약 문의</span></button>`;
  const label=booking.label||'예약하기';
  return `<a class="bookingButton" href="${esc(booking.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(feature.name)} ${esc(label)} · 외부 예약 페이지, 새 창" title="${esc(booking.note)}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="16" rx="3"/><path d="M8 3v4m8-4v4M4 10h16m-12 5 3 3 5-5"/></svg><span>${esc(label)} ↗</span></a>`;
}
function bookingNoteHtml(feature){
  const booking=verifiedBookingFor(feature);
  if(booking?.mode==='inquiry')return '<p class="bookingNote">업소에 직접 예약을 문의할 수 있습니다. 확정 여부는 업소 답변으로 확인하세요.</p>';
  return booking?`<p class="bookingNote">외부 예약 페이지로 연결됩니다. ${esc(booking.note)}</p>`:'';
}

function openBookingInquiry(id){
  // Revalidate current public data when opening: stale rendered buttons must not
  // route a renamed/moved/deleted place to another branch's contact account.
  const place=typeof db==='function'?db().places.find(p=>p.id===id):null;
  const booking=place && verifiedBookingFor(place);
  const dialog=document.getElementById('bookingInquiryDialog');
  if(!dialog || booking?.mode!=='inquiry')return false;
  const channels=booking.channels.filter(validBookingContact);
  if(!channels.length)return false;
  dialog.querySelector('#bookingInquiryPlace').textContent=place.name;
  dialog.querySelector('#bookingInquiryAddress').textContent=place.address;
  dialog.querySelector('#bookingInquiryNote').textContent=booking.note;
  dialog.querySelector('#bookingInquiryChannels').innerHTML=channels.map(channel=>{
    const phone=channel.kind==='phone',label=BOOKING_CONTACT_TYPES[channel.kind].label;
    const hint=phone?channel.display:channel.kind==='booking'?'공식 온라인 예약 · 지점·날짜·인원 확인':channel.kind==='facebook'?'페이지의 메시지 버튼으로 문의':channel.kind==='tiktok'?'공식 프로필에서 예약 안내 확인':'앱 또는 웹으로 열기';
    return `<div class="bookingContactRow"><a class="bookingContactLink" href="${esc(channel.url)}" ${phone?'':'target="_blank" rel="noopener noreferrer"'} aria-label="${esc(place.name)} ${esc(label)}${phone?'':' · 외부 서비스, 새 창'}"><span><strong>${esc(label)}</strong><small>${esc(hint||channel.url.slice(4))}</small></span><span class="bookingContactArrow" aria-hidden="true">↗</span></a>${phone?`<button type="button" class="bookingPhoneCopy" data-booking-phone="${esc(channel.url.slice(4))}" aria-label="${esc(channel.display||'전화번호')} 복사">번호 복사</button>`:''}</div>`;
  }).join('');
  const source=dialog.querySelector('#bookingInquirySource');
  source.href=booking.sourceUrl;
  dialog.querySelector('#bookingInquiryChecked').textContent=`${booking.verifiedOn} 확인`;
  dialog.querySelector('#bookingInquiryStatus').textContent='';
  if(!dialog.open)dialog.showModal();
  return true;
}

async function copyBookingPhone(button){
  const dialog=button.closest('#bookingInquiryDialog'),number=button.dataset.bookingPhone;
  if(!dialog || !validBookingContact({kind:'phone',url:'tel:'+String(number||'')}))return;
  let copied=false;
  try{await navigator.clipboard.writeText(number);copied=true}catch{}
  if(!copied){
    // Native modal focus is confined to the top layer, so place the fallback
    // inside this dialog rather than the document body.
    const input=document.createElement('textarea');input.value=number;
    input.readOnly=true;input.setAttribute('aria-label','복사할 전화번호');
    input.style.cssText='position:absolute;left:0;top:0;width:1px;height:1px;opacity:0';
    dialog.append(input);input.focus({preventScroll:true});input.select();input.setSelectionRange(0,number.length);
    try{copied=Boolean(document.execCommand('copy'))}catch{}
    input.remove();button.focus({preventScroll:true});
  }
  dialog.querySelector('#bookingInquiryStatus').textContent=copied?'전화번호를 복사했습니다.':'복사하지 못했습니다. 표시된 전화번호를 길게 눌러 복사해 주세요.';
}

document.addEventListener('click',event=>{
  const target=event.target instanceof Element?event.target:null;
  const trigger=target?.closest('[data-booking-inquiry]');
  if(trigger){
    if(!openBookingInquiry(trigger.dataset.bookingInquiry)){
      trigger.textContent='연락처 확인 필요';trigger.disabled=true;
    }
    return;
  }
  const copy=target?.closest('[data-booking-phone]');
  if(copy){copyBookingPhone(copy);return}
  if(target?.closest('#closeBookingInquiry'))document.getElementById('bookingInquiryDialog')?.close();
});
