// Naskah Cerita Bercabang N4 (Nihongo Challenge N4 第1話–第32話 + tambahan)
// Adegan baru: tambahkan di N4B dengan format ringkas. {kanji|furigana}; opsi pertama = jawaban benar.
{
const TB=[180,262], off=480;
const LAMA=[
{n:'第1話',g:'ます／ました・から～まで・で',key:'cb-n4-1',sc:[
 {mis:'Besok kamu tidak pergi ke sekolah.',a:'あした{学校|がっこう}へ',b:'。',why:'Belum terjadi + tidak = ～ません.',
  base:{bg:'day',ch:{M:[90,'ok'],H:[190,'ok']},it:{bag:[140,276]}},op:[
  {t:'{行|い}きません',ch:{M:[90,'joy']}},
  {t:'{行|い}きます',ch:{M:[318,'sad'],H:[190,'joy']},it:{bag:'M'},e:'Artinya kamu pergi ke sekolah.'},
  {t:'{行|い}きませんでした',q:'H',e:'あした belum terjadi, jadi tidak bisa pakai bentuk lampau.'}]},
 {mis:'Kemarin Tanaka datang ke rumahmu.',a:'きのう{田中|たなか}さんがうちに',b:'。',why:'Sudah terjadi = ～ました.',
  base:{bg:'day',ch:{M:[90,'ok'],T:[off,'ok']},it:{}},op:[
  {t:'{来|き}ました',ch:{M:[90,'joy'],T:[240,'joy']}},
  {t:'{来|き}ませんでした',ch:{M:[90,'sad']},e:'Artinya Tanaka tidak datang.'},
  {t:'{来|き}ます',q:'M',e:'きのう sudah lewat, jadi harus bentuk lampau.'}]},
 {mis:'Kamu berjalan dari rumah ke stasiun.',a:'わたしは',b:'{歩|ある}きました。',why:'Awal = から, akhir = まで.',
  base:{bg:'eki',ch:{M:[72,'ok']},it:{}},op:[
  {t:'うちから{駅|えき}まで',ch:{M:[288,'joy']}},
  {t:'{駅|えき}からうちまで',via:[{ch:{M:[288,'huh']}}],ch:{M:[72,'huh']},e:'Artinya kamu berjalan dari stasiun ke rumah.'}]},
 {mis:'Jam 5 kerja Tanaka selesai.',a:'{田中|たなか}さんは5{時|じ}',b:'{働|はたら}きます。',why:'Selesai jam 5 = 5時まで.',
  base:{bg:'office',ch:{T:[120,'ok']},it:{desk:[120,262]}},op:[
  {t:'まで',ch:{T:[290,'joy']},it:{bag:'T'}},
  {t:'から',ch:{T:[120,'cry']},it:{paper:[165,212]},e:'Artinya jam 5 Tanaka baru mulai bekerja.'}]},
 {mis:'Kamu makan roti di taman.',a:'わたしは{公園|こうえん}',b:'パンを{食|た}べました。',why:'Tempat melakukan kegiatan = で.',
  base:{bg:'park',ch:{M:[120,'ok']},it:{pan:'M'}},op:[
  {t:'で',ch:{M:[120,'joy']},it:{pan:[120,150]}},
  {t:'に',q:'M',e:'に untuk tempat berada atau tujuan, bukan tempat makan.'},
  {t:'を',q:'M',e:'Yang dimakan パン, bukan 公園.'}]},
 {mis:'Kemarin kamu tidak makan kue.',a:'きのう、わたしはケーキを',b:'。',why:'Sudah lewat + tidak = ～ませんでした.',
  base:{bg:'day',ch:{M:[80,'ok'],H:[285,'ok']},it:{table:TB,cake:[180,212]}},op:[
  {t:'{食|た}べませんでした',ch:{M:[80,'sad']}},
  {t:'{食|た}べました',via:[{it:{cake:'M'}}],ch:{M:[80,'joy'],H:[285,'huh']},it:{cake:null,dish:[180,226]},e:'Artinya kuenya kamu makan.'},
  {t:'{食|た}べません',q:'H',e:'きのう sudah lewat, jadi harus bentuk lampau.'}]}
]},
{n:'第2話',g:'ながら・たい・ことがある',key:'cb-n4-2',sc:[
 {mis:'Kamu makan dan menonton TV bersamaan.',a:'わたしはテレビを',b:'ごはんを{食|た}べます。',why:'Dua kegiatan bersamaan = ～ます tanpa ます + ながら.',
  base:{bg:'snow',ch:{M:[90,'ok']},it:{tv:[285,246],table:TB,rice:[180,218]}},op:[
  {t:'{見|み}ながら',ch:{M:[90,'joy']},it:{rice:'M'}},
  {t:'{見|み}てから',it:{tv:null,tvoff:[285,246],rice:'M'},e:'Artinya nonton dulu sampai selesai, baru makan.'},
  {t:'{見|み}るながら',q:'M',e:'Bentuknya salah: 見ます → 見ながら.'}]},
 {mis:'Kamu ingin minum kopi.',a:'わたしはコーヒーが',b:'。',why:'Ingin melakukan = ～ます tanpa ます + たい.',
  base:{bg:'snow',ch:{M:[80,'ok'],T:[280,'ok']},it:{coffee:'T'}},op:[
  {t:'{飲|の}みたいです',ch:{M:[80,'joy'],T:[280,'joy']},it:{coffee:'M'}},
  {t:'{飲|の}みたくないです',ch:{M:[80,'sad'],T:[280,'sad']},via:[{it:{coffee:'M'}}],it:{coffee:'T'},e:'Artinya kamu tidak ingin minum kopi.'},
  {t:'{飲|の}むたいです',q:'T',e:'Bentuknya salah: 飲みます → 飲みたい.'}]},
 {mis:'Di luar dingin. Kamu tidak mau keluar.',a:'わたしは{出|で}かけ',b:'です。',why:'Tidak ingin = ～たくない.',
  base:{bg:'snow',ch:{M:[90,'ok'],H:[200,'ok']},it:{}},op:[
  {t:'たくない',ch:{M:[90,'joy']},it:{tea:'M'}},
  {t:'たい',bg:'yuki',ch:{M:[180,'cry'],H:null},e:'Artinya kamu ingin keluar.'},
  {t:'たいない',q:'H',e:'Bentuknya salah: たい → たくない.'}]},
 {mis:'Tanaka kadang-kadang tidak sarapan.',a:'{田中|たなか}さんはときどき{朝|あさ}ごはんを',b:'ことがあります。',why:'Kadang-kadang = bentuk kamus／ない + ことがあります.',
  base:{bg:'snow',ch:{T:[90,'ok']},it:{table:TB,rice:[180,218]}},op:[
  {t:'{食|た}べない',ch:{T:[310,'ok']},it:{bag:'T'}},
  {t:'{食|た}べる',ch:{T:[90,'joy']},it:{rice:'T'},e:'Artinya Tanaka kadang-kadang sarapan.'},
  {t:'{食|た}べません',q:'T',e:'Sebelum こと tidak bisa pakai bentuk ～ます／～ません.'}]},
 {mis:'Kamu kadang-kadang naik sepeda ke sekolah.',a:'わたしはときどき{自転車|じてんしゃ}で{学校|がっこう}へ{行|い}く',b:'。',why:'Kadang-kadang = bentuk kamus + ことがあります.',
  base:{bg:'gakkou',ch:{M:[72,'ok']},it:{bike:[92,272]}},op:[
  {t:'ことがあります',ch:{M:[215,'joy']},it:{bike:[215,272]}},
  {t:'たいです',q:'M',e:'Sebelum たい bukan 行く, tapi 行き.'},
  {t:'ながらです',q:'M',e:'ながら harus diikuti kegiatan lain, dan sebelumnya 行き.'}]},
 {mis:'Kamu ingin makan kue sambil menonton film.',a:'わたしはケーキを{食|た}べ',b:'。',why:'～ながら dulu, lalu kegiatan utama + たい.',
  base:{bg:'snow',ch:{M:[90,'ok']},it:{tv:[285,246],table:TB,cake:[180,212]}},op:[
  {t:'ながら{映画|えいが}が{見|み}たいです',ch:{M:[90,'joy']},it:{cake:'M'}},
  {t:'ながら{映画|えいが}が{見|み}たくないです',ch:{M:[90,'sad']},it:{cake:'M',tv:null,tvoff:[285,246]},e:'Artinya kamu tidak ingin menonton sambil makan.'},
  {t:'たいながら{映画|えいが}を{見|み}ます',q:'M',e:'ながら tidak bisa menempel ke たい.'}]}
]},
{n:'第3話',g:'てください・てから・たことがある',key:'cb-n4-3',sc:[
 {mis:'Kamu mempersilakan Tanaka duduk.',a:'「{田中|たなか}さん、ここに',b:'。」',why:'Meminta = ～て + ください.',
  base:{bg:'day',ch:{M:[80,'ok'],T:[300,'ok']},it:{isu:[210,278]}},op:[
  {t:'{座|すわ}ってください',ch:{M:[80,'joy'],T:[210,'joy','sit']}},
  {t:'{座|すわ}らないでください',ch:{T:[318,'sad']},e:'Artinya kamu melarang Tanaka duduk.'},
  {t:'{座|すわ}りてください',q:'T',e:'Bentuknya salah: 座ります → 座って.'}]},
 {mis:'Kamu melarang adikmu makan kue itu.',a:'「このケーキを',b:'。」',why:'Melarang = ～ない + でください.',
  base:{bg:'day',ch:{M:[75,'ok'],S:[285,'ok']},it:{table:TB,cake:[180,212]}},op:[
  {t:'{食|た}べないでください',ch:{M:[75,'joy'],S:[285,'sad']}},
  {t:'{食|た}べてください',ch:{M:[75,'cry'],S:[285,'joy']},it:{cake:'S'},e:'Artinya kamu menyuruh adik makan kuenya.'},
  {t:'{食|た}べなくてください',q:'S',e:'Bentuknya salah: 食べない + でください.'}]},
 {mis:'Kamu cuci tangan dulu, baru makan.',a:'{手|て}を',b:'ごはんを{食|た}べます。',why:'Selesai dulu, baru yang berikutnya = ～て + から.',
  base:{bg:'day',ch:{M:[70,'ok'],H:[295,'ok']},it:{sink:[180,252],rice:'H'}},op:[
  {t:'{洗|あら}ってから',via:[{ch:{M:[125,'ok']},it:{water:[180,196]}}],ch:{M:[70,'joy'],H:[295,'joy']},it:{rice:'M'}},
  {t:'{洗|あら}いながら',ch:{M:[120,'ok'],H:[295,'huh']},it:{water:[180,196],rice:[180,206]},e:'Artinya kamu makan dan cuci tangan bersamaan.'},
  {t:'{洗|あら}うてから',q:'H',e:'Bentuknya salah: 洗います → 洗って.'}]},
 {mis:'Tanaka makan dulu, baru minum obat.',a:'{田中|たなか}さんは',b:'。',why:'Yang di depan ～てから dilakukan lebih dulu.',
  base:{bg:'day',ch:{T:[90,'ok']},it:{table:TB,rice:[160,218],med:[202,214]}},op:[
  {t:'{食|た}べてから{薬|くすり}を{飲|の}みます',via:[{it:{rice:'T'}}],ch:{T:[90,'joy']},it:{rice:null,bowl:[160,218],med:'T'}},
  {t:'{薬|くすり}を{飲|の}んでから{食|た}べます',via:[{it:{med:'T'}}],ch:{T:[90,'sad']},it:{med:null,rice:'T'},e:'Artinya obat dulu, baru makan.'}]},
 {mis:'Tanaka punya pengalaman naik Gunung Fuji.',a:'{田中|たなか}さんは{富士山|ふじさん}に',b:'ことがあります。',why:'Pernah = ～た + ことがあります.',
  base:{bg:'day2',ch:{T:[95,'ok']},it:{think:[235,96]}},op:[
  {t:'{登|のぼ}った',ch:{T:[95,'joy']},it:{fuji:[235,96]}},
  {t:'{登|のぼ}る',it:{fujis:[235,96]},ch:{T:[95,'huh']},e:'Artinya Tanaka kadang-kadang naik Gunung Fuji.'},
  {t:'{登|のぼ}って',q:'T',e:'Sebelum ことがあります tidak bisa pakai bentuk て.'}]},
 {mis:'Kamu belum pernah melihat salju.',a:'わたしは{雪|ゆき}を{見|み}た',b:'。',why:'Belum pernah = ～た + ことがありません.',
  base:{bg:'day2',ch:{M:[95,'ok']},it:{think:[235,96]}},op:[
  {t:'ことがありません',ch:{M:[95,'huh']},it:{nosnow:[235,96]}},
  {t:'ことがあります',ch:{M:[95,'joy']},it:{snowman:[235,96]},e:'Artinya kamu pernah melihat salju.'},
  {t:'くないです',ch:{M:[95,'sad']},it:{xsnow:[235,96]},e:'見たくないです artinya tidak ingin melihat.'}]}
]},
{n:'第4話',g:'もらう・くれる・あげる・から',key:'tanjoubi',sc:[
 {mis:'Tanaka memberimu kue.',a:'わたしは{田中|たなか}さんにケーキを',b:'。',why:'わたしは + menerima = もらう.',
  base:{bg:'party',ch:{M:[66,'ok'],S:[180,'ok'],T:[294,'ok']},it:{cake:'T'}},op:[
  {t:'もらいました',ch:{M:[66,'joy'],S:[180,'joy'],T:[294,'joy']},it:{cake:'M'}},
  {t:'あげました',via:[{it:{cake:'M'}}],ch:{M:[66,'sad'],T:[294,'huh']},e:'Artinya kamu yang memberi kue ke Tanaka.'},
  {t:'くれました',q:'T',e:'わたし tidak bisa jadi pemberi di くれる.'}]},
 {mis:'Tanaka memberimu bunga.',a:'{田中|たなか}さんはわたしに{花|はな}を',b:'。',why:'Orang lain memberi ke わたし = くれる.',
  base:{bg:'party',ch:{M:[66,'ok'],S:[180,'ok'],T:[294,'ok']},it:{flower:'T'}},op:[
  {t:'くれました',ch:{M:[66,'joy'],S:[180,'joy'],T:[294,'joy']},it:{flower:'M'}},
  {t:'あげました',q:'T',e:'あげる tidak dipakai kalau penerimanya わたし.'}]},
 {mis:'Kamu memberi Tanaka teh.',a:'わたしは{田中|たなか}さんにお{茶|ちゃ}を',b:'。',why:'わたし memberi ke orang lain = あげる.',
  base:{bg:'party',ch:{M:[66,'ok'],S:[180,'ok'],T:[294,'ok']},it:{tea:'M'}},op:[
  {t:'あげました',ch:{M:[66,'joy'],T:[294,'joy']},it:{tea:'T'}},
  {t:'もらいました',via:[{it:{tea:'T'}}],ch:{T:[294,'huh']},it:{tea:'M'},e:'Artinya Tanaka yang memberi teh ke kamu.'},
  {t:'くれました',q:'T',e:'わたし tidak bisa jadi pemberi di くれる.'}]},
 {mis:'Tanaka memberi adikmu permen.',a:'{田中|たなか}さんは{妹|いもうと}にあめを',b:'。',why:'Memberi ke keluarga わたし juga くれる.',
  base:{bg:'party',ch:{M:[66,'ok'],S:[180,'ok'],T:[294,'ok']},it:{candy:'T'}},op:[
  {t:'くれました',ch:{S:[180,'joy'],T:[294,'joy']},it:{candy:'S'}},
  {t:'もらいました',via:[{it:{candy:'S'}}],ch:{S:[180,'cry'],T:[294,'joy']},it:{candy:'T'},e:'Artinya Tanaka yang menerima permen dari adik.'}]},
 {mis:'Adikmu memberimu gambar.',a:'{妹|いもうと}',b:'{絵|え}をもらいました。',why:'Di もらう, pemberinya pakai に.',
  base:{bg:'party',ch:{M:[66,'ok'],S:[180,'ok'],T:[294,'ok']},it:{pic:'S'}},op:[
  {t:'に',ch:{M:[66,'joy'],S:[180,'joy']},it:{pic:'M'}},
  {t:'が',via:[{it:{pic:'M'}}],ch:{M:[66,'sad'],S:[180,'joy']},it:{pic:'S'},e:'Artinya adik yang menerima gambar.'}]},
 {mis:'Kamu tidak makan kue, karena kenyang.',a:'',b:'',why:'Alasan dulu + から, lalu akibatnya.',
  base:{bg:'party',ch:{M:[66,'ok'],S:[180,'ok'],T:[294,'ok']},it:{cake:'T'}},op:[
  {t:'おなかがいっぱいですから、ケーキを{食|た}べません。',ch:{S:[180,'joy']},it:{cake:'S'}},
  {t:'ケーキを{食|た}べませんから、おなかがいっぱいです。',q:'T',e:'Terbalik: artinya kamu kenyang karena tidak makan kue.'}]}
]},
{n:'第5話',g:'ことになる・かどうか・ようになる・だす',key:'cb-n4-5',sc:[
 {mis:'Sudah diputuskan: kamu akan bekerja di Jepang.',a:'わたしは{日本|にほん}で{働|はたら}く',b:'。',why:'Sudah diputuskan = bentuk kamus + ことになりました.',
  base:{bg:'day2',ch:{M:[95,'ok']},it:{think:[235,96]}},op:[
  {t:'ことになりました',ch:{M:[95,'joy']},it:{plane:[235,96],bag:'M'}},
  {t:'ことがあります',ch:{M:[95,'huh']},it:{planes:[235,96]},e:'Artinya kamu kadang-kadang bekerja di Jepang.'},
  {t:'ことなりました',q:'M',e:'Kurang に: ことに + なりました.'}]},
 {mis:'Kamu tidak tahu apakah Tanaka suka kopi.',a:'{田中|たなか}さんはコーヒーが',b:'わかりません。',why:'Apakah … atau tidak = かどうか. Kata sifat な dan kata benda tanpa だ.',
  base:{bg:'day',ch:{M:[80,'ok'],T:[290,'ok']},it:{coffee:'M'}},op:[
  {t:'{好|す}きかどうか',ch:{M:[80,'huh']}},
  {t:'{好|す}きだかどうか',q:'T',e:'だ harus dihilangkan sebelum かどうか.'},
  {t:'{好|す}きなかどうか',q:'T',e:'な tidak dipakai sebelum かどうか.'}]},
 {mis:'Dulu kamu tidak bisa, sekarang bisa naik sepeda.',a:'{自転車|じてんしゃ}に',b:'。',why:'Jadi bisa = bentuk potensial + ようになりました.',
  base:{bg:'park',ch:{M:[80,'ok']},it:{bikef:[185,272]}},op:[
  {t:'{乗|の}れるようになりました',ch:{M:[190,'joy']},it:{bikef:null,bike:[190,272]}},
  {t:'{乗|の}れなくなりました',ch:{M:[80,'cry']},e:'Artinya dulu bisa, sekarang tidak bisa lagi.'},
  {t:'{乗|の}れるになりました',q:'M',e:'Kata kerja tidak bisa langsung + になる.'}]},
 {mis:'Tiba-tiba mulai hujan.',a:'{急|きゅう}に{雨|あめ}が',b:'。',why:'Tiba-tiba mulai = ～ます tanpa ます + だす.',
  base:{bg:'park',ch:{M:[110,'ok']},it:{}},op:[
  {t:'{降|ふ}りだしました',ch:{M:[110,'cry']},it:{rain:[110,60]}},
  {t:'{降|ふ}るだしました',q:'M',e:'Bentuknya salah: 降ります → 降りだす.'},
  {t:'{降|ふ}ってだしました',q:'M',e:'だす tidak menempel ke bentuk て.'}]},
 {mis:'Sudah diputuskan: besok kamu tidak pergi ke sekolah.',a:'あした{学校|がっこう}へ',b:'。',why:'Diputuskan tidak … = ～ない + ことになりました.',
  base:{bg:'gakkou',ch:{M:[72,'ok']},it:{bag:'M'}},op:[
  {t:'{行|い}かないことになりました',ch:{M:[72,'joy']},it:{bag:[118,282]}},
  {t:'{行|い}くことになりました',ch:{M:[245,'sad']},e:'Artinya diputuskan kamu pergi ke sekolah.'},
  {t:'{行|い}かなくことになりました',q:'M',e:'Sebelum こと pakai 行かない, bukan 行かなく.'}]},
 {mis:'Ibu bertanya apakah kamu sudah makan.',a:'{母|はは}はわたしに、ごはんを',b:'{聞|き}きました。',why:'Sudah atau belum = ～た + かどうか.',
  base:{bg:'day',ch:{M:[75,'ok'],H:[290,'ok']},it:{table:TB}},op:[
  {t:'{食|た}べたかどうか',ch:{M:[75,'joy'],H:[290,'joy']},it:{bowl:[180,218]}},
  {t:'{食|た}べるかどうか',ch:{M:[75,'huh'],H:[290,'ok']},it:{rice:'H'},e:'Artinya ibu bertanya kamu mau makan atau tidak.'},
  {t:'{食|た}べたどうか',q:'H',e:'Kurang か: 食べた + か + どうか.'}]}
]},
{n:'第6話',g:'てもらう・てくれる・てあげる・はじめる／おわる',key:'cb-n4-6',sc:[
 {mis:'Tanaka memotretmu.',a:'わたしは{田中|たなか}さんに{写真|しゃしん}を{撮|と}って',b:'。',why:'わたしは + menerima bantuan = ～てもらう.',
  base:{bg:'park',ch:{M:[66,'ok'],T:[294,'ok']},it:{cam:'T'}},op:[
  {t:'もらいました',ch:{M:[66,'joy'],T:[294,'joy']},it:{fotoM:[180,110]}},
  {t:'あげました',ch:{M:[66,'ok'],T:[294,'joy']},it:{cam:'M',fotoT:[180,110]},e:'Artinya kamu yang memotret Tanaka.'},
  {t:'くれました',q:'T',e:'わたし tidak bisa jadi pelaku di ～てくれる.'}]},
 {mis:'Tanaka membawakan tasmu.',a:'{田中|たなか}さんはわたしのかばんを{持|も}って',b:'。',why:'Orang lain melakukan sesuatu untukku = ～てくれる.',
  base:{bg:'eki',ch:{M:[66,'ok'],H:[180,'ok'],T:[294,'ok']},it:{bag:'M'}},op:[
  {t:'くれました',ch:{M:[66,'joy'],T:[294,'joy']},it:{bag:'T'}},
  {t:'もらいました',ch:{H:[180,'huh'],T:[294,'joy']},it:{bag:'H'},e:'Artinya Tanaka minta orang lain yang membawakannya.'},
  {t:'あげました',q:'T',e:'～てあげる tidak dipakai kalau yang ditolong わたし.'}]},
 {mis:'Kamu membuatkan ibu kopi.',a:'わたしは{母|はは}にコーヒーを{入|い}れて',b:'。',why:'わたし melakukan sesuatu untuk orang lain = ～てあげる.',
  base:{bg:'snow',ch:{M:[75,'ok'],H:[285,'ok']},it:{table:TB}},op:[
  {t:'あげました',via:[{it:{coffee:'M'}}],ch:{M:[75,'joy'],H:[285,'joy']},it:{coffee:'H'}},
  {t:'もらいました',via:[{it:{coffee:'H'}}],ch:{M:[75,'joy'],H:[285,'huh']},it:{coffee:'M'},e:'Artinya ibu yang membuatkan kopi untukmu.'},
  {t:'くれました',q:'H',e:'わたし tidak bisa jadi pelaku di ～てくれる.'}]},
 {mis:'Kamu baru mulai membaca buku ini.',a:'この{本|ほん}を',b:'。',why:'Mulai = ～ます tanpa ます + はじめる.',
  base:{bg:'snow',ch:{M:[95,'ok']},it:{table:TB,bookend:[180,222]}},op:[
  {t:'{読|よ}みはじめました',ch:{M:[95,'joy']},it:{bookend:null,book:'M'}},
  {t:'{読|よ}みおわりました',via:[{it:{bookend:null,book:'M'}}],ch:{M:[95,'sad']},e:'Artinya kamu sudah selesai membacanya.'},
  {t:'{読|よ}むはじめました',q:'M',e:'Bentuknya salah: 読みます → 読みはじめる.'}]},
 {mis:'Ibu selesai memasak.',a:'{母|はは}はごはんを',b:'。',why:'Selesai = ～ます tanpa ます + おわる.',
  base:{bg:'day',ch:{M:[70,'ok'],H:[290,'ok']},it:{table:TB,nabe:[180,212]}},op:[
  {t:'{作|つく}りおわりました',ch:{M:[70,'joy'],H:[290,'joy']},it:{rice:'M'}},
  {t:'{作|つく}りはじめました',ch:{M:[70,'cry'],H:[290,'ok']},e:'Artinya ibu baru mulai memasak.'},
  {t:'{作|つく}るおわりました',q:'H',e:'Bentuknya salah: 作ります → 作りおわる.'}]},
 {mis:'Kamu memasak untuk anjingmu.',a:'わたしは{犬|いぬ}にごはんを{作|つく}って',b:'。',why:'Untuk hewan atau adik, ～てあげる jadi ～てやる.',
  base:{bg:'day',ch:{M:[80,'ok'],D:[285,'ok']},it:{nabe:'M'}},op:[
  {t:'やりました',ch:{M:[80,'joy'],D:[285,'sit']},it:{nabe:null,rice:[215,276]}},
  {t:'もらいました',ch:{M:[80,'joy'],D:[285,'ok']},it:{nabe:[215,268],rice:'M'},e:'Artinya anjing yang memasak untukmu.'},
  {t:'くれました',q:'D',e:'わたし tidak bisa jadi pelaku di ～てくれる.'}]}
]},
{n:'第7話',g:'たり～たり・たまま・たらどう・ても',key:'cb-n4-7',sc:[
 {mis:'Hari libur: menonton TV, membaca buku, dan lain-lain.',a:'{休|やす}みの{日|ひ}は、テレビを',b:'。',why:'Contoh kegiatan = ～たり～たり + します.',
  base:{bg:'day2',ch:{M:[90,'ok']},it:{tvoff:[285,246]}},op:[
  {t:'{見|み}たり{本|ほん}を{読|よ}んだりします',via:[{it:{tvoff:null,tv:[285,246]}}],ch:{M:[90,'joy']},it:{book:'M'}},
  {t:'{見|み}ながら{本|ほん}を{読|よ}みます',ch:{M:[90,'huh']},it:{tvoff:null,tv:[285,246],book:'M'},e:'Artinya menonton dan membaca bersamaan.'},
  {t:'{見|み}るたり{本|ほん}を{読|よ}むたりします',q:'M',e:'Bentuknya salah: 見た + り, 読んだ + り.'}]},
 {mis:'Kamu tertidur, TV masih menyala.',a:'テレビを',b:'{寝|ね}ました。',why:'Keadaan dibiarkan begitu = ～た + まま.',
  base:{bg:'snow',ch:{M:[90,'ok']},it:{tv:[285,246]}},op:[
  {t:'つけたまま',ch:{M:null},it:{futon:[100,276]}},
  {t:'{消|け}してから',ch:{M:null},it:{futon:[100,276],tv:null,tvoff:[285,246]},e:'Artinya TV dimatikan dulu, baru tidur.'},
  {t:'つけるまま',q:'M',e:'Sebelum まま pakai bentuk た: つけた.'}]},
 {mis:'Tanaka sakit. Kamu menyarankan minum obat.',a:'「{薬|くすり}を',b:'。」',why:'Saran = ～た + らどうですか.',
  base:{bg:'day',ch:{M:[75,'ok'],T:[285,'sad']},it:{med:'M'}},op:[
  {t:'{飲|の}んだらどうですか',ch:{M:[75,'joy'],T:[285,'joy']},it:{med:'T'}},
  {t:'{飲|の}まないでください',ch:{M:[75,'ok'],T:[285,'cry']},e:'Artinya kamu melarang Tanaka minum obat.'},
  {t:'{飲|の}むらどうですか',q:'T',e:'Bentuknya salah: 飲んだ + ら.'}]},
 {mis:'Kamu tetap pergi, meskipun hujan.',a:'{雨|あめ}が',b:'、{出|で}かけます。',why:'Meskipun = ～て + も.',
  base:{bg:'eki',ch:{M:[72,'ok']},it:{}},op:[
  {t:'{降|ふ}っても',ch:{M:[180,'joy']},it:{rain:[180,20],umb:[180,96]}},
  {t:'{降|ふ}りませんから',ch:{M:[180,'joy']},e:'Artinya kamu pergi karena tidak hujan.'},
  {t:'{降|ふ}るても',q:'M',e:'Bentuknya salah: 降って + も.'}]},
 {mis:'Kamu tetap beli, meskipun mahal.',a:'',b:'、{買|か}います。',why:'Kata sifat い: 高い → 高くても.',
  base:{bg:'mise',ch:{M:[85,'ok'],T:[290,'ok']},it:{counter:[250,262],mahal:[205,204]}},op:[
  {t:'{高|たか}くても',ch:{M:[85,'cry'],T:[290,'joy']},it:{mahal:'M'}},
  {t:'{高|たか}くないから',ch:{M:[85,'joy'],T:[290,'joy']},it:{mahal:null,murah:'M'},e:'Artinya kamu beli karena tidak mahal.'},
  {t:'{高|たか}いても',q:'T',e:'Bentuknya salah: 高い → 高くて + も.'}]},
 {mis:'Tanaka masuk rumah dengan sepatu masih dipakai.',a:'{田中|たなか}さんはくつを',b:'{家|いえ}に{入|はい}りました。',why:'Sepatu tidak dilepas = はいた + まま.',
  base:{bg:'day2',ch:{H:[80,'ok'],T:[400,'ok']},it:{}},op:[
  {t:'はいたまま',ch:{H:[80,'cry'],T:[210,'joy']},it:{mud:[290,296]}},
  {t:'ぬいでから',ch:{H:[80,'joy'],T:[210,'joy']},it:{kutsu:[312,288]},e:'Artinya sepatu dilepas dulu, baru masuk.'},
  {t:'はくまま',q:'H',e:'Sebelum まま pakai bentuk た: はいた.'}]}
]},
{n:'第8話',g:'ておく・てもいい・つづける・という',key:'cb-n4-8',sc:[
 {mis:'Tanaka akan datang. Kamu menyiapkan kue dulu.',a:'{田中|たなか}さんが{来|き}ますから、ケーキを',b:'。',why:'Menyiapkan lebih dulu = ～て + おく.',
  base:{bg:'day',ch:{M:[80,'ok']},it:{table:TB}},op:[
  {t:'{買|か}っておきます',via:[{it:{cake:'M'}}],ch:{M:[80,'joy']},it:{cake:[180,212]}},
  {t:'{食|た}べておきます',via:[{it:{cake:'M'}}],ch:{M:[80,'joy']},it:{dish:[180,226]},e:'Artinya kuenya kamu makan dulu sebelum Tanaka datang.'},
  {t:'{買|か}いておきます',q:'M',e:'Bentuknya salah: 買います → 買って.'}]},
 {mis:'Kamu minta jendela dibiarkan terbuka.',a:'「まどを',b:'ください。」',why:'Membiarkan begitu = ～て + おく: 開けておいて.',
  base:{bg:'day2',ch:{M:[60,'ok'],H:[300,'ok']},it:{madoO:[180,92]}},op:[
  {t:'{開|あ}けておいて',ch:{M:[60,'joy'],H:[300,'joy']}},
  {t:'{閉|し}めて',ch:{M:[60,'sad'],H:[300,'ok']},it:{madoO:null,madoC:[180,92]},e:'Artinya kamu minta jendela ditutup.'},
  {t:'{開|あ}けるおいて',q:'H',e:'Bentuknya salah: 開けて + おいて.'}]},
 {mis:'Tanaka minta izin duduk.',a:'{田中|たなか}さん「ここに',b:'。」',why:'Minta izin = ～て + もいいですか.',
  base:{bg:'day2',ch:{M:[80,'ok'],T:[300,'ok']},it:{isu:[200,278]}},op:[
  {t:'{座|すわ}ってもいいですか',ch:{M:[80,'joy'],T:[200,'joy','sit']}},
  {t:'{座|すわ}ってください',ch:{M:[200,'huh','sit'],T:[300,'ok']},e:'Artinya Tanaka menyuruh kamu duduk.'},
  {t:'{座|すわ}るもいいですか',q:'M',e:'Bentuknya salah: 座って + も.'}]},
 {mis:'Kamu mengizinkan adikmu makan kue.',a:'「このケーキを',b:'。」',why:'Tidak apa-apa kalau … = ～て + もかまいません.',
  base:{bg:'day',ch:{M:[75,'ok'],S:[285,'ok']},it:{table:TB,cake:[180,212]}},op:[
  {t:'{食|た}べてもかまいません',ch:{M:[75,'joy'],S:[285,'joy']},it:{cake:'S'}},
  {t:'{食|た}べないでください',ch:{S:[285,'cry']},e:'Artinya kamu melarang adik makan kuenya.'},
  {t:'{食|た}べるもかまいません',q:'S',e:'Bentuknya salah: 食べて + も.'}]},
 {mis:'Adikmu terus bernyanyi dari pagi.',a:'{妹|いもうと}は{朝|あさ}からずっと{歌|うた}い',b:'います。',why:'Terus-menerus = ～ます tanpa ます + つづける.',
  base:{bg:'day',ch:{M:[80,'ok'],S:[230,'joy']},it:{note:[285,130]}},op:[
  {t:'つづけて',ch:{M:[80,'cry']}},
  {t:'つづいて',q:'S',e:'Setelah kata kerja pakai つづける, bukan つづく.'},
  {t:'おわって',q:'S',e:'ずっと (terus) tidak cocok dengan おわる (selesai).'}]},
 {mis:'Anjing ini bernama Pochi.',a:'これは',b:'です。',why:'Nama dulu + という + jenisnya.',
  base:{bg:'park',ch:{M:[80,'ok'],D:[235,'ok']},it:{}},op:[
  {t:'ポチという{犬|いぬ}',ch:{M:[80,'joy'],D:[235,'sit']},it:{nama1:[270,190]}},
  {t:'{犬|いぬ}というポチ',ch:{M:[80,'huh']},it:{nama2:[270,190]},e:'Terbalik: artinya namanya "Anjing".'},
  {t:'ポチいう{犬|いぬ}',q:'D',e:'Kurang と: ポチ + という.'}]}
]},
{n:'第9話',g:'方・てみる・やすい／にくい',key:'cb-n4-9',sc:[
 {mis:'Kamu minta diajari cara naik sepeda.',a:'「{自転車|じてんしゃ}の',b:'を{教|おし}えてください。」',why:'Cara … = ～ます tanpa ます + かた.',
  base:{bg:'park',ch:{M:[70,'ok'],T:[300,'ok']},it:{bikef:[185,272]}},op:[
  {t:'{乗|の}りかた',ch:{M:[180,'joy'],T:[300,'joy']},it:{bikef:null,bike:[180,272]}},
  {t:'{乗|の}れかた',q:'T',e:'Bentuknya salah: 乗ります → 乗りかた.'},
  {t:'{乗|の}ってかた',q:'T',e:'かた tidak menempel ke bentuk て.'}]},
 {mis:'Kamu bertanya cara membaca kanji ini.',a:'「この',b:'を{教|おし}えてください。」',why:'Sebelum ～方, partikel を jadi の.',
  base:{bg:'day2',ch:{M:[80,'ok'],T:[290,'ok']},it:{kanji:[185,110]}},op:[
  {t:'{漢字|かんじ}の{読|よ}みかた',ch:{M:[80,'joy'],T:[290,'joy']},it:{kanji:null,kanjiY:[185,110]}},
  {t:'{漢字|かんじ}の{書|か}きかた',ch:{M:[80,'huh'],T:[290,'joy']},it:{kanji:null,kanjiK:[185,110]},e:'Artinya kamu bertanya cara menulisnya.'},
  {t:'{漢字|かんじ}を{読|よ}みかた',q:'T',e:'を harus jadi の: 漢字の読み方.'}]},
 {mis:'Kamu mencoba natto untuk pertama kali.',a:'はじめて、なっとうを',b:'。',why:'Mencoba = ～て + みる.',
  base:{bg:'day',ch:{M:[80,'ok'],H:[290,'ok']},it:{natto:'H'}},op:[
  {t:'{食|た}べてみます',ch:{M:[80,'huh'],H:[290,'joy']},it:{natto:'M'}},
  {t:'{食|た}べるみます',q:'H',e:'Bentuknya salah: 食べて + みる.'},
  {t:'{食|た}べたみます',q:'H',e:'みる menempel ke bentuk て, bukan bentuk た.'}]},
 {mis:'Sepatu ini nyaman untuk berjalan.',a:'このくつは',b:'です。',why:'Mudah / nyaman … = ～ます tanpa ます + やすい.',
  base:{bg:'eki',ch:{M:[72,'ok']},it:{kutsu:[122,288]}},op:[
  {t:'{歩|ある}きやすい',ch:{M:[250,'joy']},it:{kutsu:null}},
  {t:'{歩|ある}きにくい',ch:{M:[120,'cry']},it:{kutsu:null},e:'Artinya sepatunya susah dipakai berjalan.'},
  {t:'{歩|ある}くやすい',q:'M',e:'Bentuknya salah: 歩きます → 歩きやすい.'}]},
 {mis:'Tulisan ini sulit dibaca.',a:'この{字|じ}は',b:'です。',why:'Sulit … = ～ます tanpa ます + にくい.',
  base:{bg:'day2',ch:{M:[80,'ok'],T:[290,'ok']},it:{kami:[185,110]}},op:[
  {t:'{読|よ}みにくい',ch:{M:[80,'huh'],T:[290,'sad']},it:{kami:null,kaku:[185,110]}},
  {t:'{読|よ}みやすい',ch:{M:[80,'joy'],T:[290,'joy']},it:{kami:null,kanji:[185,110]},e:'Artinya tulisannya mudah dibaca.'},
  {t:'{読|よ}んでにくい',q:'T',e:'にくい tidak menempel ke bentuk て.'}]},
 {mis:'Kamu ingin mencoba naik Gunung Fuji.',a:'{富士山|ふじさん}に{登|のぼ}って',b:'です。',why:'Ingin mencoba = ～て + みたい.',
  base:{bg:'day2',ch:{M:[95,'ok']},it:{think:[235,96]}},op:[
  {t:'みたい',ch:{M:[95,'joy']},it:{fuji0:[235,96]}},
  {t:'みたくない',ch:{M:[95,'sad']},it:{fujix:[235,96]},e:'Artinya kamu tidak ingin mencoba.'},
  {t:'みるたい',q:'M',e:'Bentuknya salah: みます → みたい.'}]}
]},
{n:'第10話',g:'自動詞ている・他動詞てある・のに',key:'cb-n4-10',sc:[
 {mis:'Kamu melihat jendela terbuka.',a:'まどが',b:'。',why:'Keadaan, tanpa memikirkan pelaku = 自動詞 + ている.',
  base:{bg:'day2',ch:{M:[60,'ok']},it:{madoO:[180,92]}},op:[
  {t:'{開|あ}いています',ch:{M:[60,'joy']}},
  {t:'{閉|し}まっています',ch:{M:[60,'huh']},it:{madoO:null,madoC:[180,92]},e:'Artinya jendelanya tertutup.'},
  {t:'{開|あ}けています',q:'M',e:'開ける butuh を. Dengan まどが pakai 開く.'}]},
 {mis:'TV menyala.',a:'テレビが',b:'。',why:'Benda + が + 自動詞 (つく) + ている.',
  base:{bg:'snow',ch:{M:[90,'ok']},it:{tv:[285,246]}},op:[
  {t:'ついています',ch:{M:[90,'joy']}},
  {t:'{消|き}えています',ch:{M:[90,'sad']},it:{tv:null,tvoff:[285,246]},e:'Artinya TV mati.'},
  {t:'つけています',q:'M',e:'つける butuh を. Dengan テレビが pakai つく.'}]},
 {mis:'Ibu sengaja membuka jendela, dan sekarang masih terbuka.',a:'まどが',b:'。',why:'Hasil perbuatan yang disengaja = 他動詞 + てある.',
  base:{bg:'day2',ch:{M:[60,'ok'],H:[300,'ok']},it:{madoO:[180,92]}},op:[
  {t:'{開|あ}けてあります',ch:{M:[60,'joy'],H:[300,'joy']}},
  {t:'{閉|し}めてあります',ch:{M:[60,'sad'],H:[300,'joy']},it:{madoO:null,madoC:[180,92]},e:'Artinya jendela sengaja ditutup.'},
  {t:'{開|あ}いてあります',q:'H',e:'てある menempel ke 他動詞: 開ける, bukan 開く.'}]},
 {mis:'Kue untuk tamu sudah ditaruh di meja.',a:'テーブルの{上|うえ}にケーキが',b:'。',why:'Sudah di-… untuk suatu tujuan = 他動詞 + てある.',
  base:{bg:'day',ch:{M:[75,'ok'],H:[290,'ok']},it:{table:TB}},op:[
  {t:'{置|お}いてあります',ch:{M:[75,'joy'],H:[290,'joy']},it:{cake:[180,212]}},
  {t:'{置|お}いてありません',ch:{M:[75,'sad'],H:[290,'huh']},e:'Artinya kuenya belum ditaruh.'},
  {t:'{置|お}いています',q:'H',e:'Kue tidak bisa menaruh sendiri. ケーキが pakai 置いてある.'}]},
 {mis:'Tanaka sudah minum obat, tapi belum sembuh.',a:'{田中|たなか}さんは{薬|くすり}を',b:'、{元気|げんき}になりません。',why:'Padahal … = bentuk biasa + のに.',
  base:{bg:'day2',ch:{M:[80,'ok'],T:[270,'sad']},it:{med:'T'}},op:[
  {t:'{飲|の}んだのに',ch:{M:[80,'huh'],T:[270,'cry']}},
  {t:'{飲|の}んだから',ch:{M:[80,'huh'],T:[270,'sad']},it:{med:[180,284]},e:'Artinya Tanaka tidak sembuh gara-gara obat itu.'},
  {t:'{飲|の}んでのに',q:'M',e:'Sebelum のに pakai bentuk biasa, bukan bentuk て.'}]},
 {mis:'Kamu pergi ke sekolah, padahal hari Minggu.',a:'{日曜日|にちようび}',b:'、{学校|がっこう}へ{行|い}きます。',why:'Kata benda + な + のに.',
  base:{bg:'gakkou',ch:{M:[72,'ok']},it:{bag:'M'}},op:[
  {t:'なのに',ch:{M:[245,'cry']}},
  {t:'だから',ch:{M:[245,'joy']},e:'Artinya kamu pergi karena hari Minggu.'},
  {t:'のに',q:'M',e:'Setelah kata benda harus ada な: 日曜日なのに.'}]}
]},
{n:'第11話',g:'いただく・お～になる・尊敬語・お～する',key:'cb-n4-11',sc:[
 {mis:'Guru memberimu buku.',a:'{先生|せんせい}はわたしに{本|ほん}を',b:'。',why:'くれる → くださる untuk orang yang dihormati.',
  base:{bg:'kelas',ch:{M:[75,'ok'],B:[280,'ok']},it:{bookend:'B'}},op:[
  {t:'くださいました',ch:{M:[75,'joy'],B:[280,'joy']},it:{bookend:'M'}},
  {t:'さしあげました',q:'B',e:'さしあげる tidak dipakai kalau penerimanya わたし.'},
  {t:'いただきました',q:'B',e:'いただく merendahkan diri, jadi untuk わたし, bukan guru.'}]},
 {mis:'Guru mengajarimu kanji.',a:'わたしは{先生|せんせい}に{漢字|かんじ}を{教|おし}えて',b:'。',why:'～てもらう → ～ていただく.',
  base:{bg:'kelas',ch:{M:[75,'ok'],B:[285,'ok']},it:{}},op:[
  {t:'いただきました',ch:{M:[75,'joy'],B:[285,'joy']},it:{kanjiY:[180,100]}},
  {t:'さしあげました',ch:{M:[285,'joy'],B:[75,'huh']},it:{kanjiY:[180,100]},e:'Artinya kamu yang mengajari guru.'},
  {t:'くださいました',q:'B',e:'わたし tidak bisa jadi pelaku di くださる.'}]},
 {mis:'Kamu memberi guru bunga.',a:'わたしは{先生|せんせい}に{花|はな}を',b:'。',why:'あげる → さしあげる.',
  base:{bg:'kelas',ch:{M:[75,'ok'],B:[285,'ok']},it:{flower:'M'}},op:[
  {t:'さしあげました',ch:{M:[75,'joy'],B:[285,'joy']},it:{flower:'B'}},
  {t:'いただきました',via:[{it:{flower:'B'}}],ch:{M:[75,'joy'],B:[285,'huh']},it:{flower:'M'},e:'Artinya kamu yang menerima bunga dari guru.'},
  {t:'くださいました',q:'B',e:'わたし tidak bisa jadi pemberi di くださる.'}]},
 {mis:'Guru sudah pulang.',a:'{先生|せんせい}はもう',b:'。',why:'Perbuatan orang yang dihormati = お + ～ます tanpa ます + になる.',
  base:{bg:'kelas',ch:{M:[75,'ok'],B:[230,'ok']},it:{bag:'B'}},op:[
  {t:'お{帰|かえ}りになりました',ch:{B:[470,'joy']}},
  {t:'お{帰|かえ}りしました',q:'B',e:'お～する untuk perbuatan わたし, bukan guru.'},
  {t:'お{帰|かえ}ってになりました',q:'B',e:'Bentuknya salah: 帰ります → お帰りになる.'}]},
 {mis:'Kamu mempersilakan guru makan kue.',a:'「{先生|せんせい}、ケーキを',b:'ください。」',why:'食べる → めしあがる untuk orang yang dihormati.',
  base:{bg:'kelas',ch:{M:[75,'ok'],B:[285,'ok']},it:{cake:'M'}},op:[
  {t:'めしあがって',ch:{M:[75,'joy'],B:[285,'joy']},it:{cake:'B'}},
  {t:'いただいて',q:'B',e:'いただく merendahkan diri, jadi untuk わたし, bukan guru.'},
  {t:'お{食|た}べして',q:'B',e:'お～する untuk perbuatan わたし, bukan guru.'}]},
 {mis:'Kamu menawarkan membawa tas guru.',a:'「{先生|せんせい}、かばんを',b:'。」',why:'わたし melakukan untuk orang yang dihormati = お～する.',
  base:{bg:'kelas',ch:{M:[75,'ok'],B:[285,'ok']},it:{bag:'B'}},op:[
  {t:'お{持|も}ちします',ch:{M:[75,'joy'],B:[285,'joy']},it:{bag:'M'}},
  {t:'お{持|も}ちになりますか',ch:{M:[75,'joy'],B:[285,'huh']},e:'Artinya kamu bertanya apakah guru mau membawanya.'},
  {t:'お{持|も}ってします',q:'B',e:'Bentuknya salah: 持ちます → お持ちする.'}]}
]},
{n:'第12話',g:'ば・なら・とか～とか・し～し',key:'cb-n4-12',sc:[
 {mis:'Syaratnya bangun jam 7, supaya tidak terlambat.',a:'7{時|じ}に',b:'、{学校|がっこう}に{間|ま}に{合|あ}います。',why:'Syarat: 起きる → 起きれば.',
  base:{bg:'gakkou',ch:{M:[72,'ok']},it:{bag:'M'}},op:[
  {t:'{起|お}きれば',ch:{M:[230,'joy']}},
  {t:'{起|お}きなければ',bg:'snow',ch:{M:null},it:{bag:null,futon:[160,276]},e:'Artinya kamu tidak terlambat kalau tidak bangun.'},
  {t:'{起|お}きば',q:'M',e:'Gol 2: 起きる → 起きれば.'}]},
 {mis:'Kamu hanya mau beli kalau murah.',a:'',b:'、{買|か}います。',why:'Kata sifat い: 安い → 安ければ.',
  base:{bg:'mise',ch:{M:[85,'ok'],T:[290,'ok']},it:{counter:[250,262],murah:[205,204]}},op:[
  {t:'{安|やす}ければ',ch:{M:[85,'joy'],T:[290,'joy']},it:{murah:'M'}},
  {t:'{高|たか}ければ',ch:{M:[85,'cry'],T:[290,'joy']},it:{murah:null,mahal:'M'},e:'Artinya kamu beli kalau mahal.'},
  {t:'{安|やす}いければ',q:'T',e:'い dihilangkan dulu: 安い → 安ければ.'}]},
 {mis:'Tanaka mau ke toko. Kamu titip kopi.',a:'「{店|みせ}へ',b:'、コーヒーを{買|か}ってきてください。」',why:'Menanggapi rencana lawan bicara = bentuk biasa + なら.',
  base:{bg:'day',ch:{M:[80,'ok'],T:[290,'ok']},it:{}},op:[
  {t:'{行|い}くなら',via:[{ch:{T:[470,'ok']}}],ch:{M:[80,'joy'],T:[290,'joy']},it:{coffee:'T'}},
  {t:'{行|い}けば',q:'T',e:'Kata kerja kegiatan + ば tidak bisa diikuti ～てください.'},
  {t:'{行|い}くだなら',q:'T',e:'だ tidak dipakai sebelum なら.'}]},
 {mis:'Kamu suka kue, permen, dan sejenisnya.',a:'わたしは',b:'が{好|す}きです。',why:'Memberi contoh = N + とか、N + とか.',
  base:{bg:'day',ch:{M:[95,'ok']},it:{table:TB}},op:[
  {t:'ケーキとか、あめとか',ch:{M:[95,'joy']},it:{cake:[164,212],candy:[212,205]}},
  {t:'ケーキがとか、あめがとか',q:'M',e:'とか langsung setelah kata benda, tanpa が.'},
  {t:'ケーキにとか、あめにとか',q:'M',e:'好き tidak memakai に.'}]},
 {mis:'Ibu cantik, baik, dan kamu sayang padanya.',a:'{母|はは}は',b:'、{大好|だいす}きです。',why:'Menyebut beberapa alasan = ～し、～し. Kata sifat な + だし.',
  base:{bg:'day',ch:{M:[80,'ok'],H:[270,'ok']},it:{}},op:[
  {t:'きれいだし、やさしいし',ch:{M:[80,'joy'],H:[270,'joy']},it:{flower:'H'}},
  {t:'きれいじゃないし、やさしくないし',ch:{M:[80,'huh'],H:[270,'cry']},e:'Artinya ibu tidak cantik dan tidak baik.'},
  {t:'きれいし、やさしいし',q:'H',e:'きれい adalah kata sifat な: きれいだし.'}]},
 {mis:'Kamu bertanya sebaiknya lewat mana ke stasiun.',a:'「{駅|えき}までどう',b:'いいですか。」',why:'Sebaiknya bagaimana = kata tanya + ～ば + いいですか.',
  base:{bg:'eki',ch:{M:[72,'ok'],T:[190,'ok']},it:{}},op:[
  {t:'{行|い}けば',ch:{M:[285,'joy'],T:[190,'joy']}},
  {t:'{行|い}くば',q:'T',e:'Bentuknya salah: 行く → 行けば.'},
  {t:'{行|い}きば',q:'T',e:'Gol 1: huruf u → e: 行く → 行けば.'}]}
]},
{n:'第27話',g:'なさい・ように言う・使役・使役受身',key:'tanjoubi2',sc:[
 {mis:'Kuemu dimakan anjing. Kamu kesal.',a:'わたしは{犬|いぬ}にケーキを',b:'。',why:'Kena perbuatan pihak lain = pasif ～られる. Pelakunya pakai に.',
  base:{bg:'day',ch:{M:[66,'ok'],H:[180,'ok'],D:[294,'ok']},it:{cake:'M'}},op:[
  {t:'{食|た}べられました',ch:{M:[66,'sad']},it:{cake:'D'}},
  {t:'{食|た}べさせました',ch:{M:[66,'joy']},it:{cake:'D'},e:'Artinya kamu sengaja menyuruh anjing makan kue.'},
  {t:'{食|た}べました',q:'D',e:'Pelakunya jadi わたし, jadi 犬に tidak bisa dipakai.'}]},
 {mis:'Ibu menyuruhmu membersihkan kamar.',a:'{母|はは}はわたしに{部屋|へや}を',b:'。',why:'Menyuruh = kausatif ～させる. Yang disuruh pakai に.',
  base:{bg:'day',ch:{M:[66,'ok'],H:[180,'ok'],D:[294,'ok']},it:{broom:'H'}},op:[
  {t:'{掃除|そうじ}させました',ch:{H:[180,'joy']},it:{broom:'M'}},
  {t:'{掃除|そうじ}しました',q:'H',e:'Pelakunya jadi 母, jadi わたしに tidak bisa dipakai.'}]},
 {mis:'Ibu menyuruhmu tidur.',a:'{母|はは}「{早|はや}く',b:'！」',why:'Perintah orang tua = ～ます tanpa ます + なさい.',
  base:{bg:'snow',ch:{M:[90,'ok'],H:[280,'ok']},it:{}},op:[
  {t:'{寝|ね}なさい',ch:{M:null,H:[280,'joy']},it:{futon:[100,276]}},
  {t:'{寝|ね}ないで',ch:{M:[90,'cry']},it:{coffee:'M'},e:'Artinya ibu melarangmu tidur.'},
  {t:'{寝|ね}るなさい',q:'M',e:'Bentuknya salah: 寝ます → 寝なさい.'}]},
 {mis:'Kamu menyuruh anjing duduk.',a:'わたしは{犬|いぬ}を',b:'。',why:'Menyuruh duduk = 座らせる. Yang disuruh pakai を.',
  base:{bg:'day',ch:{M:[66,'ok'],H:[180,'ok'],D:[294,'ok']},it:{}},op:[
  {t:'{座|すわ}らせました',ch:{M:[66,'joy'],H:[180,'joy'],D:[294,'sit']}},
  {t:'{座|すわ}りました',q:'D',e:'座る tidak punya objek, jadi 犬を tidak bisa dipakai.'}]},
 {mis:'Ibu menyuruhmu minum obat.',a:'{母|はは}はわたしに{薬|くすり}を',b:'{言|い}いました。',why:'Menyuruh lewat perkataan = bentuk kamus + ように言う.',
  base:{bg:'day',ch:{M:[75,'sad'],H:[285,'ok']},it:{med:'H'}},op:[
  {t:'{飲|の}むように',ch:{M:[75,'cry'],H:[285,'joy']},it:{med:'M'}},
  {t:'{飲|の}まないように',ch:{M:[75,'huh'],H:[285,'huh']},e:'Artinya ibu menyuruhmu jangan minum obat.'},
  {t:'{飲|の}んでように',q:'H',e:'Bentuknya salah: 飲む + ように.'}]},
 {mis:'Ibu memaksamu minum jus sayur.',a:'わたしは{母|はは}に{野菜|やさい}ジュースを',b:'。',why:'Dipaksa = kausatif pasif: 飲ませられる → 飲まされる.',
  base:{bg:'day',ch:{M:[66,'ok'],H:[180,'ok'],D:[294,'ok']},it:{juice:'H'}},op:[
  {t:'{飲|の}まされました',ch:{M:[66,'cry'],H:[180,'joy']},it:{juice:'M'}},
  {t:'{飲|の}ませました',via:[{it:{juice:'M'}}],ch:{M:[66,'joy'],H:[180,'cry']},it:{juice:'H'},e:'Artinya kamu yang menyuruh ibu minum.'},
  {t:'{飲|の}まれました',via:[{it:{juice:'M'}}],ch:{M:[66,'sad'],H:[180,'joy']},it:{juice:'H'},e:'Artinya jusmu diminum ibu.'}]}
]}
];
let N4B;
// N4 第13話–第32話 + tambahan. Format ringkas: [misi, awal, akhir, alasan, keadaan, [benar, perubahan], [salah, arti, perubahan] ...]
N4B={
'第13話|と・たら・たほうがいい':[
['Tombol ditekan, lampu pasti menyala.','ボタンを','、{電気|でんき}がつきます。','Hasil yang pasti = bentuk kamus + と.','#day2 M95 lampC btn',['{押|お}すと','Mj -lampC lampO'],['{押|お}さないと','Artinya lampu menyala kalau tidak ditekan.','Mh'],['{押|お}しと','Bentuknya salah: 押す + と.','?M']],
['Kamu minta ditelepon setelah Tanaka sampai di stasiun.','「{駅|えき}に','、{電話|でんわ}してください。」','たら boleh diikuti permintaan.','#eki M72 T160',['{着|つ}いたら','T285j Mj hp@T'],['{着|つ}くと','と tidak bisa diikuti permintaan.','?T'],['{着|つ}きたら','Bentuknya salah: 着いた + ら.','?T']],
['Kamu ingin beli kalau murah.','','、{買|か}いたいです。','Kata sifat い: 安かった + ら.','#mise M85 T290 counter murah@205,204',['{安|やす}かったら','Mj Tj murah@M'],['{安|やす}いと','と tidak bisa diikuti keinginan.','?T'],['{安|やす}いたら','Bentuknya salah: 安い → 安かったら.','?T']],
['Tanaka sakit. Kamu menyarankan dia tidur.','「もう','ですよ。」','Saran = ～た + ほうがいい.','#day2 M75 T285s',['{寝|ね}たほうがいい','Mj -T futon@270,276'],['{寝|ね}ないほうがいい','Artinya kamu menyarankan jangan tidur.','Tc'],['{寝|ね}てほうがいい','Bentuknya salah: 寝た + ほうがいい.','?T']],
['Sudah malam. Kamu menyarankan jangan minum kopi.','「コーヒーは','ですよ。」','Saran jangan = ～ない + ほうがいい.','#snow M75 T285 coffee@T',['{飲|の}まないほうがいい','Mj Ts -coffee'],['{飲|の}んだほうがいい','Artinya kamu menyarankan minum kopi.','Tj'],['{飲|の}まなかったほうがいい','Sebelum ほうがいい tidak pakai なかった.','?T']],
['Begitu keluar, ternyata sedang hujan.','{外|そと}に','、{雨|あめ}が{降|ふ}っていました。','Menemukan sesuatu setelah … = bentuk kamus + と, ～た.','#gakkou M72',['{出|で}ると','M150c rain@150,20'],['{出|で}たと','Sebelum と pakai bentuk kamus, bukan bentuk た.','?M'],['{出|で}れば','ば tidak dipakai untuk kejadian yang sudah terjadi sekali.','?M']]],
'第14話|ように・はずだ・はずがない・かもしれない':[
['Kamu berangkat pagi supaya tidak terlambat.','','、{早|はや}く{家|いえ}を{出|で}ます。','Supaya tidak = ～ない + ように.','#gakkou M72 bag@M',['{遅|おく}れないように','M235j'],['{遅|おく}れるように','Artinya supaya terlambat.','M72h'],['{遅|おく}れなくように','Bentuknya salah: 遅れない + ように.','?M']],
['Kamu menulis besar supaya terlihat.','よく','、{大|おお}きく{書|か}きます。','Tujuan dengan kata kerja bukan kehendak = ～ように.','#kelas M75 B285',['{見|み}えるように','Mj Bj c:字@180,96'],['{見|み}えないように','Artinya supaya tidak terlihat.','Bh kecil@180,96'],['{見|み}えてように','Bentuknya salah: 見える + ように.','?B']],
['Tanaka sudah janji. Kamu yakin dia datang.','{田中|たなか}さんは','。','Yakin = bentuk biasa + はずです.','#day M90 T480 th:hati@235,96',['{来|く}るはずです','Mj T260j -th:hati'],['{来|く}るはずがありません','Artinya mustahil Tanaka datang.','Ms -th:hati'],['{来|き}てはずです','Sebelum はず pakai bentuk biasa.','?M']],
['Kamu yakin Tanaka sehat.','{田中|たなか}さんは','です。','Kata sifat な + な + はず.','#day2 M90 th:med@235,96',['{元気|げんき}なはず','Mj -th:med th:hati@235,96'],['{元気|げんき}だはず','だ harus jadi な.','?M'],['{元気|げんき}はず','Kurang な: 元気なはず.','?M']],
['Hadiah ini mewah. Mustahil murah.','このプレゼントは','。','Mustahil = bentuk biasa + はずがありません.','#mise M85 T290 counter hako@205,204',['{安|やす}いはずがありません','Mc Tj -hako mahal@205,204'],['{安|やす}いはずです','Artinya kamu yakin harganya murah.','Mj Tj -hako murah@205,204'],['{安|やす}くはずがありません','Bentuknya salah: 安い + はず.','?T']],
['Mungkin Tanaka sakit.','{田中|たなか}さんは','。','Mungkin = kata benda tanpa だ + かもしれません.','#day M75 T285',['{病気|びょうき}かもしれません','Mh Ts med@T'],['{病気|びょうき}じゃないかもしれません','Artinya mungkin Tanaka tidak sakit.','Mj Tj'],['{病気|びょうき}だかもしれません','だ dihilangkan sebelum かもしれません.','?T']]],
'第15話|そう・疑問詞か／でも・ようにする':[
['Langit gelap. Kelihatannya akan hujan.','{雨|あめ}が','。','Kelihatannya akan = ～ます tanpa ます + そうです.','#park M110 kumo@180,40',['{降|ふ}りそうです','Mh umb@110,96'],['{降|ふ}っています','Artinya sekarang sudah hujan.','Mc -kumo rain@140,30'],['{降|ふ}りにそうです','Untuk "kelihatannya": 降ります → 降りそう.','?M']],
['Kamu melihat kue. Kelihatannya enak.','このケーキは','です。','Kata sifat い tanpa い + そう.','#day M80 T290 tb cake@tb',['おいしそう','Mj Tj'],['おいしくなさそう','Artinya kelihatannya tidak enak.','Ms Tc'],['おいしくそう','Bentuknya salah: おいしい → おいしそう.','?T']],
['Ada seseorang di kamar.','{部屋|へや}に','。','Seseorang = だれか.','#day M75',['だれかいます','Mh T285j'],['だれもいません','Artinya tidak ada siapa-siapa.','Ms'],['だれがいます','だれが itu pertanyaan: harus ada か di akhir.','?M']],
['Kamu boleh makan apa saja.','ここにあるものは','{食|た}べてもいいです。','Apa saja boleh = 何でも.','#day M75 H290 tb cake@164,212 candy@212,205',['{何|なん}でも','Mj Hj cake@M candy@96,205'],['{何|なに}も','何も harus diikuti bentuk negatif.','?H'],['{何|なに}が','何が hanya untuk bertanya.','?H']],
['Kamu berusaha tidak makan yang manis.','{甘|あま}いものを','。','Berusaha tidak = ～ない + ようにしています.','#day M80 T290j cake@T',['{食|た}べないようにしています','Ms'],['{食|た}べるようにしています','Artinya kamu berusaha makan yang manis.','Mj cake@M'],['{食|た}べなくようにしています','Bentuknya salah: 食べない + ように.','?T']],
['Tanaka boleh datang kapan saja.','「','{遊|あそ}びに{来|き}てください。」','Kapan saja = いつでも.','#day M75 T480',['いつでも','Mj T250j'],['いつか','Artinya suatu hari nanti, belum tentu kapan.','Mh'],['いつが','いつが hanya untuk bertanya.','?M']]],
'第16話|可能形・ことができる・んです・んですが':[
['Kamu bisa berbahasa Jepang.','わたしは{日本語|にほんご}が','。','Gol 1: 話す → 話せる.','#kelas M75 B285',['{話|はな}せます','Mj Bj b:こんにちは@165,70'],['{話|はな}せません','Artinya kamu tidak bisa.','Mc Bs'],['{話|はな}せれます','Bentuknya salah: cukup 話せます.','?B']],
['Kamu bisa naik sepeda.','わたしは{自転車|じてんしゃ}に','。','Bisa = bentuk kamus + ことができます.','#park M80 bikef',['{乗|の}ることができます','M190j -bikef bike@190,272'],['{乗|の}ることができません','Artinya kamu tidak bisa.','Mc'],['{乗|の}れることができます','Dobel: 乗れる sudah berarti bisa.','?M']],
['Kuncinya hilang, jadi kamu tidak bisa masuk rumah.','{家|いえ}に','。','Tidak bisa = bentuk potensial negatif: 入れません.','#eki M150 th:kagi@240,60',['{入|はい}れません','Mc'],['{入|はい}りません','Artinya kamu memang tidak mau masuk.','M200j -th:kagi'],['{入|はい}るできません','Bentuknya salah: 入れません atau 入ることができません.','?M']],
['Kamu menjelaskan: kepalamu sakit.','「{頭|あたま}が','。」','Menjelaskan alasan = bentuk biasa + んです.','#day M90 H280',['{痛|いた}いんです','Mc Hs med@H'],['{痛|いた}くないんです','Artinya kepalamu tidak sakit.','Mj Hj'],['{痛|いた}いだんです','だ tidak dipakai setelah kata sifat い.','?H']],
['Kamu menjelaskan: kamu suka sekali kue.','「わたしはケーキが','。」','Kata sifat な + な + んです.','#day M80 H290 cake@H',['{好|す}きなんです','Mj Hj cake@M'],['{好|す}きだんです','だ harus jadi な.','?H'],['{好|す}きんです','Kurang な: 好きなんです.','?H']],
['Kamu mau ke stasiun dan bertanya jalan.','「{駅|えき}に','、どう{行|い}けばいいですか。」','Pembuka sebelum bertanya = んですが.','#park M80 T270',['{行|い}きたいんですが','Mj Tj b:あっち@200,70'],['{行|い}きたくないんですが','Artinya kamu tidak mau ke stasiun.','Ms Th'],['{行|い}きたいだんですが','だ tidak dipakai setelah たい.','?T']]],
'第17話|なければならない・なくてもいい・てはいけない・の？':[
['Kamu sakit. Kamu wajib minum obat.','{薬|くすり}を','。','Wajib = ～なければなりません.','#day M80s H290 med@H',['{飲|の}まなければなりません','Mc Hj med@M'],['{飲|の}まなくてもいいです','Artinya tidak perlu minum obat.','Mj -med'],['{飲|の}まないければなりません','Bentuknya salah: 飲まない → 飲まなければ.','?H']],
['Besok libur. Kamu tidak perlu ke sekolah.','あした{学校|がっこう}へ','。','Tidak perlu = ～なくてもいいです.','#gakkou M72 bag@M',['{行|い}かなくてもいいです','Mj bag@118,282'],['{行|い}かなければなりません','Artinya kamu wajib ke sekolah.','M245c'],['{行|い}かないてもいいです','Bentuknya salah: 行かない → 行かなくて + も.','?M']],
['Di kelas dilarang makan.','ここで','。','Dilarang = ～て + はいけません.','#kelas M75 B285 pan@M',['{食|た}べてはいけません','Ms Bo pan@B'],['{食|た}べなくてはいけません','Artinya kamu WAJIB makan.','Mj Bj pan@75,150'],['{食|た}べるはいけません','Bentuknya salah: 食べて + は.','?B']],
['Sudah malam. Kamu harus pulang.','もう{家|いえ}に','。','Harus = ～なくてはいけません.','#snow M80 T290 bag@80,282',['{帰|かえ}らなくてはいけません','M-60 bag@-60,282 Ts'],['{帰|かえ}ってはいけません','Artinya kamu DILARANG pulang.','Mc Tj'],['{帰|かえ}らないくてはいけません','Bentuknya salah: 帰らない → 帰らなくて.','?T']],
['Kamu bertanya dengan akrab: besok libur?','「あした、{休|やす}み','」','Kata benda + な + の？','#day M80 T285',['なの？','Mj Tj'],['だの？','だ harus jadi な.','?T'],['のの？','Kata benda + な, bukan の.','?T']],
['Di taman ini anjing dilarang masuk.','{公園|こうえん}に{犬|いぬ}が','。','Dilarang = ～て + はいけません.','#park M80 D480',['{入|はい}ってはいけません','Ms x:dog@230,190'],['{入|はい}ってもいいです','Artinya anjing boleh masuk.','Mj D240_'],['{入|はい}りてはいけません','Bentuknya salah: 入ります → 入って.','?M']]],
'第18話|そうだ・ようだ・に行く':[
['Kata berita, besok hujan.','ニュースで{聞|き}きました。あした{雨|あめ}が','。','Katanya = bentuk biasa + そうです.','#snow M90 tv',['{降|ふ}るそうです','Mh -tv tvrain'],['{降|ふ}りそうです','Artinya kelihatannya, dari melihat langit, bukan dari berita.','Mo -tv tvoff th:kumo@200,70'],['{降|ふ}るだそうです','だ tidak dipakai setelah kata kerja.','?M']],
['Kata Tanaka, kue ini enak.','{田中|たなか}さんから{聞|き}きました。このケーキは','。','Katanya = おいしい + そうです.','#day M80 T290 tb cake@tb',['おいしいそうです','Mj Tj b:おいしい@220,60'],['おいしそうです','Artinya kelihatannya enak, dari melihat sendiri.','Mj th:cake@170,80'],['おいしいだそうです','だ tidak dipakai setelah kata sifat い.','?T']],
['Kata guru, besok libur.','{先生|せんせい}から{聞|き}きました。あしたは','。','Kata benda + だ + そうです.','#kelas M75 B285',['{休|やす}みだそうです','Mj Bj'],['{休|やす}みそうです','Kurang だ: 休みだそうです.','?B'],['{休|やす}みなそうです','な harus jadi だ.','?B']],
['Adikmu cantik seperti boneka.','{妹|いもうと}は{人形|にんぎょう}','です。','Seperti = kata benda + の + よう.','#day M80 S260',['のよう','Mj Sj flower@S'],['よう','Kurang の: 人形のよう.','?S'],['だよう','だ harus jadi の.','?S']],
['Kamu pergi ke toko untuk membeli kue.','ケーキを','。','Pergi untuk = ～ます tanpa ます + に行きます.','#mise M20 T290 counter cake@205,204',['{買|か}いに{行|い}きます','M95j Tj cake@M'],['{食|た}べに{行|い}きます','Artinya pergi untuk makan kue di sana.','M95j -cake dish@205,218'],['{買|か}うに{行|い}きます','Bentuknya salah: 買います → 買いに.','?T']],
['Tasmu ketinggalan. Kamu pulang untuk mengambilnya.','かばんを','。','Pulang untuk = ～ます tanpa ます + に帰ります.','#gakkou M230 bag@72,284',['{取|と}りに{帰|かえ}りました','M72j bag@M'],['{取|と}って{帰|かえ}りました','Artinya ambil tas dulu di sini, baru pulang.','bag@M | M72h'],['{取|と}るに{帰|かえ}りました','Bentuknya salah: 取ります → 取りに.','?M']]],
'第19話|て（理由）・てしまう・ずに・Nを通る':[
['Orangnya banyak, jadi kamu tidak bisa melihat.','{人|ひと}が','、{見|み}えません。','Alasan: 多い → 多くて.','#park S70 T170 H260 B340',['{多|おお}くて','Sc'],['{少|すく}なくて','Artinya tidak terlihat karena orangnya sedikit.','Sh -T -H -B'],['{多|おお}いて','Bentuknya salah: 多い → 多くて.','?S']],
['Kamu tidak sengaja memecahkan piring.','さらを','。','Tidak sengaja / menyesal = ～て + しまう.','#day M90 H290 dish@M',['{割|わ}ってしまいました','Mc Hh -dish pecah@120,288'],['{割|わ}っておきました','Artinya kamu sengaja memecahkannya untuk persiapan.','Mj Hc -dish pecah@120,288'],['{割|わ}るしまいました','Bentuknya salah: 割って + しまう.','?H']],
['Kuenya kamu habiskan semua.','ケーキを{全部|ぜんぶ}','。','Habis semua = ～て + しまう.','#day M80 S290 tb cake@tb',['{食|た}べてしまいました','cake@M | Mj Sc -cake dish@180,226'],['{食|た}べないでおきました','Artinya kuenya sengaja kamu sisakan.','Mo Sj'],['{食|た}べたしまいました','Bentuknya salah: 食べて + しまう.','?S']],
['Kamu ke sekolah tanpa sarapan.','{朝|あさ}ごはんを','{学校|がっこう}へ{行|い}きました。','Tanpa … = ～ない tanpa ない + ずに.','#gakkou M72 rice@120,280',['{食|た}べずに','M235c'],['{食|た}べてから','Artinya sarapan dulu, baru pergi.','rice@M | M235j -rice bowl@120,284'],['{食|た}べないずに','ない harus dibuang: 食べずに.','?M']],
['Kamu tidur tanpa belajar.','{勉強|べんきょう}','{寝|ね}ました。','Pengecualian: する → せずに.','#snow M90 tb bookend@180,222',['せずに','-M futon@95,276'],['してから','Artinya belajar dulu, baru tidur.','-bookend book@M | -M -book bookend@180,222 futon@95,276'],['しずに','する jadi せずに, bukan しずに.','?M']],
['Kamu jalan-jalan menyusuri taman.','{公園|こうえん}','{散歩|さんぽ}します。','Tempat yang dilewati pakai を.','#park M50 D110',['を','M210j D290'],['が','公園 bukan pelakunya.','?M'],['へ','へ untuk arah tujuan (行く), bukan tempat yang dilewati.','?M']]],
'第20話|謙譲語・ございます・お～ください':[
['Kamu memperkenalkan nama kepada guru.','「はじめまして。わたしはアリと','。」','言う → 申す untuk わたし.','#kelas M75 B285',['{申|もう}します','Mj Bj'],['おっしゃいます','おっしゃる untuk orang yang dihormati, bukan わたし.','?B'],['いらっしゃいます','いらっしゃる untuk orang yang dihormati, bukan わたし.','?B']],
['Kamu akan datang ke rumah guru.','「わたしは、あした{先生|せんせい}のお{宅|たく}に','。」','訪ねる → うかがう untuk わたし.','#kelas M75 B285',['うかがいます','Mj Bj th:flower@180,70'],['いらっしゃいます','いらっしゃる untuk orang yang dihormati, bukan わたし.','?B'],['おうかがいになります','お～になる untuk perbuatan guru, bukan わたし.','?B']],
['Kamu melihat foto guru.','わたしは{先生|せんせい}のお{写真|しゃしん}を','。','見る → 拝見する untuk わたし.','#kelas M75 B285 pic@B',['{拝見|はいけん}しました','Mj Bj pic@M'],['ごらんになりました','ごらんになる untuk orang yang dihormati, bukan わたし.','?B'],['お{拝見|はいけん}になりました','お～になる untuk perbuatan guru, bukan わたし.','?B']],
['Pegawai toko: toiletnya ada di lantai 2.','「トイレは2{階|かい}に','。」','Ada (sopan) = ～に + ございます.','#mise M85 T290 counter',['ございます','Mj Tj b:2階@205,70'],['でございます','でございます artinya "adalah", bukan "ada".','?M'],['いらっしゃいます','いらっしゃる untuk orang, bukan toilet.','?M']],
['Pegawai toko: ini ukuran L.','「こちらがLサイズ','。」','Adalah (sopan) = でございます.','#mise M85 T290 counter baju@205,200',['でございます','Mj Tj baju@M'],['ございます','ございます artinya "ada". Kurang で.','?M'],['でいらっしゃいます','でいらっしゃる untuk orang, bukan benda.','?M']],
['Kamu mempersilakan guru duduk.','「どうぞ、','。」','Mempersilakan = お + ～ます tanpa ます + ください.','#kelas M75 B290 isu@200,278',['お{座|すわ}りください','Mj B200j_'],['お{座|すわ}ってください','Bentuknya salah: お + 座り + ください.','?B'],['お{座|すわ}りしてください','お～する untuk perbuatan わたし, bukan guru.','?B']]],
'第21話|ことにする・つもりだ・ようだ・Nでも':[
['Kamu memutuskan sendiri: tidak pergi.','{自分|じぶん}で{決|き}めました。{学校|がっこう}へ{行|い}かない','。','Keputusan sendiri = ことにする.','#gakkou M72 bag@M',['ことにしました','Mj bag@118,282'],['ことになりました','Artinya diputuskan orang lain, bukan sendiri.','Ms'],['ことしました','Kurang に: ことに + しました.','?M']],
['Kamu berniat belajar malam ini.','{今晩|こんばん}、{勉強|べんきょう}','。','Berniat = bentuk kamus + つもりです.','#snow M90 tb bookend@180,222',['するつもりです','Mj -bookend book@M'],['するつもりはありません','Artinya kamu tidak berniat belajar.','-M futon@95,276'],['しますつもりです','Sebelum つもり pakai bentuk kamus.','?M']],
['Kamu sama sekali tidak berniat membeli.','「このプレゼントを{買|か}う','。」','Tidak berniat = つもりはありません.','#mise M85 T290 counter mahal@205,204',['つもりはありません','Mj Tc'],['つもりです','Artinya kamu berniat membelinya.','Mj Tj mahal@M'],['つもりくないです','つもり kata benda, bukan kata sifat い.','?T']],
['Lampu rumahnya mati. Sepertinya Tanaka tidak ada.','{田中|たなか}さんは{留守|るす}','。','Kata benda + の + ようです.','#eki M150',['のようです','Mh'],['じゃないようです','Artinya sepertinya Tanaka ada di rumah.','Mj T60j'],['だようです','だ harus jadi の.','?M']],
['Sepertinya Tanaka suka bunga.','{田中|たなか}さんは{花|はな}が{好|す}き','。','Kata sifat な + な + ようです.','#day M75 T285 flower@M',['なようです','Mj Tj flower@T'],['ではないようです','Artinya sepertinya Tanaka tidak suka bunga.','Ms Tc'],['だようです','だ harus jadi な.','?T']],
['Kamu menawarkan minum teh atau semacamnya.','「お{茶|ちゃ}','{飲|の}みませんか。」','Menawarkan contoh = kata benda + でも.','#day M75 T285',['でも','Mj Tj tea@T'],['ても','ても menempel ke kata kerja, bukan kata benda.','?T'],['にも','に tidak dipakai untuk objek 飲む.','?T']]],
'第22話|まえに・あとで・の':[
['Kamu cuci tangan dulu, lalu makan.','ごはんを','、{手|て}を{洗|あら}います。','Sebelum = bentuk kamus + まえに.','#day M70 H295 sink@180,252 rice@H',['{食|た}べるまえに','M125o water@180,196 | M70j Hj -water rice@M'],['{食|た}べたあとで','Artinya makan dulu, baru cuci tangan.','rice@M | M125h Hh -rice water@180,196'],['{食|た}べたまえに','Sebelum まえに selalu bentuk kamus.','?H']],
['Kamu makan dulu, lalu menonton TV.','ごはんを','、テレビを{見|み}ます。','Setelah = bentuk た + あとで.','#snow M90 tb rice@tb tvoff',['{食|た}べたあとで','rice@M | Mj -rice bowl@tb -tvoff tv'],['{食|た}べるまえに','Artinya nonton dulu, baru makan.','-tvoff tv | rice@M -tv tvoff'],['{食|た}べるあとで','Sebelum あとで selalu bentuk た.','?M']],
['Obat ini diminum sebelum makan.','{食事|しょくじ}','{薬|くすり}を{飲|の}みます。','Kata benda + の + まえに.','#day T90 tb rice@160,218 med@202,214',['のまえに','med@T | Tj -med rice@T'],['のあとで','Artinya makan dulu, baru minum obat.','rice@T | Th -rice bowl@160,218 med@T'],['まえに','Kurang の: 食事のまえに.','?T']],
['Ibu pandai memasak.','{母|はは}は{料理|りょうり}を','{上手|じょうず}です。','Kata kerja jadi kata benda = bentuk kamus + の.','#day M75 H290 tb nabe@180,212',['{作|つく}るのが','Mj Hj rice@M'],['{作|つく}るが','Kurang の: 作る + の + が.','?H'],['{作|つく}りのが','Bentuknya salah: 作る + の.','?H']],
['Kamu lupa membawa payung.','かさを','{忘|わす}れました。','Lupa melakukan = bentuk kamus + のを忘れる.','#eki M180',['{持|も}ってくるのを','Mc rain@180,20'],['{持|も}ってきたのを','Artinya payung sudah kamu bawa, tapi kamu lupa itu.','Mh rain@180,20 umb@180,96'],['{持|も}ってくるを','Kurang の: 持ってくる + の + を.','?M']],
['Kamu suka tidur.','わたしは','{好|す}きです。','Kata kerja + の + が好き.','#snow M90',['{寝|ね}るのが','-M futon@120,276'],['{寝|ね}ないのが','Artinya kamu suka tidak tidur.','Mj coffee@M'],['{寝|ね}るが','Kurang の: 寝る + の + が.','?M']]],
'第23話|どちら・より～のほうが・ため(に)':[
['Kamu bertanya mana yang lebih disukai.','「ケーキとあめと、','{好|す}きですか。」','Memilih dari dua = どちらが.','#day M75 S285 tb cake@M candy@180,205',['どちらが','Mj Sj candy@S'],['どちらを','好き memakai が, bukan を.','?S'],['どこが','どこ untuk tempat.','?S']],
['Kamu lebih suka kopi daripada teh.','お{茶|ちゃ}','{好|す}きです。','Yang kalah + より, yang menang + のほうが.','#day M80 tb tea@160,214 coffee@206,214',['よりコーヒーのほうが','Mj coffee@M'],['のほうがコーヒーより','Terbalik: artinya lebih suka teh.','Mj tea@M'],['よりコーヒーほうが','Kurang の: コーヒーのほうが.','?M']],
['Tanaka lebih tinggi daripada adikmu.','{田中|たなか}さんは{妹|いもうと}','{背|せ}が{高|たか}いです。','Pembanding (yang kalah) + より.','#park T120 S240',['より','Tj So'],['のほうが','Artinya adikmu yang lebih tinggi.','?T'],['ほど','ほど harus diikuti bentuk negatif.','?T']],
['Kamu tidak suka dua-duanya.','コーヒーとお{茶|ちゃ}と、','。','Dua-duanya tidak = どちらも + negatif.','#day M75 T290 tb tea@tb coffee@T',['どちらも{好|す}きじゃありません','Ms Ts'],['どちらも{好|す}きです','Artinya kamu suka dua-duanya.','Mj Tj coffee@M'],['どちらが{好|す}きじゃありません','どちらが itu pertanyaan. Pakai どちらも.','?T']],
['Kamu bekerja demi membeli sepeda.','{自転車|じてんしゃ}を','、{働|はたら}きます。','Tujuan = bentuk kamus + ために.','#office M120 desk@120,262 th:bike@250,150',['{買|か}うために','Mj'],['{買|か}ったから','Artinya kamu bekerja karena sudah membeli sepeda.','Mc -th:bike bike@270,272'],['{買|か}いために','Bentuknya salah: 買う + ために.','?M']],
['Karena hujan, kamu tidak pergi.','{雨|あめ}','、{出|で}かけません。','Sebab: kata benda + の + ために.','#eki M72 rain@200,20',['のために','Ms'],['ために','Kurang の: 雨のために.','?M'],['だために','だ harus jadi の.','?M']]],
'第24話|意向形・だろう・と言う・ようとする':[
['Kamu mengajak Tanaka: ayo pergi!','「いっしょに{公園|こうえん}へ','！」','Gol 1: 行く → 行こう.','#eki M80 T170',['{行|い}こう','M230j T310j'],['{行|い}きよう','Gol 1: 行く → 行こう, bukan 行きよう.','?T'],['{行|い}くよう','Bentuknya salah: 行く → 行こう.','?T']],
['Kamu mengajak Tanaka: ayo makan kue!','「ケーキを','！」','Gol 2: 食べる → 食べよう.','#day M80 T290 tb cake@tb',['{食|た}べよう','Mj Tj cake@M'],['{食|た}べおう','Gol 2: 食べ + よう.','?T'],['{食|た}べろう','Gol 2: 食べ + よう.','?T']],
['Kamu memperkirakan besok hujan.','あしたは{雨|あめ}','と{思|おも}います。','Kata benda tanpa だ + だろう.','#day2 M95 think@235,96',['だろう','Mh -think th:kumo@235,96'],['だだろう','だ harus dihilangkan.','?M'],['なだろう','な tidak dipakai sebelum だろう.','?M']],
['Tanaka bilang dia suka.','{田中|たなか}さんは「{好|す}きです」','{言|い}いました。','Isi perkataan + と + 言う.','#park M80 T270 flower@T',['と','Mj Tj flower@M b:好きです@180,60'],['を','Isi perkataan memakai と.','?M'],['が','Isi perkataan memakai と.','?M']],
['Kamu hendak makan kue, lalu diambil anjing.','ケーキを','、{犬|いぬ}が{取|と}りました。','Hendak … = bentuk 意向 + とする.','#day M80 D290 cake@M',['{食|た}べようとしたとき','Mc cake@D'],['{食|た}べるとしたとき','Bentuknya salah: 食べよう + とする.','?M'],['{食|た}べたいとしたとき','Bukan たい, tapi 食べよう + とする.','?M']],
['Kamu hendak membayar, ternyata dompetnya tidak ada.','お{金|かね}を','、さいふがありませんでした。','Hendak … ternyata = 意向形 + としたら.','#mise M85 T290 counter murah@205,204',['{払|はら}おうとしたら','Mc Th'],['{払|はら}ったら','Artinya dompet hilang setelah membayar.','Mc Tj murah@M'],['{払|はら}いたいとしたら','Bukan たい, tapi 払おう + とする.','?T']]],
'第25話|受身・ので・になる':[
['Kamu dikejar anjing.','','{追|お}いかけられました。','Yang dikejar = は, yang mengejar = に.','#park M80 D290',['わたしは{犬|いぬ}に','M52c D170'],['{犬|いぬ}はわたしに','Artinya anjing yang dikejar kamu.','M170j D62'],['わたしは{犬|いぬ}を','Pelaku di kalimat pasif pakai に.','?M']],
['Kakimu diinjak Tanaka.','わたしは{田中|たなか}さんに','ふまれました。','Milikku pakai を: 足を + pasif.','#eki M130 T250',['{足|あし}を','Mc T190h'],['{足|あし}が','Milik ditandai を, bukan が.','?T'],['わたしの{足|あし}が','わたしは + 足を, bukan わたしの足が.','?T']],
['Suratmu dibaca ibu. Kamu malu.','わたしは{母|はは}に{手紙|てがみ}を','。','Gol 1: 読む → 読まれる.','#day M75 H285 surat@M',['{読|よ}まれました','Mc Hj surat@H'],['{読|よ}んであげました','Artinya kamu yang membacakannya untuk ibu.','Mj Hj'],['{読|よ}まられました','Gol 1: 読まれる, bukan 読まられる.','?H']],
['Karena hujan, kamu di rumah.','{雨|あめ}','、{家|いえ}にいます。','Kata benda + な + ので.','#ame M90',['なので','Mj tea@M'],['だので','だ harus jadi な.','?M'],['ので','Kurang な: 雨なので.','?M']],
['Cuacanya jadi dingin.','{最近|さいきん}、','なりました。','Kata sifat い: 寒い → 寒く + なる.','#yuki M130',['{寒|さむ}く','Mc'],['{寒|さむ}くなく','Artinya jadi tidak dingin lagi.','#park Mj'],['{寒|さむ}いに','Kata sifat い pakai く, bukan に.','?M']],
['Tanaka sudah jadi sehat.','{田中|たなか}さんは{元気|げんき}','なりました。','Kata sifat な + に + なる.','#day M75 T285s med@T',['に','Mj Tj -med'],['く','元気 kata sifat な, pakai に.','?T'],['で','なる memakai に.','?T']]],
'第26話|にする／くする・ところ・ものの受身':[
['Kamu membersihkan kamar.','わたしは{部屋|へや}を{掃除|そうじ}して、','。','Membuat jadi = ～に + する.','#day M90 mud@230,296 broom@M',['きれいにしました','Mj -mud'],['きたなくしました','Artinya kamu membuatnya kotor.','Mh pecah@180,288'],['きれくしました','きれい kata sifat な: きれいに.','?M']],
['TV terlalu berisik. Kamu minta dikecilkan.','「テレビの{音|おと}を','ください。」','Kata sifat い: 小さく + する.','#snow M60 T190 tv note@285,150',['{小|ちい}さくして','Mj To -note'],['{大|おお}きくして','Artinya kamu minta dibesarkan.','Mc Tj note@285,150 n2:note@230,110'],['{小|ちい}さいにして','Kata sifat い pakai く: 小さく.','?T']],
['Kamu baru akan makan kue.','{今|いま}からケーキを','ところです。','Baru akan = bentuk kamus + ところ.','#day M80 tb cake@tb',['{食|た}べる','Mj'],['{食|た}べた','今から (mulai sekarang) tidak cocok dengan yang sudah selesai.','?M'],['{食|た}べて','Sebelum ところ tidak bisa langsung bentuk て.','?M']],
['Kamu sedang makan kue.','{今|いま}、ケーキを','ところです。','Sedang = ～ている + ところ.','#day M80 tb cake@tb',['{食|た}べている','Mj cake@M'],['{食|た}べる','Artinya baru akan makan.','Mo'],['{食|た}べた','Artinya baru saja selesai makan.','cake@M | Mj -cake dish@180,226']],
['Kamu baru saja selesai membaca buku.','{今|いま}、{本|ほん}を','ところです。','Baru saja = ～た + ところ.','#snow M90 tb bookend@180,222',['{読|よ}んだ','book@M -bookend | Mj -book bookend@180,222'],['{読|よ}む','Artinya baru akan membaca.','Mo'],['{読|よ}んでいる','Artinya sedang membaca.','Mj -bookend book@M']],
['Lukisan ini dibuat orang terkenal.','この{絵|え}は{有名|ゆうめい}な{人|ひと}','かかれました。','Pencipta di kalimat pasif benda = によって.','#kelas M75 B285 pic@180,90',['によって','Mj Bj'],['を','Pencipta pakai によって.','?B'],['へ','へ untuk arah atau tujuan.','?B']]],
'第28話|らしい・までに・見える／聞こえる':[
['Kamu dengar, rupanya Tanaka sakit.','{田中|たなか}さんは','。','Rupanya = kata benda tanpa だ + らしい.','#day M90 think@235,96',['{病気|びょうき}らしいです','Mh -think th:med@235,96'],['{病気|びょうき}じゃないらしいです','Artinya rupanya Tanaka tidak sakit.','Mj -think th:hati@235,96'],['{病気|びょうき}だらしいです','だ dihilangkan sebelum らしい.','?M']],
['Batas mengumpulkan PR: jam 5.','「5{時|じ}','{宿題|しゅくだい}を{出|だ}してください。」','Batas waktu = までに.','#kelas M75 B285 surat@M',['までに','Mj Bj surat@B'],['まで','まで untuk kegiatan yang terus berlangsung, bukan batas.','?M'],['からに','から dan に tidak digabung begini.','?M']],
['Tanaka minta ditunggu terus sampai jam 5.','「5{時|じ}','ここで{待|ま}っていてください。」','Terus sampai = まで.','#eki M180 T290',['まで','Mo T480'],['から','Artinya mulai menunggu jam 5.','M-60 T480'],['までに','までに untuk batas, bukan kegiatan yang berlangsung.','?M']],
['Dari jendela terlihat Gunung Fuji.','まどから{富士山|ふじさん}が','。','Terlihat dengan sendirinya = が見える.','#day2 M60 madoC',['{見|み}えます','Mj -madoC madoF'],['{見|み}えません','Artinya tidak terlihat.','Ms'],['{見|み}ます','見る memakai を. Dengan が pakai 見える.','?M']],
['Terdengar nyanyian adikmu.','{妹|いもうと}の{歌|うた}が','。','Terdengar = が聞こえる.','#day M80 S480',['{聞|き}こえます','Mj note@250,130'],['{聞|き}こえません','Artinya tidak terdengar.','Mh'],['{聞|き}きます','聞く memakai を. Dengan が pakai 聞こえる.','?M']],
['Rupanya Tanaka akan pulang ke negaranya.','{田中|たなか}さんは{国|くに}へ','。','Kata kerja bentuk biasa + らしい.','#day M75 T285',['{帰|かえ}るらしいです','Mc T285o bag@T th:plane@180,50'],['{帰|かえ}らないらしいです','Artinya rupanya Tanaka tidak pulang.','Mj Tj'],['{帰|かえ}りらしいです','Bentuknya salah: 帰る + らしい.','?T']]],
'第29話|がっている・な・命令形':[
['Adikmu ingin permen.','{妹|いもうと}はあめを','。','Keinginan orang lain = ほし + がっています.','#day M75 S285 candy@M',['ほしがっています','Mo Sc'],['ほしがっていません','Artinya adikmu tidak mau permen.','Mh So'],['ほしいです','Untuk orang lain dan dengan を pakai ほしがる.','?S']],
['Anjingmu ingin keluar.','{犬|いぬ}は{外|そと}へ{出|で}','。','たい → たがっています untuk pihak lain.','#day M75 D230',['たがっています','Mj D310'],['たがっていません','Artinya anjingnya tidak mau keluar.','Ms D230_'],['たいがっています','い dibuang: たがっています.','?D']],
['Rambu: dilarang masuk!','「{入|はい}','！」','Larangan tegas = bentuk kamus + な.','#park M80 T190 c:×@280,110',['るな','Ts Mo'],['れ','Artinya: masuk!','T300j'],['らないな','Bentuknya salah: 入る + な.','?T']],
['Ada api! Kamu berteriak: lari!','「{逃|に}げ','！」','Gol 2: 逃げる → 逃げろ.','#park M80 T200 api@290,250',['ろ','M-60 T-20c'],['るな','Artinya: jangan lari!','Tc Mh'],['れ','Gol 2 pakai ろ: 逃げろ.','?T']],
['Kamu berteriak kepada Tanaka: berhenti!','「{止|と}ま','！」','Gol 1: 止まる → 止まれ.','#gakkou M72 T170',['れ','T170h Mj'],['るな','Artinya: jangan berhenti!','T320c'],['ろ','Gol 1 pakai れ: 止まれ.','?T']],
['Kamu memanggil anjingmu: ke sini!','「ここに','！」','Pengecualian: 来る → 来い.','#park M80 D290',['{来|こ}い','Mj D180_'],['{来|く}るな','Artinya: jangan ke sini!','Ms D480'],['{来|く}れ','Pengecualian: 来る → 来い.','?D']]],
'第30話|すぎる・ほど～ない・さ・Nにする':[
['Baju ini terlalu besar.','この{服|ふく}は','。','Terlalu = kata sifat tanpa い + すぎる.','#mise S90 T290 counter baju@205,200',['{大|おお}きすぎます','Sh To -baju bajuB@S'],['{小|ちい}さすぎます','Artinya bajunya terlalu kecil.','Sc -baju bajuK@S'],['{大|おお}きいすぎます','い dibuang: 大きすぎます.','?T']],
['Kamu makan kue terlalu banyak.','ケーキを','。','Terlalu banyak = ～ます tanpa ます + すぎる.','#day M80 H290 tb cake@tb',['{食|た}べすぎました','cake@M | Mc Hh -cake dish@180,226 d2:dish@180,216 d3:dish@180,206'],['{食|た}べませんでした','Artinya kamu tidak makan.','Mo'],['{食|た}べるすぎました','Bentuknya salah: 食べます → 食べすぎる.','?H']],
['Adikmu tidak setinggi Tanaka.','{妹|いもうと}は{田中|たなか}さん','。','Tidak se-… = ほど + negatif.','#park T120 S240',['ほど{高|たか}くないです','Tj So'],['より{高|たか}いです','Artinya adikmu lebih tinggi dari Tanaka.','Th Sj isu@240,300'],['ほど{高|たか}いです','ほど harus diikuti bentuk negatif.','?S']],
['Kamu bertanya berat tas ini.','「このかばんの','はどのくらいですか。」','Ukuran = kata sifat tanpa い + さ.','#mise M85 T290 counter bag@205,206',['{重|おも}さ','Mj Tj b:2kg@205,90'],['{重|おも}いさ','い dibuang: 重さ.','?T'],['{重|おも}く','Setelah の harus kata benda: 重さ.','?T']],
['Di kafe, kamu memilih kue.','「わたしはケーキ','。」','Memilih = kata benda + にします.','#mise M85 T290 counter',['にします','Mj Tj cake@205,204'],['になります','Artinya kamu berubah jadi kue.','Tc -M cake@85,276'],['をにします','を tidak dipakai sebelum に.','?T']],
['Terlalu mahal, kamu tidak bisa beli.','','、{買|か}えません。','Terlalu … jadi = すぎて.','#mise M85 T290 counter mahal@205,204',['{高|たか}すぎて','Mc To'],['{安|やす}すぎて','Artinya tidak bisa beli karena terlalu murah.','Mh Th -mahal murah@205,204'],['{高|たか}いすぎて','い dibuang: 高すぎて.','?T']]],
'第31話|しか～ない・ばかり・Nらしい・ようと思う':[
['Uangmu cuma 100 yen.','さいふに100{円|えん}','。','Cuma = しか + negatif.','#mise M85 T290 counter mahal@205,204',['しかありません','Mc To c:100円@85,215'],['もあります','Artinya kamu merasa 100 yen itu banyak.','Mj Th c:100円@85,215'],['しかあります','しか harus diikuti bentuk negatif.','?T']],
['Tanaka makan kue sampai lima potong!','{田中|たなか}さんはケーキを{五|いつ}つ','。','Sebanyak itu! = jumlah + も.','#day M75 T290',['も{食|た}べました','Mh Tj cake@T dish@180,284 d2:dish@180,276 d3:dish@180,268'],['しか{食|た}べませんでした','Artinya cuma lima, masih sedikit.','Mh Ts'],['しか{食|た}べました','しか harus diikuti bentuk negatif.','?T']],
['Adikmu makan permen melulu.','{妹|いもうと}はあめ','{食|た}べています。','Melulu = kata benda + ばかり.','#day S230 H90',['ばかり','Hs Sj candy@S d2:candy@270,250 d3:candy@195,250'],['しか','しか harus diikuti bentuk negatif.','?H'],['ほど','ほど untuk perbandingan.','?H']],
['Kamu tidur melulu.','わたしは','います。','Melulu melakukan = ～て + ばかりいる.','#snow H280 M100',['{寝|ね}てばかり','Hc -M futon@110,276'],['{寝|ね}るばかり','Sebelum ばかりいる pakai bentuk て.','?H'],['{寝|ね}たばかり','Sebelum ばかりいる pakai bentuk て.','?H']],
['Adikmu ceria, benar-benar seperti anak kecil.','{妹|いもうと}は{元気|げんき}で、とても{子|こ}ども','です。','Khas = kata benda + らしい.','#park M80 S240',['らしい','Mj Sj candy@S'],['らしくない','Artinya tidak seperti anak kecil.','Mh So book@S'],['のらしい','の tidak dipakai sebelum らしい.','?S']],
['Mulai besok kamu berniat lari pagi.','あしたから{毎朝|まいあさ}、','と{思|おも}います。','Berniat = 意向形 + と思う.','#park M60',['{走|はし}ろう','M210j'],['{走|はし}らない','Artinya kamu kira kamu tidak akan lari.','Mo'],['{走|はし}りよう','Gol 1: 走る → 走ろう.','?M']]],
'第32話|Nがする・疑問詞～か・ていく／てくる':[
['Tercium bau enak.','いいにおい','。','Bau, suara, rasa = ～が + する.','#day M75 H290 tb nabe@180,212',['がします','Mj Hj'],['をします','Bau memakai が, bukan を.','?H'],['とします','Bau memakai が.','?H']],
['Terdengar bunyi aneh.','{変|へん}な{音|おと}が','。','Bunyi + が + する.','#snow M90',['しました','Mc note@240,130'],['しませんでした','Artinya tidak ada bunyi aneh.','Mj'],['{聞|き}きました','聞く memakai を, bukan が.','?M']],
['Kamu tidak tahu anjingmu ada di mana.','{犬|いぬ}が','わかりません。','Ada kata tanya = bentuk biasa + か.','#park M100 think@235,96',['どこにいるか','Mc -think th:dog@235,96'],['どこにいるかどうか','かどうか hanya kalau tidak ada kata tanya.','?M'],['どこにいますどうか','Bentuk biasa + か: どこにいるか.','?M']],
['Kamu tidak tahu ini apa.','これが{何|なに}','わかりません。','Kata tanya + か.','#day2 M90 T290 hako@180,250',['か','Mh Tj'],['かどうか','かどうか hanya kalau tidak ada kata tanya.','?T'],['を','Pertanyaan di tengah kalimat pakai か.','?T']],
['Tanaka datang ke rumahmu membawa kue.','{田中|たなか}さんがわたしのうちにケーキを{持|も}って','。','Mendekat ke わたし = ～てくる.','#day M75 T480 cake@T',['きました','Mj T260j'],['いきました','いく untuk menjauh dari わたし.','?M'],['おきました','～ておく artinya menyiapkan, bukan membawa ke sini.','?M']],
['Kamu pergi ke rumah Tanaka membawa kue.','わたしは{田中|たなか}さんのうちにケーキを{持|も}って','。','Menjauh dari sini = ～ていく.','#eki M72 cake@M',['いきます','M290j'],['きます','くる untuk mendekat ke sini, bukan pergi.','?M'],['あります','～てある tidak dipakai dengan わたしは.','?M']]],
'他動詞・自動詞|開ける／開く・つける／つく・落とす／落ちる':[
['Kamu membuka jendela.','わたしはまどを','。','Ada pelaku, benda + を = 他動詞.','#day2 M60 madoC',['{開|あ}けました','Mj -madoC madoO'],['{閉|し}めました','Artinya kamu menutup jendela.','Mo'],['{開|あ}きました','開く itu 自動詞, tidak memakai を.','?M']],
['Lampu tiba-tiba menyala sendiri.','{電気|でんき}が','。','Terjadi sendiri, benda + が = 自動詞.','#day2 M95 lampC',['つきました','Mh -lampC lampO'],['{消|き}えました','Artinya lampunya mati.','Ms'],['つけました','つける itu 他動詞, butuh を.','?M']],
['Piringnya pecah.','さらが','。','Benda + が = 自動詞: 割れる.','#day M90 H290 tb dish@180,226',['{割|わ}れました','Mc Hh -dish pecah@180,290'],['{割|わ}れませんでした','Artinya piringnya tidak pecah.','Mj'],['{割|わ}りました','割る itu 他動詞, butuh を.','?H']],
['Kamu menjatuhkan tasmu.','わたしはかばんを','。','Benda + を = 他動詞: 落とす.','#eki M100 bag@M',['{落|お}としました','M210h bag@100,286'],['{拾|ひろ}いました','Artinya kamu memungut tas.','Mj'],['{落|お}ちました','落ちる itu 自動詞, tidak memakai を.','?M']],
['Ibu sudah menyalakan lampu untukmu.','{電気|でんき}が','あります。','Sengaja dilakukan = 他動詞 + てある.','#day2 M95 H270 lampO',['つけて','Mj Hj'],['{消|け}して','Artinya lampunya sengaja dimatikan.','Mh Hj -lampO lampC'],['ついて','てある menempel ke 他動詞: つける.','?H']],
['Sepedanya rusak.','{自転車|じてんしゃ}が','います。','Keadaan = 自動詞 + ている.','#park M80 bikef',['{壊|こわ}れて','Mc'],['{直|なお}って','Artinya sepedanya sudah baik lagi.','M190j -bikef bike@190,272'],['{壊|こわ}して','壊す itu 他動詞, butuh を.','?M']]],
'接続詞|だから・でも・それから・たとえば・すると・ところで':[
['Hujan, jadi kamu di rumah.','{雨|あめ}が{降|ふ}っています。','、{出|で}かけません。','Alasan → akibat = だから.','#ame M90',['だから','Mj tea@M'],['でも','でも untuk hal yang berlawanan. Hujan dan tidak pergi tidak berlawanan.','?M'],['たとえば','たとえば untuk memberi contoh.','?M']],
['Sudah minum obat, tapi Tanaka belum sembuh.','{薬|くすり}を{飲|の}みました。','、{元気|げんき}になりません。','Berlawanan = でも.','#day M75 T285s med@T',['でも','Mh Tc'],['だから','Artinya tidak sembuh gara-gara obatnya.','Mh Ts med@180,284'],['たとえば','たとえば untuk memberi contoh.','?T']],
['Kamu makan, lalu menyapu.','ごはんを{食|た}べました。','、{掃除|そうじ}しました。','Urutan kegiatan = それから.','#day M80 tb rice@tb',['それから','rice@M | Mj -rice bowl@tb broom@M'],['たとえば','たとえば untuk memberi contoh.','?M'],['ところで','ところで untuk ganti topik.','?M']],
['Kamu memberi contoh makanan manis.','{甘|あま}いものが{好|す}きです。','、ケーキやあめです。','Memberi contoh = たとえば.','#day M80 tb',['たとえば','Mj cake@164,212 candy@212,205'],['しかし','しかし untuk hal yang berlawanan.','?M'],['すると','すると untuk hasil langsung dari suatu tindakan.','?M']],
['Kamu menekan tombol, lampu langsung menyala.','ボタンを{押|お}しました。','、{電気|でんき}がつきました。','Hasil langsung = すると.','#day2 M95 lampC btn',['すると','Mj -lampC lampO'],['たとえば','たとえば untuk memberi contoh.','?M'],['ところで','ところで untuk ganti topik.','?M']],
['Kamu ganti topik: menanyakan PR.','「きょうは{寒|さむ}いですね。','、{宿題|しゅくだい}は{終|お}わりましたか。」','Ganti topik = ところで.','#snow M80 T290',['ところで','Mj Tc th:surat@190,70'],['だから','Dingin bukan alasan PR selesai.','?T'],['たとえば','たとえば untuk memberi contoh.','?T']]]
};

const B=Object.entries(N4B).map(([k,v],i)=>[k,v]),no=n=>+(n.match(/\d+/)||[99])[0];
NASKAH.N4=[...LAMA.map(e=>({o:no(e.n),e})),...B.map(([k,v],i)=>({o:no(k)===99?99+i:no(k),r:[k,v]}))].sort((x,y)=>x.o-y.o).map((x,i)=>x.e?Object.assign(x.e,{key:'N4-'+i}):{r:x.r,key:'N4-'+i});
}
