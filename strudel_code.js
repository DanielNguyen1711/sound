samples('github:TEN_GITHUB_CUA_M/mwb-sounds')   // dòng này chỉ cần chạy 1 lần

// ===== Đàn bầu (Vietnam) =====
setcpm(66/25)
note("[d5 a4@0.5 b4@0.5 d5@2 e5 d5@0.5 b4@0.5 a4@2 ~@0.5 g4@0.5 a4 b4 a4@0.5 g4@0.5 e4@2 ~@0.5 d4@0.5 e4@0.5 g4@0.5 a4 b4 d5@1.5 b4@0.5 a4 g4@0.5 e4@0.5 d4@3]").s("danbau").room(0.3)

// ===== Đàn tranh (Vietnam) =====
setcpm(76/19)
note("[d4@0.125 e4@0.125 g4@0.125 a4@0.125 b4@0.125 d5@0.125 e5@0.125 g5@0.125 a5 g5@0.5 e5@0.5 d5 b4@0.5 a4@0.5 g4 e4@0.5 g4@0.5 a4 d5 g5@0.125 e5@0.125 d5@0.125 b4@0.125 a4@0.125 g4@0.125 e4@0.125 d4@0.125 e4@0.5 g4@0.5 a4 b4@0.5 a4@0.5 g4 e4@0.5 d4@0.5 e4 d4@3]").s("dantranh").room(0.3)

// ===== Đàn nguyệt (Vietnam) =====
setcpm(112/15)
note("[a3@0.5 b3@0.5 d4@0.5 e4@0.5 d4 b3@0.5 a3@0.5 g3@0.5 a3@0.5 b3 a3 d4@0.5 d4@0.5 e4@0.5 g4@0.5 e4 d4@0.5 b3@0.5 a3 b3@0.5 d4@0.5 a3@2]").s("dannguyet").room(0.3)

// ===== Đàn nhị (Vietnam) =====
setcpm(60/16)
note("[a4@1.5 b4@0.5 a4@0.5 g4@0.5 e4@2 g4@0.5 a4@0.5 d5@2 b4@0.5 a4@0.5 g4 e4@0.5 g4@0.5 a4 g4@0.5 e4@0.5 d4@3]").s("dannhi").clip(1).room(0.3)

// ===== Gayageum (Korea) =====
setcpm(60/15)
note("[d4@2 c4@0.5 a3@0.5 g3 a3@0.5 c4@0.5 d4 e4@2 d4 c4@0.5 a3@0.5 c4 d4 g3@3]").s("gayageum").room(0.3)

// ===== Daegeum (Korea) =====
setcpm(48/18)
note("[d5@3 e5 d5 c5 a4@4 g4@2 a4 c5 d5@4]").s("daegeum").clip(1).room(0.3)

// ===== Dombra (Kazakhstan) =====
setcpm(132/16)
stack(
  note("[a3@0.5 a3@0.25 a3@0.25 c4@0.5 a3@0.5 g3@0.5 g3@0.25 g3@0.25 a3 d4@0.5 d4@0.25 c4@0.25 a3@0.5 g3@0.5 f3@0.5 f3@0.25 g3@0.25 a3 a3@0.5 a3@0.25 a3@0.25 c4@0.5 d4@0.5 f4@0.5 d4@0.25 c4@0.25 a3 g3@0.5 f3@0.25 g3@0.25 a3@0.5 g3@0.5 f3@0.5 d3@0.25 d3@0.25 d3]").s("dombra"),
  note("[d3@0.5 d3@0.25 d3@0.25 d3@0.5 d3@0.5 d3@0.5 d3@0.25 d3@0.25 d3 d3@0.5 d3@0.25 d3@0.25 d3@0.5 d3@0.5 d3@0.5 d3@0.25 d3@0.25 d3 d3@0.5 d3@0.25 d3@0.25 d3@0.5 d3@0.5 d3@0.5 d3@0.25 d3@0.25 d3 d3@0.5 d3@0.25 d3@0.25 d3@0.5 d3@0.5 d3@0.5 d3@0.25 d3@0.25 d3]").s("dombra").gain(0.7)   // dây thứ 2 gảy cùng lúc
).room(0.3)

// ===== Kobyz (Kazakhstan) =====
setcpm(58/23)
stack(
  note("[d3@2 f3 g3 a3@3 g3@0.5 f3@0.5 d3@2 c3 d3@2 f3 a3 c4@2 a3 g3 f3 d3@3]").s("kobyz").clip(1),
  s("kobyzdrone").gain(0.35)               // dây trầm ngân theo
).room(0.3)

// ===== Sybyzgy (Kazakhstan) =====
setcpm(66/23)
stack(
  note("[a4@1.5 g4@0.5 a4 c5@2 a4 g4 f4 d4@3 ~ f4 g4 a4@2 c5 a4 g4 d4@4]").s("sybyzgy").clip(1),
  s("throat").gain(0.5)                    // tiếng ngân họng
).room(0.3)

// ===== Janggu (Korea) =====
setcpm(240/48)
s("[gideok@3 deok@2 deok kung@3 deok@2 kung gideok@3 deok@2 deok kung@2 gullim deok@3 gideok@3 deok@2 deok kung@3 deok@2 kung gideok@3 gullim deok deok gideok@3 ~@3]").room(0.2)

// ===== Trống đồng Đông Sơn (Vietnam) =====
setcpm(72/14)
s("[dongson@2 dongsonedge dongsonedge dongson@2 ~@2 dongson dongsonedge@0.5 dongsonedge@0.5 dongsonedge dongson@3]").room(0.4)

// ===== Chuông vua Seongdeok (Korea) =====
setcpm(60/22)
s("bell").room(0.4)

// ===== Tượng đài Korkyt Ata (Kazakhstan) =====
setcpm(60/12)
s("wind").room(0.3)

// ===== Build a Band stage: 8 ô nhịp, 90 BPM =====
setcpm(90/4)
stack(
  note(`<[a4@1.5 b4@0.5 a4 f#4] [b4@2 d5 b4] [a4 f#4 d4@1.5 e4@0.5] [e4@3 f#4]
         [a4@1.5 b4@0.5 d5 b4] [f#4 a4 b4@2] [b4 a4@0.5 b4@0.5 e4@2] [a4@2 e4 f#4]>`).s("danbau"),
  note(`<[d3,a3] [b2,f#3] [d3,a3] [a2,e3] [d3,a3] [b2,f#3] [e3,b3] [a2,e3]>`)
    .struct("x@2 x x x@2 x x").s("dombra").gain(0.8),
  s(`<[gideok ~ deok deok kung ~ deok ~]!3 [gideok ~ deok deok kung kung deok deok]
      [gideok ~ deok deok kung ~ deok ~]!3 [kung deok kung deok gideok deok gideok ~]>`)
).room(0.3)

// ===== Nghe bản đầy đủ kỹ thuật (luyến, nhấn, uốn cần, vê...) =====
// Bản ghép nốt ở trên không có luyến hay uốn cần. Muốn nghe đúng bản mô phỏng đầy đủ thì phát nguyên file:
// danbau_melody  dantranh_melody  dannguyet_melody  dannhi_melody  dongson_melody
// gayageum_melody  daegeum_melody  janggu_melody  dombra_melody  kobyz_melody  sybyzgy_melody
// (đổi _melody thành _sound để nghe đoạn ngắn)
setcpm(60/25)
s("danbau_melody").room(0.2)
