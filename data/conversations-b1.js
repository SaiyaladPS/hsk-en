// Dedicated 3-turn CEFR B1 bilingual conversations for lessons 121–180 (60 unique lessons)

module.exports = {
  'lesson-121': [
    {
      prompt: 'How long have you worked as a volunteer at the youth center?',
      th: 'คุณทำงานเป็นอาสาสมัครที่ศูนย์เยาวชนมานานแค่ไหนแล้ว?',
      lo: 'ເຈົ້າເຮັດວຽກເປັນອາສາສະໝັກຢູ່ສູນຊາວໜຸ່ມມາດົນປານໃດແລ້ວ?',
      options: [
        ['I have worked there since 2022, and it has been a truly valuable experience.', 'ฉันทำที่นั่นมาตั้งแต่ปี 2022 และมันเป็นประสบการณ์ที่มีคุณค่ามากจริง ๆ', 'ຂ້ອຍເຮັດຢູ່ຫັ້ນຕັ້ງແຕ່ປີ 2022 ແລະມັນເປັນປະສົບການທີ່ມີຄຸນຄ່າຫຼາຍແທ້ໆ', true],
        ['Please put the groceries on the kitchen counter.', 'กรุณาวางของชำไว้บนเคาน์เตอร์ครัว', 'ກະລຸນາວາງເຄື່ອງຊື້ມາໄວ້ເທິງໂຕະຄົວ', false],
        ['The train ticket costs eighty baht each way.', 'ตั๋วรถไฟราคาแปดสิบบาทต่อเที่ยว', 'ປີ້ລົດໄຟລາຄາແປດສິບບາດຕໍ່ຖ້ຽວ', false]
      ]
    },
    {
      prompt: 'What practical skills did you gain during that volunteer opportunity?',
      th: 'คุณได้รับทักษะที่ใช้ได้จริงอะไรบ้างจากโอกาสการเป็นอาสาสมัครครั้งนั้น?',
      lo: 'ເຈົ້າໄດ້ຮັບທັກສະທີ່ໃຊ້ໄດ້ຈິງຫຍັງແດ່ຈາກໂອກາດການເປັນອາສາສະໝັກຄັ້ງນັ້ນ?',
      options: [
        ['I have managed to gain stronger teamwork skills and much more confidence.', 'ฉันได้สะสมทักษะการทำงานเป็นทีมที่แข็งแกร่งขึ้นและความมั่นใจมากขึ้นมาก', 'ຂ້ອຍໄດ້ສະສົມທັກສະການເຮັດວຽກເປັນທີມທີ່ແຂງແຮງຂຶ້ນແລະຄວາມໝັ້ນໃຈຫຼາຍຂຶ້ນ', true],
        ['My umbrella is drying by the front door.', 'ร่มของฉันกำลังผึ่งแห้งอยู่หน้าประตู', 'ຄັນຮົ່ມຂອງຂ້ອຍກຳລັງຕາກແຫ້ງຢູ່ໜ້າປະຕູ', false],
        ['We ordered steamed fish with ginger for dinner.', 'เราสั่งปลานึ่งขิงสำหรับมื้อเย็น', 'ພວກເຮົາສັ່ງປານຶ່ງຂີງສຳລັບອາຫານແລງ', false]
      ]
    },
    {
      prompt: 'Would you encourage university students to join a volunteer program for a semester?',
      th: 'คุณจะแนะนำให้นักศึกษามหาวิทยาลัยเข้าร่วมโครงการอาสาสมัครสักหนึ่งเทอมไหม?',
      lo: 'ເຈົ້າຈະແນະນຳໃຫ້ນັກສຶກສາມະຫາວິທະຍາໄລເຂົ້າຮ່ວມໂຄງການອາສາສະໝັກຈັກໜຶ່ງພາກຮຽນບໍ?',
      options: [
        ['Definitely, because volunteering since college gives you valuable experience you cannot get from textbooks.', 'แน่นอน เพราะการเป็นอาสาสมัครตั้งแต่สมัยเรียนมอบประสบการณ์ล้ำค่าที่หาไม่ได้จากตำรา', 'ແນ່ນອນ ເພາະການເປັນອາສາສະໝັກຕັ້ງແຕ່ສະໄໝຮຽນໃຫ້ປະສົບການທີ່ມີຄຸນຄ່າເຊິ່ງຫາບໍ່ໄດ້ຈາກປຶ້ມຮຽນ', true],
        ['The pharmacy closes half an hour before midnight.', 'ร้านขายยาปิดก่อนเที่ยงคืนครึ่งชั่วโมง', 'ຮ້ານຂາຍຢາປິດກ່ອນທ່ຽງຄືນເຄິ່ງຊົ່ວໂມງ', false],
        ['Her laptop charger is plugged into the wall.', 'สายชาร์จแล็ปท็อปของเธอเสียบอยู่ที่ปลั๊กผนัง', 'ສາຍສາກແລັບທັອບຂອງນາງສຽບຢູ່ປັກໄຟຝາຜະໜັງ', false]
      ]
    }
  ],
  'lesson-122': [
    {
      prompt: 'Have your team members reached the quarterly sales target yet?',
      th: 'ทีมของคุณทำยอดถึงเป้าหมายประจำไตรมาสหรือยัง?',
      lo: 'ທີມຂອງເຈົ້າບັນລຸເປົ້າໝາຍປະຈຳໄຕມາດແລ້ວຫຼືຍັງ?',
      options: [
        ['Yes, we have already reached our target ahead of schedule, which is a huge achievement.', 'ถึงแล้ว เราบรรลุเป้าหมายก่อนกำหนดเรียบร้อยแล้ว ซึ่งเป็นความสำเร็จครั้งใหญ่เลย', 'ຮອດແລ້ວ ພວກເຮົາບັນລຸເປົ້າໝາຍກ່ອນກຳນົດແລ້ວ ເຊິ່ງເປັນຄວາມສຳເລັດຄັ້ງໃຫຍ່ເລີຍ', true],
        ['The bakery ran out of cinnamon rolls this morning.', 'ร้านเบเกอรีขายซินนามอนโรลหมดเมื่อเช้านี้', 'ຮ້ານເຂົ້າຈີ່ຂາຍເຂົ້າໜົມໝົດເມື່ອເຊົ້ານີ້', false],
        ['Remember to lock the bicycle near the gate.', 'อย่าลืมล็อกจักรยานไว้ใกล้ประตูรั้วนะ', 'ຢ່າລືມລັອກລົດຖີບໄວ້ໃກ້ປະຕູຮົ້ວເດີ', false]
      ]
    },
    {
      prompt: 'Congratulations! Have you celebrated that achievement with the office yet?',
      th: 'ยินดีด้วยนะ พวกคุณได้ฉลองความสำเร็จนั้นกับคนในออฟฟิศหรือยัง?',
      lo: 'ຍິນດີນຳເດີ ພວກເຈົ້າໄດ້ສະຫຼອງຄວາມສຳເລັດນັ້ນກັບຄົນໃນຫ້ອງການແລ້ວຫຼືຍັງ?',
      options: [
        ['Not yet, because we have just finished the final report and are planning dinner for Friday.', 'ยังเลย เพราะเราเพิ่งทำรายงานฉบับสุดท้ายเสร็จและกำลังวางแผนกินเลี้ยงวันศุกร์นี้', 'ຍັງເທື່ອ ເພາະພວກເຮົາຫາກໍເຮັດລາຍງານສະບັບສຸດທ້າຍແລ້ວແລະກຳລັງວາງແຜນກິນລ້ຽງວັນສຸກນີ້', true],
        ['My cousin moved to a coastal town in July.', 'ลูกพี่ลูกน้องของฉันย้ายไปเมืองชายทะเลเมื่อเดือนกรกฎาคม', 'ພີ່ນ້ອງຂອງຂ້ອຍຍ້າຍໄປເມືອງແຄມທະເລໃນເດືອນກໍລະກົດ', false],
        ['Turn the air conditioner down to twenty-five degrees.', 'ปรับแอร์ลงมาที่ยี่สิบห้าองศาเถอะ', 'ປັບແອລົງມາທີ່ຊາວຫ້າອົງສາເທາະ', false]
      ]
    },
    {
      prompt: 'What else have you managed to achieve recently outside of work?',
      th: 'เมื่อเร็ว ๆ นี้คุณทำอะไรสำเร็จเพิ่มเติมอีกบ้างนอกเหนือจากเรื่องงาน?',
      lo: 'ມໍ່ໆນີ້ເຈົ້າບັນລຸຜົນສຳເລັດຫຍັງເພີ່ມເຕີມອີກແດ່ນອກເໜືອຈາກເລື່ອງວຽກ?',
      options: [
        ['I have recently completed a ten-kilometer run, though I have not signed up for a half marathon yet.', 'เมื่อเร็ว ๆ นี้ฉันเพิ่งวิ่งสิบกิโลเมตรจบ แม้ว่าจะยังไม่ได้สมัครฮาล์ฟมาราธอนก็ตาม', 'ມໍ່ໆນີ້ຂ້ອຍຫາກໍແລ່ນສິບກິໂລແມັດສຳເລັດ ເຖິງວ່າຈະຍັງບໍ່ໄດ້ສະໝັກຮາຟມາຣາທອນເທື່ອ', true],
        ['The library returns desk is on the second floor.', 'เคาน์เตอร์คืนหนังสือของห้องสมุดอยู่ชั้นสอง', 'ເຄົາເຕີ້ສົ່ງປຶ້ມຂອງຫ້ອງສະໝຸດຢູ່ຊັ້ນສອງ', false],
        ['That blue jacket looks warm enough for winter.', 'แจ็กเก็ตสีน้ำเงินตัวนั้นดูอุ่นพอสำหรับหน้าหนาว', 'ເສື້ອກັນໜາວສີຟ້າໂຕນັ້ນເບິ່ງອຸ່ນພໍສຳລັບລະດູໜາວ', false]
      ]
    }
  ],
  'lesson-123': [
    {
      prompt: 'Have you ever traveled abroad to attend an international seminar?',
      th: 'คุณเคยเดินทางไปต่างประเทศเพื่อเข้าร่วมงานสัมมนานานาชาติไหม?',
      lo: 'ເຈົ້າເຄີຍເດີນທາງໄປຕ່າງປະເທດເພື່ອເຂົ້າຮ່ວມງານສຳມະນານານາຊາດບໍ?',
      options: [
        ['Yes, I have attended three seminars abroad, and last year I went to Singapore for a tech conference.', 'เคยสิ ฉันเคยไปร่วมสัมมนาต่างประเทศสามครั้ง และปีที่แล้วฉันไปสิงคโปร์เพื่อร่วมงานประชุมเทคโนโลยี', 'ເຄີຍແລ້ວ ຂ້ອຍເຄີຍໄປຮ່ວມສຳມະນາຕ່າງປະເທດສາມຄັ້ງ ແລະປີກາຍຂ້ອຍໄປສິງກະໂປເພື່ອຮ່ວມກອງປະຊຸມເຕັກໂນໂລຊີ', true],
        ['Please peel two carrots before boiling the broth.', 'กรุณาปอกแคร์รอตสองหัวก่อนต้มน้ำซุป', 'ກະລຸນາປອກແຄຣອດສອງຫົວກ່ອນຕົ້ມນ້ຳແກງ', false],
        ['The elevator is under maintenance until three o’clock.', 'ลิฟต์ปิดซ่อมบำรุงจนถึงบ่ายสามโมง', 'ລິຟກຳລັງສ້ອມແປງຈົນຮອດສາມໂມງແລງ', false]
      ]
    },
    {
      prompt: 'What made that trip to Singapore such an unforgettable milestone for you?',
      th: 'อะไรที่ทำให้ทริปสิงคโปร์ครั้งนั้นเป็นก้าวสำคัญที่น่าจดจำไม่รู้ลืมสำหรับคุณ?',
      lo: 'ແມ່ນຫຍັງທີ່ເຮັດໃຫ້ການໄປສິງກະໂປຄັ້ງນັ້ນເປັນບາດກ້າວສຳຄັນທີ່ໜ້າຈົດຈຳບໍ່ລືມສຳລັບເຈົ້າ?',
      options: [
        ['I met engineers from ten countries and got to discover new ways to design green cities.', 'ฉันได้พบวิศวกรจากสิบประเทศและได้ค้นพบวิธีใหม่ ๆ ในการออกแบบเมืองสีเขียว', 'ຂ້ອຍໄດ້ພົບວິສະວະກອນຈາກສິບປະເທດແລະໄດ້ຄົ້ນພົບວິທີໃໝ່ໆໃນການອອກແບບເມືອງສີຂຽວ', true],
        ['My watch battery stopped working last Tuesday.', 'ถ่านนาฬิกาข้อมือฉันหมดเมื่อวันอังคารที่แล้ว', 'ຖ່ານໂມງຂໍ້ມືຂອງຂ້ອຍໝົດເມື່ອວັນອັງຄານກ່ອນ', false],
        ['We planted basil and mint on the balcony.', 'เราปลูกโหระพากับสะระแหน่ไว้ที่ระเบียง', 'ພວກເຮົາປູກຜັກບົວລະພາກັບຫອມລາບໄວ້ຢູ່ລະບຽງ', false]
      ]
    },
    {
      prompt: 'Have you stayed in touch with the people you met when you journeyed there?',
      th: 'คุณยังคงติดต่อกับผู้คนที่ได้เจอตอนเดินทางไปที่นั่นอยู่ไหม?',
      lo: 'ເຈົ້າຍັງຕິດຕໍ່ກັບຜູ້ຄົນທີ່ໄດ້ພົບຕອນເດີນທາງໄປຫັ້ນຢູ່ບໍ?',
      options: [
        ['Yes, we have exchanged emails ever since, and two of them visited my city last month.', 'ใช่ เราส่งอีเมลคุยกันมาตลอด และสองคนในนั้นเพิ่งมาเยี่ยมเมืองฉันเมื่อเดือนที่แล้ว', 'ແມ່ນ ພວກເຮົາສົ່ງອີເມວລົມກັນມາຕະຫຼອດ ແລະສອງຄົນໃນນັ້ນກໍມາຢ້ຽມຢາມເມືອງຂ້ອຍເມື່ອເດືອນກ່ອນ', true],
        ['The soccer match ended in a scoreless draw.', 'การแข่งขันฟุตบอลจบลงด้วยผลเสมอศูนย์ต่อศูนย์', 'ການແຂ່ງຂັນບານເຕະຈົບລົງດ້ວຍຜົນສະເໝີສູນຕໍ່ສູນ', false],
        ['Could you lend me a pair of scissors for this parcel?', 'ขอยืมกรรไกรมาตัดกล่องพัสดุนี้หน่อยได้ไหม?', 'ຂໍຢືມມີດຕັດມາຕັດກ່ອງພັດສະດຸນີ້ແດ່ໄດ້ບໍ?', false]
      ]
    }
  ],
  'lesson-124': [
    {
      prompt: 'How did you handle that unexpected challenge during your first management project?',
      th: 'คุณรับมือกับความท้าทายที่ไม่คาดคิดในโปรเจกต์บริหารครั้งแรกของคุณอย่างไร?',
      lo: 'ເຈົ້າຮັບມືກັບສິ່ງທ້າທາຍທີ່ບໍ່ຄາດຄິດໃນໂຄງການບໍລິຫານຄັ້ງທຳອິດຂອງເຈົ້າແນວໃດ?',
      options: [
        ['Facing a tight deadline taught me to stay determined and flexible rather than panic.', 'การเผชิญเส้นตายที่กระชั้นชิดสอนให้ฉันมุ่งมั่นและยืดหยุ่นแทนที่จะตื่นตระหนก', 'ການປະເຊີນກຳນົດເວລາທີ່ກະຊັບສອນໃຫ້ຂ້ອຍມຸ່ງໝັ້ນແລະຍືດຫຍຸ່ນແທນທີ່ຈະຕົກໃຈ', true],
        ['I bought two liters of soy milk from the corner shop.', 'ฉันซื้อนมถั่วเหลืองสองลิตรจากร้านหัวมุม', 'ຂ້ອຍຊື້ນົມຖົ່ວເຫຼືອງສອງລິດຈາກຮ້ານຫົວມຸມ', false],
        ['The museum gallery opens on Wednesday mornings.', 'หอศิลป์ของพิพิธภัณฑ์เปิดทุกเช้าวันพุธ', 'ຫໍສິລະປະຂອງພິພິທະພັນເປີດທຸກເຊົ້າວັນພຸດ', false]
      ]
    },
    {
      prompt: 'What was the biggest obstacle you had to overcome along the way?',
      th: 'อุปสรรคที่ใหญ่ที่สุดที่คุณต้องก้าวข้ามระหว่างทางคืออะไร?',
      lo: 'ອຸປະສັກທີ່ໃຫຍ່ທີ່ສຸດທີ່ເຈົ້າຕ້ອງຜ່ານຜ່າລະຫວ່າງທາງແມ່ນຫຍັງ?',
      options: [
        ['Communicating across three time zones was hard, so adjusting our schedule helped us overcome it.', 'การสื่อสารข้ามสามเขตเวลานั้นยาก การปรับตารางเวลาจึงช่วยให้เราผ่านพ้นมันไปได้', 'ການສື່ສານຂ້າມສາມເຂດເວລານັ້ນຍາກ ການປັບຕາຕະລາງເວລາຈຶ່ງຊ່ວຍໃຫ້ເຮົາຜ່ານຜ່າມັນໄປໄດ້', true],
        ['My favorite fruit in summer is cold watermelon.', 'ผลไม้โปรดของฉันในหน้าร้อนคือแตงโมเย็น ๆ', 'ໝາກໄມ້ທີ່ຂ້ອຍມັກໃນລະດູຮ້ອນແມ່ນໝາກໂມເຢັນໆ', false],
        ['They repainted the school fence bright yellow.', 'พวกเขาทาสีรั้วโรงเรียนใหม่เป็นสีเหลืองสด', 'ພວກເຂົາທາສີຮົ້ວໂຮງຮຽນໃໝ່ເປັນສີເຫຼືອງສົດ', false]
      ]
    },
    {
      prompt: 'Do you think taking on tough projects builds real courage over time?',
      th: 'คุณคิดว่าการรับมือโปรเจกต์ยาก ๆ ช่วยสร้างความกล้าหาญที่แท้จริงเมื่อเวลาผ่านไปไหม?',
      lo: 'ເຈົ້າຄິດວ່າການຮັບມືໂຄງການຍາກໆຊ່ວຍສ້າງຄວາມກ້າຫານທີ່ແທ້ຈິງເມື່ອເວລາຜ່ານໄປບໍ?',
      options: [
        ['Yes, solving difficult problems step by step gives you the courage to handle bigger roles.', 'ใช่ การแก้ปัญหายาก ๆ ทีละขั้นทำให้คุณมีความกล้าหาญที่จะรับบทบาทที่ใหญ่ขึ้น', 'ແມ່ນ ການແກ້ບັນຫາຍາກໆເທື່ອລະຂັ້ນໃຫ້ຄວາມກ້າຫານແກ່ເຈົ້າໃນການຮັບບົດບາດທີ່ໃຫຍ່ຂຶ້ນ', true],
        ['The airport shuttle leaves from platform four.', 'รถรับส่งสนามบินออกจากชานชาลาที่สี่', 'ລົດຮັບສົ່ງສະໜາມບິນອອກຈາກຊານຊາລາທີສີ່', false],
        ['I left my sunglasses inside the taxi.', 'ฉันลืมแว่นกันแดดไว้ในรถแท็กซี่', 'ຂ້ອຍລືມແວ່ນຕາກັນແດດໄວ້ໃນລົດແທັກຊີ່', false]
      ]
    }
  ],
  'lesson-125': [
    {
      prompt: 'Your English sounds much smoother lately! How have you been improving your fluency?',
      th: 'ช่วงนี้ภาษาอังกฤษของคุณฟังดูลื่นไหลขึ้นมากเลย คุณพัฒนาความคล่องแคล่วมาอย่างไร?',
      lo: 'ຊ່ວງນີ້ພາສາອັງກິດຂອງເຈົ້າຟັງຄ່ອງແຄ້ວຂຶ້ນຫຼາຍເລີຍ ເຈົ້າພັດທະນາຄວາມຄ່ອງແຄ້ວມາແນວໃດ?',
      options: [
        ['I have been shadowing short news clips for fifteen minutes every morning to improve my fluency.', 'ฉันฝึกพูดตามคลิปข่าวสั้น ๆ วันละสิบห้านาทีทุกเช้าเพื่อพัฒนาความคล่องแคล่ว', 'ຂ້ອຍຝຶກເວົ້າຕາມຄລິບຂ່າວສັ້ນໆມື້ລະສິບຫ້ານາທີທຸກເຊົ້າເພື່ອພັດທະນາຄວາມຄ່ອງແຄ້ວ', true],
        ['The seafood soup is too salty for my taste.', 'ซุปทะเลเค็มเกินไปสำหรับลิ้นฉัน', 'ແກງອາຫານທະເລເຄັມເກີນໄປສຳລັບຂ້ອຍ', false],
        ['Please staple these three pages in the top corner.', 'กรุณาเย็บแม็กสามหน้านี้ที่มุมบน', 'ກະລຸນາໜີບສາມໜ້ານີ້ຢູ່ມຸມເທິງ', false]
      ]
    },
    {
      prompt: 'How do you stay consistent when work gets busy and you feel tired?',
      th: 'คุณรักษาความสม่ำเสมอได้อย่างไรในวันที่งานยุ่งและรู้สึกเหนื่อย?',
      lo: 'ເຈົ້າຮັກສາຄວາມສະໝ່ຳສະເໝີໄດ້ແນວໃດໃນມື້ທີ່ວຽກຫຍຸ້ງແລະຮູ້ສຶກເມື່ອຍ?',
      options: [
        ['Good discipline helps: I keep my sessions short so I never skip a single day.', 'วินัยที่ดีช่วยได้ ฉันตั้งเวลาฝึกให้สั้นลงเพื่อจะได้ไม่ข้ามเลยสักวันเดียว', 'ວິໄນທີ່ດີຊ່ວຍໄດ້ ຂ້ອຍກຳນົດເວລາຝຶກໃຫ້ສັ້ນລົງເພື່ອຈະບໍ່ຂ້າມເລີຍຈັກມື້ດຽວ', true],
        ['My neighbor adopted a small brown puppy.', 'เพื่อนบ้านฉันรับเลี้ยงลูกหมาสีน้ำตาลตัวเล็ก', 'ເພື່ອນບ້ານຂ້ອຍຮັບລ້ຽງໝານ້ອຍສີນ້ຳຕານໂຕໜຶ່ງ', false],
        ['The riverboat departs every twenty minutes.', 'เรือด่วนออกทุกยี่สิบนาที', 'ເຮືອດ່ວນອອກທຸກຊາວນາທີ', false]
      ]
    },
    {
      prompt: 'Have you noticed real personal growth since you started that daily habit?',
      th: 'คุณสังเกตเห็นการเติบโตของตัวเองอย่างชัดเจนตั้งแต่เริ่มนิสัยรายวันนั้นไหม?',
      lo: 'ເຈົ້າສັງເກດເຫັນການເຕີບໂຕຂອງຕົນເອງຢ່າງຊັດເຈນຕັ້ງແຕ່ເລີ່ມນິໄສປະຈຳວັນນັ້ນບໍ?',
      options: [
        ['Absolutely! I have been seeing steady growth and realizing how much potential I actually have.', 'แน่นอน ฉันเห็นการเติบโตอย่างต่อเนื่องและตระหนักว่าตัวเองมีศักยภาพมากแค่ไหน', 'ແນ່ນອນ ຂ້ອຍເຫັນການເຕີບໂຕຢ່າງຕໍ່ເນື່ອງແລະຮູ້ວ່າຕົນເອງມີສັກກະຍະພາບຫຼາຍປານໃດ', true],
        ['This wooden table needs a fresh coat of polish.', 'โต๊ะไม้ตัวนี้ต้องขัดเงาใหม่แล้ว', 'ໂຕະໄມ້ໜ່ວຍນີ້ຕ້ອງຂັດເງົາໃໝ່ແລ້ວ', false],
        ['Did you remember to bring the spare house key?', 'คุณจำได้ไหมว่าเอากุญแจบ้านสำรองมาด้วยหรือเปล่า?', 'ເຈົ້າຈື່ເອົາກະແຈເຮືອນສຳຮອງມານຳບໍ?', false]
      ]
    }
  ],
  'lesson-126': [
    {
      prompt: 'Who has been the most important mentor in shaping your career ambition?',
      th: 'ใครคือผู้ชี้แนะที่สำคัญที่สุดในการหล่อหลอมความทะเยอทะยานด้านอาชีพของคุณ?',
      lo: 'ໃຜແມ່ນຜູ້ໃຫ້ຄຳປຶກສາທີ່ສຳຄັນທີ່ສຸດໃນການຫຼໍ່ຫຼອມຄວາມມຸ່ງຫວັງດ້ານອາຊີບຂອງເຈົ້າ?',
      options: [
        ['My former teacher was my mentor; she encouraged me to pursue my passion for design.', 'ครูเก่าของฉันคือพี่เลี้ยง เธอสนับสนุนให้ฉันทำตามความหลงใหลด้านการออกแบบ', 'ຄູເກົ່າຂອງຂ້ອຍແມ່ນຜູ້ໃຫ້ຄຳປຶກສາ ນາງຊຸກຍູ້ໃຫ້ຂ້ອຍເຮັດຕາມຄວາມຫຼົງໄຫຼດ້ານການອອກແບບ', true],
        ['The noodle stall beside the temple is closed today.', 'ร้านก๋วยเตี๋ยวข้างวัดปิดวันนี้', 'ຮ້ານເຝີຂ້າງວັດປິດມື້ນີ້', false],
        ['We need three more chairs for the dining room.', 'เราต้องการเก้าอี้อีกสามตัวสำหรับห้องอาหาร', 'ພວກເຮົາຕ້ອງການຕັ່ງອີກສາມໜ່ວຍສຳລັບຫ້ອງກິນເຂົ້າ', false]
      ]
    },
    {
      prompt: 'What qualities do you admire most about her way of teaching?',
      th: 'คุณชื่นชมคุณสมบัติใดมากที่สุดในวิธีการสอนของเธอ?',
      lo: 'ເຈົ້າຊື່ນຊົມຄຸນສົມບັດໃດຫຼາຍທີ່ສຸດໃນວິທີການສອນຂອງນາງ?',
      options: [
        ['I admire how she inspires students to aim higher even after making mistakes.', 'ฉันชื่นชมวิธีที่เธอสร้างแรงบันดาลใจให้นักเรียนตั้งเป้าสูงขึ้นแม้หลังจากทำผิดพลาด', 'ຂ້ອຍຊື່ນຊົມວິທີທີ່ນາງສ້າງແຮງບັນດານໃຈໃຫ້ນັກຮຽນຕັ້ງເປົ້າສູງຂຶ້ນເຖິງວ່າຈະເຮັດຜິດພາດ', true],
        ['Please put the empty milk carton in the blue bin.', 'กรุณาทิ้งกล่องนมเปล่าลงถังสีน้ำเงิน', 'ກະລຸນາຖິ້ມກ່ອງນົມເປົ່າລົງຖັງສີຟ້າ', false],
        ['My train arrives at the central station at six.', 'รถไฟของฉันถึงสถานีกลางตอนหกโมง', 'ລົດໄຟຂອງຂ້ອຍຮອດສະຖານີກາງຕອນຫົກໂມງ', false]
      ]
    },
    {
      prompt: 'How do you hope to inspire younger learners in your own community?',
      th: 'คุณหวังจะสร้างแรงบันดาลใจให้ผู้เรียนรุ่นใหม่ในชุมชนของคุณอย่างไร?',
      lo: 'ເຈົ້າຫວັງຈະສ້າງແຮງບັນດານໃຈໃຫ້ຜູ້ຮຽນລຸ້ນໃໝ່ໃນຊຸມຊົນຂອງເຈົ້າແນວໃດ?',
      options: [
        ['I want to mentor high school students and advise them to turn their passion into clear goals.', 'ฉันอยากเป็นพี่เลี้ยงให้เด็กมัธยมและแนะนำให้พวกเขาเปลี่ยนความหลงใหลเป็นเป้าหมายที่ชัดเจน', 'ຂ້ອຍຢາກເປັນຜູ້ໃຫ້ຄຳປຶກສາໃຫ້ນັກຮຽນມັດທະຍົມແລະແນະນຳໃຫ້ພວກເຂົາປ່ຽນຄວາມຫຼົງໄຫຼເປັນເປົ້າໝາຍທີ່ຊັດເຈນ', true],
        ['This shirt shrank slightly after the hot wash.', 'เสื้อตัวนี้หดลงเล็กน้อยหลังซักน้ำร้อน', 'ເສື້ອໂຕນີ້ຫົດລົງໜ້ອຍໜຶ່ງຫຼັງຊັກນ້ຳຮ້ອນ', false],
        ['The dentist rescheduled my cleaning for Friday.', 'หมอฟันเลื่อนนัดขูดหินปูนของฉันไปวันศุกร์', 'ໝໍແຂ້ວເລື່ອນນັດຂູດຫີນປູນຂອງຂ້ອຍໄປວັນສຸກ', false]
      ]
    }
  ],
  'lesson-127': [
    {
      prompt: 'What is your opinion on using real-life projects instead of written exams at school?',
      th: 'คุณมีความคิดเห็นอย่างไรกับการใช้โครงงานจริงแทนการสอบข้อเขียนที่โรงเรียน?',
      lo: 'ເຈົ້າມີຄວາມຄິດເຫັນແນວໃດກ່ຽວກັບການໃຊ້ໂຄງການຕົວຈິງແທນການສອບເສັງຂຽນຢູ່ໂຮງຮຽນ?',
      options: [
        ['In my opinion, practical projects are better because students apply what they learn to real problems.', 'ในความคิดฉัน โครงงานที่ใช้งานได้จริงดีกว่าเพราะนักเรียนได้นำความรู้ไปแก้ปัญหาจริง', 'ໃນຄວາມຄິດຂ້ອຍ ໂຄງການທີ່ໃຊ້ໄດ້ຈິງດີກວ່າເພາະນັກຮຽນໄດ້ນຳຄວາມຮູ້ໄປແກ້ບັນຫາຈິງ', true],
        ['The post office sells padded envelopes near the counter.', 'ไปรษณีย์ขายซองกันกระแทกใกล้เคาน์เตอร์', 'ໄປສະນີຂາຍຊອງກັນກະແທກໃກ້ເຄົາເຕີ້', false],
        ['I usually drink herbal tea after dinner.', 'ปกติฉันดื่มชาสมุนไพรหลังอาหารเย็น', 'ປົກກະຕິຂ້ອຍດື່ມຊາສະໝຸນໄພຫຼັງອາຫານແລງ', false]
      ]
    },
    {
      prompt: 'Do you have any evidence to support that perspective?',
      th: 'คุณมีหลักฐานอะไรมาสนับสนุนมุมมองนั้นไหม?',
      lo: 'ເຈົ້າມີຫຼັກຖານຫຍັງມາສະໜັບສະໜູນມຸມມອງນັ້ນບໍ?',
      options: [
        ['Yes, I believe recent studies show that project-based classes help learners remember concepts longer.', 'มีสิ ฉันเชื่อว่างานวิจัยล่าสุดแสดงให้เห็นว่าห้องเรียนแบบโครงงานช่วยให้ผู้เรียนจำเนื้อหาได้นานกว่า', 'ມີແລ້ວ ຂ້ອຍເຊື່ອວ່າການສຶກສາຫຼ້າສຸດສະແດງໃຫ້ເຫັນວ່າຫ້ອງຮຽນແບບໂຄງການຊ່ວຍໃຫ້ຜູ້ຮຽນຈື່ເນື້ອຫາໄດ້ດົນກວ່າ', true],
        ['Please turn left after the pedestrian bridge.', 'กรุณาเลี้ยวซ้ายหลังสะพานลอยคนข้าม', 'ກະລຸນາລ້ຽວຊ້າຍຫຼັງຂົວລອຍຄົນຍ່າງ', false],
        ['My suitcase handle broke at the bus terminal.', 'หูหิ้วกระเป๋าเดินทางฉันหักที่สถานีขนส่ง', 'ຫູຫິ້ວກະເປົາເດີນທາງຂ້ອຍຫັກຢູ່ຄິວລົດເມ', false]
      ]
    },
    {
      prompt: 'Is there any reason teachers still keep short quizzes alongside projects?',
      th: 'มีเหตุผลอะไรไหมที่ครูยังคงเก็บแบบทดสอบสั้น ๆ ไว้ควบคู่กับโครงงาน?',
      lo: 'ມີເຫດຜົນຫຍັງບໍທີ່ຄູຍັງຄົງຮັກສາການທົດສອບສັ້ນໆໄວ້ຄູ່ກັບໂຄງການ?',
      options: [
        ['From my perspective, short quizzes are a practical way to check basic facts quickly.', 'จากมุมมองของฉัน แบบทดสอบสั้น ๆ เป็นวิธีที่ใช้ได้จริงในการตรวจความรู้พื้นฐานอย่างรวดเร็ว', 'ຈາກມຸມມອງຂອງຂ້ອຍ ການທົດສອບສັ້ນໆເປັນວິທີທີ່ໃຊ້ໄດ້ຈິງໃນການກວດຄວາມຮູ້ພື້ນຖານຢ່າງໄວວາ', true],
        ['The garden hose is coiled behind the shed.', 'สายยางรดน้ำม้วนเก็บไว้หลังโรงเก็บของ', 'ສາຍຢາງຫົດນ້ຳມ້ວນເກັບໄວ້ຫຼັງໂຮງເກັບເຄື່ອງ', false],
        ['We bought fresh mangoes at the morning market.', 'เราซื้อมะม่วงสดที่ตลาดเช้า', 'ພວກເຮົາຊື້ໝາກມ່ວງສົດຢູ່ຕະຫຼາດເຊົ້າ', false]
      ]
    }
  ],
  'lesson-128': [
    {
      prompt: 'You have been offered a fully remote job! How do you weigh the pros and cons?',
      th: 'คุณได้รับข้อเสนองานแบบทำจากที่บ้านเต็มตัวแล้ว คุณชั่งน้ำหนักข้อดีข้อเสียอย่างไร?',
      lo: 'ເຈົ້າໄດ້ຮັບຂໍ້ສະເໜີວຽກແບບເຮັດຢູ່ເຮືອນເຕັມຮູບແບບແລ້ວ ເຈົ້າພິຈາລະນາຂໍ້ດີຂໍ້ເສຍແນວໃດ?',
      options: [
        ['Although saving commuting time is a huge advantage, working alone all week could be a disadvantage.', 'แม้การประหยัดเวลาเดินทางจะเป็นข้อดีใหญ่มาก แต่การทำงานคนเดียวทั้งสัปดาห์อาจเป็นข้อเสียได้', 'ເຖິງວ່າການປະຢັດເວລາເດີນທາງຈະເປັນຂໍ້ດີໃຫຍ່ ແຕ່ການເຮັດວຽກຄົນດຽວທັງອາທິດອາດເປັນຂໍ້ເສຍ', true],
        ['The ferry sails across the bay every hour.', 'เรือข้ามฟากแล่นข้ามแม่น้ำทุกชั่วโมง', 'ເຮືອຂ້າມຟາກແລ່ນຂ້າມອ່າວທຸກຊົ່ວໂມງ', false],
        ['Please add extra lime to my noodle bowl.', 'ช่วยเพิ่มมะนาวในชามก๋วยเตี๋ยวให้หน่อย', 'ກະລຸນາເພີ່ມໝາກນາວໃສ່ຖ້ວຍເຝີໃຫ້ແດ່', false]
      ]
    },
    {
      prompt: 'What other factor matters most to you before accepting the offer?',
      th: 'ปัจจัยอื่นใดที่สำคัญกับคุณมากที่สุดก่อนจะตอบรับข้อเสนองาน?',
      lo: 'ປັດໄຈອື່ນໃດທີ່ສຳຄັນຕໍ່ເຈົ້າຫຼາຍທີ່ສຸດກ່ອນຈະຕອບຮັບຂໍ້ສະເໜີ?',
      options: [
        ['Team communication is a key factor; however, the company already holds weekly video check-ins.', 'การสื่อสารในทีมเป็นปัจจัยสำคัญ อย่างไรก็ตาม บริษัทมีการประชุมวิดีโอประจำสัปดาห์อยู่แล้ว', 'ການສື່ສານໃນທີມເປັນປັດໄຈສຳຄັນ ຢ່າງໃດກໍຕາມ ບໍລິສັດມີການປະຊຸມວິດີໂອປະຈຳອາທິດຢູ່ແລ້ວ', true],
        ['My raincoat is hanging in the hallway closet.', 'เสื้อกันฝนของฉันแขวนอยู่ในตู้ตรงโถงทางเดิน', 'ເສື້ອກັນຝົນຂອງຂ້ອຍຫ້ອຍຢູ່ໃນຕູ້ທາງຍ່າງ', false],
        ['The concert starts promptly at eight-thirty.', 'คอนเสิร์ตเริ่มตรงเวลาสองทุ่มครึ่ง', 'ຄອນເສີດເລີ່ມຕົງເວລາແປດໂມງເຄິ່ງ', false]
      ]
    },
    {
      prompt: 'So after weighing every factor, are you leaning toward taking the remote role?',
      th: 'แล้วหลังจากชั่งน้ำหนักทุกปัจจัยแล้ว คุณเอนเอียงไปทางรับงานทางไกลนี้ไหม?',
      lo: 'ແລ້ວຫຼັງຈາກພິຈາລະນາທຸກປັດໄຈແລ້ວ ເຈົ້າມີແນວໂນ້ມຈະຮັບວຽກທາງໄກນີ້ບໍ?',
      options: [
        ['Yes, although I will miss office chats, the flexibility gives me a clear advantage for family life.', 'ใช่ แม้ฉันจะคิดถึงการคุยในออฟฟิศ แต่ความยืดหยุ่นให้ข้อได้เปรียบที่ชัดเจนสำหรับชีวิตครอบครัว', 'ແມ່ນ ເຖິງວ່າຂ້ອຍຈະຄິດຮອດການລົມກັນໃນຫ້ອງການ ແຕ່ຄວາມຍືດຫຍຸ່ນໃຫ້ຂໍ້ດີທີ່ຊັດເຈນສຳລັບຊີວິດຄອບຄົວ', true],
        ['The coffee beans need to be ground finer.', 'เมล็ดกาแฟต้องบดให้ละเอียดกว่านี้', 'ແກ່ນກາເຟຕ້ອງບົດໃຫ້ລະອຽດກວ່ານີ້', false],
        ['She borrowed three novels from the downtown library.', 'เธอยืมนิยายสามเล่มจากห้องสมุดกลางเมือง', 'ນາງຢືມນະວະນິຍາຍສາມຫົວຈາກຫ້ອງສະໝຸດກາງເມືອງ', false]
      ]
    }
  ],
  'lesson-129': [
    {
      prompt: 'Some team members want to launch the new app next week. Do you agree with that choice?',
      th: 'สมาชิกทีมบางคนอยากเปิดตัวแอปใหม่สัปดาห์หน้า คุณเห็นด้วยกับทางเลือกนั้นไหม?',
      lo: 'ສະມາຊິກທີມບາງຄົນຢາກເປີດໂຕແອັບໃໝ່ອາທິດໜ້າ ເຈົ້າເຫັນດີກັບທາງເລືອກນັ້ນບໍ?',
      options: [
        ['I see their point, but I politely disagree because we have not finished testing for bugs.', 'ฉันเข้าใจประเด็นของเขานะ แต่ขอเห็นต่างอย่างสุภาพเพราะเรายังทดสอบบั๊กไม่เสร็จ', 'ຂ້ອຍເຂົ້າໃຈປະເດັນຂອງເຂົາ ແຕ່ຂໍເຫັນຕ່າງຢ່າງສຸພາບເພາະພວກເຮົາຍັງທົດສອບຂໍ້ຜິດພາດບໍ່ແລ້ວ', true],
        ['The waterfall trail takes about two hours to walk.', 'เส้นทางเดินไปน้ำตกใช้เวลาเดินประมาณสองชั่วโมง', 'ເສັ້ນທາງຍ່າງໄປນ້ຳຕົກໃຊ້ເວລາຍ່າງປະມານສອງຊົ່ວໂມງ', false],
        ['My printer ran out of black ink yesterday.', 'เครื่องพิมพ์ของฉันหมึกสีดำหมดเมื่อวาน', 'ເຄື່ອງພິມຂອງຂ້ອຍໝຶກສີດຳໝົດມື້ວານນີ້', false]
      ]
    },
    {
      prompt: 'How can we reach a reasonable compromise without turning the meeting into a heated debate?',
      th: 'เราจะหาทางประนีประนอมที่สมเหตุสมผลได้อย่างไรโดยไม่ให้การประชุมกลายเป็นการโต้เถียงรุนแรง?',
      lo: 'ພວກເຮົາຈະຫາທາງປະນີປະນອມທີ່ສົມເຫດສົມຜົນໄດ້ແນວໃດໂດຍບໍ່ໃຫ້ກອງປະຊຸມກາຍເປັນການຖົກຖຽງຮຸນແຮງ?',
      options: [
        ['We could release a small beta version next week and launch publicly once every check passes.', 'เราอาจปล่อยเวอร์ชันทดลองเล็ก ๆ สัปดาห์หน้า แล้วค่อยเปิดตัวจริงเมื่อทุกการตรวจสอบผ่าน', 'ພວກເຮົາອາດປ່ອຍເວີຊັນທົດລອງນ້ອຍໆອາທິດໜ້າ ແລ້ວຄ່ອຍເປີດໂຕຈິງເມື່ອທຸກການກວດສອບຜ່ານ', true],
        ['I forgot to buy toothpaste at the convenience store.', 'ฉันลืมซื้อยาสีฟันที่ร้านสะดวกซื้อ', 'ຂ້ອຍລືມຊື້ຢາຖູແຂ້ວຢູ່ຮ້ານສະດວກຊື້', false],
        ['The sky turned orange right before sunset.', 'ท้องฟ้าเปลี่ยนเป็นสีส้มก่อนพระอาทิตย์ตกดิน', 'ທ້ອງຟ້າປ່ຽນເປັນສີສົ້ມກ່ອນຕາເວັນຕົກດິນ', false]
      ]
    },
    {
      prompt: 'Do you think the marketing lead will agree to that compromise?',
      th: 'คุณคิดว่าหัวหน้าฝ่ายการตลาดจะเห็นด้วยกับทางประนีประนอมนั้นไหม?',
      lo: 'ເຈົ້າຄິດວ່າຫົວໜ້າຝ່າຍການຕະຫຼາດຈະເຫັນດີກັບການປະນີປະນອມນັ້ນບໍ?',
      options: [
        ['Yes, because it is a reasonable choice that keeps our timeline while protecting quality.', 'เห็นด้วยแน่นอน เพราะเป็นทางเลือกที่สมเหตุสมผลซึ่งรักษากำหนดการไว้ได้พร้อมปกป้องคุณภาพ', 'ເຫັນດີແນ່ນອນ ເພາະເປັນທາງເລືອກທີ່ສົມເຫດສົມຜົນເຊິ່ງຮັກສາກຳນົດການໄວ້ໄດ້ພ້ອມປົກປ້ອງຄຸນນະພາບ', true],
        ['Could you pass the salt and pepper shaker?', 'ช่วยส่งขวดเกลือกับพริกไทยให้หน่อยได้ไหม?', 'ຊ່ວຍສົ່ງຂວດເກືອກັບພິກໄທໃຫ້ແດ່ໄດ້ບໍ?', false],
        ['The gymnasium roof was repaired last autumn.', 'หลังคาโรงยิมได้รับการซ่อมแซมเมื่อฤดูใบไม้ร่วงปีก่อน', 'ຫຼັງຄາໂຮງຍິມໄດ້ຮັບການສ້ອມແປງເມື່ອລະດູໃບໄມ້ຫຼົ່ນປີກ່ອນ', false]
      ]
    }
  ],
  'lesson-130': [
    {
      prompt: 'Our event budget is tight. What will happen if we do not set clear priorities today?',
      th: 'งบจัดงานของเราค่อนข้างจำกัด จะเกิดอะไรขึ้นถ้าวันนี้เราไม่กำหนดลำดับความสำคัญให้ชัดเจน?',
      lo: 'ງົບຈັດງານຂອງພວກເຮົາຄ່ອນຂ້າງຈຳກັດ ຈະເກີດຫຍັງຂຶ້ນຖ້າມື້ນີ້ເຮົາບໍ່ກຳນົດບູລິມະສິດໃຫ້ຊັດເຈນ?',
      options: [
        ['If we spend carelessly on extras, we will run short on essentials and face a costly consequence.', 'ถ้าเราใช้จ่ายอย่างไม่ระวังกับของเสริม เงินสำหรับสิ่งจำเป็นจะไม่พอและเจอผลที่ตามมาซึ่งสิ้นเปลือง', 'ຖ້າພວກເຮົາໃຊ້ຈ່າຍບໍ່ລະວັງກັບສິ່ງເສີມ ເງິນສຳລັບສິ່ງຈຳເປັນຈະບໍ່ພໍແລະພົບຜົນທີ່ຕາມມາອັນສິ້ນເປືອງ', true],
        ['The pottery class meets in room twelve every Saturday.', 'คลาสปั้นดินเผาเรียนที่ห้องสิบสองทุกวันเสาร์', 'ຫ້ອງຮຽນປັ້ນດິນເຜົາຮຽນຢູ່ຫ້ອງສິບສອງທຸກວັນເສົາ', false],
        ['My aunt grows orchids along her balcony.', 'ป้าของฉันปลูกกล้วยไม้ไว้ตามระเบียงบ้าน', 'ປ້າຂອງຂ້ອຍປູກດອກເຜິ້ງໄວ້ຕາມລະບຽງເຮືອນ', false]
      ]
    },
    {
      prompt: 'How can we avoid last-minute delays with the catering and sound equipment?',
      th: 'เราจะหลีกเลี่ยงความล่าช้านาทีสุดท้ายเรื่องอาหารจัดเลี้ยงและเครื่องเสียงได้อย่างไร?',
      lo: 'ພວກເຮົາຈະຫຼີກລ່ຽງຄວາມຊັກຊ້ານາທີສຸດທ້າຍເລື່ອງອາຫານແລະເຄື່ອງສຽງໄດ້ແນວໃດ?',
      options: [
        ['Unless we confirm both suppliers by Wednesday, we will risk a messy outcome on event day.', 'เว้นแต่เราจะยืนยันผู้ให้บริการทั้งสองรายภายในวันพุธ ไม่งั้นเราจะเสี่ยงได้ผลลัพธ์ที่วุ่นวายในวันงาน', 'ເວັ້ນແຕ່ວ່າພວກເຮົາຈະຢືນຢັນຜູ້ໃຫ້ບໍລິການທັງສອງພາຍໃນວັນພຸດ ບໍ່ດັ່ງນັ້ນຈະສ່ຽງໄດ້ຜົນລັບທີ່ວຸ້ນວາຍໃນມື້ງານ', true],
        ['He folded his sweaters neatly into the drawer.', 'เขาพับเสื้อกันหนาวเก็บเข้าลิ้นชักอย่างเรียบร้อย', 'ລາວພັບເສື້ອກັນໜາວເກັບໃສ່ລິ້ນຊັກຢ່າງຮຽບຮ້ອຍ', false],
        ['The pharmacy on Main Street offers free blood pressure checks.', 'ร้านขายยาบนถนนสายหลักให้บริการวัดความดันฟรี', 'ຮ້ານຂາຍຢາຢູ່ຖະໜົນໃຫຍ່ໃຫ້ບໍລິການວັດຄວາມດັນຟຣີ', false]
      ]
    },
    {
      prompt: 'Will our final schedule depend on how many guests register this week?',
      th: 'ตารางงานสุดท้ายของเราจะขึ้นอยู่กับจำนวนแขกที่ลงทะเบียนสัปดาห์นี้ไหม?',
      lo: 'ຕາຕະລາງງານສຸດທ້າຍຂອງພວກເຮົາຈະຂຶ້ນຢູ່ກັບຈຳນວນແຂກທີ່ລົງທະບຽນອາທິດນີ້ບໍ?',
      options: [
        ['Yes, if more than two hundred people register, we will book the larger hall as our top priority.', 'ใช่ ถ้ามีคนลงทะเบียนเกินสองร้อยคน เราจะจองห้องโถงที่ใหญ่ขึ้นเป็นลำดับความสำคัญแรก', 'ແມ່ນ ຖ້າມີຄົນລົງທະບຽນເກີນສອງຮ້ອຍຄົນ ພວກເຮົາຈະຈອງຫ້ອງໂຖງໃຫຍ່ຂຶ້ນເປັນບູລິມະສິດທຳອິດ', true],
        ['My iced coffee melted while I answered the phone.', 'กาแฟเย็นฉันละลายระหว่างที่รับโทรศัพท์', 'ກາເຟເຢັນຂ້ອຍລະລາຍລະຫວ່າງທີ່ຮັບໂທລະສັບ', false],
        ['The bookstore delivers orders within two days.', 'ร้านหนังสือจัดส่งคำสั่งซื้อภายในสองวัน', 'ຮ້ານປຶ້ມຈັດສົ່ງຄຳສັ່ງຊື້ພາຍໃນສອງມື້', false]
      ]
    }
  ],
  'lesson-131': [
    {
      prompt: 'We need to choose a software platform for our studio. Have you made a final decision yet?',
      th: 'เราต้องเลือกแพลตฟอร์มซอฟต์แวร์ให้สตูดิโอ คุณตัดสินใจขั้นสุดท้ายหรือยัง?',
      lo: 'ພວກເຮົາຕ້ອງເລືອກແພລດຟອມຊອບແວໃຫ້ສະຕູດິໂອ ເຈົ້າຕັດສິນໃຈຂັ້ນສຸດທ້າຍແລ້ວຫຼືຍັງ?',
      options: [
        ['Not yet; before we make a final decision, I want to consider every suggestion from the designers.', 'ยังเลย ก่อนที่เราจะตัดสินใจขั้นสุดท้าย ฉันอยากพิจารณาทุกข้อเสนอแนะจากทีมดีไซเนอร์ก่อน', 'ຍັງເທື່ອ ກ່ອນທີ່ເຮົາຈະຕັດສິນໃຈຂັ້ນສຸດທ້າຍ ຂ້ອຍຢາກພິຈາລະນາທຸກຂໍ້ສະເໜີແນະຈາກທີມອອກແບບກ່ອນ', true],
        ['The neighborhood cat sleeps under the mango tree.', 'แมวแถวบ้านชอบนอนใต้ต้นมะม่วง', 'ແມວແຖວບ້ານມັກນອນຢູ່ກ້ອງຕົ້ນໝາກມ່ວງ', false],
        ['We watched a documentary about deep sea whales.', 'เราดูสารคดีเกี่ยวกับวาฬใต้ทะเลลึก', 'ພວກເຮົາເບິ່ງສາລະຄະດີກ່ຽວກັບປາວານທະເລເລິກ', false]
      ]
    },
    {
      prompt: 'Which option would you recommend if our top concern is ease of use?',
      th: 'คุณจะแนะนำตัวเลือกไหนถ้าข้อกังวลหลักของเราคือความใช้งานง่าย?',
      lo: 'ເຈົ້າຈະແນະນຳຕົວເລືອກໃດຖ້າຄວາມກັງວົນຫຼັກຂອງເຮົາແມ່ນຄວາມໃຊ້ງານງ່າຍ?',
      options: [
        ['I recommend the cloud tool, though we should also test one cheaper alternative first.', 'ฉันแนะนำเครื่องมือบนคลาวด์ แม้ว่าเราควรลองทางเลือกอื่นที่ถูกกว่าอีกสักตัวก่อนด้วย', 'ຂ້ອຍແນະນຳເຄື່ອງມືເທິງຄລາວ ເຖິງວ່າພວກເຮົາຄວນທົດລອງທາງເລືອກອື່ນທີ່ຖືກກວ່າອີກໂຕໜຶ່ງກ່ອນ', true],
        ['Please wipe the dining table with a damp cloth.', 'กรุณาเช็ดโต๊ะอาหารด้วยผ้าหมาด ๆ', 'ກະລຸນາເຊັດໂຕະກິນເຂົ້າດ້ວຍຜ້າຊຸ່ມ', false],
        ['My flight lands at terminal two around noon.', 'เที่ยวบินของฉันลงจอดที่อาคารสองราวเที่ยงวัน', 'ຖ້ຽວບິນຂອງຂ້ອຍລົງຈອດຢູ່ອາຄານສອງປະມານທ່ຽງວັນ', false]
      ]
    },
    {
      prompt: 'When should we meet again to announce our final decision to the team?',
      th: 'เราควรนัดเจอกันอีกครั้งเมื่อไรเพื่อประกาศการตัดสินใจขั้นสุดท้ายให้ทีมทราบ?',
      lo: 'ພວກເຮົາຄວນນັດພົບກັນອີກເມື່ອໃດເພື່ອປະກາດການຕັດສິນໃຈຂັ້ນສຸດທ້າຍໃຫ້ທີມຮູ້?',
      options: [
        ['Let us review the trial results on Thursday so we can make a confident decision by Friday.', 'เรามาดูผลทดลองวันพฤหัสกัน เพื่อจะได้ตัดสินใจอย่างมั่นใจภายในวันศุกร์', 'ພວກເຮົາມາເບິ່ງຜົນທົດລອງວັນພະຫັດ ເພື່ອຈະໄດ້ຕັດສິນໃຈຢ່າງໝັ້ນໃຈພາຍໃນວັນສຸກ', true],
        ['The soccer field is muddy after last night’s storm.', 'สนามฟุตบอลเปียกโคลนหลังพายุเมื่อคืน', 'ສະໜາມບານເຕະເປື້ອນຕົມຫຼັງພາຍຸຄືນກາຍ', false],
        ['Could I get a receipt for these two notebooks?', 'ขอใบเสร็จสำหรับสมุดสองเล่มนี้ได้ไหม?', 'ຂໍໃບບິນສຳລັບປຶ້ມຂຽນສອງຫົວນີ້ໄດ້ບໍ?', false]
      ]
    }
  ],
  'lesson-132': [
    {
      prompt: 'We tested both training schedules for a month. What conclusion did your team reach?',
      th: 'เราทดลองตารางอบรมทั้งสองแบบมาหนึ่งเดือนแล้ว ทีมของคุณได้ข้อสรุปว่าอย่างไร?',
      lo: 'ພວກເຮົາທົດລອງຕາຕະລາງຝຶກອົບຮົມທັງສອງແບບມາໜຶ່ງເດືອນແລ້ວ ທີມຂອງເຈົ້າໄດ້ຂໍ້ສະຫຼຸບແນວໃດ?',
      options: [
        ['Short daily workshops produced higher scores; therefore, we believe that approach is far wiser.', 'เวิร์กช็อปสั้น ๆ รายวันให้คะแนนสูงกว่า ดังนั้น เราจึงเชื่อว่าแนวทางนั้นฉลาดรอบคอบกว่ามาก', 'ການຝຶກສັ້ນໆປະຈຳວັນໃຫ້ຄະແນນສູງກວ່າ ດັ່ງນັ້ນ ພວກເຮົາຈຶ່ງເຊື່ອວ່າແນວທາງນັ້ນສະຫຼາດຮອບຄອບກວ່າຫຼາຍ', true],
        ['The bicycle chain needs a drop of oil.', 'โซ่จักรยานต้องหยอดน้ำมันสักหยด', 'ໂສ້ລົດຖີບຕ້ອງຢອດນ້ຳມັນຈັກໜ້ອຍ', false],
        ['I bought fresh jasmine flowers near the market entrance.', 'ฉันซื้อดอกมะลิสดแถวทางเข้าตลาด', 'ຂ້ອຍຊື້ດອກມະລິສົດແຖວທາງເຂົ້າຕະຫຼາດ', false]
      ]
    },
    {
      prompt: 'How will you convince the board to approve this new approach?',
      th: 'คุณจะโน้มน้าวใจคณะกรรมการให้อนุมัติแนวทางใหม่นี้อย่างไร?',
      lo: 'ເຈົ້າຈະຊັກຈູງໃຈຄະນະກຳມະການໃຫ້ອະນຸມັດແນວທາງໃໝ່ນີ້ແນວໃດ?',
      options: [
        ['We will show clear before-and-after results; as a result, they will see it is a wise investment.', 'เราจะแสดงผลก่อนและหลังอย่างชัดเจน ส่งผลให้พวกเขาเห็นว่านี่เป็นการลงทุนที่ฉลาดรอบคอบ', 'ພວກເຮົາຈະສະແດງຜົນກ່ອນແລະຫຼັງຢ່າງຊັດເຈນ ຜົນທີ່ຕາມມາຄືເຂົາຈະເຫັນວ່ານີ້ເປັນການລົງທຶນທີ່ສະຫຼາດຮອບຄອບ', true],
        ['My glasses fogged up when I stepped outside.', 'แว่นตาฉันเป็นฝ้าตอนก้าวออกไปข้างนอก', 'ແວ່ນຕາຂ້ອຍເປັນຝ້າຕອນຍ່າງອອກໄປຂ້າງນອກ', false],
        ['The grilled chicken smells delicious from the street.', 'ไก่ย่างส่งกลิ่นหอมมาจากริมถนน', 'ປີ້ງໄກ່ສົ່ງກິ່ນຫອມມາຈາກແຄມທາງ', false]
      ]
    },
    {
      prompt: 'Do you trust your team’s judgement on rolling it out across all branches?',
      th: 'คุณเชื่อมั่นในวิจารณญาณของทีมในการขยายผลไปทุกสาขาไหม?',
      lo: 'ເຈົ້າເຊື່ອໝັ້ນໃນວິຈາລະນະຍານຂອງທີມໃນການຂະຫຍາຍຜົນໄປທຸກສາຂາບໍ?',
      options: [
        ['Yes, their conclusion is backed by real data; therefore, I fully trust their judgement.', 'เชื่อสิ ข้อสรุปของพวกเขามีข้อมูลจริงรองรับ ดังนั้น ฉันจึงเชื่อมั่นในวิจารณญาณของพวกเขาเต็มที่', 'ເຊື່ອແທ້ ຂໍ້ສະຫຼຸບຂອງພວກເຂົາມີຂໍ້ມູນຈິງຮອງຮັບ ດັ່ງນັ້ນ ຂ້ອຍຈຶ່ງເຊື່ອໝັ້ນໃນວິຈາລະນະຍານຂອງພວກເຂົາເຕັມທີ່', true],
        ['Please remind me to water the balcony ferns tonight.', 'ช่วยเตือนฉันรดน้ำเฟิร์นที่ระเบียงคืนนี้ด้วยนะ', 'ຊ່ວຍເຕືອນຂ້ອຍຫົດນ້ຳຜັກກູດຢູ່ລະບຽງຄືນນີ້ແດ່ເດີ', false],
        ['The laundromat down the lane stays open late.', 'ร้านซักผ้าท้ายซอยเปิดถึงดึก', 'ຮ້ານຊັກເຄື່ອງທ້າຍຮ່ອມເປີດຮອດເດິກ', false]
      ]
    }
  ],
  'lesson-133': [
    {
      prompt: 'I heard you are preparing to apply for a project coordinator position. Is your resume ready?',
      th: 'ได้ข่าวว่าคุณกำลังเตรียมสมัครตำแหน่งผู้ประสานงานโครงการ เรซูเม่พร้อมหรือยัง?',
      lo: 'ໄດ້ຂ່າວວ່າເຈົ້າກຳລັງກຽມສະໝັກຕຳແໜ່ງຜູ້ປະສານງານໂຄງການ ຊີວະປະຫວັດຫຍໍ້ພ້ອມແລ້ວບໍ?',
      options: [
        ['Almost! Before applying, I am updating my resume to highlight my newest qualifications.', 'เกือบแล้ว ก่อนยื่นสมัครงาน ฉันกำลังอัปเดตเรซูเม่เพื่อเน้นคุณสมบัติล่าสุดของตัวเอง', 'ເກືອບແລ້ວ ກ່ອນສະໝັກວຽກ ຂ້ອຍກຳລັງອັບເດດຊີວະປະຫວັດຫຍໍ້ເພື່ອເນັ້ນຄຸນວຸດທິຫຼ້າສຸດ', true],
        ['The mango ice cream melted in the sun.', 'ไอศกรีมมะม่วงละลายกลางแดด', 'ກະແລັມໝາກມ່ວງລະລາຍກາງແດດ', false],
        ['We took a long walk along the riverbank after lunch.', 'เราไปเดินเล่นริมแม่น้ำหลังมื้อเที่ยง', 'ພວກເຮົາໄປຍ່າງຫຼິ້ນແຄມແມ່ນ້ຳຫຼັງເຂົ້າທ່ຽງ', false]
      ]
    },
    {
      prompt: 'What makes a candidate stand out when dozens of people apply for the same career role?',
      th: 'อะไรทำให้ผู้สมัครโดดเด่นขึ้นมาเมื่อมีคนหลายสิบคนสมัครตำแหน่งอาชีพเดียวกัน?',
      lo: 'ແມ່ນຫຍັງເຮັດໃຫ້ຜູ້ສະໝັກໂດດເດັ່ນຂຶ້ນມາເມື່ອມີຄົນຫຼາຍສິບຄົນສະໝັກຕຳແໜ່ງດຽວກັນ?',
      options: [
        ['After researching the company, tailoring your resume to match the exact position helps you stand out.', 'หลังจากศึกษาข้อมูลบริษัทแล้ว การปรับเรซูเม่ให้ตรงกับตำแหน่งงานนั้นโดยเฉพาะจะช่วยให้คุณโดดเด่น', 'ຫຼັງຈາກສຶກສາຂໍ້ມູນບໍລິສັດແລ້ວ ການປັບຊີວະປະຫວັດຫຍໍ້ໃຫ້ກົງກັບຕຳແໜ່ງງານນັ້ນຈະຊ່ວຍໃຫ້ໂດດເດັ່ນ', true],
        ['My suitcase weighs nineteen kilograms on the scale.', 'กระเป๋าเดินทางของฉันหนักสิบเก้ากิโลกรัมบนตาชั่ง', 'ກະເປົາເດີນທາງຂອງຂ້ອຍໜັກສິບເກົ້າກິໂລກຣາມ', false],
        ['Please close the curtains before turning on the projector.', 'กรุณาปิดผ้าม่านก่อนเปิดเครื่องฉายภาพ', 'ກະລຸນາປິດຜ້າກັ້ງກ່ອນເປີດເຄື່ອງສາຍພາບ', false]
      ]
    },
    {
      prompt: 'What will you do right after submitting your application online?',
      th: 'คุณจะทำอะไรต่อทันทีหลังจากส่งใบสมัครทางออนไลน์เสร็จ?',
      lo: 'ເຈົ້າຈະເຮັດຫຍັງຕໍ່ທັນທີຫຼັງຈາກສົ່ງໃບສະໝັກທາງອອນລາຍແລ້ວ?',
      options: [
        ['After submitting it, I will organize my portfolio and prepare stories about my career goals.', 'หลังจากส่งใบสมัครแล้ว ฉันจะจัดแฟ้มผลงานและเตรียมเรื่องราวเกี่ยวกับเส้นทางอาชีพของฉัน', 'ຫຼັງຈາກສົ່ງໃບສະໝັກແລ້ວ ຂ້ອຍຈະຈັດແຟ້ມຜົນງານແລະກຽມເລື່ອງກ່ຽວກັບເສັ້ນທາງອາຊີບ', true],
        ['The soup pot is simmering on the back burner.', 'หม้อซุปกำลังเดือดปุด ๆ บนเตาด้านหลัง', 'ໝໍ້ແກງກຳລັງຟົດຢູ່ເທິງເຕົາດ້ານຫຼັງ', false],
        ['He returned the library books before the due date.', 'เขาคืนหนังสือห้องสมุดก่อนวันครบกำหนด', 'ລາວສົ່ງປຶ້ມຫ້ອງສະໝຸດຄືນກ່ອນມື້ຄົບກຳນົດ', false]
      ]
    }
  ],
  'lesson-134': [
    {
      prompt: 'You have your big job interview tomorrow! How will you talk about your main strength?',
      th: 'พรุ่งนี้คุณมีสัมภาษณ์งานสำคัญแล้ว คุณจะพูดถึงจุดแข็งหลักของตัวเองอย่างไร?',
      lo: 'ມື້ອື່ນເຈົ້າມີສຳພາດວຽກສຳຄັນແລ້ວ ເຈົ້າຈະເວົ້າເຖິງຈຸດແຂງຫຼັກຂອງຕົນເອງແນວໃດ?',
      options: [
        ['During the interview, I will explain my strength in problem-solving using a real project example.', 'ระหว่างการสัมภาษณ์ ฉันจะอธิบายจุดแข็งด้านการแก้ปัญหาโดยยกตัวอย่างโปรเจกต์จริง', 'ລະຫວ່າງການສຳພາດ ຂ້ອຍຈະອະທິບາຍຈຸດແຂງດ້ານການແກ້ບັນຫາໂດຍຍົກຕົວຢ່າງໂຄງການຈິງ', true],
        ['The pharmacy sells vitamin C tablets by the box.', 'ร้านขายยาขายวิตามินซีเป็นกล่อง', 'ຮ້ານຂາຍຢາຂາຍວິຕາມິນຊີເປັນກ່ອງ', false],
        ['We planted three rows of cherry tomatoes yesterday.', 'เมื่อวานเราปลูกมะเขือเทศราชินีสามแถว', 'ມື້ວານພວກເຮົາປູກໝາກເລັ່ນນ້ອຍສາມແຖວ', false]
      ]
    },
    {
      prompt: 'What if the employer asks you to describe a weakness during the conversation?',
      th: 'แล้วถ้านายจ้างถามให้คุณอธิบายจุดอ่อนระหว่างการสนทนาล่ะ?',
      lo: 'ແລ້ວຖ້ານາຍຈ້າງຖາມໃຫ້ເຈົ້າອະທິບາຍຈຸດອ່ອນລະຫວ່າງການສົນທະນາເດ?',
      options: [
        ['I will mention one honest weakness and immediately show how I am improving it as an employee.', 'ฉันจะบอกจุดอ่อนตามจริงหนึ่งข้อแล้วแสดงให้เห็นทันทีว่าฉันกำลังปรับปรุงมันอย่างไรในฐานะพนักงาน', 'ຂ້ອຍຈະບອກຈຸດອ່ອນຕາມຈິງໜຶ່ງຂໍ້ແລ້ວສະແດງໃຫ້ເຫັນທັນທີວ່າຂ້ອຍກຳລັງປັບປຸງມັນແນວໃດ', true],
        ['The express bus stops twice before reaching the border.', 'รถด่วนจอดแวะสองครั้งก่อนถึงชายแดน', 'ລົດດ່ວນຈອດສອງຄັ້ງກ່ອນຮອດຊາຍແດນ', false],
        ['My brother baked banana bread for breakfast.', 'น้องชายฉันอบเค้กกล้วยหอมสำหรับมื้อเช้า', 'ນ້ອງຊາຍຂ້ອຍອົບເຂົ້າໜົມກ້ວຍສຳລັບເຂົ້າເຊົ້າ', false]
      ]
    },
    {
      prompt: 'Do you think they are planning to hire someone for the role this month?',
      th: 'คุณคิดว่าพวกเขาวางแผนจะจ้างคนเข้าทำงานในตำแหน่งนี้ภายในเดือนนี้ไหม?',
      lo: 'ເຈົ້າຄິດວ່າພວກເຂົາວາງແຜນຈະຈ້າງຄົນເຂົ້າເຮັດວຽກໃນຕຳແໜ່ງນີ້ພາຍໃນເດືອນນີ້ບໍ?',
      options: [
        ['Yes, the employer said they want to hire the right employee before the new quarter begins.', 'ใช่ นายจ้างบอกว่าพวกเขาอยากจ้างพนักงานที่เหมาะสมก่อนเริ่มไตรมาสใหม่', 'ແມ່ນ ນາຍຈ້າງບອກວ່າພວກເຂົາຢາກຈ້າງພະນັກງານທີ່ເໝາະສົມກ່ອນເລີ່ມໄຕມາດໃໝ່', true],
        ['Please put the wet towel out on the drying rack.', 'กรุณาเอาผ้าขนหนูเปียกไปตากที่ราวตากผ้า', 'ກະລຸນາເອົາຜ້າເຊັດໂຕປຽກໄປຕາກຢູ່ຮາວຕາກ', false],
        ['The violin concert received warm reviews online.', 'คอนเสิร์ตไวโอลินได้รับคำวิจารณ์ที่ดีทางออนไลน์', 'ຄອນເສີດໄວໂອລິນໄດ້ຮັບຄຳຊົມເຊີຍທາງອອນລາຍ', false]
      ]
    }
  ],
  'lesson-135': [
    {
      prompt: 'Your project group always finishes on time! What makes your team so efficient?',
      th: 'กลุ่มโปรเจกต์ของคุณทำงานเสร็จตรงเวลาเสมอเลย อะไรทำให้ทีมของคุณมีประสิทธิภาพมากขนาดนี้?',
      lo: 'ກຸ່ມໂຄງການຂອງເຈົ້າເຮັດວຽກແລ້ວຕົງເວລາສະເໝີເລີຍ ແມ່ນຫຍັງເຮັດໃຫ້ທີມຂອງເຈົ້າມີປະສິດທິພາບຫຼາຍ?',
      options: [
        ['When everyone shares clear responsibility and collaborates openly, our workflow stays very efficient.', 'เมื่อทุกคนแบ่งความรับผิดชอบชัดเจนและร่วมมือกันอย่างเปิดกว้าง การทำงานของเราก็มีประสิทธิภาพมาก', 'ເມື່ອທຸກຄົນແບ່ງຄວາມຮັບຜິດຊອບຊັດເຈນແລະຮ່ວມມືກັນຢ່າງເປີດກວ້າງ ການເຮັດວຽກຂອງເຮົາກໍມີປະສິດທິພາບຫຼາຍ', true],
        ['The coastal road offers stunning views of the sea.', 'ถนนเลียบชายฝั่งมีวิวทะเลที่งดงามมาก', 'ຖະໜົນລຽບແຄມທະເລມີວິວທະເລທີ່ສວຍງາມຫຼາຍ', false],
        ['I bought a wooden cutting board for the kitchen.', 'ฉันซื้อเขียงไม้ใหม่สำหรับห้องครัว', 'ຂ້ອຍຊື້ຂຽງໄມ້ໃໝ່ສຳລັບຫ້ອງຄົວ', false]
      ]
    },
    {
      prompt: 'How do you handle feedback when someone’s part of the task needs revision?',
      th: 'คุณจัดการเรื่องข้อเสนอแนะอย่างไรเมื่อส่วนงานของใครบางคนต้องแก้ไข?',
      lo: 'ເຈົ້າຈັດການເລື່ອງຄຳຕິຊົມແນວໃດເມື່ອສ່ວນວຽກຂອງໃຜຄົນໜຶ່ງຕ້ອງໄດ້ແກ້ໄຂ?',
      options: [
        ['When we give honest, kind feedback early, reliable teammates fix issues without feeling defensive.', 'เมื่อเราให้ฟีดแบ็กอย่างตรงไปตรงมาและสุภาพตั้งแต่เนิ่น ๆ เพื่อนร่วมทีมที่พึ่งพาได้ก็แก้ปัญหาได้โดยไม่เสียความรู้สึก', 'ເມື່ອເຮົາໃຫ້ຄຳຕິຊົມຢ່າງກົງໄປກົງມາແລະສຸພາບແຕ່ຫົວທີ ໝູ່ຮ່ວມທີມທີ່ໜ້າເຊື່ອຖືກໍແກ້ບັນຫາໄດ້ໂດຍບໍ່ເສຍໃຈ', true],
        ['My bicycle tire went flat near the park gate.', 'ยางรถจักรยานของฉันแบนแถวประตูสวนสาธารณะ', 'ຢາງລົດຖີບຂອງຂ້ອຍແປຢູ່ແຖວປະຕູສວນສາທາລະນະ', false],
        ['We ordered iced green tea with honey.', 'เราสั่งชาเขียวเย็นใส่น้ำผึ้ง', 'ພວກເຮົາສັ່ງຊາຂຽວເຢັນໃສ່ນ້ຳເຜິ້ງ', false]
      ]
    },
    {
      prompt: 'What kind of leadership helps a new team collaborate smoothly from week one?',
      th: 'ภาวะผู้นำแบบไหนที่ช่วยให้ทีมใหม่ร่วมมือกันทำงานได้อย่างราบรื่นตั้งแต่สัปดาห์แรก?',
      lo: 'ພາວະຜູ້ນຳແບບໃດທີ່ຊ່ວຍໃຫ້ທີມໃໝ່ຮ່ວມມືກັນເຮັດວຽກໄດ້ຢ່າງລາບລື່ນຕັ້ງແຕ່ອາທິດທຳອິດ?',
      options: [
        ['When leadership listens to every voice and sets fair goals, people collaborate with genuine trust.', 'เมื่อผู้นำรับฟังทุกเสียงและตั้งเป้าหมายอย่างเป็นธรรม ทุกคนก็จะร่วมมือกันด้วยความไว้วางใจอย่างแท้จริง', 'ເມື່ອຜູ້ນຳຮັບຟັງທຸກສຽງແລະຕັ້ງເປົ້າໝາຍຢ່າງເປັນທຳ ທຸກຄົນກໍຈະຮ່ວມມືກັນດ້ວຍຄວາມໄວ້ວາງໃຈແທ້ຈິງ', true],
        ['The winter coat is stored in the top wardrobe.', 'เสื้อโค้ตหน้าหนาวเก็บไว้บนตู้เสื้อผ้าชั้นบน', 'ເສື້ອກັນໜາວເກັບໄວ້ໃນຕູ້ເສື້ອຜ້າຊັ້ນເທິງ', false],
        ['Please pass me the blue marker by the whiteboard.', 'ช่วยส่งปากกาไวท์บอร์ดสีน้ำเงินข้างกระดานให้หน่อย', 'ຊ່ວຍສົ່ງປາກກາສີຟ້າຂ້າງກະດານໃຫ້ແດ່', false]
      ]
    }
  ],
  'lesson-136': [
    {
      prompt: 'Thanks for sending over your proposal. Are you ready to discuss the contract terms today?',
      th: 'ขอบคุณที่ส่งข้อเสนอโครงการมาครับ วันนี้พร้อมคุยรายละเอียดเงื่อนไขสัญญาหรือยัง?',
      lo: 'ຂອບໃຈທີ່ສົ່ງຂໍ້ສະເໜີໂຄງການມາ ມື້ນີ້ພ້ອມລົມລາຍລະອຽດເງື່ອນໄຂສັນຍາແລ້ວບໍ?',
      options: [
        ['Yes, thank you. Before signing the contract, could we negotiate a more realistic delivery schedule?', 'พร้อมครับ ขอบคุณมาก ก่อนเซ็นสัญญา เราขอเจรจาตารางส่งมอบที่เป็นไปได้จริงมากกว่านี้ได้ไหม?', 'ພ້ອມແລ້ວ ຂອບໃຈຫຼາຍ ກ່ອນເຊັນສັນຍາ ພວກເຮົາຂໍເຈລະຈາຕາຕະລາງສົ່ງມອບທີ່ເປັນໄປໄດ້ຈິງກວ່ານີ້ໄດ້ບໍ?', true],
        ['I bought two bunches of grapes from the fruit vendor.', 'ฉันซื้อองุ่นสองพวงจากพ่อค้าผลไม้', 'ຂ້ອຍຊື້ໝາກອາງຸ່ນສອງພວງຈາກພໍ່ຄ້າໝາກໄມ້', false],
        ['The library quiet zone is behind the stairs.', 'โซนเงียบของห้องสมุดอยู่ด้านหลังบันได', 'ເຂດງຽບຂອງຫ້ອງສະໝຸດຢູ່ດ້ານຫຼັງຂັ້ນໄດ', false]
      ]
    },
    {
      prompt: 'What timeline would work better for both your team and our international clientele?',
      th: 'กรอบเวลาแบบไหนที่จะเหมาะกับทั้งทีมของคุณและกลุ่มลูกค้าต่างชาติของเรา?',
      lo: 'ໄລຍະເວລາແບບໃດທີ່ຈະເໝາະກັບທັງທີມຂອງເຈົ້າແລະກຸ່ມລູກຄ້າຕ່າງປະເທດຂອງພວກເຮົາ?',
      options: [
        ['Would it be possible to extend phase one by two weeks so we can serve your clientele smoothly?', 'จะเป็นไปได้ไหมที่จะขยายเฟสแรกออกไปสองสัปดาห์เพื่อให้เราบริการกลุ่มลูกค้าของคุณได้อย่างราบรื่น?', 'ຈະເປັນໄປໄດ້ບໍທີ່ຈະຂະຫຍາຍໄລຍະທຳອິດອອກໄປສອງອາທິດເພື່ອໃຫ້ເຮົາບໍລິການກຸ່ມລູກຄ້າຂອງທ່ານໄດ້ຢ່າງລາບລື່ນ?', true],
        ['My phone screen cracked when it slipped off the sofa.', 'หน้าจอมือถือฉันร้าวตอนมันลื่นตกจากโซฟา', 'ໜ້າຈໍໂທລະສັບຂ້ອຍແຕກຕອນມັນຕົກຈາກໂຊຟາ', false],
        ['We hiked to the lookout point before sunrise.', 'เราเดินป่าขึ้นไปจุดชมวิวก่อนพระอาทิตย์ขึ้น', 'ພວກເຮົາຍ່າງປ່າຂຶ້ນໄປຈຸດຊົມວິວກ່ອນຕາເວັນຂຶ້ນ', false]
      ]
    },
    {
      prompt: 'That sounds fair. Shall we update the agreement and send the revised version by tomorrow?',
      th: 'ฟังดูยุติธรรมดี เราอัปเดตข้อตกลงแล้วส่งฉบับแก้ไขภายในพรุ่งนี้เลยดีไหม?',
      lo: 'ຟັງເບິ່ງຍຸຕິທຳດີ ພວກເຮົາອັບເດດຂໍ້ຕົກລົງແລ້ວສົ່ງສະບັບແກ້ໄຂພາຍໃນມື້ອື່ນເລີຍດີບໍ?',
      options: [
        ['Could we review the final agreement together tomorrow morning so both sides feel completely confident?', 'เราช่วยกันทบทวนข้อตกลงฉบับสุดท้ายพรุ่งนี้เช้าได้ไหม เพื่อที่ทั้งสองฝ่ายจะมั่นใจเต็มที่?', 'ພວກເຮົາທົບທວນຂໍ້ຕົກລົງສະບັບສຸດທ້າຍນຳກັນມື້ອື່ນເຊົ້າໄດ້ບໍ ເພື່ອທັງສອງຝ່າຍຈະໝັ້ນໃຈເຕັມທີ່?', true],
        ['The jasmine rice finished cooking ten minutes ago.', 'ข้าวหอมมะลิหุงสุกเมื่อสิบนาทีที่แล้ว', 'ເຂົ້າຫອມມະລິຫຸງສຸກເມື່ອສິບນາທີກ່ອນ', false],
        ['Please take your shoes off before entering the studio.', 'กรุณาถอดรองเท้าก่อนเข้าสตูดิโอ', 'ກະລຸນາຖອດເກີບກ່ອນເຂົ້າສະຕູດິໂອ', false]
      ]
    }
  ],
  'lesson-137': [
    {
      prompt: 'Nadia is smiling from ear to ear after leaving the director’s office! What do you think happened?',
      th: 'นาเดียเดินออกจากห้องผู้อำนวยการพร้อมรอยยิ้มกว้างเลย คุณคิดว่าเกิดอะไรขึ้น?',
      lo: 'ນາເດຍຍ່າງອອກຈາກຫ້ອງຜູ້ອຳນວຍການພ້ອມຮອຍຍິ້ມກວ້າງເລີຍ ເຈົ້າຄິດວ່າເກີດຫຍັງຂຶ້ນ?',
      options: [
        ['She must have earned that promotion because she led two successful training workshops this year.', 'เธอต้องได้รับการเลื่อนตำแหน่งนั้นแน่ ๆ เพราะปีนี้เธอนำเวิร์กช็อปอบรมสำเร็จถึงสองครั้ง', 'ນາງຕ້ອງໄດ້ເລື່ອນຕຳແໜ່ງນັ້ນແນ່ນອນ ເພາະປີນີ້ນາງນຳການຝຶກອົບຮົມສຳເລັດເຖິງສອງຄັ້ງ', true],
        ['The streetlamps along the canal switch on at dusk.', 'ไฟถนนริมคลองเปิดอัตโนมัติตอนพลบค่ำ', 'ໄຟຖະໜົນແຄມຄອງເປີດອັດຕະໂນມັດຕອນຄ່ຳ', false],
        ['I left my umbrella on the back seat of the van.', 'ฉันลืมร่มไว้ที่เบาะหลังของรถตู้', 'ຂ້ອຍລືມຄັນຮົ່ມໄວ້ເບາະຫຼັງຂອງລົດຕູ້', false]
      ]
    },
    {
      prompt: 'Will she be supervising the new interns in the marketing department now?',
      th: 'ตอนนี้เธอจะได้กำกับดูแลนักศึกษาฝึกงานใหม่ในแผนกการตลาดด้วยไหม?',
      lo: 'ຕອນນີ້ນາງຈະໄດ້ກຳກັບດູແລນັກສຶກສາຝຶກງານໃໝ່ໃນພະແນກການຕະຫຼາດນຳບໍ?',
      options: [
        ['She might supervise the entire junior team in her department; she is always so professional.', 'เธออาจจะได้กำกับดูแลทีมรุ่นน้องทั้งแผนกเลยก็ได้ เธอทำงานอย่างมืออาชีพเสมอ', 'ນາງອາດຈະໄດ້ກຳກັບດູແລທີມລຸ້ນນ້ອງທັງພະແນກເລີຍກໍໄດ້ ນາງເຮັດວຽກຢ່າງມືອາຊີບສະເໝີ', true],
        ['The bakery puts fresh croissants out at seven.', 'ร้านเบเกอรีนำครัวซองต์อบใหม่มาวางตอนเจ็ดโมง', 'ຮ້ານເຂົ້າຈີ່ເອົາເຂົ້າໜົມອົບໃໝ່ມາວາງຕອນເຈັດໂມງ', false],
        ['My nephew learned to swim at the community pool.', 'หลานชายฉันหัดว่ายน้ำที่สระชุมชน', 'ຫຼານຊາຍຂ້ອຍຫັດລອຍນ້ຳຢູ່ສະລອຍນ້ຳຊຸມຊົນ', false]
      ]
    },
    {
      prompt: 'Wait—could the director have rejected her training proposal instead?',
      th: 'เดี๋ยวนะ หรือว่าผู้อำนวยการอาจปฏิเสธข้อเสนอการอบรมของเธอกันแน่?',
      lo: 'ດຽວກ່ອນ ຫຼືວ່າຜູ້ອຳນວຍການອາດປະຕິເສດຂໍ້ສະເໜີການຝຶກອົບຮົມຂອງນາງກັນແທ້?',
      options: [
        ['No, it cannot be bad news—look, the whole department is clapping and congratulating her!', 'ไม่หรอก ไม่มีทางเป็นข่าวร้ายได้เลย ดูสิ ทั้งแผนกกำลังปรบมือและแสดงความยินดีกับเธออยู่!', 'ບໍ່ດອກ ບໍ່ມີທາງເປັນຂ່າວຮ້າຍໄດ້ເລີຍ ເບິ່ງແມະ ທັງພະແນກກຳລັງຕົບມືແລະສະແດງຄວາມຍິນດີກັບນາງ!', true],
        ['The hardware store sells paint rollers on aisle three.', 'ร้านฮาร์ดแวร์ขายลูกกลิ้งทาสีอยู่ช่องสาม', 'ຮ້ານຂາຍອຸປະກອນຂາຍລູກກິ້ງທາສີຢູ່ຊ່ອງສາມ', false],
        ['We boiled sweet corn for an afternoon snack.', 'เราต้มข้าวโพดหวานเป็นของว่างยามบ่าย', 'ພວກເຮົາຕົ້ມສາລີຫວານເປັນຂອງວ່າງຕອນບ່າຍ', false]
      ]
    }
  ],
  'lesson-138': [
    {
      prompt: 'Your workplace seems much calmer this quarter. Did management change its policy on overtime?',
      th: 'ไตรมาสนี้สถานที่ทำงานของคุณดูผ่อนคลายขึ้นมาก ฝ่ายบริหารเปลี่ยนนโยบายเรื่องการทำงานล่วงเวลาหรือเปล่า?',
      lo: 'ໄຕມາດນີ້ບ່ອນເຮັດວຽກຂອງເຈົ້າເບິ່ງຜ່ອນຄາຍຂຶ້ນຫຼາຍ ຝ່າຍບໍລິຫານປ່ຽນນະໂຍບາຍເລື່ອງເຮັດວຽກລ່ວງເວລາບໍ?',
      options: [
        ['Yes, they set clear boundaries on overtime so that staff can rest and avoid burnout.', 'ใช่ พวกเขากำหนดขอบเขตเรื่องทำงานล่วงเวลาชัดเจนเพื่อที่พนักงานจะได้พักผ่อนและไม่หมดไฟ', 'ແມ່ນ ພວກເຂົາກຳນົດຂອບເຂດເລື່ອງເຮັດວຽກລ່ວງເວລາຊັດເຈນເພື່ອພະນັກງານຈະໄດ້ພັກຜ່ອນແລະບໍ່ໝົດໄຟ', true],
        ['The airport express train takes twenty-five minutes.', 'รถไฟด่วนไปสนามบินใช้เวลายี่สิบห้านาที', 'ລົດໄຟດ່ວນໄປສະໜາມບິນໃຊ້ເວລາຊາວຫ້ານາທີ', false],
        ['I misplaced my library card inside my backpack.', 'ฉันทำบัตรห้องสมุดหายอยู่ในกระเป๋าเป้', 'ຂ້ອຍເຮັດບັດຫ້ອງສະໝຸດຫຼົງຢູ່ໃນກະເປົາເປ້', false]
      ]
    },
    {
      prompt: 'Did limiting overtime hurt your team’s overall productivity?',
      th: 'การจำกัดชั่วโมงทำงานล่วงเวลาส่งผลเสียต่อผลิตภาพโดยรวมของทีมไหม?',
      lo: 'ການຈຳກັດຊົ່ວໂມງເຮັດວຽກລ່ວງເວລາສົ່ງຜົນເສຍຕໍ່ປະສິດທິພາບການຜະລິດໂດຍລວມຂອງທີມບໍ?',
      options: [
        ['Actually, our productivity rose because rested staff focus better during regular hours.', 'ความจริงแล้ว ผลิตภาพของเราเพิ่มขึ้นด้วยซ้ำ เพราะพนักงานที่ได้พักเต็มที่มีสมาธิดีขึ้นในเวลางานปกติ', 'ຄວາມຈິງແລ້ວ ປະສິດທິພາບຂອງເຮົາເພີ່ມຂຶ້ນຊ້ຳ ເພາະພະນັກງານທີ່ໄດ້ພັກເຕັມທີ່ມີສະມາທິດີຂຶ້ນໃນໂມງວຽກປົກກະຕິ', true],
        ['The tailor shortened my trousers in two days.', 'ช่างตัดเสื้อแก้ขากางเกงให้ฉันเสร็จในสองวัน', 'ຊ່າງຕັດຫຍິບແປງຂາໂສ້ງໃຫ້ຂ້ອຍແລ້ວໃນສອງມື້', false],
        ['We spotted three egrets beside the lotus pond.', 'เราเห็นนกกระยางสามตัวข้างสระบัว', 'ພວກເຮົາເຫັນນົກຍາງສາມໂຕຂ້າງໜອງບົວ', false]
      ]
    },
    {
      prompt: 'What personal boundary do you keep after leaving the workplace each evening?',
      th: 'คุณรักษาขอบเขตส่วนตัวอะไรไว้หลังจากออกจากที่ทำงานในแต่ละเย็น?',
      lo: 'ເຈົ້າຮັກສາຂອບເຂດສ່ວນຕົວຫຍັງໄວ້ຫຼັງຈາກອອກຈາກບ່ອນເຮັດວຽກໃນແຕ່ລະແລງ?',
      options: [
        ['I mute work messages after six so I can cook dinner and recharge my energy for tomorrow.', 'ฉันปิดแจ้งเตือนแชตงานหลังหกโมงเย็นเพื่อจะได้ทำอาหารเย็นและชาร์จพลังสำหรับพรุ่งนี้', 'ຂ້ອຍປິດແຈ້ງເຕືອນຂໍ້ຄວາມວຽກຫຼັງຫົກໂມງແລງເພື່ອຈະໄດ້ແຕ່ງກິນແລະສາກພະລັງສຳລັບມື້ອື່ນ', true],
        ['Please pick up two loaves of wholemeal bread.', 'ช่วยซื้อขนมปังโฮลวีตมาสองแถวด้วยนะ', 'ຊ່ວຍຊື້ເຂົ້າຈີ່ໂຮນວີດມາສອງແຖວແດ່ເດີ', false],
        ['The museum audio guide is available in five languages.', 'เครื่องบรรยายเสียงของพิพิธภัณฑ์มีให้เลือกห้าภาษา', 'ເຄື່ອງບັນຍາຍສຽງຂອງພິພິທະພັນມີໃຫ້ເລືອກຫ້າພາສາ', false]
      ]
    }
  ],
  'lesson-139': [
    {
      prompt: 'How is plastic waste handled at your apartment building’s recycling station?',
      th: 'ขยะพลาสติกที่จุดรีไซเคิลของอาคารพักอาศัยคุณได้รับการจัดการอย่างไร?',
      lo: 'ຂີ້ເຫຍື້ອພລາສຕິກຢູ່ຈຸດຣີໄຊເຄິນຂອງອາຄານພັກອາໄສເຈົ້າຖືກຈັດການແນວໃດ?',
      options: [
        ['Clean plastic bottles are sorted by residents and recycled into fibers for new bags.', 'ขวดพลาสติกสะอาดถูกคัดแยกโดยผู้อยู่อาศัยและนำไปรีไซเคิลเป็นเส้นใยสำหรับทำกระเป๋าใหม่', 'ຂວດພລາສຕິກສະອາດຖືກຄັດແຍກໂດຍຜູ້ຢູ່ອາໄສແລະນຳໄປຣີໄຊເຄິນເປັນເສັ້ນໃຍສຳລັບເຮັດຖົງໃໝ່', true],
        ['The guitar lesson starts right after school.', 'คลาสเรียนกีตาร์เริ่มทันทีหลังเลิกเรียน', 'ຫ້ອງຮຽນກີຕ້າເລີ່ມທັນທີຫຼັງເລີກຮຽນ', false],
        ['My aunt sent a box of dried longans from Chiang Mai.', 'ป้าฉันส่งลำไยอบแห้งหนึ่งกล่องมาจากเชียงใหม่', 'ປ້າຂ້ອຍສົ່ງໝາກລຳໄຍແຫ້ງໜຶ່ງກ່ອງມາໃຫ້', false]
      ]
    },
    {
      prompt: 'What else can our office do to reduce daily waste and protect the environment?',
      th: 'ออฟฟิศของเราทำอะไรเพิ่มเติมได้อีกเพื่อลดขยะประจำวันและดูแลสิ่งแวดล้อม?',
      lo: 'ຫ້ອງການຂອງພວກເຮົາເຮັດຫຍັງເພີ່ມເຕີມໄດ້ອີກເພື່ອຫຼຸດຂີ້ເຫຍື້ອປະຈຳວັນແລະປົກປ້ອງສິ່ງແວດລ້ອມ?',
      options: [
        ['Disposable cups can be replaced with reusable mugs, and scrap paper is reused for notes.', 'แก้วใช้แล้วทิ้งสามารถแทนที่ด้วยแก้วที่ใช้ซ้ำได้ และกระดาษรีไซเคิลก็นำมาใช้จดบันทึกได้', 'ຈອກໃຊ້ແລ້ວຖິ້ມສາມາດປ່ຽນເປັນຈອກໃຊ້ຊ້ຳໄດ້ ແລະເຈ້ຍເສດກໍຖືກນຳມາໃຊ້ຈົດບັນທຶກໄດ້', true],
        ['The ferry pier was repainted light green.', 'ท่าเรือข้ามฟากถูกทาสีใหม่เป็นสีเขียวอ่อน', 'ທ່າເຮືອຂ້າມຟາກຖືກທາສີໃໝ່ເປັນສີຂຽວອ່ອນ', false],
        ['He forgot his reading glasses on the nightstand.', 'เขาลืมแว่นสายตาไว้บนโต๊ะข้างเตียง', 'ລາວລືມແວ່ນຕາອ່ານປຶ້ມໄວ້ເທິງໂຕະຂ້າງຕຽງ', false]
      ]
    },
    {
      prompt: 'Does bringing a reusable bag really help reduce single-use plastic in our town?',
      th: 'การพกถุงผ้าที่ใช้ซ้ำได้ช่วยลดพลาสติกแบบใช้ครั้งเดียวในเมืองเราได้จริงไหม?',
      lo: 'ການພົກຖົງທີ່ໃຊ້ຊ້ຳໄດ້ຊ່ວຍຫຼຸດພລາສຕິກແບບໃຊ້ຄັ້ງດຽວໃນເມືອງເຮົາໄດ້ແທ້ບໍ?',
      options: [
        ['Yes! Thousands of plastic bags are saved every month when shoppers carry reusable totes.', 'จริงสิ ถุงพลาสติกหลายพันใบถูกประหยัดไปทุกเดือนเมื่อผู้ซื้อพกถุงผ้าที่ใช้ซ้ำได้', 'ແທ້ແລ້ວ ຖົງພລາສຕິກຫຼາຍພັນໃບຖືກປະຢັດໄປທຸກເດືອນເມື່ອຜູ້ຊື້ພົກຖົງຜ້າທີ່ໃຊ້ຊ້ຳໄດ້', true],
        ['The tennis court lights turn off at ten.', 'ไฟสนามเทนนิสปิดตอนสี่ทุ่ม', 'ໄຟສະໜາມເທັນນິສປິດຕອນສິບໂມງກາງຄືນ', false],
        ['Could you tell me the Wi-Fi password for the café?', 'ช่วยบอกรหัสไวไฟของร้านกาแฟให้หน่อยได้ไหม?', 'ຊ່ວຍບອກລະຫັດໄວໄຟຂອງຮ້ານກາເຟໃຫ້ແດ່ໄດ້ບໍ?', false]
      ]
    }
  ],
  'lesson-140': [
    {
      prompt: 'Why is air pollution so much worse in the city center during the dry season?',
      th: 'ทำไมมลพิษทางอากาศในใจกลางเมืองจึงแย่ลงมากในช่วงฤดูแล้ง?',
      lo: 'ເປັນຫຍັງມົນລະພິດທາງອາກາດໃນໃຈກາງເມືອງຈຶ່ງຮ້າຍແຮງຂຶ້ນຫຼາຍໃນລະດູແລ້ງ?',
      options: [
        ['Heavy pollution is caused mainly by traffic exhaust and smoke from agricultural burning nearby.', 'มลพิษหนักเกิดจากไอเสียการจราจรและควันจากการเผาทางการเกษตรในพื้นที่ใกล้เคียงเป็นหลัก', 'ມົນລະພິດໜັກເກີດຈາກຄວັນການຈະລາຈອນແລະຄວັນຈາກການເຜົາທາງກະສິກຳໃກ້ຄຽງເປັນຫຼັກ', true],
        ['My suitcase zipper got stuck at the hotel.', 'ซิปกระเป๋าเดินทางฉันติดขัดที่โรงแรม', 'ຊິບກະເປົາເດີນທາງຂ້ອຍຄາຢູ່ໂຮງແຮມ', false],
        ['The bakery makes fresh almond croissants on Sundays.', 'ร้านเบเกอรีทำครัวซองต์อัลมอนด์สดทุกวันอาทิตย์', 'ຮ້ານເຂົ້າຈີ່ເຮັດເຂົ້າໜົມອັນມອນສົດທຸກວັນອາທິດ', false]
      ]
    },
    {
      prompt: 'How do you protect your family when smoke and fine dust reach harmful levels?',
      th: 'คุณปกป้องครอบครัวอย่างไรเมื่อควันและฝุ่นละเอียดพุ่งสูงถึงระดับที่เป็นอันตราย?',
      lo: 'ເຈົ້າປົກປ້ອງຄອບຄົວແນວໃດເມື່ອຄວັນແລະຝຸ່ນລະອຽດສູງເຖິງລະດັບທີ່ເປັນອັນຕະລາຍ?',
      options: [
        ['Windows are kept closed, air purifiers are run indoors, and proper masks are worn outside.', 'ปิดหน้าต่างไว้ตลอด เปิดเครื่องฟอกอากาศในบ้าน และสวมหน้ากากที่เหมาะสมเมื่อออกข้างนอก', 'ປິດປ່ອງຢ້ຽມໄວ້ຕະຫຼອດ ເປີດເຄື່ອງຟອກອາກາດໃນເຮືອນ ແລະໃສ່ໜ້າກາກທີ່ເໝາະສົມເມື່ອອອກນອກ', true],
        ['I bought two tickets for the afternoon matinee.', 'ฉันซื้อตั๋วหนังรอบบ่ายสองใบ', 'ຂ້ອຍຊື້ປີ້ໜັງຮອບບ່າຍສອງໃບ', false],
        ['The noodles need two more minutes in boiling water.', 'เส้นก๋วยเตี๋ยวต้องลวกในน้ำเดือดอีกสองนาที', 'ເສັ້ນເຝີຕ້ອງລວກໃນນ້ຳຟົດອີກສອງນາທີ', false]
      ]
    },
    {
      prompt: 'What long-term measure could reduce harmful air pollution caused by urban traffic?',
      th: 'มาตรการระยะยาวอะไรที่จะช่วยลดมลพิษทางอากาศที่เป็นอันตรายซึ่งเกิดจากการจราจรในเมืองได้?',
      lo: 'ມາດຕະການໄລຍະຍາວຫຍັງທີ່ຈະຊ່ວຍຫຼຸດມົນລະພິດທາງອາກາດທີ່ເປັນອັນຕະລາຍເຊິ່ງເກີດຈາກການຈະລາຈອນໃນເມືອງ?',
      options: [
        ['Cleaner electric buses and shaded bike lanes will protect citizens from harmful traffic smoke.', 'รถเมล์ไฟฟ้าที่สะอาดขึ้นและเลนจักรยานที่มีร่มเงาจะช่วยปกป้องชาวเมืองจากควันจราจรที่เป็นอันตราย', 'ລົດເມໄຟຟ້າທີ່ສະອາດຂຶ້ນແລະທາງລົດຖີບທີ່ມີຮົ່ມຈະຊ່ວຍປົກປ້ອງຊາວເມືອງຈາກຄວັນຈະລາຈອນທີ່ເປັນອັນຕະລາຍ', true],
        ['She folded the origami crane out of gold paper.', 'เธอพับนกกระเรียนโอริกามิจากกระดาษสีทอง', 'ນາງພັບນົກເຈ້ຍຈາກເຈ້ຍສີຄຳ', false],
        ['The bookstore opens half an hour later on holidays.', 'ร้านหนังสือเปิดช้ากว่าปกติครึ่งชั่วโมงในวันหยุด', 'ຮ້ານປຶ້ມເປີດຊ້າກວ່າປົກກະຕິເຄິ່ງຊົ່ວໂມງໃນມື້ພັກ', false]
      ]
    }
  ],
  'lesson-141': [
    {
      prompt: 'Your school just installed solar panels on the roof! How much electricity do they produce?',
      th: 'โรงเรียนของคุณเพิ่งติดแผงโซลาร์เซลล์บนหลังคา มันผลิตไฟฟ้าได้มากแค่ไหน?',
      lo: 'ໂຮງຮຽນຂອງເຈົ້າຫາກໍຕິດແຜງພະລັງງານແສງຕາເວັນເທິງຫຼັງຄາ ມັນຜະລິດໄຟຟ້າໄດ້ຫຼາຍປານໃດ?',
      options: [
        ['They supply nearly half our daytime electricity and help lower our monthly power bills.', 'มันจ่ายไฟฟ้าได้เกือบครึ่งของช่วงกลางวันและช่วยลดค่าไฟรายเดือนของเราด้วย', 'ມັນສະໜອງໄຟຟ້າໄດ້ເກືອບເຄິ່ງໜຶ່ງຂອງຕອນກາງເວັນແລະຊ່ວຍຫຼຸດຄ່າໄຟຟ້າປະຈຳເດືອນ', true],
        ['The jazz band rehearses on Thursday evenings.', 'วงแจ๊สซ้อมกันทุกเย็นวันพฤหัสบดี', 'ວົງແຈັສຊ້ອມກັນທຸກແລງວັນພະຫັດ', false],
        ['My suitcase is still sitting by the wardrobe.', 'กระเป๋าเดินทางของฉันยังตั้งอยู่ข้างตู้เสื้อผ้า', 'ກະເປົາເດີນທາງຂອງຂ້ອຍຍັງຕັ້ງຢູ່ຂ້າງຕູ້ເສື້ອຜ້າ', false]
      ]
    },
    {
      prompt: 'Why is switching to renewable energy so urgent for our global climate?',
      th: 'ทำไมการเปลี่ยนไปใช้พลังงานหมุนเวียนจึงเร่งด่วนมากต่อสภาพภูมิอากาศโลกของเรา?',
      lo: 'ເປັນຫຍັງການປ່ຽນໄປໃຊ້ພະລັງງານທົດແທນຈຶ່ງເປັນເລື່ອງຮີບດ່ວນສຳລັບພູມອາກາດໂລກຂອງເຮົາ?',
      options: [
        ['Clean solar and wind power help slow down climate change and build a more sustainable future.', 'พลังงานแสงอาทิตย์และลมที่สะอาดช่วยชะลอการเปลี่ยนแปลงสภาพภูมิอากาศและสร้างอนาคตที่ยั่งยืนขึ้น', 'ພະລັງງານແສງຕາເວັນແລະລົມທີ່ສະອາດຊ່ວຍຊະລໍການປ່ຽນແປງພູມອາກາດແລະສ້າງອະນາຄົດທີ່ຍືນຍົງ', true],
        ['Please peel the cucumbers before slicing them.', 'กรุณาปอกเปลือกแตงกวาก่อนหั่น', 'ກະລຸນາປອກເປືອກໝາກແຕງກ່ອນຊອຍ', false],
        ['The bookstore moved across from the train station.', 'ร้านหนังสือย้ายไปอยู่ตรงข้ามสถานีรถไฟแล้ว', 'ຮ້ານປຶ້ມຍ້າຍໄປຢູ່ກົງກັນຂ້າມສະຖານີລົດໄຟແລ້ວ', false]
      ]
    },
    {
      prompt: 'What simple habit helps families conserve electricity at home every day?',
      th: 'นิสัยง่าย ๆ อะไรที่ช่วยให้ครอบครัวประหยัดไฟฟ้าที่บ้านได้ทุกวัน?',
      lo: 'ນິໄສງ່າຍໆຫຍັງທີ່ຊ່ວຍໃຫ້ຄອບຄົວປະຢັດໄຟຟ້າຢູ່ເຮືອນໄດ້ທຸກມື້?',
      options: [
        ['Unplugging idle devices and using LED bulbs help conserve electricity without losing comfort.', 'การถอดปลั๊กอุปกรณ์ที่ไม่ได้ใช้และใช้หลอดแอลอีดีช่วยประหยัดไฟฟ้าโดยไม่ลดความสะดวกสบาย', 'ການຖອດປັກອຸປະກອນທີ່ບໍ່ໄດ້ໃຊ້ແລະໃຊ້ດອກໄຟແອວອີດີຊ່ວຍປະຢັດໄຟຟ້າໂດຍບໍ່ຫຼຸດຄວາມສະດວກສະບາຍ', true],
        ['His passport expires in November next year.', 'หนังสือเดินทางของเขาหมดอายุเดือนพฤศจิกายนปีหน้า', 'ໜັງສືເດີນທາງຂອງລາວໝົດອາຍຸເດືອນພະຈິກປີໜ້າ', false],
        ['The red sweater fits better than the grey one.', 'เสื้อกันหนาวสีแดงใส่พอดีกว่าตัวสีเทา', 'ເສື້ອກັນໜາວສີແດງໃສ່ພໍດີກວ່າໂຕສີເທົາ', false]
      ]
    }
  ],
  'lesson-142': [
    {
      prompt: 'What would happen to local wildlife if developers destroyed the last rainforest in this region?',
      th: 'จะเกิดอะไรขึ้นกับสัตว์ป่าท้องถิ่นถ้านักพัฒนาทำลายป่าฝนผืนสุดท้ายในภูมิภาคนี้?',
      lo: 'ຈະເກີດຫຍັງຂຶ້ນກັບສັດປ່າທ້ອງຖິ່ນຖ້ານັກພັດທະນາທຳລາຍປ່າດົງດິບຜືນສຸດທ້າຍໃນພາກພື້ນນີ້?',
      options: [
        ['If they destroyed that rainforest, dozens of rare wildlife species would disappear forever.', 'ถ้าพวกเขาทำลายป่าฝนผืนนั้น สัตว์ป่าหายากหลายสิบสายพันธุ์จะสูญหายไปตลอดกาล', 'ຖ້າພວກເຂົາທຳລາຍປ່າດົງດິບຜືນນັ້ນ ສັດປ່າຫາຍາກຫຼາຍສິບສາຍພັນຈະຫາຍໄປຕະຫຼອດການ', true],
        ['The noodle soup comes with bean sprouts on the side.', 'ก๋วยเตี๋ยวน้ำเสิร์ฟพร้อมถั่วงอกแยกมาต่างหาก', 'ເຝີເສີບພ້ອມຖົ່ວງອກແຍກມາຕ່າງຫາກ', false],
        ['My dentist appointment only lasted twenty minutes.', 'นัดหมอฟันของฉันใช้เวลาแค่ยี่สิบนาทีเอง', 'ນັດໝໍແຂ້ວຂອງຂ້ອຍໃຊ້ເວລາພຽງຊາວນາທີ', false]
      ]
    },
    {
      prompt: 'If you led a national park, what would you do first to protect nature?',
      th: 'ถ้าคุณเป็นผู้ดูแลอุทยานแห่งชาติ คุณจะทำอะไรเป็นอันดับแรกเพื่อปกป้องธรรมชาติ?',
      lo: 'ຖ້າເຈົ້າເປັນຜູ້ດູແລອຸທະຍານແຫ່ງຊາດ ເຈົ້າຈະເຮັດຫຍັງກ່ອນໝູ່ເພື່ອປົກປ້ອງທຳມະຊາດ?',
      options: [
        ['If I ran a park, I would train local rangers and educate visitors about endangered species.', 'ถ้าฉันดูแลอุทยาน ฉันจะฝึกเจ้าหน้าที่ท้องถิ่นและให้ความรู้ผู้มาเยือนเรื่องสายพันธุ์ใกล้สูญพันธุ์', 'ຖ້າຂ້ອຍດູແລອຸທະຍານ ຂ້ອຍຈະຝຶກເຈົ້າໜ້າທີ່ທ້ອງຖິ່ນແລະໃຫ້ຄວາມຮູ້ແຂກກ່ຽວກັບສາຍພັນໃກ້ສູນພັນ', true],
        ['Please hand me the stapler from the top shelf.', 'ช่วยหยิบที่เย็บกระดาษจากชั้นบนให้ฉันหน่อย', 'ຊ່ວຍຈັບເຄື່ອງໜີບເຈ້ຍຈາກຊັ້ນເທິງໃຫ້ຂ້ອຍແດ່', false],
        ['We watched the fireworks from the hotel rooftop.', 'เราดูดอกไม้ไฟจากดาดฟ้าโรงแรม', 'ພວກເຮົາເບິ່ງບັ້ງໄຟດອກຈາກດາດຟ້າໂຮງແຮມ', false]
      ]
    },
    {
      prompt: 'Would ecotourism help if communities earned fair income from preserving wildlife?',
      th: 'การท่องเที่ยวเชิงนิเวศจะช่วยได้ไหมถ้าชุมชนมีรายได้ที่เป็นธรรมจากการอนุรักษ์สัตว์ป่า?',
      lo: 'ການທ່ອງທ່ຽວແບບອະນຸລັກຈະຊ່ວຍໄດ້ບໍຖ້າຊຸມຊົນມີລາຍໄດ້ທີ່ເປັນທຳຈາກການຮັກສາສັດປ່າ?',
      options: [
        ['Yes! If villagers benefited directly from nature tours, fewer trees would be cut down.', 'ช่วยได้สิ ถ้าชาวบ้านได้ประโยชน์โดยตรงจากทัวร์ธรรมชาติ ต้นไม้ก็จะถูกตัดน้อยลง', 'ຊ່ວຍໄດ້ແທ້ ຖ້າຊາວບ້ານໄດ້ຜົນປະໂຫຍດໂດຍກົງຈາກທົວທຳມະຊາດ ຕົ້ນໄມ້ກໍຈະຖືກຕັດໜ້ອຍລົງ', true],
        ['The airport shuttle stops right outside gate three.', 'รถรับส่งสนามบินจอดตรงหน้าประตูสามพอดี', 'ລົດຮັບສົ່ງສະໜາມບິນຈອດຢູ່ໜ້າປະຕູສາມພໍດີ', false],
        ['My sister knitted a wool scarf for winter.', 'น้องสาวฉันถักผ้าพันคอขนสัตว์สำหรับหน้าหนาว', 'ນ້ອງສາວຂ້ອຍຖັກຜ້າພັນຄໍສຳລັບລະດູໜາວ', false]
      ]
    }
  ],
  'lesson-143': [
    {
      prompt: 'Did you see the news about the heavy storm that hit the northern valley last week?',
      th: 'คุณได้ดูข่าวพายุหนักที่พัดถล่มหุบเขาทางเหนือเมื่อสัปดาห์ที่แล้วไหม?',
      lo: 'ເຈົ້າໄດ້ເບິ່ງຂ່າວພາຍຸໜັກທີ່ພັດຖະຫຼົ່ມຮ່ອມພູທາງເໜືອເມື່ອອາທິດກ່ອນບໍ?',
      options: [
        ['Yes, two wooden bridges were washed away and dozens of riverside homes were damaged by the flood.', 'ดูแล้ว สะพานไม้สองแห่งถูกน้ำซัดพังและบ้านริมน้ำหลายสิบหลังได้รับความเสียหายจากน้ำท่วม', 'ເບິ່ງແລ້ວ ຂົວໄມ້ສອງແຫ່ງຖືກນ້ຳພັດພັງແລະເຮືອນແຄມນ້ຳຫຼາຍສິບຫຼັງໄດ້ຮັບຄວາມເສຍຫາຍຈາກນ້ຳຖ້ວມ', true],
        ['I usually drink oat milk with my iced latte.', 'ปกติฉันดื่มนมข้าวโอ๊ตคู่กับลาเต้เย็น', 'ປົກກະຕິຂ້ອຍດື່ມນົມເຂົ້າໂອດກັບກາເຟເຢັນ', false],
        ['The museum gift shop sells handmade postcards.', 'ร้านของฝากในพิพิธภัณฑ์ขายโปสการ์ดทำมือ', 'ຮ້ານຂາຍເຄື່ອງທີ່ລະນຶກຂອງພິພິທະພັນຂາຍໂປສກາດເຮັດມື', false]
      ]
    },
    {
      prompt: 'How were local farmers affected during the long drought earlier this year?',
      th: 'เกษตรกรท้องถิ่นได้รับผลกระทบอย่างไรในช่วงภัยแล้งยาวนานเมื่อต้นปีนี้?',
      lo: 'ຊາວກະສິກອນທ້ອງຖິ່ນໄດ້ຮັບຜົນກະທົບແນວໃດໃນຊ່ວງໄພແລ້ງຍາວນານຕົ້ນປີນີ້?',
      options: [
        ['Many rice fields were dried out by the drought, so emergency water supplies were delivered to villages.', 'นาข้าวหลายแปลงแห้งแล้งจากภัยแล้ง จึงมีการส่งน้ำฉุกเฉินไปยังหมู่บ้านต่าง ๆ', 'ນາເຂົ້າຫຼາຍແປງແຫ້ງແລ້ງຍ້ອນໄພແລ້ງ ຈຶ່ງມີການສົ່ງນ້ຳສຸກເສີນໄປຍັງໝູ່ບ້ານຕ່າງໆ', true],
        ['Please turn the volume down while I make a call.', 'ช่วยลดเสียงลงหน่อยระหว่างที่ฉันคุยโทรศัพท์', 'ຊ່ວຍຫຼຸດສຽງລົງແດ່ລະຫວ່າງຂ້ອຍໂທລະສັບ', false],
        ['My cousin plays goalkeeper on the college team.', 'ลูกพี่ลูกน้องฉันเล่นตำแหน่งผู้รักษาประตูทีมมหาวิทยาลัย', 'ພີ່ນ້ອງຂ້ອຍຫຼິ້ນຕຳແໜ່ງຜູ້ຮັກສາປະຕູທີມມະຫາວິທະຍາໄລ', false]
      ]
    },
    {
      prompt: 'What steps were taken afterward to prevent similar disaster damage next season?',
      th: 'หลังจากนั้นมีการดำเนินการอะไรบ้างเพื่อป้องกันความเสียหายจากภัยพิบัติแบบเดิมในฤดูหน้า?',
      lo: 'ຫຼັງຈາກນັ້ນມີການດຳເນີນການຫຍັງແດ່ເພື່ອປ້ອງກັນຄວາມເສຍຫາຍຈາກໄພພິບັດແບບເດີມໃນລະດູໜ້າ?',
      options: [
        ['Stronger drainage channels were built and early storm alerts were set up to prevent future disasters.', 'มีการสร้างคลองระบายน้ำที่แข็งแรงขึ้นและติดตั้งระบบแจ้งเตือนพายุล่วงหน้าเพื่อป้องกันภัยพิบัติในอนาคต', 'ມີການສ້າງຄອງລະບາຍນ້ຳທີ່ແຂງແຮງຂຶ້ນແລະຕິດຕັ້ງລະບົບແຈ້ງເຕືອນພາຍຸລ່ວງໜ້າເພື່ອປ້ອງກັນໄພພິບັດ', true],
        ['The fried tofu tastes best with peanut sauce.', 'เต้าหู้ทอดอร่อยที่สุดเมื่อกินกับน้ำจิ้มถั่ว', 'ເຕົ້າຫູ້ຈືນແຊບທີ່ສຸດເມື່ອກິນກັບນ້ຳແຈ່ວຖົ່ວ', false],
        ['He forgot to charge his wireless earbuds overnight.', 'เขาลืมชาร์จหูฟังไร้สายเมื่อคืน', 'ລາວລືມສາກຫູຟັງໄຮ້ສາຍຄືນກາຍ', false]
      ]
    }
  ],
  'lesson-144': [
    {
      prompt: 'Why do you prefer buying local organic vegetables at the weekend farmers’ market?',
      th: 'ทำไมคุณถึงชอบซื้อผักออร์แกนิกท้องถิ่นที่ตลาดเกษตรกรวันหยุดสุดสัปดาห์?',
      lo: 'ເປັນຫຍັງເຈົ້າຈຶ່ງມັກຊື້ຜັກປອດສານພິດທ້ອງຖິ່ນຢູ່ຕະຫຼາດຊາວກະສິກອນທ້າຍອາທິດ?',
      options: [
        ['Buying local organic produce cuts transport emissions and supports small family farms.', 'การซื้อผลผลิตออร์แกนิกท้องถิ่นช่วยลดการปล่อยก๊าซจากการขนส่งและสนับสนุนฟาร์มครอบครัวรายย่อย', 'ການຊື້ຜົນຜະລິດປອດສານພິດທ້ອງຖິ່ນຊ່ວຍຫຼຸດການປ່ອຍມົນລະພິດຈາກການຂົນສົ່ງແລະສະໜັບສະໜູນຊາວສວນ', true],
        ['The swimming pool opens at six-thirty for lap swimmers.', 'สระว่ายน้ำเปิดหกโมงครึ่งสำหรับคนว่ายน้ำออกกำลังกาย', 'ສະລອຍນ້ຳເປີດຫົກໂມງເຄິ່ງສຳລັບຄົນລອຍນ້ຳອອກກຳລັງກາຍ', false],
        ['My desk lamp needs a warmer light bulb.', 'โคมไฟตั้งโต๊ะของฉันต้องเปลี่ยนหลอดไฟสีอุ่นกว่านี้', 'ໂຄມໄຟຕັ້ງໂຕະຂອງຂ້ອຍຕ້ອງປ່ຽນດອກໄຟສີອຸ່ນກວ່ານີ້', false]
      ]
    },
    {
      prompt: 'What other green habit brings a real benefit to both your budget and our planet?',
      th: 'นิสัยสีเขียวอะไรอีกที่ให้ประโยชน์จริงทั้งต่อกระเป๋าเงินของคุณและโลกของเรา?',
      lo: 'ນິໄສສີຂຽວຫຍັງອີກທີ່ໃຫ້ຜົນປະໂຫຍດແທ້ທັງຕໍ່ງົບປະມານຂອງເຈົ້າແລະໂລກຂອງເຮົາ?',
      options: [
        ['Repairing old clothes and sharing tools save natural resources and protect our planet.', 'การซ่อมเสื้อผ้าเก่าและการแบ่งปันเครื่องมือช่วยประหยัดทรัพยากรธรรมชาติและปกป้องโลกของเรา', 'ການແປງເສື້ອຜ້າເກົ່າແລະການແບ່ງປັນເຄື່ອງມືຊ່ວຍປະຢັດຊັບພະຍາກອນທຳມະຊາດແລະປົກປ້ອງໂລກ', true],
        ['The overnight train has sleeper cabins in car five.', 'รถไฟเที่ยวกลางคืนมีตู้นอนอยู่ที่ตู้ห้า', 'ລົດໄຟທ່ຽວກາງຄືນມີຕູ້ນອນຢູ່ຕູ້ຫ້າ', false],
        ['Please put the leftovers in a glass container.', 'กรุณาเก็บอาหารที่เหลือใส่กล่องแก้ว', 'ກະລຸນາເກັບອາຫານທີ່ເຫຼືອໃສ່ກ່ອງແກ້ວ', false]
      ]
    },
    {
      prompt: 'Do you think small lifestyle choices add up when a whole neighborhood joins in?',
      th: 'คุณคิดว่าทางเลือกเล็ก ๆ ในชีวิตประจำวันจะเห็นผลรวมใหญ่ขึ้นไหมเมื่อทั้งละแวกบ้านร่วมมือกัน?',
      lo: 'ເຈົ້າຄິດວ່າທາງເລືອກນ້ອຍໆໃນຊີວິດປະຈຳວັນຈະເກີດຜົນໃຫຍ່ຂຶ້ນບໍເມື່ອທັງຄຸ້ມບ້ານຮ່ວມມືກັນ?',
      options: [
        ['Definitely! Cycling to nearby shops and reducing food waste bring lasting benefits to every community.', 'แน่นอน การปั่นจักรยานไปร้านใกล้บ้านและการลดขยะอาหารสร้างประโยชน์ยั่งยืนให้ทุกชุมชน', 'ແນ່ນອນ ການຂີ່ລົດຖີບໄປຮ້ານໃກ້ເຮືອນແລະການຫຼຸດຂີ້ເຫຍື້ອອາຫານສ້າງຜົນປະໂຫຍດຍືນຍົງໃຫ້ທຸກຊຸມຊົນ', true],
        ['My uncle collects vintage postage stamps.', 'ลุงของฉันสะสมแสตมป์โบราณ', 'ລຸງຂອງຂ້ອຍສະສົມສະແຕມບູຮານ', false],
        ['The hotel reception printed our boarding passes.', 'แผนกต้อนรับโรงแรมพิมพ์บัตรขึ้นเครื่องให้เราแล้ว', 'ພະແນກຕ້ອນຮັບໂຮງແຮມພິມບັດຂຶ້ນຍົນໃຫ້ພວກເຮົາແລ້ວ', false]
      ]
    }
  ],
  'lesson-145': [
    {
      prompt: 'Did you read the front-page headline about the city’s new public transit plan?',
      th: 'คุณได้อ่านพาดหัวข่าวหน้าหนึ่งเรื่องแผนขนส่งสาธารณะใหม่ของเมืองหรือยัง?',
      lo: 'ເຈົ້າໄດ້ອ່ານພາດຫົວຂ່າວໜ້າໜຶ່ງເລື່ອງແຜນຂົນສົ່ງສາທາລະນະໃໝ່ຂອງເມືອງແລ້ວບໍ?',
      options: [
        ['Yes, I read a detailed article that explained how the new rail line will connect the suburbs.', 'อ่านแล้ว ฉันอ่านบทความละเอียดที่อธิบายว่ารถไฟสายใหม่จะเชื่อมต่อชานเมืองอย่างไร', 'ອ່ານແລ້ວ ຂ້ອຍອ່ານບົດຄວາມລະອຽດທີ່ອະທິບາຍວ່າລົດໄຟສາຍໃໝ່ຈະເຊື່ອມຕໍ່ຊານເມືອງແນວໃດ', true],
        ['The fresh mangoes are stacked beside the pineapples.', 'มะม่วงสดวางซ้อนอยู่ข้างสับปะรด', 'ໝາກມ່ວງສົດວາງຢູ່ຂ້າງໝາກນັດ', false],
        ['I need to replace the batteries in the wall clock.', 'ฉันต้องเปลี่ยนถ่านนาฬิกาแขวนผนัง', 'ຂ້ອຍຕ້ອງປ່ຽນຖ່ານໂມງແຂວນຝາ', false]
      ]
    },
    {
      prompt: 'Which journalist wrote that balanced reportage on current urban issues?',
      th: 'นักข่าวคนไหนเป็นคนเขียนรายงานข่าวที่สมดุลเกี่ยวกับประเด็นเมืองปัจจุบันชิ้นนั้น?',
      lo: 'ນັກຂ່າວຄົນໃດເປັນຜູ້ຂຽນການລາຍງານຂ່າວທີ່ສົມດຸນກ່ຽວກັບປະເດັນເມືອງປັດຈຸບັນນັ້ນ?',
      options: [
        ['It was written by the journalist who hosts the evening broadcast on Channel Four.', 'เขียนโดยนักข่าวที่เป็นผู้จัดรายการออกอากาศช่วงเย็นทางช่องสี่', 'ຂຽນໂດຍນັກຂ່າວທີ່ເປັນຜູ້ດຳເນີນລາຍການອອກອາກາດຕອນແລງທາງຊ່ອງສີ່', true],
        ['Please fold the picnic blanket before it rains.', 'ช่วยพับผ้าปูปิกนิกก่อนฝนจะตกนะ', 'ຊ່ວຍພັບຜ້າປູປິກນິກກ່ອນຝົນຈະຕົກເດີ', false],
        ['My dentist recommends flossing every night.', 'หมอฟันแนะนำให้ใช้ไหมขัดฟันทุกคืน', 'ໝໍແຂ້ວແນະນຳໃຫ້ໃຊ້ໄໝຂັດແຂ້ວທຸກຄືນ', false]
      ]
    },
    {
      prompt: 'What kind of news broadcast do you find most helpful for following current events?',
      th: 'รายการออกอากาศข่าวแบบไหนที่คุณรู้สึกว่ามีประโยชน์ที่สุดสำหรับการติดตามเหตุการณ์ปัจจุบัน?',
      lo: 'ລາຍການອອກອາກາດຂ່າວແບບໃດທີ່ເຈົ້າຮູ້ສຶກວ່າມີປະໂຫຍດທີ່ສຸດສຳລັບການຕິດຕາມເຫດການປັດຈຸບັນ?',
      options: [
        ['I prefer programs which interview local experts and explain the facts behind each headline.', 'ฉันชอบรายการที่สัมภาษณ์ผู้เชี่ยวชาญท้องถิ่นและอธิบายข้อเท็จจริงเบื้องหลังแต่ละพาดหัวข่าว', 'ຂ້ອຍມັກລາຍການທີ່ສຳພາດຜູ້ຊ່ຽວຊານທ້ອງຖິ່ນແລະອະທິບາຍຂໍ້ເທັດຈິງເບື້ອງຫຼັງແຕ່ລະພາດຫົວຂ່າວ', true],
        ['The cinnamon tea smells wonderful in winter.', 'ชาซินนามอนกลิ่นหอมมากในหน้าหนาว', 'ຊາໄຄ້ຫອມຫຼາຍໃນລະດູໜາວ', false],
        ['We rented two kayaks near the sandy beach.', 'เราเช่าเรือคายัคสองลำแถวหาดทราย', 'ພວກເຮົາເຊົ່າເຮືອຄາຍັກສອງລຳແຖວຫາດຊາຍ', false]
      ]
    }
  ],
  'lesson-146': [
    {
      prompt: 'Did the newsroom editor mention when the official announcement will go live?',
      th: 'บรรณาธิการห้องข่าวได้กล่าวถึงไหมว่าประกาศอย่างเป็นทางการจะเผยแพร่เมื่อไร?',
      lo: 'ບັນນາທິການຫ້ອງຂ່າວໄດ້ກ່າວເຖິງບໍວ່າປະກາດຢ່າງເປັນທາງການຈະເຜີຍແຜ່ເມື່ອໃດ?',
      options: [
        ['Yes, the editor said that they would publish the official announcement at seven tonight.', 'กล่าวถึงแล้ว บรรณาธิการบอกว่าพวกเขาจะเผยแพร่ประกาศอย่างเป็นทางการตอนหนึ่งทุ่มคืนนี้', 'ກ່າວເຖິງແລ້ວ ບັນນາທິການບອກວ່າພວກເຂົາຈະເຜີຍແຜ່ປະກາດຢ່າງເປັນທາງການຕອນເຈັດໂມງຄືນນີ້', true],
        ['My raincoat pocket has a tiny hole inside.', 'กระเป๋าเสื้อกันฝนของฉันมีรูเล็ก ๆ ข้างใน', 'ຖົງເສື້ອກັນຝົນຂອງຂ້ອຍມີຮູນ້ອຍໆຢູ່ຂ້າງໃນ', false],
        ['The fruit vendor gave us an extra banana.', 'แม่ค้าผลไม้แถมกล้วยให้เราหนึ่งลูก', 'ແມ່ຄ້າໝາກໄມ້ແຖມໝາກກ້ວຍໃຫ້ພວກເຮົາໜ່ວຍໜຶ່ງ', false]
      ]
    },
    {
      prompt: 'What did the spokesperson say to viewers about the schedule change?',
      th: 'โฆษกพูดกับผู้ชมอย่างไรเกี่ยวกับการเปลี่ยนแปลงตารางเวลา?',
      lo: 'ໂຄສົກເວົ້າກັບຜູ້ຊົມແນວໃດກ່ຽວກັບການປ່ຽນແປງຕາຕະລາງເວລາ?',
      options: [
        ['She told viewers that the live debate had moved to Sunday so more families could watch.', 'เธอบอกผู้ชมว่าการดีเบตสดย้ายไปวันอาทิตย์เพื่อให้ครอบครัวดูได้มากขึ้น', 'ນາງບອກຜູ້ຊົມວ່າການໂຕ້ວາທີສົດຍ້າຍໄປວັນອາທິດເພື່ອໃຫ້ຄອບຄົວເບິ່ງໄດ້ຫຼາຍຂຶ້ນ', true],
        ['Please rinse the rice twice before steaming it.', 'กรุณาซาวข้าวสองครั้งก่อนหุง', 'ກະລຸນາລ້າງເຂົ້າສອງເທື່ອກ່ອນໜຶ້ງ', false],
        ['The bicycle parking rack is behind the gym.', 'ที่จอดจักรยานอยู่ด้านหลังโรงยิม', 'ບ່ອນຈອດລົດຖີບຢູ່ດ້ານຫຼັງໂຮງຍິມ', false]
      ]
    },
    {
      prompt: 'Did the editor also mention whether our community story will appear in tomorrow’s edition?',
      th: 'บรรณาธิการได้กล่าวถึงด้วยไหมว่าเรื่องราวชุมชนของเราจะลงในฉบับพรุ่งนี้หรือเปล่า?',
      lo: 'ບັນນາທິການໄດ້ກ່າວເຖິງນຳບໍວ່າເລື່ອງຊຸມຊົນຂອງພວກເຮົາຈະລົງໃນສະບັບມື້ອື່ນຫຼືບໍ່?',
      options: [
        ['Yes, he said that the story was ready and that they would publish it on the front page.', 'ใช่ เขาบอกว่าเรื่องพร้อมแล้วและพวกเขาจะตีพิมพ์ลงหน้าหนึ่งด้วย', 'ແມ່ນ ລາວບອກວ່າເລື່ອງພ້ອມແລ້ວແລະພວກເຂົາຈະຕີພິມລົງໜ້າໜຶ່ງນຳ', true],
        ['I bought a warm scarf at the night bazaar.', 'ฉันซื้อผ้าพันคออุ่น ๆ จากตลาดกลางคืน', 'ຂ້ອຍຊື້ຜ້າພັນຄໍອຸ່ນໆຈາກຕະຫຼາດກາງຄືນ', false],
        ['The printer tray is out of letter-size paper.', 'ถาดเครื่องพิมพ์กระดาษหมดแล้ว', 'ຖາດເຄື່ອງພິມເຈ້ຍໝົດແລ້ວ', false]
      ]
    }
  ],
  'lesson-147': [
    {
      prompt: 'There is a wild rumor going around online about school closures. What did the principal advise?',
      th: 'มีข่าวลือแรงมากในโลกออนไลน์เรื่องปิดโรงเรียน ผู้อำนวยการแนะนำว่าอย่างไร?',
      lo: 'ມີຂ່າວລືແຮງຫຼາຍໃນໂລກອອນລາຍເລື່ອງປິດໂຮງຮຽນ ຜູ້ອຳນວຍການແນະນຳວ່າແນວໃດ?',
      options: [
        ['The principal warned parents not to trust rumors and asked everyone to verify the official source.', 'ผู้อำนวยการเตือนผู้ปกครองไม่ให้เชื่อข่าวลือและขอให้ทุกคนตรวจสอบจากแหล่งข่าวทางการ', 'ຜູ້ອຳນວຍການເຕືອນຜູ້ປົກຄອງບໍ່ໃຫ້ເຊື່ອຂ່າວລືແລະຂໍໃຫ້ທຸກຄົນກວດສອບຈາກແຫຼ່ງຂ່າວທາງການ', true],
        ['My favorite snack is roasted pumpkin seeds.', 'ของว่างโปรดฉันคือเมล็ดฟักทองคั่ว', 'ຂອງວ່າງທີ່ຂ້ອຍມັກແມ່ນແກ່ນໝາກອຶຂົ້ວ', false],
        ['The ferry departs five minutes after the bell rings.', 'เรือข้ามฟากออกหลังจากระฆังดังห้านาที', 'ເຮືອຂ້າມຟາກອອກຫຼັງຈາກລະຄັງດັງຫ້ານາທີ', false]
      ]
    },
    {
      prompt: 'What did the media workshop speaker tell the audience to do before reposting breaking news?',
      th: 'วิทยากรเวิร์กช็อปสื่อบอกให้ผู้ฟังทำอะไรก่อนแชร์ข่าวด่วนต่อ?',
      lo: 'ວິທະຍາກອນການຝຶກອົບຮົມສື່ບອກໃຫ້ຜູ້ຟັງເຮັດຫຍັງກ່ອນແຊຣ໌ຂ່າວດ່ວນຕໍ່?',
      options: [
        ['She told the audience to check two accurate news outlets before sharing any dramatic claim.', 'เธอบอกผู้ฟังให้เช็กสำนักข่าวที่แม่นยำอย่างน้อยสองแห่งก่อนแชร์ข้อกล่าวอ้างที่น่าตกใจใด ๆ', 'ນາງບອກຜູ້ຟັງໃຫ້ກວດສຳນັກຂ່າວທີ່ແມ່ນຍຳຢ່າງໜ້ອຍສອງແຫ່ງກ່ອນແຊຣ໌ຂໍ້ມູນທີ່ໜ້າຕົກໃຈ', true],
        ['Please pick up some fresh coriander at the stall.', 'ช่วยซื้อผักชีสดที่แผงผักมาหน่อยนะ', 'ຊ່ວຍຊື້ຫອມປ້ອມສົດຢູ່ແຜງຜັກມາແດ່ເດີ', false],
        ['The hiking boots are drying on the porch.', 'รองเท้าเดินป่ากำลังผึ่งแห้งอยู่ที่ระเบียงหน้าบ้าน', 'ເກີບຍ່າງປ່າກຳລັງຕາກແຫ້ງຢູ່ລະບຽງໜ້າເຮືອນ', false]
      ]
    },
    {
      prompt: 'Did the presenter also warn young users about edited screenshots?',
      th: 'ผู้ดำเนินรายการได้เตือนผู้ใช้รุ่นใหม่เรื่องภาพแคปหน้าจอที่ถูกตัดต่อด้วยไหม?',
      lo: 'ຜູ້ດຳເນີນລາຍການໄດ້ເຕືອນຜູ້ໃຊ້ລຸ້ນໃໝ່ເລື່ອງພາບແຄັບໜ້າຈໍທີ່ຖືກຕັດຕໍ່ນຳບໍ?',
      options: [
        ['Yes, he warned us not to assume a screenshot is accurate until we verify the original source.', 'ใช่ เขาเตือนเราว่าอย่าเพิ่งเชื่อว่าภาพแคปหน้าจอถูกต้องจนกว่าจะตรวจสอบแหล่งที่มาดั้งเดิม', 'ແມ່ນ ລາວເຕືອນພວກເຮົາບໍ່ໃຫ້ຟ້າວເຊື່ອວ່າພາບໜ້າຈໍຖືກຕ້ອງຈົນກວ່າຈະກວດສອບແຫຼ່ງຂ່າວຕົ້ນສະບັບ', true],
        ['My alarm is set for quarter past six tomorrow.', 'นาฬิกาปลุกฉันตั้งไว้หกโมงสิบห้าพรุ่งนี้', 'ໂມງປຸກຂ້ອຍຕັ້ງໄວ້ຫົກໂມງສິບຫ້າມື້ອື່ນ', false],
        ['The tailoring shop hems curtains within three days.', 'ร้านตัดเย็บรับแก้ชายผ้าม่านเสร็จในสามวัน', 'ຮ້ານຕັດຫຍິບຮັບແປງຜ້າກັ້ງແລ້ວໃນສາມມື້', false]
      ]
    }
  ],
  'lesson-148': [
    {
      prompt: 'Which English learning podcast or video channel do you subscribe to these days?',
      th: 'ช่วงนี้คุณกดติดตามพอดแคสต์หรือช่องวิดีโอเรียนภาษาอังกฤษช่องไหนอยู่บ้าง?',
      lo: 'ຊ່ວງນີ້ເຈົ້າກົດຕິດຕາມພອດແຄສຫຼືຊ່ອງວິດີໂອຮຽນພາສາອັງກິດຊ່ອງໃດຢູ່ແດ່?',
      options: [
        ['I subscribe to a daily science podcast and a travel channel that posts clear educational content.', 'ฉันกดติดตามพอดแคสต์วิทยาศาสตร์รายวันและช่องท่องเที่ยวที่ลงเนื้อหาให้ความรู้ชัดเจน', 'ຂ້ອຍກົດຕິດຕາມພອດແຄສວິທະຍາສາດປະຈຳວັນແລະຊ່ອງທ່ອງທ່ຽວທີ່ລົງເນື້ອຫາໃຫ້ຄວາມຮູ້ຊັດເຈນ', true],
        ['The ceramic mug slipped off the kitchen shelf.', 'แก้วเซรามิกลื่นตกจากชั้นในครัว', 'ຈອກເຊຣາມິກຕົກຈາກຊັ້ນໃນຫ້ອງຄົວ', false],
        ['We reserved a window table for seven o’clock.', 'เราจองโต๊ะริมหน้าต่างไว้ตอนหนึ่งทุ่ม', 'ພວກເຮົາຈອງໂຕະແຄມປ່ອງຢ້ຽມໄວ້ຕອນເຈັດໂມງ', false]
      ]
    },
    {
      prompt: 'Do you ever comment on episodes to practice writing with other listeners?',
      th: 'คุณเคยคอมเมนต์ในตอนต่าง ๆ เพื่อฝึกเขียนคุยกับผู้ฟังคนอื่นบ้างไหม?',
      lo: 'ເຈົ້າເຄີຍຄອມເມັ້ນໃນຕອນຕ່າງໆເພື່ອຝຶກຂຽນລົມກັບຜູ້ຟັງຄົນອື່ນແດ່ບໍ?',
      options: [
        ['Yes, I often comment on short episodes and share my thoughts when a topic becomes a trend.', 'เคยสิ ฉันมักคอมเมนต์ในตอนสั้น ๆ และแชร์ความคิดเห็นเวลาหัวข้อไหนกำลังเป็นกระแสนิยม', 'ເຄີຍແລ້ວ ຂ້ອຍມັກຄອມເມັ້ນໃນຕອນສັ້ນໆແລະແຊຣ໌ຄວາມຄິດເຫັນເວລາຫົວຂໍ້ໃດກຳລັງເປັນກະແສນິຍົມ', true],
        ['The bus driver waited for two running passengers.', 'คนขับรถเมล์รอผู้โดยสารสองคนที่กำลังวิ่งมา', 'ຄົນຂັບລົດເມລໍຖ້າຜູ້ໂດຍສານສອງຄົນທີ່ກຳລັງແລ່ນມາ', false],
        ['My suitcase lock uses a three-digit code.', 'ตัวล็อกกระเป๋าเดินทางฉันใช้รหัสสามหลัก', 'ໂຕລັອກກະເປົາເດີນທາງຂ້ອຍໃຊ້ລະຫັດສາມຕົວເລກ', false]
      ]
    },
    {
      prompt: 'What kind of online content keeps you coming back to a channel week after week?',
      th: 'เนื้อหาออนไลน์แบบไหนที่ทำให้คุณกลับมาติดตามช่องเดิมสัปดาห์แล้วสัปดาห์เล่า?',
      lo: 'ເນື້ອຫາອອນລາຍແບບໃດທີ່ເຮັດໃຫ້ເຈົ້າກັບມາຕິດຕາມຊ່ອງເດີມອາທິດແລ້ວອາທິດເລົ່າ?',
      options: [
        ['I stay subscribed to channels that focus on useful content instead of chasing every noisy trend.', 'ฉันยังติดตามช่องที่เน้นเนื้อหามีประโยชน์แทนที่จะวิ่งตามทุกกระแสที่วุ่นวาย', 'ຂ້ອຍຍັງຕິດຕາມຊ່ອງທີ່ເນັ້ນເນື້ອຫາມີປະໂຫຍດແທນທີ່ຈະແລ່ນຕາມທຸກກະແສນິຍົມ', true],
        ['Please bring an extra jacket because the hills get chilly.', 'ช่วยเอาเสื้อแจ็กเก็ตสำรองไปด้วยนะเพราะบนเขาอากาศเย็น', 'ຊ່ວຍເອົາເສື້ອກັນໜາວສຳຮອງໄປນຳເດີເພາະເທິງພູອາກາດໜາວ', false],
        ['The bakery slices sourdough bread on request.', 'ร้านเบเกอรีหั่นขนมปังซาวโดวจ์ให้ได้ตามสั่ง', 'ຮ້ານເຂົ້າຈີ່ຊອຍເຂົ້າຈີ່ໃຫ້ໄດ້ຕາມສັ່ງ', false]
      ]
    }
  ],
  'lesson-149': [
    {
      prompt: 'Have you noticed how online advertisements try to persuade shoppers to buy immediately?',
      th: 'คุณเคยสังเกตไหมว่าโฆษณาออนไลน์พยายามชักชวนให้ผู้ซื้อรีบซื้อทันทีอย่างไร?',
      lo: 'ເຈົ້າເຄີຍສັງເກດບໍວ່າໂຄສະນາອອນລາຍພະຍາຍາມຊັກຊວນໃຫ້ຜູ້ຊື້ຟ້າວຊື້ທັນທີແນວໃດ?',
      options: [
        ['Yes, I notice how they use countdown timers and flashy claims to influence our emotions.', 'สังเกตสิ ฉันเห็นว่าพวกเขาใช้นาฬิกานับถอยหลังและข้อกล่าวอ้างหวือหวาเพื่อโน้มน้าวอารมณ์เรา', 'ສັງເກດເຫັນ ຂ້ອຍເຫັນວ່າພວກເຂົາໃຊ້ໂມງນັບຖອຍຫຼັງແລະຄຳອ້າງທີ່ໜ້າຕື່ນເຕັ້ນເພື່ອຊັກຈູງອາລົມເຮົາ', true],
        ['The garden gate squeaks whenever the wind blows.', 'ประตูรั้วสวนส่งเสียงเอี๊ยดอ๊าดเวลาลมพัด', 'ປະຕູຮົ້ວສວນມີສຽງດັງເວລາລົມພັດ', false],
        ['We packed roasted peanuts for the long bus ride.', 'เราเตรียมถั่วลิสงคั่วไว้กินระหว่างนั่งรถทัวร์ยาว ๆ', 'ພວກເຮົາກຽມຖົ່ວດິນຂົ້ວໄວ້ກິນລະຫວ່າງຂີ່ລົດເມທາງໄກ', false]
      ]
    },
    {
      prompt: 'Do you know why people sometimes trust a famous brand even when a claim sounds exaggerated?',
      th: 'คุณรู้ไหมว่าทำไมบางครั้งผู้คนถึงเชื่อแบรนด์ดังแม้ว่าคำอ้างจะฟังดูเกินจริง?',
      lo: 'ເຈົ້າຮູ້ບໍວ່າເປັນຫຍັງບາງຄັ້ງຜູ້ຄົນຈຶ່ງເຊື່ອຍີ່ຫໍ້ດັງເຖິງວ່າຄຳອ້າງຈະຟັງເກີນຈິງ?',
      options: [
        ['I think repeated advertisements build familiarity, which can persuade buyers not to evaluate the facts.', 'ฉันคิดว่าโฆษณาที่เห็นซ้ำ ๆ สร้างความคุ้นเคย ซึ่งอาจโน้มน้าวให้ผู้ซื้อไม่ได้ประเมินข้อเท็จจริง', 'ຂ້ອຍຄິດວ່າໂຄສະນາທີ່ເຫັນຊ້ຳໆສ້າງຄວາມຄຸ້ນເຄີຍ ເຊິ່ງອາດຊັກຊວນໃຫ້ຜູ້ຊື້ບໍ່ໄດ້ປະເມີນຂໍ້ເທັດຈິງ', true],
        ['My roommate waters the balcony herbs every Sunday.', 'รูมเมตฉันรดน้ำสมุนไพรที่ระเบียงทุกวันอาทิตย์', 'ໝູ່ຮ່ວມຫ້ອງຂ້ອຍຫົດນ້ຳຜັກຢູ່ລະບຽງທຸກວັນອາທິດ', false],
        ['The ferry ticket booth accepts contactless cards.', 'ตู้ขายตั๋วเรือข้ามฟากรับบัตรแตะจ่ายได้', 'ຕູ້ຂາຍປີ້ເຮືອຂ້າມຟາກຮັບບັດແຕະຈ່າຍໄດ້', false]
      ]
    },
    {
      prompt: 'How do you evaluate a product before clicking buy on a sponsored post?',
      th: 'คุณประเมินสินค้าอย่างไรก่อนกดซื้อจากโพสต์ที่มีสปอนเซอร์?',
      lo: 'ເຈົ້າປະເມີນສິນຄ້າແນວໃດກ່ອນກົດຊື້ຈາກໂພສທີ່ມີໂຄສະນາ?',
      options: [
        ['I check independent reviews and compare ingredients so an advertisement does not influence my choice.', 'ฉันอ่านรีวิวอิสระและเทียบส่วนประกอบเพื่อไม่ให้โฆษณามีอิทธิพลเหนือการตัดสินใจของฉัน', 'ຂ້ອຍອ່ານຣີວິວອິດສະຫຼະແລະປຽບທຽບສ່ວນປະກອບເພື່ອບໍ່ໃຫ້ໂຄສະນາມີອິດທິພົນເໜືອການຕັດສິນໃຈ', true],
        ['Please remind me to return the borrowed umbrella.', 'ช่วยเตือนฉันคืนร่มที่ยืมมาด้วยนะ', 'ຊ່ວຍເຕືອນຂ້ອຍສົ່ງຄັນຮົ່ມທີ່ຢືມມາແດ່ເດີ', false],
        ['The train conductor checked tickets after the bridge.', 'พนักงานตรวจตั๋วรถไฟเดินตรวจหลังข้ามสะพาน', 'ພະນັກງານກວດປີ້ລົດໄຟຍ່າງກວດຫຼັງຂ້າມຂົວ', false]
      ]
    }
  ],
  'lesson-150': [
    {
      prompt: 'My coworker received a suspicious text asking for bank details. How can we spot an online scam?',
      th: 'เพื่อนร่วมงานฉันได้รับข้อความน่าสงสัยที่ขอข้อมูลธนาคาร เราจะรู้ทันการหลอกลวงออนไลน์ได้อย่างไร?',
      lo: 'ເພື່ອນຮ່ວມງານຂ້ອຍໄດ້ຮັບຂໍ້ຄວາມໜ້າສົງໄສທີ່ຂໍຂໍ້ມູນທະນາຄານ ພວກເຮົາຈະຮູ້ທັນການຫຼອກລວງອອນລາຍໄດ້ແນວໃດ?',
      options: [
        ['You can avoid a scam by checking the sender address and never clicking urgent unknown links.', 'คุณหลีกเลี่ยงการหลอกลวงได้ด้วยการตรวจชื่อผู้ส่งและไม่คลิกลิงก์เร่งด่วนที่ไม่รู้จักเด็ดขาด', 'ເຈົ້າຫຼີກລ່ຽງການຫຼອກລວງໄດ້ດ້ວຍການກວດຊື່ຜູ້ສົ່ງແລະບໍ່ຄລິກລິ້ງຮີບດ່ວນທີ່ບໍ່ຮູ້ຈັກເດັດຂາດ', true],
        ['The papaya salad was garnished with crunchy peanuts.', 'ส้มตำโรยหน้าด้วยถั่วลิสงคั่วกรุบกรอบ', 'ຕຳໝາກຫຸ່ງໂຮຍໜ້າດ້ວຍຖົ່ວດິນຂົ້ວກອບໆ', false],
        ['We painted the spare bedroom pale mint green.', 'เราทาสีห้องนอนสำรองเป็นสีเขียวมินต์อ่อน', 'ພວກເຮົາທາສີຫ້ອງນອນສຳຮອງເປັນສີຂຽວອ່ອນ', false]
      ]
    },
    {
      prompt: 'What is the best way to protect your privacy and personal data on social media apps?',
      th: 'วิธีที่ดีที่สุดในการปกป้องความเป็นส่วนตัวและข้อมูลส่วนบุคคลบนแอปโซเชียลมีเดียคืออะไร?',
      lo: 'ວິທີທີ່ດີທີ່ສຸດໃນການປົກປ້ອງຄວາມເປັນສ່ວນຕົວແລະຂໍ້ມູນສ່ວນບຸກຄົນໃນແອັບໂຊຊຽວມີເດຍແມ່ນຫຍັງ?',
      options: [
        ['Protect your privacy by restricting who can access your profile and turning off location sharing.', 'ปกป้องความเป็นส่วนตัวด้วยการจำกัดว่าใครเข้าถึงโปรไฟล์ของคุณได้และปิดการแชร์ตำแหน่งที่ตั้ง', 'ປົກປ້ອງຄວາມເປັນສ່ວນຕົວດ້ວຍການຈຳກັດວ່າໃຜເຂົ້າເຖິງໂປຣໄຟລ໌ຂອງເຈົ້າໄດ້ແລະປິດການແຊຣ໌ຕຳແໜ່ງ', true],
        ['My bicycle bell broke on the bumpy lane.', 'กระดิ่งจักรยานของฉันพังตรงทางขรุขระ', 'ກະດິ່ງລົດຖີບຂອງຂ້ອຍເພຢູ່ທາງຂຸຂະ', false],
        ['The coffee shop starts baking cinnamon muffins at six.', 'ร้านกาแฟเริ่มอบมัฟฟินซินนามอนตอนหกโมงเช้า', 'ຮ້ານກາເຟເລີ່ມອົບເຂົ້າໜົມຕອນຫົກໂມງເຊົ້າ', false]
      ]
    },
    {
      prompt: 'How do you keep your account security strong across so many different websites?',
      th: 'คุณรักษาความปลอดภัยของบัญชีให้แข็งแกร่งในเว็บไซต์หลายแห่งได้อย่างไร?',
      lo: 'ເຈົ້າຮັກສາຄວາມປອດໄພຂອງບັນຊີໃຫ້ແຂງແກ່ນໃນຫຼາຍເວັບໄຊໄດ້ແນວໃດ?',
      options: [
        ['I boost security by using unique passwords and enabling two-step verification on every account.', 'ฉันเพิ่มความปลอดภัยด้วยการใช้รหัสผ่านไม่ซ้ำกันและเปิดการยืนยันตัวตนสองขั้นตอนทุกบัญชี', 'ຂ້ອຍເພີ່ມຄວາມປອດໄພດ້ວຍການໃຊ້ລະຫັດຜ່ານທີ່ບໍ່ຊ້ຳກັນແລະເປີດການຢືນຢັນສອງຂັ້ນຕອນທຸກບັນຊີ', true],
        ['Please put the wet umbrella inside the hallway stand.', 'กรุณาวางร่มเปียกไว้ในที่เสียบร่มตรงทางเดิน', 'ກະລຸນາວາງຄັນຮົ່ມປຽກໄວ້ໃນບ່ອນສຽບຄັນຮົ່ມ', false],
        ['The library exhibition displays maps from the 1800s.', 'นิทรรศการห้องสมุดจัดแสดงแผนที่จากยุคศตวรรษที่ 19', 'ງານວາງສະແດງຫ້ອງສະໝຸດໂຊແຜນທີ່ເກົ່າແກ່', false]
      ]
    }
  ],
  'lesson-151': [
    {
      prompt: 'Why do you avoid trying to translate every single English word into Thai or Lao in your head?',
      th: 'ทำไมคุณถึงเลี่ยงการพยายามแปลคำภาษาอังกฤษทีละคำเป็นภาษาไทยหรือลาวในหัว?',
      lo: 'ເປັນຫຍັງເຈົ້າຈຶ່ງຫຼີກລ່ຽງການພະຍາຍາມແປພາສາອັງກິດເທື່ອລະຄຳໃນຫົວ?',
      options: [
        ['Learning vocabulary in real context makes communication much faster and more natural.', 'การเรียนคลังคำศัพท์ในบริบทจริงทำให้การสื่อสารเร็วขึ้นและเป็นธรรมชาติมากขึ้นมาก', 'ການຮຽນຄຳສັບໃນບໍລິບົດຈິງເຮັດໃຫ້ການສື່ສານໄວຂຶ້ນແລະເປັນທຳມະຊາດຫຼາຍຂຶ້ນ', true],
        ['The hardware shop closes early on public holidays.', 'ร้านฮาร์ดแวร์ปิดเร็วกว่าปกติในวันหยุดนักขัตฤกษ์', 'ຮ້ານຂາຍເຄື່ອງມືປິດໄວໃນມື້ພັກລັດຖະການ', false],
        ['I bought two bunches of sweet basil for curry.', 'ฉันซื้อโหระพาสองกำมาทำแกง', 'ຂ້ອຍຊື້ຜັກບົວລະພາສອງມັດມາແກງ', false]
      ]
    },
    {
      prompt: 'Do you worry about your accent when you communicate with international colleagues?',
      th: 'คุณกังวลเรื่องสำเนียงของตัวเองไหมเวลาสื่อสารกับเพื่อนร่วมงานต่างชาติ?',
      lo: 'ເຈົ້າກັງວົນເລື່ອງສຳນຽງຂອງຕົນເອງບໍເວລາສື່ສານກັບເພື່ອນຮ່ວມງານຕ່າງຊາດ?',
      options: [
        ['Not anymore—speaking clearly at a steady pace makes any accent easy to understand.', 'ไม่แล้วล่ะ การพูดให้ชัดเจนในจังหวะสม่ำเสมอทำให้สำเนียงแบบไหนก็เข้าใจได้ง่าย', 'ບໍ່ແລ້ວ ການເວົ້າໃຫ້ຊັດເຈນໃນຈັງຫວະສະໝ່ຳສະເໝີເຮັດໃຫ້ສຳນຽງໃດກໍເຂົ້າໃຈງ່າຍ', true],
        ['My brother repaired the squeaky bedroom door.', 'พี่ชายฉันซ่อมประตูห้องนอนที่เสียงดังแล้ว', 'ອ້າຍຂ້ອຍແປງປະຕູຫ້ອງນອນທີ່ມີສຽງດັງແລ້ວ', false],
        ['The museum cafe serves iced lemon tea with mint.', 'คาเฟ่ในพิพิธภัณฑ์เสิร์ฟชามะนาวเย็นใส่สะระแหน่', 'ຮ້ານກາເຟໃນພິພິທະພັນເສີບຊາໝາກນາວເຢັນໃສ່ຫອມລາບ', false]
      ]
    },
    {
      prompt: 'What helps you remember tricky grammar rules without feeling bored?',
      th: 'อะไรช่วยให้คุณจำกฎไวยากรณ์ที่ซับซ้อนได้โดยไม่รู้สึกเบื่อ?',
      lo: 'ແມ່ນຫຍັງຊ່ວຍໃຫ້ເຈົ້າຈື່ຫຼັກໄວຍາກອນທີ່ຍາກໄດ້ໂດຍບໍ່ຮູ້ສຶກເບື່ອ?',
      options: [
        ['Writing short stories using new grammar makes practice enjoyable and keeps rules memorable.', 'การแต่งเรื่องสั้น ๆ โดยใช้ไวยากรณ์ใหม่ทำให้การฝึกสนุกและช่วยให้จำกฎได้ดีขึ้น', 'ການແຕ່ງເລື່ອງສັ້ນໆໂດຍໃຊ້ໄວຍາກອນໃໝ່ເຮັດໃຫ້ການຝຶກມ່ວນແລະຊ່ວຍໃຫ້ຈື່ຫຼັກການໄດ້ດີ', true],
        ['The delivery van parked outside the side entrance.', 'รถตู้ส่งของจอดอยู่ตรงประตูทางเข้าด้านข้าง', 'ລົດຕູ້ສົ່ງເຄື່ອງຈອດຢູ່ປະຕູທາງເຂົ້າດ້ານຂ້າງ', false],
        ['We saw a bright rainbow over the stadium.', 'เราเห็นรุ้งกินน้ำสีสดพาดผ่านสนามกีฬา', 'ພວກເຮົາເຫັນຮຸ້ງກິນນ້ຳສີສົດເທິງສະໜາມກິລາ', false]
      ]
    }
  ],
  'lesson-152': [
    {
      prompt: 'Excuse me, could you tell me where the cultural heritage center is located?',
      th: 'ขอโทษครับ/ค่ะ ช่วยบอกได้ไหมว่าศูนย์มรดกทางวัฒนธรรมตั้งอยู่ที่ไหน?',
      lo: 'ຂໍໂທດເດີ ຊ່ວຍບອກໄດ້ບໍວ່າສູນມໍລະດົກວັດທະນະທຳຕັ້ງຢູ່ໃສ?',
      options: [
        ['Certainly! It is located two blocks north of the river square, right beside the old library.', 'ได้แน่นอน มันตั้งอยู่เหนือจัตุรัสริมแม่น้ำไปสองช่วงตึก ติดกับห้องสมุดเก่าเลย', 'ໄດ້ແນ່ນອນ ມັນຕັ້ງຢູ່ເໜືອຈັດຕຸລັດແຄມແມ່ນ້ຳໄປສອງຊ່ວງຕຶກ ຕິດກັບຫ້ອງສະໝຸດເກົ່າເລີຍ', true],
        ['My suitcase wheels roll smoothly on tile floors.', 'ล้อกระเป๋าเดินทางฉันลื่นดีมากบนพื้นกระเบื้อง', 'ລໍ້ກະເປົາເດີນທາງຂ້ອຍແລ່ນລື່ນດີເທິງພື້ນກະເບື້ອງ', false],
        ['I prefer dark chocolate with roasted almonds.', 'ฉันชอบดาร์กช็อกโกแลตใส่อัลมอนด์อบ', 'ຂ້ອຍມັກຊັອກໂກແລັດດຳໃສ່ອັນມອນອົບ', false]
      ]
    },
    {
      prompt: 'Do you happen to know what etiquette visitors should follow when entering a local temple?',
      th: 'คุณพอจะทราบไหมว่าผู้มาเยือนควรปฏิบัติตามมารยาทสังคมอย่างไรเมื่อเข้าวัดในท้องถิ่น?',
      lo: 'ເຈົ້າພໍຈະຮູ້ບໍວ່າແຂກທີ່ມາຢ້ຽມຢາມຄວນປະຕິບັດຕາມມາລະຍາດສັງຄົມແນວໃດເມື່ອເຂົ້າວັດທ້ອງຖິ່ນ?',
      options: [
        ['Yes, local custom expects guests to dress modestly, remove shoes, and speak in a calm voice.', 'ทราบสิ ขนบธรรมเนียมท้องถิ่นให้แขกแต่งกายสุภาพ ถอดรองเท้า และพูดด้วยน้ำเสียงสงบ', 'ຮູ້ແລ້ວ ຮີດຄອງປະເພນີທ້ອງຖິ່ນໃຫ້ແຂກນຸ່ງຖືສຸພາບ ຖອດເກີບ ແລະເວົ້າດ້ວຍສຽງຄ່ອຍ', true],
        ['The printer needs a fresh toner cartridge.', 'เครื่องพิมพ์ต้องเปลี่ยนตลับหมึกใหม่แล้ว', 'ເຄື່ອງພິມຕ້ອງປ່ຽນຕະຫຼັບໝຶກໃໝ່ແລ້ວ', false],
        ['We harvested ripe papayas from the backyard.', 'เราเก็บมะละกอสุกจากสวนหลังบ้าน', 'ພວກເຮົາເກັບໝາກຫຸ່ງສຸກຈາກສວນຫຼັງເຮືອນ', false]
      ]
    },
    {
      prompt: 'Could you also explain what polite gesture people use to greet elders in this culture?',
      th: 'ช่วยอธิบายเพิ่มเติมได้ไหมว่าในวัฒนธรรมนี้ผู้คนใช้ท่าทางสุภาพแบบไหนในการทักทายผู้ใหญ่?',
      lo: 'ຊ່ວຍອະທິບາຍເພີ່ມເຕີມໄດ້ບໍວ່າໃນວັດທະນະທຳນີ້ຜູ້ຄົນໃຊ້ທ່າທາງສຸພາບແບບໃດໃນການທັກທາຍຜູ້ໃຫຍ່?',
      options: [
        ['People greet elders by pressing their palms together at chest level with a gentle bow.', 'ผู้คนทักทายผู้ใหญ่ด้วยการพนมมือไว้ระดับอกพร้อมค้อมศีรษะเบา ๆ', 'ຜູ້ຄົນທັກທາຍຜູ້ໃຫຍ່ດ້ວຍການນົບມືໄວ້ລະດັບເອິກພ້ອມກົ້ມຫົວເບົາໆ', true],
        ['The pharmacy opens at eight every weekday.', 'ร้านขายยาเปิดแปดโมงทุกวันธรรมดา', 'ຮ້ານຂາຍຢາເປີດແປດໂມງທຸກມື້ທຳມະດາ', false],
        ['My train ticket is saved in my phone wallet.', 'ตั๋วรถไฟของฉันบันทึกไว้ในแอปกระเป๋าเงินมือถือ', 'ປີ້ລົດໄຟຂອງຂ້ອຍບັນທຶກໄວ້ໃນໂທລະສັບແລ້ວ', false]
      ]
    }
  ],
  'lesson-153': [
    {
      prompt: 'Our client said we are all “in the same boat” on this schedule. Did you catch that idiom?',
      th: 'ลูกค้าของเราพูดว่าเราทุกคน “อยู่ในเรือลำเดียวกัน” สำหรับตารางงานนี้ คุณเข้าใจสำนวนนั้นไหม?',
      lo: 'ລູກຄ້າຂອງພວກເຮົາເວົ້າວ່າເຮົາທຸກຄົນ “ຢູ່ໃນເຮືອລຳດຽວກັນ” ກັບຕາຕະລາງນີ້ ເຈົ້າເຂົ້າໃຈສຳນວນນັ້ນບໍ?',
      options: [
        ['I am afraid I am not sure—could you clarify what that idiom means in this context?', 'เกรงว่าฉันจะไม่แน่ใจ ช่วยอธิบายให้ชัดเจนได้ไหมว่าสำนวนนั้นหมายถึงอะไรในบริบทนี้?', 'ຢ້ານວ່າຂ້ອຍບໍ່ແນ່ໃຈ ຊ່ວຍອະທິບາຍໃຫ້ຊັດເຈນໄດ້ບໍວ່າສຳນວນນັ້ນໝາຍເຖິງຫຍັງໃນບໍລິບົດນີ້?', true],
        ['The evening ferry sails past the illuminated bridge.', 'เรือข้ามฟากตอนเย็นแล่นผ่านสะพานที่ประดับไฟ', 'ເຮືອຂ້າມຟາກຕອນແລງແລ່ນຜ່ານຂົວທີ່ປະດັບໄຟ', false],
        ['My neighbor lent me a ladder to trim the tree.', 'เพื่อนบ้านให้ฉันยืมบันไดมาตัดแต่งกิ่งไม้', 'ເພື່ອນບ້ານໃຫ້ຂ້ອຍຢືມຂັ້ນໄດມາຕັດກິ່ງໄມ້', false]
      ]
    },
    {
      prompt: 'Of course! It means we face the same challenge together. Should I paraphrase the next phrase too?',
      th: 'ได้เลย มันหมายความว่าเราเผชิญความท้าทายเดียวกันร่วมกัน ให้ฉันพูดวลีถัดไปด้วยคำอื่นด้วยไหม?',
      lo: 'ໄດ້ເລີຍ ມັນໝາຍຄວາມວ່າພວກເຮົາປະເຊີນສິ່ງທ້າທາຍດຽວກັນຮ່ວມກັນ ໃຫ້ຂ້ອຍເວົ້າວະລີຕໍ່ໄປດ້ວຍຄຳອື່ນນຳບໍ?',
      options: [
        ['Yes, please paraphrase it so I do not misunderstand any of the client’s main deadlines.', 'ได้สิ ช่วยพูดใหม่ด้วยคำอื่นหน่อยเพื่อที่ฉันจะได้ไม่เข้าใจผิดเรื่องเส้นตายหลักของลูกค้า', 'ໄດ້ແທ້ ຊ່ວຍເວົ້າໃໝ່ດ້ວຍຄຳອື່ນແດ່ເພື່ອຂ້ອຍຈະບໍ່ເຂົ້າໃຈຜິດເລື່ອງກຳນົດເວລາຫຼັກຂອງລູກຄ້າ', true],
        ['We bought fresh coconut water after jogging.', 'เราซื้อน้ำมะพร้าวสดดื่มหลังวิ่งออกกำลังกาย', 'ພວກເຮົາຊື້ນ້ຳໝາກພ້າວສົດດື່ມຫຼັງແລ່ນອອກກຳລັງກາຍ', false],
        ['The jacket zipper needs a tiny drop of wax.', 'ซิปเสื้อแจ็กเก็ตต้องทาขี้ผึ้งนิดหน่อย', 'ຊິບເສື້ອກັນໜາວຕ້ອງທາຂີ້ເຜິ້ງໜ້ອຍໜຶ່ງ', false]
      ]
    },
    {
      prompt: 'Simply put, they want our draft by Thursday noon. Does confirming that make everything clear?',
      th: 'พูดง่าย ๆ คือพวกเขาอยากได้ฉบับร่างภายในเที่ยงวันพฤหัส การยืนยันแบบนี้ทำให้ทุกอย่างชัดเจนไหม?',
      lo: 'ເວົ້າງ່າຍໆຄືພວກເຂົາຢາກໄດ້ສະບັບຮ່າງພາຍໃນທ່ຽງວັນພະຫັດ ການຢືນຢັນແບບນີ້ເຮັດໃຫ້ທຸກຢ່າງຊັດເຈນບໍ?',
      options: [
        ['Yes, confirming the exact date clears up every doubt—thank you for taking time to clarify!', 'ชัดเจนเลย การยืนยันวันที่แน่ชัดช่วยคลายทุกข้อสงสัย ขอบคุณที่สละเวลาอธิบายให้ชัดเจนนะ!', 'ຊັດເຈນເລີຍ ການຢືນຢັນວັນທີແນ່ນອນຊ່ວຍແກ້ທຸກຂໍ້ສົງໄສ ຂອບໃຈທີ່ສລະເວລາອະທິບາຍໃຫ້ຊັດເຈນ!', true],
        ['The bakery runs a buy-one-get-one offer after eight.', 'ร้านเบเกอรีจัดโปรซื้อหนึ่งแถมหนึ่งหลังสองทุ่ม', 'ຮ້ານເຂົ້າຈີ່ຈັດໂປຣຊື້ໜຶ່ງແຖມໜຶ່ງຫຼັງແປດໂມງແລງ', false],
        ['I left my water bottle beside the treadmill.', 'ฉันลืมขวดน้ำไว้ข้างลู่วิ่ง', 'ຂ້ອຍລືມຂວດນ້ຳໄວ້ຂ້າງເຄື່ອງແລ່ນ', false]
      ]
    }
  ],
  'lesson-154': [
    {
      prompt: 'How are you settling in with your new study group? Do you all get along well?',
      th: 'คุณปรับตัวเข้ากับกลุ่มเรียนใหม่เป็นอย่างไรบ้าง ทุกคนเข้ากันได้ดีไหม?',
      lo: 'ເຈົ້າປັບໂຕເຂົ້າກັບກຸ່ມຮຽນໃໝ່ເປັນແນວໃດແດ່ ທຸກຄົນເຂົ້າກັນໄດ້ດີບໍ?',
      options: [
        ['Yes, we get along really well, and whenever someone gets stuck, we figure out the answer together.', 'เข้ากันได้ดีมากเลย และเมื่อไรที่มีใครติดขัด เราก็ช่วยกันคิดหาคำตอบไปด้วยกัน', 'ເຂົ້າກັນໄດ້ດີຫຼາຍເລີຍ ແລະເມື່ອໃດມີໃຜຕິດຂັດ ພວກເຮົາກໍຊ່ວຍກັນຄິດອອກນຳກັນ', true],
        ['The street market sells handmade woven baskets.', 'ตลาดริมถนนขายตะกร้าสานทำมือ', 'ຕະຫຼາດແຄມທາງຂາຍກະຕ່າສານເຮັດມື', false],
        ['My flight was moved to gate fourteen.', 'เที่ยวบินของฉันย้ายไปประตูขึ้นเครื่องสิบสี่', 'ຖ້ຽວບິນຂອງຂ້ອຍຍ້າຍໄປປະຕູສິບສີ່', false]
      ]
    },
    {
      prompt: 'What do you do when you run into tough vocabulary and feel tempted to give up?',
      th: 'คุณทำอย่างไรเมื่อเจอคำศัพท์ยาก ๆ แล้วรู้สึกอยากยอมแพ้?',
      lo: 'ເຈົ້າເຮັດແນວໃດເມື່ອພົບຄຳສັບຍາກໆແລ້ວຮູ້ສຶກຢາກຍອມແພ້?',
      options: [
        ['I take a quick break, find out how the word works in a real sentence, and carry on studying.', 'ฉันพักสั้น ๆ สืบหาดูว่าคำนั้นใช้ในประโยคจริงอย่างไร แล้วก็เรียนต่อไป', 'ຂ້ອຍພັກສັ້ນໆ ຄົ້ນຫາເບິ່ງວ່າຄຳນັ້ນໃຊ້ໃນປະໂຫຍກຈິງແນວໃດ ແລ້ວກໍຮຽນຕໍ່ໄປ', true],
        ['Please put the soy sauce back inside the fridge.', 'กรุณาเก็บซีอิ๊วกลับเข้าตู้เย็นด้วย', 'ກະລຸນາເກັບຊີອິ້ວກັບເຂົ້າຕູ້ເຢັນແດ່', false],
        ['The dentist office plays gentle piano music.', 'คลินิกทำฟันเปิดเพลงเปียโนเบา ๆ', 'ຄລີນິກປົວແຂ້ວເປີດເພງເປຍໂນເບົາໆ', false]
      ]
    },
    {
      prompt: 'Are you looking forward to practicing these phrasal verbs at Saturday’s English club?',
      th: 'คุณตั้งตารอคอยที่จะได้ฝึกใช้กริยาวลีเหล่านี้ที่ชมรมภาษาอังกฤษวันเสาร์นี้ไหม?',
      lo: 'ເຈົ້າຕັ້ງຕາລໍຄອຍທີ່ຈະໄດ້ຝຶກໃຊ້ຄຳກິລິຍາວະລີເຫຼົ່ານີ້ຢູ່ສະໂມສອນພາສາອັງກິດວັນເສົານີ້ບໍ?',
      options: [
        ['I really look forward to it! I want to find out how naturally I can use them in real conversation.', 'ตั้งตารอคอยเลยล่ะ ฉันอยากรู้ว่าจะใช้มันในบทสนทนาจริงได้เป็นธรรมชาติแค่ไหน', 'ຕັ້ງຕາລໍຄອຍເລີຍ ຂ້ອຍຢາກຮູ້ຄວາມຈິງວ່າຈະໃຊ້ມັນໃນການສົນທະນາຈິງໄດ້ເປັນທຳມະຊາດປານໃດ', true],
        ['My raincoat dried quickly on the balcony.', 'เสื้อกันฝนของฉันแห้งเร็วมากที่ระเบียง', 'ເສື້ອກັນຝົນຂອງຂ້ອຍແຫ້ງໄວຫຼາຍຢູ່ລະບຽງ', false],
        ['The grilled corn vendor sets up near the park.', 'พ่อค้าข้าวโพดย่างตั้งร้านอยู่แถวสวนสาธารณะ', 'ພໍ່ຄ້າປີ້ງສາລີຕັ້ງຮ້ານຢູ່ແຖວສວນສາທາລະນະ', false]
      ]
    }
  ],
  'lesson-155': [
    {
      prompt: 'Our university is welcoming ten international exchange students tonight! How should we start the dinner?',
      th: 'คืนนี้มหาวิทยาลัยของเราจะต้อนรับนักเรียนแลกเปลี่ยนนานาชาติสิบคน เราควรเริ่มมื้อค่ำอย่างไรดี?',
      lo: 'ຄືນນີ້ມະຫາວິທະຍາໄລຂອງເຮົາຈະຕ້ອນຮັບນັກຮຽນແລກປ່ຽນນານາຊາດສິບຄົນ ພວກເຮົາຄວນເລີ່ມອາຫານຄ່ຳແນວໃດດີ?',
      options: [
        ['Sharing a warm joke, which always breaks the ice, makes every exchange student feel welcoming and relaxed.', 'การเล่ามุกตลกอบอุ่น ๆ ซึ่งช่วยละลายพฤติกรรมได้เสมอ จะทำให้นักเรียนแลกเปลี่ยนทุกคนรู้สึกเป็นกันเองและผ่อนคลาย', 'ການເລົ່າເລື່ອງຕະຫຼົກອົບອຸ່ນ ເຊິ່ງຊ່ວຍສ້າງບັນຍາກາດໄດ້ສະເໝີ ຈະເຮັດໃຫ້ນັກຮຽນແລກປ່ຽນທຸກຄົນຮູ້ສຶກຜ່ອນຄາຍ', true],
        ['The hardware shop sells spare light switches.', 'ร้านฮาร์ดแวร์ขายสวิตช์ไฟอะไหล่', 'ຮ້ານຂາຍອຸປະກອນຂາຍສະວິດໄຟສຳຮອງ', false],
        ['I left my bicycle helmet beside the front steps.', 'ฉันวางหมวกกันน็อกจักรยานไว้ข้างบันไดหน้าบ้าน', 'ຂ້ອຍວາງໝວກກັນກະທົບລົດຖີບໄວ້ຂ້າງຂັ້ນໄດ', false]
      ]
    },
    {
      prompt: 'What do international visitors usually remember most about local hospitality?',
      th: 'ผู้มาเยือนจากนานาชาติมักจดจำอะไรมากที่สุดเกี่ยวกับการต้อนรับขับสู้ของคนท้องถิ่น?',
      lo: 'ແຂກນານາຊາດມັກຈື່ຫຍັງຫຼາຍທີ່ສຸດກ່ຽວກັບການຕ້ອນຮັບທີ່ອົບອຸ່ນຂອງຄົນທ້ອງຖິ່ນ?',
      options: [
        ['Our region, which is famous for warm hospitality, leaves guests smiling with its friendly humor and food.', 'ภูมิภาคของเรา ซึ่งขึ้นชื่อเรื่องการต้อนรับขับสู้ที่อบอุ่น ทำให้แขกยิ้มได้เสมอด้วยอารมณ์ขันและอาหารอร่อย', 'ພາກພື້ນຂອງພວກເຮົາ ເຊິ່ງຂຶ້ນຊື່ເລື່ອງການຕ້ອນຮັບທີ່ອົບອຸ່ນ ເຮັດໃຫ້ແຂກຍິ້ມໄດ້ດ້ວຍອາລົມຂັນແລະອາຫານແຊບ', true],
        ['Please replace the paper towels in the kitchen.', 'ช่วยเติมกระดาษทิชชูในห้องครัวหน่อยนะ', 'ຊ່ວຍເຕີມເຈ້ຍເຊັດມືໃນຫ້ອງຄົວແດ່ເດີ', false],
        ['The airport bus accepts exact change in coins.', 'รถเมล์สนามบินรับเงินเหรียญพอดีจำนวน', 'ລົດເມສະໜາມບິນຮັບເງິນພໍດີຈຳນວນ', false]
      ]
    },
    {
      prompt: 'Should we keep our humor simple so no international guest feels left out?',
      th: 'เราควรใช้อารมณ์ขันแบบเข้าใจง่ายเพื่อไม่ให้แขกต่างชาติรู้สึกถูกทิ้งไว้ข้างนอกไหม?',
      lo: 'ພວກເຮົາຄວນໃຊ້ອາລົມຂັນແບບເຂົ້າໃຈງ່າຍເພື່ອບໍ່ໃຫ້ແຂກຕ່າງຊາດຮູ້ສຶກຖືກປະໄວ້ຂ້າງນອກບໍ?',
      options: [
        ['Yes! Light everyday stories, which everyone can relate to, create a truly welcoming table.', 'ใช่เลย เรื่องเล่าเบา ๆ ในชีวิตประจำวัน ซึ่งทุกคนเข้าถึงได้ จะสร้างโต๊ะอาหารที่อบอุ่นเป็นมิตรอย่างแท้จริง', 'ແມ່ນແລ້ວ ເລື່ອງເລົ່າເບົາໆໃນຊີວິດປະຈຳວັນ ເຊິ່ງທຸກຄົນເຂົ້າໃຈໄດ້ ຈະສ້າງໂຕະອາຫານທີ່ເປັນມິດຕ້ອນຮັບດີແທ້ໆ', true],
        ['My laptop fan sounds quieter after cleaning.', 'พัดลมแล็ปท็อปฉันเงียบลงหลังทำความสะอาด', 'ພັດລົມແລັບທັອບຂ້ອຍງຽບລົງຫຼັງທຳຄວາມສະອາດ', false],
        ['We picked up fresh strawberries from the hillside farm.', 'เราซื้อสตรอว์เบอร์รีสดมาจากฟาร์มบนเนินเขา', 'ພວກເຮົາຊື້ສະຕໍເບີຣີສົດມາຈາກສວນເທິງພູ', false]
      ]
    }
  ],
  'lesson-156': [
    {
      prompt: 'You worked in a multicultural team this year! What did you appreciate most about that experience?',
      th: 'ปีนี้คุณได้ทำงานในทีมพหุวัฒนธรรม คุณเห็นคุณค่าอะไรมากที่สุดจากประสบการณ์นั้น?',
      lo: 'ປີນີ້ເຈົ້າໄດ້ເຮັດວຽກໃນທີມຫຼາກຫຼາຍວັດທະນະທຳ ເຈົ້າເຫັນຄຸນຄ່າຫຍັງຫຼາຍທີ່ສຸດຈາກປະສົບການນັ້ນ?',
      options: [
        ['I truly appreciate seeing cultural diversity up close and hearing respectful perspectives from every country.', 'ฉันซาบซึ้งมากที่ได้เห็นความหลากหลายทางวัฒนธรรมอย่างใกล้ชิดและได้ฟังมุมมองที่ให้เกียรติกันจากทุกประเทศ', 'ຂ້ອຍເຫັນຄຸນຄ່າຫຼາຍທີ່ໄດ້ເຫັນຄວາມຫຼາກຫຼາຍທາງວັດທະນະທຳໃກ້ຊິດແລະໄດ້ຟັງມຸມມອງທີ່ໃຫ້ກຽດກັນ', true],
        ['The express ferry arrives at the pier at half past four.', 'เรือด่วนจะถึงท่าเรือตอนสี่โมงครึ่ง', 'ເຮືອດ່ວນຈະຮອດທ່າເຮືອຕອນສີ່ໂມງເຄິ່ງ', false],
        ['I need to iron my white shirt before Monday.', 'ฉันต้องรีดเสื้อเชิ้ตสีขาวก่อนวันจันทร์', 'ຂ້ອຍຕ້ອງລີດເສື້ອເຊີ້ດສີຂາວກ່ອນວັນຈັນ', false]
      ]
    },
    {
      prompt: 'Does being bilingual help you build a stronger connection with people from different backgrounds?',
      th: 'การพูดได้สองภาษาช่วยให้คุณสร้างความเชื่อมโยงที่แน่นแฟ้นขึ้นกับผู้คนต่างภูมิหลังไหม?',
      lo: 'ການເວົ້າໄດ້ສອງພາສາຊ່ວຍໃຫ້ເຈົ້າສ້າງການເຊື່ອມໂຍງທີ່ແໜ້ນແຟ້ນຂຶ້ນກັບຜູ້ຄົນຕ່າງພື້ນຖານບໍ?',
      options: [
        ['Definitely! Becoming fluent in a second language lets you appreciate stories you would otherwise miss.', 'แน่นอน การคล่องแคล่วในภาษาที่สองทำให้คุณซาบซึ้งกับเรื่องราวที่คุณอาจพลาดไปได้', 'ແນ່ນອນ ການຄ່ອງແຄ້ວໃນພາສາທີສອງເຮັດໃຫ້ເຈົ້າເຫັນຄຸນຄ່າເລື່ອງລາວທີ່ເຈົ້າອາດພາດໄປໄດ້', true],
        ['The spice shop sells whole star anise and cloves.', 'ร้านเครื่องเทศขายโป๊ยกั๊กและกานพลูแบบเต็มดอก', 'ຮ້ານເຄື່ອງເທດຂາຍດອກຈັນແລະກ້ານພູ', false],
        ['My notebook fell underneath the sofa cushion.', 'สมุดบันทึกฉันตกลงไปใต้เบาะโซฟา', 'ປຶ້ມບັນທຶກຂ້ອຍຕົກລົງກ້ອງເບາະໂຊຟາ', false]
      ]
    },
    {
      prompt: 'How do you encourage respectful dialogue when people hold very different cultural habits?',
      th: 'คุณส่งเสริมบทสนทนาที่ให้เกียรติกันอย่างไรเมื่อผู้คนมีธรรมเนียมวัฒนธรรมที่แตกต่างกันมาก?',
      lo: 'ເຈົ້າສົ່ງເສີມການສົນທະນາທີ່ໃຫ້ກຽດກັນແນວໃດເມື່ອຜູ້ຄົນມີທຳນຽມວັດທະນະທຳແຕກຕ່າງກັນຫຼາຍ?',
      options: [
        ['I appreciate asking curious, respectful questions because listening with an open mind builds real connection.', 'ฉันเห็นคุณค่าของการตั้งคำถามด้วยความอยากรู้และให้เกียรติ เพราะการรับฟังอย่างเปิดใจสร้างความเชื่อมโยงแท้จริง', 'ຂ້ອຍເຫັນຄຸນຄ່າຂອງການຖາມຄຳຖາມຢ່າງໃຫ້ກຽດ ເພາະການຮັບຟັງດ້ວຍໃຈເປີດກວ້າງສ້າງການເຊື່ອມໂຍງແທ້ຈິງ', true],
        ['The bakery closes its outdoor seating during rain.', 'ร้านเบเกอรีปิดที่นั่งด้านนอกเวลาฝนตก', 'ຮ້ານເຂົ້າຈີ່ປິດບ່ອນນັ່ງດ້ານນອກເວລາຝົນຕົກ', false],
        ['We changed the air filter in the hallway unit.', 'เราเปลี่ยนแผ่นกรองอากาศในเครื่องตรงโถงทางเดินแล้ว', 'ພວກເຮົາປ່ຽນແຜ່ນກອງອາກາດແລ້ວ', false]
      ]
    }
  ],
  'lesson-157': [
    {
      prompt: 'Deadlines are piling up this week! What do you do whenever stress and pressure start rising?',
      th: 'สัปดาห์นี้เส้นตายกองเต็มไปหมดเลย คุณทำอย่างไรทุกครั้งที่ความเครียดและความกดดันเริ่มพุ่งสูง?',
      lo: 'ອາທິດນີ້ກຳນົດສົ່ງວຽກກອງເຕັມໄປໝົດ ເຈົ້າເຮັດແນວໃດທຸກຄັ້ງທີ່ຄວາມຄຽດແລະຄວາມກົດດັນເລີ່ມສູງຂຶ້ນ?',
      options: [
        ['Whenever pressure builds up, I step back and breathe slowly for two minutes to relieve tension.', 'ทุกครั้งที่ความกดดันสะสม ฉันจะถอยออกมาแล้วหายใจช้า ๆ สองนาทีเพื่อคลายความตึงเครียด', 'ທຸກຄັ້ງທີ່ຄວາມກົດດັນສະສົມ ຂ້ອຍຈະຖອຍອອກມາແລ້ວຫາຍໃຈຊ້າໆສອງນາທີເພື່ອຜ່ອນຄາຍ', true],
        ['The ferry captain announced a smooth crossing today.', 'กัปตันเรือข้ามฟากประกาศว่าวันนี้คลื่นลมสงบ', 'ກັບຕັນເຮືອຂ້າມຟາກປະກາດວ່າມື້ນີ້ຄື້ນລົມສະຫງົບ', false],
        ['I bought a bunch of yellow chrysanthemums for the vase.', 'ฉันซื้อดอกเบญจมาศสีเหลืองหนึ่งช่อมาใส่แจกัน', 'ຂ້ອຍຊື້ດອກໄມ້ສີເຫຼືອງໜຶ່ງຊໍ່ມາໃສ່ແຈກັນ', false]
      ]
    },
    {
      prompt: 'Does stepping outdoors really shift your mood when you feel anxious at your desk?',
      th: 'การออกไปข้างนอกช่วยเปลี่ยนอารมณ์ของคุณได้จริงไหมเมื่อรู้สึกวิตกกังวลอยู่ที่โต๊ะทำงาน?',
      lo: 'ການອອກໄປຂ້າງນອກຊ່ວຍປ່ຽນອາລົມຂອງເຈົ້າໄດ້ແທ້ບໍເມື່ອຮູ້ສຶກກັງວົນໃຈຢູ່ໂຕະເຮັດວຽກ?',
      options: [
        ['Yes, when I feel anxious, a brisk five-minute walk in fresh air immediately lifts my mood.', 'ได้จริงสิ เมื่อฉันรู้สึกวิตกกังวล การเดินเร็วห้านาทีรับอากาศบริสุทธิ์ช่วยให้อารมณ์ดีขึ้นทันที', 'ໄດ້ແທ້ ເມື່ອຂ້ອຍຮູ້ສຶກກັງວົນໃຈ ການຍ່າງໄວຫ້ານາທີຮັບອາກາດສົດຊ່ວຍໃຫ້ອາລົມດີຂຶ້ນທັນທີ', true],
        ['My raincoat buttons came loose in the wash.', 'กระดุมเสื้อกันฝนหลุดตอนซัก', 'ກະດຸມເສື້ອກັນຝົນຫຼຸດຕອນຊັກ', false],
        ['The bookstore hosts a children’s story hour on Saturdays.', 'ร้านหนังสือจัดชั่วโมงเล่านิทานเด็กทุกวันเสาร์', 'ຮ້ານປຶ້ມຈັດຊົ່ວໂມງເລົ່ານິທານເດັກນ້ອຍທຸກວັນເສົາ', false]
      ]
    },
    {
      prompt: 'How do you keep work stress from following you home in the evening?',
      th: 'คุณป้องกันไม่ให้ความเครียดจากงานตามคุณกลับบ้านในตอนเย็นอย่างไร?',
      lo: 'ເຈົ້າປ້ອງກັນບໍ່ໃຫ້ຄວາມຄຽດຈາກວຽກຕາມເຈົ້າກັບເຮືອນຕອນແລງແນວໃດ?',
      options: [
        ['When I finish work, I write tomorrow’s to-do list so my mind can relieve stress and rest calmly.', 'เมื่อเลิกงาน ฉันจะเขียนรายการงานของพรุ่งนี้ไว้เพื่อให้สมองคลายเครียดและพักผ่อนได้อย่างสบายใจ', 'ເມື່ອເລີກວຽກ ຂ້ອຍຈະຂຽນລາຍການວຽກຂອງມື້ອື່ນໄວ້ເພື່ອໃຫ້ສະໝອງຜ່ອນຄາຍຄວາມຄຽດແລະພັກຜ່ອນສະບາຍ', true],
        ['Please add one spoonful of honey to the dressing.', 'ช่วยเติมน้ำผึ้งหนึ่งช้อนลงในน้ำสลัดหน่อย', 'ຊ່ວຍໃສ່ນ້ຳເຜິ້ງໜຶ່ງບ່ວງລົງໃນນ້ຳສະຫຼັດແດ່', false],
        ['The library computers shut down fifteen minutes before closing.', 'คอมพิวเตอร์ห้องสมุดปิดก่อนเวลาปิดทำการสิบห้านาที', 'ຄອມພິວເຕີຫ້ອງສະໝຸດປິດກ່ອນເວລາປິດສິບຫ້ານາທີ', false]
      ]
    }
  ],
  'lesson-158': [
    {
      prompt: 'You look exhausted today! Have you been dealing with insomnia again this week?',
      th: 'วันนี้คุณดูเหนื่อยล้าหมดแรงมากเลย สัปดาห์นี้มีอาการนอนไม่หลับอีกแล้วหรือ?',
      lo: 'ມື້ນີ້ເຈົ້າເບິ່ງເມື່ອຍລ້າຫຼາຍເລີຍ ອາທິດນີ້ມີອາການນອນບໍ່ຫຼັບອີກແລ້ວບໍ?',
      options: [
        ['Yes, I drank iced coffee at five yesterday, so I tossed and turned instead of getting restful sleep.', 'ใช่ เมื่อวานฉันดื่มกาแฟเย็นตอนห้าโมงเย็น เลยพลิกไปพลิกมาแทนที่จะได้นอนหลับเต็มอิ่ม', 'ແມ່ນ ມື້ວານຂ້ອຍດື່ມກາເຟເຢັນຕອນຫ້າໂມງແລງ ເລີຍນອນບໍ່ຫຼັບແທນທີ່ຈະໄດ້ພັກຜ່ອນເຕັມອີ່ມ', true],
        ['The vegetable soup simmers for forty minutes.', 'ซุปผักต้องเคี่ยวไว้สี่สิบนาที', 'ແກງຜັກຕ້ອງຕົ້ມໄວ້ສີ່ສິບນາທີ', false],
        ['My suitcase tag fell off at baggage claim.', 'ป้ายชื่อกระเป๋าเดินทางหลุดตรงสายพานรับกระเป๋า', 'ປ້າຍຊື່ກະເປົາເດີນທາງຫຼຸດຢູ່ບ່ອນຮັບກະເປົາ', false]
      ]
    },
    {
      prompt: 'You had better cut off caffeine after lunch! Would a short afternoon nap help you today?',
      th: 'คุณควรหยุดดื่มคาเฟอีนหลังมื้อเที่ยงนะ วันนี้งีบหลับสั้น ๆ ตอนบ่ายสักหน่อยจะช่วยได้ไหม?',
      lo: 'ເຈົ້າຄວນຢຸດດື່ມຄາເຟອີນຫຼັງເຂົ້າທ່ຽງເດີ ມື້ນີ້ນອນງີບສັ້ນໆຕອນບ່າຍຈັກໜ້ອຍຈະຊ່ວຍໄດ້ບໍ?',
      options: [
        ['You are right; I ought to take a twenty-minute nap after lunch so I feel refreshed without ruining tonight’s sleep.', 'จริงด้วย ฉันควรงีบสักยี่สิบนาทีหลังมื้อเที่ยงจะได้รู้สึกสดชื่นโดยไม่ทำให้คืนนี้นอนไม่หลับ', 'ແມ່ນແທ້ ຂ້ອຍຄວນນອນງີບຊາວນາທີຫຼັງເຂົ້າທ່ຽງເພື່ອຈະຮູ້ສຶກສົດຊື່ນໂດຍບໍ່ລົບກວນການນອນຄືນນີ້', true],
        ['The post office sells commemorative stamps near window two.', 'ไปรษณีย์ขายแสตมป์ที่ระลึกตรงช่องสอง', 'ໄປສະນີຂາຍສະແຕມທີ່ລະນຶກຢູ່ຊ່ອງສອງ', false],
        ['We rented bicycles to ride around the old moat.', 'เราเช่าจักรยานปั่นรอบคูเมืองเก่า', 'ພວກເຮົາເຊົ່າລົດຖີບຂີ່ອ້ອມຄູເມືອງເກົ່າ', false]
      ]
    },
    {
      prompt: 'What else had you better change tonight to make sure you wake up refreshed tomorrow?',
      th: 'คืนนี้คุณควรปรับเปลี่ยนอะไรอีกเพื่อให้แน่ใจว่าพรุ่งนี้จะตื่นมาอย่างสดชื่น?',
      lo: 'ຄືນນີ້ເຈົ້າຄວນປັບປ່ຽນຫຍັງອີກເພື່ອໃຫ້ແນ່ໃຈວ່າມື້ອື່ນຈະຕື່ນມາຢ່າງສົດຊື່ນ?',
      options: [
        ['I had better dim the lights early and avoid caffeine so I get eight hours of restful sleep.', 'ฉันควรหรี่ไฟแต่หัวค่ำและเลี่ยงคาเฟอีนเพื่อจะได้นอนหลับผ่อนคลายเต็มอิ่มแปดชั่วโมง', 'ຂ້ອຍຄວນຫຼຸດແສງໄຟແຕ່ຫົວຄ່ຳແລະຫຼີກລ່ຽງຄາເຟອີນເພື່ອຈະໄດ້ນອນພັກຜ່ອນເຕັມອີ່ມແປດຊົ່ວໂມງ', true],
        ['Please remind me to water the mint pot tomorrow.', 'ช่วยเตือนฉันรดน้ำกระถางสะระแหน่พรุ่งนี้ด้วยนะ', 'ຊ່ວຍເຕືອນຂ້ອຍຫົດນ້ຳໂຖຫອມລາບມື້ອື່ນແດ່ເດີ', false],
        ['The cinema seats in row G have extra legroom.', 'ที่นั่งโรงหนังแถวจีมีพื้นที่วางขากว้างเป็นพิเศษ', 'ບ່ອນນັ່ງໂຮງໜັງແຖວຈີມີບ່ອນວາງຂາກວ້າງພິເສດ', false]
      ]
    }
  ],
  'lesson-159': [
    {
      prompt: 'You have kept up your morning stretching habit for six months! How do you maintain your motivation?',
      th: 'คุณรักษานิสัยยืดเหยียดตอนเช้ามาได้หกเดือนแล้ว คุณรักษาแรงจูงใจไว้ได้อย่างไร?',
      lo: 'ເຈົ້າຮັກສານິໄສຍືດເສັ້ນຕອນເຊົ້າມາໄດ້ຫົກເດືອນແລ້ວ ເຈົ້າຮັກສາແຮງຈູງໃຈໄວ້ໄດ້ແນວໃດ?',
      options: [
        ['Making gradual changes makes it easier to maintain a habit even when motivation dips.', 'การปรับเปลี่ยนแบบค่อยเป็นค่อยไปทำให้รักษานิสัยได้ง่ายขึ้นแม้ในวันที่แรงจูงใจลดลง', 'ການປັບປ່ຽນແບບຄ່ອຍເປັນຄ່ອຍໄປເຮັດໃຫ້ຮັກສານິໄສໄດ້ງ່າຍຂຶ້ນເຖິງແມ່ນວັນທີ່ແຮງຈູງໃຈຫຼຸດລົງ', true],
        ['The bakery puts warm baguettes out at four o’clock.', 'ร้านเบเกอรีนำขนมปังฝรั่งเศสอบอุ่น ๆ ออกมาวางตอนสี่โมง', 'ຮ້ານເຂົ້າຈີ່ເອົາເຂົ້າຈີ່ອົບອຸ່ນໆອອກມາວາງຕອນສີ່ໂມງ', false],
        ['My niece drew a watercolor painting of a tiger.', 'หลานสาวฉันวาดภาพสีน้ำรูปเสือ', 'ຫຼານສາວຂ້ອຍແຕ້ມຮູບສີນ້ຳເປັນຮູບເສືອ', false]
      ]
    },
    {
      prompt: 'Do you give yourself a small reward after hitting a weekly wellbeing target?',
      th: 'คุณให้รางวัลเล็ก ๆ กับตัวเองไหมหลังจากทำเป้าหมายสุขภาวะประจำสัปดาห์สำเร็จ?',
      lo: 'ເຈົ້າໃຫ້ລາງວັນນ້ອຍໆແກ່ຕົນເອງບໍຫຼັງຈາກເຮັດເປົ້າໝາຍສຸຂະພາວະປະຈຳອາທິດສຳເລັດ?',
      options: [
        ['Yes! Treating myself to a nice tea makes it rewarding to stay on track with my wellbeing.', 'ให้สิ การให้รางวัลตัวเองด้วยชาดี ๆ สักแก้วทำให้การดูแลสุขภาวะอย่างต่อเนื่องรู้สึกคุ้มค่า', 'ໃຫ້ແລ້ວ ການໃຫ້ລາງວັນຕົນເອງດ້ວຍຊາດີໆຈອກໜຶ່ງເຮັດໃຫ້ການດູແລສຸຂະພາວະຕໍ່ເນື່ອງຮູ້ສຶກຄຸ້ມຄ່າ', true],
        ['The escalator near the south exit is being serviced.', 'บันไดเลื่อนใกล้ทางออกด้านใต้กำลังซ่อมบำรุง', 'ຂັ້ນໄດເລື່ອນໃກ້ທາງອອກດ້ານໃຕ້ກຳລັງສ້ອມແປງ', false],
        ['We packed reusable chopsticks in our lunch bags.', 'เราพกตะเกียบที่ใช้ซ้ำได้ใส่กระเป๋าข้าวกลางวัน', 'ພວກເຮົາພົກໄມ້ຖູ່ທີ່ໃຊ້ຊ້ຳໄດ້ໃສ່ຖົງເຂົ້າທ່ຽງ', false]
      ]
    },
    {
      prompt: 'How has that daily routine affected your focus during work hours?',
      th: 'กิจวัตรประจำวันนั้นส่งผลต่อสมาธิของคุณในช่วงเวลางานอย่างไรบ้าง?',
      lo: 'ກິດຈະວັດປະຈຳວັນນັ້ນສົ່ງຜົນຕໍ່ສະມາທິຂອງເຈົ້າໃນໂມງເຮັດວຽກແນວໃດແດ່?',
      options: [
        ['Starting the morning calmly makes it much easier to keep strong focus until afternoon.', 'การเริ่มเช้าวันใหม่อย่างสงบทำให้รักษาสมาธิที่ดีไปจนถึงตอนบ่ายได้ง่ายขึ้นมาก', 'ການເລີ່ມຕອນເຊົ້າຢ່າງສະຫງົບເຮັດໃຫ້ຮັກສາສະມາທິທີ່ດີໄປຈົນຮອດຕອນບ່າຍໄດ້ງ່າຍຂຶ້ນຫຼາຍ', true],
        ['My umbrella handle is made of smooth bamboo.', 'ด้ามจับร่มของฉันทำจากไม้ไผ่เนื้อเรียบ', 'ດ້າມຄັນຮົ່ມຂອງຂ້ອຍເຮັດຈາກໄມ້ໄຜ່', false],
        ['The night bus stops directly across from the clinic.', 'รถเมล์รอบดึกจอดตรงข้ามคลินิกพอดี', 'ລົດເມຮອບເດິກຈອດກົງກັນຂ້າມຄລີນິກພໍດີ', false]
      ]
    }
  ],
  'lesson-160': [
    {
      prompt: 'When a close friend is going through a rough emotional patch, how can we best support their mental health?',
      th: 'เมื่อเพื่อนสนิทกำลังผ่านช่วงอารมณ์ที่ยากลำบาก เราจะช่วยดูแลสุขภาพจิตของเขาได้ดีที่สุดอย่างไร?',
      lo: 'ເມື່ອໝູ່ສະໜິດກຳລັງຜ່ານຊ່ວງອາລົມທີ່ຍາກລຳບາກ ພວກເຮົາຈະຊ່ວຍດູແລສຸຂະພາບຈິດຂອງເຂົາໄດ້ດີທີ່ສຸດແນວໃດ?',
      options: [
        ['Listening with genuine compassion can lighten their mental load and help them express heavy emotions.', 'การรับฟังด้วยความเมตตาเห็นใจอย่างแท้จริงช่วยแบ่งเบาภาระทางใจและช่วยให้เขาได้ระบายอารมณ์หนัก ๆ', 'ການຮັບຟັງດ້ວຍຄວາມເຫັນອົກເຫັນໃຈແທ້ຈິງສາມາດແບ່ງເບົາຄວາມໜັກໃຈແລະຊ່ວຍໃຫ້ເຂົາລະບາຍອາລົມໄດ້', true],
        ['The noodle shop switches to winter hours in November.', 'ร้านก๋วยเตี๋ยวเปลี่ยนเวลาเปิดปิดช่วงหน้าหนาวในเดือนพฤศจิกายน', 'ຮ້ານເຝີປ່ຽນໂມງເປີດປິດລະດູໜາວໃນເດືອນພະຈິກ', false],
        ['Please tighten the loose screw on that kitchen chair.', 'ช่วยขันนอตที่หลวมตรงเก้าอี้ห้องครัวหน่อยนะ', 'ຊ່ວຍຂັນນັອດທີ່ຫຼົມຢູ່ຕັ່ງຫ້ອງຄົວແດ່ເດີ', false]
      ]
    },
    {
      prompt: 'Do you think talking to a counselor or trying therapy can help ordinary people cope better?',
      th: 'คุณคิดว่าการคุยกับผู้ให้คำปรึกษาหรือการบำบัดช่วยคนทั่วไปให้รับมือกับปัญหาได้ดีขึ้นไหม?',
      lo: 'ເຈົ້າຄິດວ່າການລົມກັບຜູ້ໃຫ້ຄຳປຶກສາຫຼືການບຳບັດສາມາດຊ່ວຍຄົນທົ່ວໄປຮັບມືໄດ້ດີຂຶ້ນບໍ?',
      options: [
        ['Absolutely! Professional therapy can give anyone practical tools to cope with difficult life changes.', 'แน่นอน การบำบัดโดยผู้เชี่ยวชาญสามารถให้เครื่องมือที่ใช้ได้จริงแก่ทุกคนในการรับมือความเปลี่ยนแปลงยาก ๆ ของชีวิต', 'ແນ່ນອນ ການບຳບັດໂດຍຜູ້ຊ່ຽວຊານສາມາດໃຫ້ເຄື່ອງມືທີ່ໃຊ້ໄດ້ຈິງແກ່ທຸກຄົນໃນການຮັບມືການປ່ຽນແປງຂອງຊີວິດ', true],
        ['My suitcase fits easily inside the overhead locker.', 'กระเป๋าเดินทางของฉันใส่ช่องเก็บสัมภาระเหนือศีรษะได้สบาย', 'ກະເປົາເດີນທາງຂອງຂ້ອຍໃສ່ຊ່ອງເກັບເຄື່ອງເທິງຍົນໄດ້ສະບາຍ', false],
        ['We roasted sweet potatoes over the backyard grill.', 'เราย่างมันหวานบนเตาหลังบ้าน', 'ພວກເຮົາປີ້ງມັນດ້າງຢູ່ເຕົາຫຼັງເຮືອນ', false]
      ]
    },
    {
      prompt: 'What everyday practice can build emotional resilience over time?',
      th: 'การฝึกปฏิบัติในชีวิตประจำวันแบบไหนที่ช่วยสร้างความยืดหยุ่นทางใจได้เมื่อเวลาผ่านไป?',
      lo: 'ການຝຶກປະຕິບັດປະຈຳວັນແບບໃດທີ່ສາມາດສ້າງຄວາມເຂັ້ມແຂງທາງໃຈໄດ້ເມື່ອເວລາຜ່ານໄປ?',
      options: [
        ['Journaling honestly about your emotions and practicing self-compassion can steadily strengthen resilience.', 'การเขียนบันทึกอารมณ์อย่างซื่อสัตย์และการมีเมตตากับตัวเองช่วยเสริมความยืดหยุ่นทางใจได้อย่างมั่นคง', 'ການຂຽນບັນທຶກອາລົມຢ່າງຊື່ສັດແລະການເຫັນອົກເຫັນໃຈຕົນເອງສາມາດເສີມຄວາມເຂັ້ມແຂງທາງໃຈໄດ້', true],
        ['The hardware store closes its garden section at six.', 'ร้านฮาร์ดแวร์ปิดโซนทำสวนตอนหกโมงเย็น', 'ຮ້ານຂາຍອຸປະກອນປິດໂຊນສວນຕອນຫົກໂມງແລງ', false],
        ['Could you lend me an envelope and a blue pen?', 'ขอยืมซองจดหมายกับปากกาสีน้ำเงินหน่อยได้ไหม?', 'ຂໍຢືມຊອງຈົດໝາຍກັບປາກກາສີຟ້າແດ່ໄດ້ບໍ?', false]
      ]
    }
  ],
  'lesson-161': [
    {
      prompt: 'I picked up my medicine for the flu today. What did the pharmacist say about taking this prescription?',
      th: 'วันนี้ฉันไปรับยาแก้ไข้หวัดใหญ่มาแล้ว เภสัชกรแนะนำเรื่องการกินยาตามใบสั่งยานี้ว่าอย่างไร?',
      lo: 'ມື້ນີ້ຂ້ອຍໄປຮັບຢາປົວໄຂ້ຫວັດໃຫຍ່ມາແລ້ວ ແພດການຢາແນະນຳເລື່ອງການກິນຢາຕາມໃບສັ່ງຢານີ້ວ່າແນວໃດ?',
      options: [
        ['This prescription should be taken after meals with plenty of water until every symptom clears up.', 'ยาตามใบสั่งยานี้ควรถูกกินหลังอาหารพร้อมน้ำมาก ๆ จนกว่าทุกอาการจะหายดี', 'ຢາຕາມໃບສັ່ງຢານີ້ຄວນຖືກກິນຫຼັງອາຫານພ້ອມນ້ຳຫຼາຍໆຈົນກວ່າທຸກອາການຈະດີຂຶ້ນ', true],
        ['The train ticket booth accepts cash and mobile QR.', 'ช่องขายตั๋วรถไฟรับทั้งเงินสดและสแกนคิวอาร์', 'ຊ່ອງຂາຍປີ້ລົດໄຟຮັບທັງເງິນສົດແລະສະແກນຄິວອາ', false],
        ['We repainted the bookshelf white over the weekend.', 'เราทาสีชั้นวางหนังสือเป็นสีขาวเมื่อสุดสัปดาห์', 'ພວກເຮົາທາສີຊັ້ນວາງປຶ້ມເປັນສີຂາວທ້າຍອາທິດກ່ອນ', false]
      ]
    },
    {
      prompt: 'What if a runner gets a knee injury during training—how should it be treated first?',
      th: 'แล้วถ้านักวิ่งได้รับบาดเจ็บที่เข่าระหว่างซ้อม ควรได้รับการรักษาเบื้องต้นอย่างไร?',
      lo: 'ແລ້ວຖ້ານັກແລ່ນໄດ້ຮັບການບາດເຈັບຫົວເຂົ່າລະຫວ່າງຝຶກຊ້ອມ ຄວນໄດ້ຮັບການປິ່ນປົວເບື້ອງຕົ້ນແນວໃດ?',
      options: [
        ['A fresh injury should be rested and iced right away, and serious pain must be checked by a doctor.', 'อาการบาดเจ็บใหม่ควรได้รับการพักและประคบน้ำแข็งทันที และอาการปวดรุนแรงต้องให้แพทย์ตรวจ', 'ການບາດເຈັບໃໝ່ຄວນໄດ້ຮັບການພັກແລະປະຄົບນ້ຳກ້ອນທັນທີ ແລະອາການເຈັບຮຸນແຮງຕ້ອງໃຫ້ໝໍກວດ', true],
        ['My aunt brought homemade mango jam in glass jars.', 'ป้าฉันเอาแยมมะม่วงทำเองใส่ขวดโหลมาฝาก', 'ປ້າຂ້ອຍເອົາແຍມໝາກມ່ວງເຮັດເອງໃສ່ໄຫແກ້ວມາຝາກ', false],
        ['The cinema lobby plays movie trailers on the big screen.', 'โถงโรงหนังเปิดตัวอย่างหนังบนจอใหญ่', 'ໂຖງໂຮງໜັງເປີດຕົວຢ່າງໜັງເທິງຈໍໃຫຍ່', false]
      ]
    },
    {
      prompt: 'How can we keep our immune system strong during flu season?',
      th: 'เราจะรักษาภูมิคุ้มกันให้แข็งแรงในช่วงฤดูไข้หวัดใหญ่ได้อย่างไร?',
      lo: 'ພວກເຮົາຈະຮັກສາພູມຄຸ້ມກັນໃຫ້ແຂງແຮງໃນລະດູໄຂ້ຫວັດໃຫຍ່ໄດ້ແນວໃດ?',
      options: [
        ['Balanced meals should be eaten daily, and an annual flu shot can be scheduled before winter.', 'ควรกินอาหารสมดุลทุกวัน และสามารถนัดฉีดวัคซีนไข้หวัดใหญ่ประจำปีก่อนหน้าหนาวได้', 'ຄວນກິນອາຫານສົມດຸນທຸກມື້ ແລະສາມາດນັດສັກວັກຊີນໄຂ້ຫວັດໃຫຍ່ປະຈຳປີກ່ອນລະດູໜາວໄດ້', true],
        ['Please put the wet boots on the rubber mat.', 'กรุณาวางรองเท้าบูตเปียกไว้บนพรมยาง', 'ກະລຸນາວາງເກີບປຽກໄວ້ເທິງພົມຢາງ', false],
        ['The bookstore stamps loyalty cards at checkout.', 'ร้านหนังสือปั๊มบัตรสะสมแต้มที่แคชเชียร์', 'ຮ້ານປຶ້ມປ້ຳບັດສະສົມແຕ້ມຢູ່ເຄົາເຕີ້ຈ່າຍເງິນ', false]
      ]
    }
  ],
  'lesson-162': [
    {
      prompt: 'You have been cycling to work all month! How has it affected your overall fitness?',
      th: 'คุณปั่นจักรยานไปทำงานมาทั้งเดือนแล้ว มันส่งผลต่อความฟิตโดยรวมของคุณอย่างไรบ้าง?',
      lo: 'ເຈົ້າຂີ່ລົດຖີບໄປເຮັດວຽກມາທັງເດືອນແລ້ວ ມັນສົ່ງຜົນຕໍ່ຄວາມແຂງແຮງໂດຍລວມຂອງເຈົ້າແນວໃດ?',
      options: [
        ['Morning cycling builds my leg muscles and boosts my stamina for the whole workday.', 'การปั่นจักรยานตอนเช้าสร้างกล้ามเนื้อขาและเพิ่มความอึดให้ฉันตลอดวันทำงานเลย', 'ການຂີ່ລົດຖີບຕອນເຊົ້າສ້າງກ້າມຊີ້ນຂາແລະເພີ່ມຄວາມທົນທານໃຫ້ຂ້ອຍຕະຫຼອດມື້ເຮັດວຽກ', true],
        ['The ferry timetable changes slightly during festival week.', 'ตารางเรือข้ามฟากเปลี่ยนเล็กน้อยช่วงสัปดาห์เทศกาล', 'ຕາຕະລາງເຮືອຂ້າມຟາກປ່ຽນໜ້ອຍໜຶ່ງຊ່ວງອາທິດບຸນ', false],
        ['I bought two wooden spoons for the soup pot.', 'ฉันซื้อช้อนไม้สองคันสำหรับหม้อซุป', 'ຂ້ອຍຊື້ບ່ວງໄມ້ສອງຄັນສຳລັບໝໍ້ແກງ', false]
      ]
    },
    {
      prompt: 'What do you do during long desk hours to protect your back and posture?',
      th: 'ในช่วงที่ต้องนั่งโต๊ะทำงานนาน ๆ คุณทำอะไรเพื่อดูแลหลังและท่าทางการนั่งของคุณ?',
      lo: 'ໃນຊ່ວງທີ່ຕ້ອງນັ່ງໂຕະເຮັດວຽກດົນໆ ເຈົ້າເຮັດຫຍັງເພື່ອດູແລຫຼັງແລະທ່າທາງຮ່າງກາຍຂອງເຈົ້າ?',
      options: [
        ['I adjust my chair height, straighten my posture, and stretch my shoulders every hour.', 'ฉันปรับความสูงเก้าอี้ จัดท่าทางการนั่งให้ตรง และยืดไหล่ทุกชั่วโมง', 'ຂ້ອຍປັບຄວາມສູງຕັ່ງ ຈັດທ່າທາງຮ່າງກາຍໃຫ້ຊື່ ແລະຍືດບ່າໄຫຼ່ທຸກຊົ່ວໂມງ', true],
        ['The spice vendor weighs cardamom in small paper bags.', 'พ่อค้าเครื่องเทศชั่งกระวานใส่ถุงกระดาษใบเล็ก', 'ພໍ່ຄ້າເຄື່ອງເທດຊັ່ງໝາກແໜ່ງໃສ່ຖົງເຈ້ຍນ້ອຍ', false],
        ['My raincoat dried on the porch railing.', 'เสื้อกันฝนฉันแห้งแล้วบนราวระเบียง', 'ເສື້ອກັນຝົນຂ້ອຍແຫ້ງແລ້ວຢູ່ຮາວລະບຽງ', false]
      ]
    },
    {
      prompt: 'How do you stay energized after an intense evening workout?',
      th: 'คุณฟื้นพลังอย่างไรหลังจากออกกำลังกายอย่างเข้มข้นในตอนเย็น?',
      lo: 'ເຈົ້າຟື້ນພະລັງແນວໃດຫຼັງຈາກອອກກຳລັງກາຍຢ່າງໜັກໃນຕອນແລງ?',
      options: [
        ['I hydrate with plenty of water and eat a protein-rich dinner to help my muscles recover.', 'ฉันเติมน้ำให้ร่างกายอย่างเต็มที่และกินมื้อเย็นโปรตีนสูงเพื่อช่วยให้กล้ามเนื้อฟื้นตัว', 'ຂ້ອຍດື່ມນ້ຳບຳລຸງຮ່າງກາຍຢ່າງພຽງພໍແລະກິນເຂົ້າແລງໂປຣຕີນສູງເພື່ອຊ່ວຍກ້າມຊີ້ນຟື້ນໂຕ', true],
        ['Please remind me to pick up the dry cleaning.', 'ช่วยเตือนฉันไปรับเสื้อผ้าที่ส่งซักแห้งด้วยนะ', 'ຊ່ວຍເຕືອນຂ້ອຍໄປເອົາເຄື່ອງທີ່ສົ່ງຊັກແຫ້ງແດ່ເດີ', false],
        ['The museum closes its sculpture wing at five.', 'พิพิธภัณฑ์ปิดโซนประติมากรรมตอนห้าโมงเย็น', 'ພິພິທະພັນປິດໂຊນຮູບປັ້ນຕອນຫ້າໂມງແລງ', false]
      ]
    }
  ],
  'lesson-163': [
    {
      prompt: 'Are you still searching for affordable accommodation near your new office?',
      th: 'คุณยังหาที่พักอาศัยราคาย่อมเยาใกล้ที่ทำงานใหม่อยู่หรือเปล่า?',
      lo: 'ເຈົ້າຍັງຊອກທີ່ພັກອາໄສລາຄາສົມເຫດສົມຜົນໃກ້ຫ້ອງການໃໝ່ຢູ່ບໍ?',
      options: [
        ['I finally found a bright flat! My flatmate and I will split the monthly rent starting next week.', 'ฉันเจอห้องพักโปร่งสบายแล้ว ฉันกับรูมเมตจะหารค่าเช่ารายเดือนกันเริ่มสัปดาห์หน้า', 'ຂ້ອຍຫາຫ້ອງພັກທີ່ໂປ່ງສະບາຍໄດ້ແລ້ວ ຂ້ອຍກັບໝູ່ຮ່ວມຫ້ອງຈະຫານຄ່າເຊົ່າປະຈຳເດືອນເລີ່ມອາທິດໜ້າ', true],
        ['The jasmine tea steeps best for three minutes.', 'ชามะลิชงแช่ไว้สามนาทีจะหอมกำลังดี', 'ຊາມະລິແຊ່ໄວ້ສາມນາທີຈະຫອມພໍດີ', false],
        ['My cousin bought a second-hand acoustic guitar.', 'ลูกพี่ลูกน้องฉันซื้อกีตาร์โปร่งมือสองมา', 'ພີ່ນ້ອງຂ້ອຍຊື້ກີຕ້າໂປ່ງມືສອງມາ', false]
      ]
    },
    {
      prompt: 'How much security deposit did the landlord ask you to pay before moving in?',
      th: 'เจ้าของบ้านเช่าขอให้คุณวางเงินมัดจำเท่าไรก่อนย้ายเข้าอยู่?',
      lo: 'ເຈົ້າຂອງເຮືອນເຊົ່າຂໍໃຫ້ເຈົ້າວາງເງິນມັດຈຳເທົ່າໃດກ່ອນຍ້າຍເຂົ້າຢູ່?',
      options: [
        ['The landlord asked for one month’s rent as a deposit, which is returned when tenants leave the flat in good condition.', 'เจ้าของบ้านขอเงินมัดจำเท่ากับค่าเช่าหนึ่งเดือน ซึ่งจะคืนให้เมื่อผู้เช่าคืนห้องในสภาพเรียบร้อย', 'ເຈົ້າຂອງເຮືອນຂໍເງິນມັດຈຳເທົ່າຄ່າເຊົ່າໜຶ່ງເດືອນ ເຊິ່ງຈະສົ່ງຄືນເມື່ອຜູ້ເຊົ່າຄືນຫ້ອງໃນສະພາບດີ', true],
        ['The bakery puts fresh sesame buns in the window.', 'ร้านเบเกอรีวางขนมปังงาสดไว้หน้าร้าน', 'ຮ້ານເຂົ້າຈີ່ວາງເຂົ້າໜົມງາສົດໄວ້ໜ້າຮ້ານ', false],
        ['We saw three river otters near the wooden dock.', 'เราเห็นนากแม่น้ำสามตัวใกล้ท่าเรือไม้', 'ພວກເຮົາເຫັນນາກສາມໂຕໃກ້ທ່າເຮືອໄມ້', false]
      ]
    },
    {
      prompt: 'Did you and your flatmate read every rule in the lease carefully before signing?',
      th: 'คุณกับรูมเมตได้อ่านกฎทุกข้อในสัญญาเช่าอย่างละเอียดก่อนเซ็นไหม?',
      lo: 'ເຈົ້າກັບໝູ່ຮ່ວມຫ້ອງໄດ້ອ່ານກົດທຸກຂໍ້ໃນສັນຍາເຊົ່າຢ່າງລະອຽດກ່ອນເຊັນບໍ?',
      options: [
        ['Yes, we checked the repair clauses with the landlord so both tenants know what is covered.', 'อ่านแล้ว เราตรวจสอบเงื่อนไขการซ่อมแซมกับเจ้าของห้องเพื่อให้ผู้เช่าทั้งสองคนรู้ว่าครอบคลุมอะไรบ้าง', 'ອ່ານແລ້ວ ພວກເຮົາກວດສອບເງື່ອນໄຂການສ້ອມແປງກັບເຈົ້າຂອງເຮືອນເພື່ອຜູ້ເຊົ່າທັງສອງຮູ້ສິດຂອງຕົນ', true],
        ['Please put the garlic cloves in the mesh basket.', 'กรุณาใส่กระเทียมไว้ในตะกร้าตาข่าย', 'ກະລຸນາໃສ່ກະທຽມໄວ້ໃນກະຕ່າຕາໜ່າງ', false],
        ['The evening concert was moved indoors due to wind.', 'คอนเสิร์ตตอนเย็นย้ายเข้ามาในอาคารเพราะลมแรง', 'ຄອນເສີດຕອນແລງຍ້າຍເຂົ້າມາໃນອາຄານຍ້ອນລົມແຮງ', false]
      ]
    }
  ],
  'lesson-164': [
    {
      prompt: 'What facilities are included in your new apartment building?',
      th: 'อาคารอพาร์ตเมนต์ใหม่ของคุณมีสิ่งอำนวยความสะดวกอะไรรวมอยู่บ้าง?',
      lo: 'ອາຄານອາພາດເມັນໃໝ່ຂອງເຈົ້າມີສິ່ງອຳນວຍຄວາມສະດວກຫຍັງລວມຢູ່ແດ່?',
      options: [
        ['It has great facilities, including a quiet study lounge, laundry room, and covered parking.', 'มีสิ่งอำนวยความสะดวกดีมาก ทั้งห้องอ่านหนังสือเงียบ ๆ ห้องซักผ้า และที่จอดรถมีหลังคา', 'ມີສິ່ງອຳນວຍຄວາມສະດວກດີຫຼາຍ ລວມທັງຫ້ອງອ່ານໜັງສືງຽບໆ ຫ້ອງຊັກເຄື່ອງ ແລະບ່ອນຈອດລົດມີຫຼັງຄາ', true],
        ['The papaya salad needs one more pinch of chili.', 'ส้มตำต้องเพิ่มพริกอีกนิดหนึ่ง', 'ຕຳໝາກຫຸ່ງຕ້ອງເພີ່ມໝາກເຜັດອີກໜ້ອຍໜຶ່ງ', false],
        ['My suitcase handle locked into place smoothly.', 'ด้ามลากกระเป๋าเดินทางล็อกเข้าที่ได้อย่างลื่นไหล', 'ດ້າມລາກກະເປົາເດີນທາງລັອກເຂົ້າທີ່ໄດ້ດີ', false]
      ]
    },
    {
      prompt: 'Is the unit already furnished, and does the monthly price cover utilities?',
      th: 'ห้องพักมีเฟอร์นิเจอร์พร้อมหรือยัง และราคาต่อเดือนรวมค่าน้ำค่าไฟด้วยไหม?',
      lo: 'ຫ້ອງພັກມີເຟີນີເຈີພ້ອມແລ້ວບໍ ແລະລາຄາຕໍ່ເດືອນລວມຄ່ານ້ຳຄ່າໄຟນຳບໍ?',
      options: [
        ['Yes, it is fully furnished, including a desk and wardrobe, though we pay utilities separately.', 'ใช่ มีเฟอร์นิเจอร์ครบ ทั้งโต๊ะทำงานและตู้เสื้อผ้า แต่ค่าน้ำค่าไฟเราจ่ายแยกต่างหาก', 'ແມ່ນ ມີເຟີນີເຈີພ້ອມ ລວມທັງໂຕະເຮັດວຽກແລະຕູ້ເສື້ອຜ້າ ແຕ່ຄ່ານ້ຳຄ່າໄຟເຮົາຈ່າຍແຍກ', true],
        ['The dentist clinic opens at nine on Saturdays.', 'คลินิกทำฟันเปิดเก้าโมงวันเสาร์', 'ຄລີນິກປົວແຂ້ວເປີດເກົ້າໂມງວັນເສົາ', false],
        ['We bought fresh lychees from a roadside orchard.', 'เราซื้อลิ้นจี่สดจากสวนริมทาง', 'ພວກເຮົາຊື້ໝາກລິ້ນຈີ່ສົດຈາກສວນແຄມທາງ', false]
      ]
    },
    {
      prompt: 'Does the living room feel spacious enough for hosting weekend dinners?',
      th: 'ห้องนั่งเล่นรู้สึกกว้างขวางพอสำหรับชวนเพื่อนมากินมื้อเย็นสุดสัปดาห์ไหม?',
      lo: 'ຫ້ອງຮັບແຂກຮູ້ສຶກກວ້າງຂວາງພໍສຳລັບຊວນໝູ່ມາກິນເຂົ້າແລງທ້າຍອາທິດບໍ?',
      options: [
        ['Definitely! The living room is surprisingly spacious, and the location is super convenient for guests.', 'แน่นอน ห้องนั่งเล่นกว้างขวางกว่าที่คิด และทำเลก็สะดวกสบายมากสำหรับแขกที่จะมาเยี่ยม', 'ແນ່ນອນ ຫ້ອງຮັບແຂກກວ້າງຂວາງກວ່າທີ່ຄິດ ແລະທຳເລກໍສະດວກສະບາຍຫຼາຍສຳລັບແຂກ', true],
        ['Please sharpen these colored pencils before art class.', 'ช่วยเหลาดินสอสีเหล่านี้ก่อนเริ่มคาบศิลปะหน่อย', 'ຊ່ວຍແຫຼມສໍສີເຫຼົ່ານີ້ກ່ອນເລີ່ມຊົ່ວໂມງສິລະປະແດ່', false],
        ['The express train passes through three mountain tunnels.', 'รถไฟด่วนวิ่งผ่านอุโมงค์ภูเขาสามแห่ง', 'ລົດໄຟດ່ວນແລ່ນຜ່ານອຸໂມງພູສາມແຫ່ງ', false]
      ]
    }
  ],
  'lesson-165': [
    {
      prompt: 'When you decided to relocate to the northern suburb, was the house already move-in ready?',
      th: 'ตอนที่คุณตัดสินใจย้ายที่อยู่ไปชานเมืองทางเหนือ บ้านพร้อมเข้าอยู่แล้วหรือยัง?',
      lo: 'ຕອນທີ່ເຈົ້າຕັດສິນໃຈຍ້າຍບ່ອນຢູ່ໄປຊານເມືອງທາງເໜືອ ເຮືອນພ້ອມເຂົ້າຢູ່ແລ້ວບໍ?',
      options: [
        ['Yes! By the time we signed the papers, the previous owner had already renovated the kitchen and roof.', 'พร้อมแล้ว ตอนที่เราเซ็นเอกสาร เจ้าของเดิมได้ปรับปรุงห้องครัวและหลังคาไว้เรียบร้อยแล้ว', 'ພ້ອມແລ້ວ ຕອນທີ່ພວກເຮົາເຊັນເອກະສານ ເຈົ້າຂອງເດີມໄດ້ປັບປຸງສ້ອມແປງຫ້ອງຄົວແລະຫຼັງຄາໄວ້ແລ້ວ', true],
        ['The coffee beans are roasted fresh every Tuesday.', 'เมล็ดกาแฟคั่วสดใหม่ทุกวันอังคาร', 'ແກ່ນກາເຟຂົ້ວສົດໃໝ່ທຸກວັນອັງຄານ', false],
        ['I left my umbrella near the umbrella stand at work.', 'ฉันลืมร่มไว้ตรงที่วางร่มที่ทำงาน', 'ຂ້ອຍລືມຄັນຮົ່ມໄວ້ບ່ອນວາງຄັນຮົ່ມຢູ່ຫ້ອງການ', false]
      ]
    },
    {
      prompt: 'Had you visited that neighborhood before you chose the property?',
      th: 'คุณเคยไปสำรวจละแวกบ้านนั้นก่อนที่จะเลือกทรัพย์สินหลังนั้นไหม?',
      lo: 'ເຈົ້າເຄີຍໄປສຳຫຼວດຄຸ້ມບ້ານນັ້ນກ່ອນທີ່ຈະເລືອກເຮືອນຫຼັງນັ້ນບໍ?',
      options: [
        ['We had walked around the neighborhood twice at different times of day before making our offer.', 'เราเคยไปเดินดูละแวกบ้านนั้นสองครั้งในต่างช่วงเวลาก่อนยื่นข้อเสนอ', 'ພວກເຮົາເຄີຍໄປຍ່າງເບິ່ງຄຸ້ມບ້ານນັ້ນສອງຄັ້ງໃນຕ່າງຊ່ວງເວລາກ່ອນຕົກລົງຊື້', true],
        ['The printer ink dried instantly on glossy paper.', 'หมึกเครื่องพิมพ์แห้งทันทีบนกระดาษผิวมัน', 'ໝຶກເຄື່ອງພິມແຫ້ງທັນທີເທິງເຈ້ຍມັນ', false],
        ['My brother grilled marinated squid for the picnic.', 'พี่ชายฉันย่างปลาหมึกหมักสำหรับปิกนิก', 'ອ້າຍຂ້ອຍປີ້ງປາໝຶກສຳລັບໄປປິກນິກ', false]
      ]
    },
    {
      prompt: 'How did the longtime residents welcome you when the moving truck arrived?',
      th: 'ผู้อยู่อาศัยดั้งเดิมต้อนรับคุณอย่างไรเมื่อรถขนของมาถึง?',
      lo: 'ຜູ້ຢູ່ອາໄສດັ້ງເດີມຕ້ອນຮັບເຈົ້າແນວໃດເມື່ອລົດຂົນເຄື່ອງມາຮອດ?',
      options: [
        ['Before we had even unpacked the first box, two friendly residents brought over cold drinks and fruit!', 'ก่อนที่เราจะทันแกะกล่องแรกด้วยซ้ำ เพื่อนบ้านที่เป็นมิตรสองคนก็นำเครื่องดื่มเย็นกับผลไม้มาต้อนรับแล้ว!', 'ກ່ອນທີ່ພວກເຮົາຈະທັນແກະກ່ອງທຳອິດຊ້ຳ ຜູ້ຢູ່ອາໄສທີ່ເປັນມິດສອງຄົນກໍເອົານ້ຳເຢັນກັບໝາກໄມ້ມາຕ້ອນຮັບແລ້ວ!', true],
        ['The airport security lane moved quickly this morning.', 'แถวตรวจความปลอดภัยสนามบินเคลื่อนตัวเร็วมากเช้านี้', 'ແຖວກວດຄວາມປອດໄພສະໜາມບິນໄວຫຼາຍເຊົ້ານີ້', false],
        ['Please hang the bath mat over the tub rail.', 'กรุณาพาดพรมเช็ดเท้าไว้บนราวอ่างอาบน้ำ', 'ກະລຸນາພາດຜ້າເຊັດຕີນໄວ້ເທິງຮາວ', false]
      ]
    }
  ],
  'lesson-166': [
    {
      prompt: 'You grew up in a quiet rural town and now work in the capital. How do you find urban life?',
      th: 'คุณโตมาในเมืองชนบทที่เงียบสงบแล้วตอนนี้มาทำงานในเมืองหลวง คุณรู้สึกอย่างไรกับชีวิตในเมือง?',
      lo: 'ເຈົ້າໃຫຍ່ມາໃນເມືອງຊົນນະບົດທີ່ງຽບສະຫງົບແລ້ວຕອນນີ້ມາເຮັດວຽກໃນເມືອງຫຼວງ ເຈົ້າຮູ້ສຶກແນວໃດກັບຊີວິດໃນເມືອງ?',
      options: [
        ['Despite the crowded streets, I enjoy urban life because the food, jobs, and arts are so lively.', 'ทั้ง ๆ ที่ถนนจะแออัด ฉันก็ชอบชีวิตในเมืองเพราะอาหาร งาน และศิลปะคึกคักมีชีวิตชีวามาก', 'ເຖິງວ່າຖະໜົນຈະແອອັດ ຂ້ອຍກໍມັກຊີວິດໃນເມືອງເພາະອາຫານ ວຽກ ແລະສິລະປະຄຶກຄັກຫຼາຍ', true],
        ['The noodle broth needs a splash of lime juice.', 'น้ำซุปก๋วยเตี๋ยวต้องบีบมะนาวเพิ่มอีกนิด', 'ນ້ຳແກງເຝີຕ້ອງບີບໝາກນາວໃສ່ອີກໜ້ອຍໜຶ່ງ', false],
        ['My umbrella was blown inside out by the wind.', 'ร่มของฉันถูกลมพัดจนหงายกลับด้าน', 'ຄັນຮົ່ມຂອງຂ້ອຍຖືກລົມພັດຈົນປີ້ນ', false]
      ]
    },
    {
      prompt: 'How do you deal with a forty-minute morning commute every weekday?',
      th: 'คุณรับมือกับการเดินทางไป-กลับที่ทำงานสี่สิบนาทีทุกวันธรรมดาอย่างไร?',
      lo: 'ເຈົ້າຮັບມືກັບການເດີນທາງໄປ-ກັບວຽກສີ່ສິບນາທີທຸກມື້ທຳມະດາແນວໃດ?',
      options: [
        ['In spite of having a long commute, I turn train rides into peaceful podcast and reading time.', 'แม้จะต้องเดินทางไป-กลับที่ทำงานไกล ฉันก็เปลี่ยนเวลานั่งรถไฟเป็นช่วงฟังพอดแคสต์และอ่านหนังสือสบาย ๆ', 'ເຖິງວ່າຈະຕ້ອງເດີນທາງໄປ-ກັບວຽກໄກ ຂ້ອຍກໍປ່ຽນເວລາຂີ່ລົດໄຟເປັນຊ່ວງຟັງພອດແຄສແລະອ່ານປຶ້ມ', true],
        ['The hardware shop sells extra cabinet hinges.', 'ร้านฮาร์ดแวร์ขายบานพับตู้สำรอง', 'ຮ້ານຂາຍອຸປະກອນຂາຍບານພັບຕູ້ສຳຮອງ', false],
        ['We planted marigolds along the front steps.', 'เราปลูกดอกดาวเรืองไว้ตามบันไดหน้าบ้าน', 'ພວກເຮົາປູກດອກດາວເຮືອງໄວ້ຕາມຂັ້ນໄດໜ້າເຮືອນ', false]
      ]
    },
    {
      prompt: 'Do you still miss the rural countryside on busy weekends?',
      th: 'ในวันหยุดสุดสัปดาห์ที่วุ่นวาย คุณยังคิดถึงชนบทอยู่ไหม?',
      lo: 'ໃນທ້າຍອາທິດທີ່ວຸ້ນວາຍ ເຈົ້າຍັງຄິດຮອດຊົນນະບົດຢູ່ບໍ?',
      options: [
        ['Yes, despite loving this lively city, I still visit my rural hometown every month for fresh air.', 'คิดถึงสิ ทั้ง ๆ ที่รักเมืองที่คึกคักนี้ ฉันก็ยังกลับไปเยี่ยมบ้านเกิดในชนบททุกเดือนเพื่อสูดอากาศบริสุทธิ์', 'ຄິດຮອດແທ້ ເຖິງວ່າຈະມັກເມືອງທີ່ຄຶກຄັກນີ້ ຂ້ອຍກໍຍັງກັບໄປຢາມບ້ານເກີດໃນຊົນນະບົດທຸກເດືອນ', true],
        ['The library photocopier accepts small coins.', 'เครื่องถ่ายเอกสารห้องสมุดรับเหรียญได้', 'ເຄື່ອງຖ່າຍເອກະສານຫ້ອງສະໝຸດຮັບເງິນຍ່ອຍໄດ້', false],
        ['My sister folded paper lanterns for the festival.', 'น้องสาวฉันพับโคมกระดาษสำหรับงานเทศกาล', 'ນ້ອງສາວຂ້ອຍພັບໂຄມໄຟເຈ້ຍສຳລັບງານບຸນ', false]
      ]
    }
  ],
  'lesson-167': [
    {
      prompt: 'Our city council is asking residents for ideas to improve our district. What should be upgraded first?',
      th: 'สภาเมืองกำลังเปิดรับไอเดียจากชาวบ้านเพื่อพัฒนาเขตของเรา อะไรควรถูกปรับปรุงเป็นอันดับแรก?',
      lo: 'ສະພາເມືອງກຳລັງເປີດຮັບໄອເດຍຈາກຊາວບ້ານເພື່ອພັດທະນາເຂດຂອງເຮົາ ຫຍັງຄວນຖືກປັບປຸງກ່ອນໝູ່?',
      options: [
        ['Broken pavements should be repaired and clearer pedestrian crossings must be painted at busy crossroads.', 'ทางเท้าที่ชำรุดควรถูกซ่อมแซมและทางม้าลายคนเดินเท้าที่ชัดเจนกว่าเดิมต้องถูกตีเส้นตรงทางแยกพลุกพล่าน', 'ທາງຍ່າງທີ່ເປ່ເພຄວນຖືກສ້ອມແປງແລະທາງມ້າລາຍຄົນຍ່າງທີ່ຊັດເຈນກວ່າເດີມຕ້ອງຖືກທາສີຢູ່ສີ່ແຍກໃຫຍ່', true],
        ['The steamed dumplings are served with ginger vinegar.', 'เกี๊ยวนึ่งเสิร์ฟพร้อมซอสเปรี้ยวขิงซอย', 'ກ້ຽວໜຶ້ງເສີບພ້ອມນ້ຳແຈ່ວຂີງ', false],
        ['My brother borrowed my camping tent for the weekend.', 'พี่ชายยืมเต็นท์แคมปิ้งของฉันไปใช้สุดสัปดาห์', 'ອ້າຍຢືມເຕັ້ນຕັ້ງແຄ້ມຂອງຂ້ອຍໄປໃຊ້ທ້າຍອາທິດ', false]
      ]
    },
    {
      prompt: 'What could be done around the historic monument and central fountain to attract more families?',
      th: 'รอบ ๆ อนุสาวรีย์ประวัติศาสตร์และน้ำพุกลางเมืองสามารถปรับปรุงอะไรได้บ้างเพื่อดึงดูดครอบครัวมากขึ้น?',
      lo: 'ອ້ອມຮອບອະນຸສາວະລີປະຫວັດສາດແລະນ້ຳພຸກາງເມືອງສາມາດປັບປຸງຫຍັງໄດ້ແດ່ເພື່ອດຶງດູດຄອບຄົວຫຼາຍຂຶ້ນ?',
      options: [
        ['More shaded benches and drinking stations can be added around the fountain so every pedestrian can rest.', 'สามารถเพิ่มม้านั่งใต้ร่มไม้และจุดน้ำดื่มรอบน้ำพุเพื่อให้คนเดินเท้าทุกคนได้นั่งพัก', 'ສາມາດເພີ່ມຕັ່ງນັ່ງໃຕ້ຮົ່ມໄມ້ແລະຈຸດນ້ຳດື່ມອ້ອມນ້ຳພຸເພື່ອໃຫ້ຄົນຍ່າງທຸກຄົນໄດ້ພັກຜ່ອນ', true],
        ['The shoe repair shop replaced my worn heels.', 'ร้านซ่อมรองเท้าเปลี่ยนส้นรองเท้าที่สึกให้ฉันแล้ว', 'ຮ້ານແປງເກີບປ່ຽນສົ້ນເກີບໃຫ້ຂ້ອຍແລ້ວ', false],
        ['Please stir the curry gently so the coconut milk stays smooth.', 'กรุณาคนแกงเบา ๆ เพื่อไม่ให้กะทิแตกมัน', 'ກະລຸນາຄົນແກງເບົາໆເພື່ອໃຫ້ກະທິນຽນດີ', false]
      ]
    },
    {
      prompt: 'Should nighttime street lighting also be upgraded near the crossroads by the school?',
      th: 'ไฟส่องสว่างริมถนนตอนกลางคืนแถวทางแยกใกล้โรงเรียนควรถูกอัปเกรดด้วยไหม?',
      lo: 'ໄຟສ່ອງສະຫວ່າງແຄມທາງຕອນກາງຄືນແຖວສີ່ແຍກໃກ້ໂຮງຮຽນຄວນຖືກປັບປຸງນຳບໍ?',
      options: [
        ['Yes, brighter LED lamps must be installed there so students and residents can cross safely after dusk.', 'ใช่ ต้องติดตั้งโคมไฟแอลอีดีที่สว่างขึ้นตรงนั้นเพื่อให้นักเรียนและชาวบ้านข้ามถนนอย่างปลอดภัยหลังพลบค่ำ', 'ແມ່ນ ຕ້ອງຕິດຕັ້ງໂຄມໄຟແອວອີດີທີ່ແຈ້ງຂຶ້ນບ່ອນນັ້ນເພື່ອໃຫ້ນັກຮຽນແລະຊາວບ້ານຂ້າມທາງຢ່າງປອດໄພ', true],
        ['My notebook cover got splashed by a puddle.', 'ปกสมุดบันทึกฉันโดนน้ำจากแอ่งกระเด็นใส่', 'ປົກປຶ້ມບັນທຶກຂ້ອຍຖືກນ້ຳຝົນກະເດັນໃສ່', false],
        ['The bakery starts taking holiday cake orders tomorrow.', 'ร้านเบเกอรีเริ่มรับสั่งเค้กช่วงวันหยุดพรุ่งนี้', 'ຮ້ານເຂົ້າຈີ່ເລີ່ມຮັບສັ່ງເຄັກຊ່ວງວັນພັກມື້ອື່ນ', false]
      ]
    }
  ],
  'lesson-168': [
    {
      prompt: 'Our district is organizing a charity book drive next Saturday. What happens if more citizens join in?',
      th: 'วันเสาร์หน้าเขตเราจะจัดกิจกรรมรับบริจาคหนังสือเพื่อการกุศล จะเกิดอะไรขึ้นถ้าพลเมืองมาร่วมกันมากขึ้น?',
      lo: 'ວັນເສົາໜ້າເຂດເຮົາຈະຈັດກິດຈະກຳບໍລິຈາກປຶ້ມເພື່ອການກຸສົນ ຈະເກີດຫຍັງຂຶ້ນຖ້າພົນລະເມືອງມາຮ່ວມກັນຫຼາຍຂຶ້ນ?',
      options: [
        ['If more citizens cooperate and donate gently used books, rural school libraries will receive hundreds of new stories.', 'ถ้าพลเมืองร่วมมือกันและบริจาคหนังสือสภาพดี ห้องสมุดโรงเรียนชนบทจะได้รับนิทานใหม่อีกหลายร้อยเล่ม', 'ຖ້າພົນລະເມືອງຮ່ວມມືກັນແລະບໍລິຈາກປຶ້ມສະພາບດີ ຫ້ອງສະໝຸດໂຮງຮຽນຊົນນະບົດຈະໄດ້ຮັບປຶ້ມໃໝ່ຫຼາຍຮ້ອຍຫົວ', true],
        ['The airport lounge serves warm soup until midnight.', 'ห้องรับรองสนามบินเสิร์ฟซุปร้อนจนถึงเที่ยงคืน', 'ຫ້ອງຮັບແຂກສະໜາມບິນເສີບແກງຮ້ອນຈົນຮອດທ່ຽງຄືນ', false],
        ['I bought two pairs of cotton socks on sale.', 'ฉันซื้อถุงเท้าผ้าฝ้ายลดราคามาสองคู่', 'ຂ້ອຍຊື້ຖົງຕີນຝ້າຍຫຼຸດລາຄາມາສອງຄູ່', false]
      ]
    },
    {
      prompt: 'Why do you think local charity drives create such a strong sense of belonging?',
      th: 'ทำไมคุณถึงคิดว่ากิจกรรมเพื่อการกุศลในท้องถิ่นสร้างความรู้สึกเป็นส่วนหนึ่งที่เข้มแข็งขนาดนี้?',
      lo: 'ເປັນຫຍັງເຈົ້າຈຶ່ງຄິດວ່າກິດຈະກຳການກຸສົນທ້ອງຖິ່ນສ້າງຄວາມຮູ້ສຶກເປັນສ່ວນໜຶ່ງທີ່ເຂັ້ມແຂງຂະໜາດນີ້?',
      options: [
        ['When neighbors cooperate on a shared goal, everyone feels proud and connected to their community.', 'เมื่อเพื่อนบ้านร่วมมือกันเพื่อเป้าหมายเดียวกัน ทุกคนก็รู้สึกภูมิใจและผูกพันกับชุมชนของตัวเอง', 'ເມື່ອເພື່ອນບ້ານຮ່ວມມືກັນເພື່ອເປົ້າໝາຍດຽວກັນ ທຸກຄົນກໍຮູ້ສຶກພູມໃຈແລະຜູກພັນກັບຊຸມຊົນ', true],
        ['The air conditioner remote needs fresh AAA batteries.', 'รีโมตแอร์ต้องเปลี่ยนถ่านขนาดสามเอใหม่', 'ຣີໂໝດແອຕ້ອງປ່ຽນຖ່ານໃໝ່ແລ້ວ', false],
        ['We picked fresh limes from my grandmother’s tree.', 'เราเก็บมะนาวสดจากต้นบ้านคุณยาย', 'ພວກເຮົາເກັບໝາກນາວສົດຈາກຕົ້ນບ້ານແມ່ຕູ້', false]
      ]
    },
    {
      prompt: 'If I bring two boxes of children’s picture books to the park stall, will volunteers sort them there?',
      th: 'ถ้าฉันนำหนังสือภาพเด็กสองกล่องไปที่บูธในสวน อาสาสมัครจะช่วยคัดแยกตรงนั้นเลยไหม?',
      lo: 'ຖ້າຂ້ອຍເອົາປຶ້ມຮູບພາບເດັກນ້ອຍສອງກ່ອງໄປທີ່ບູດໃນສວນ ອາສາສະໝັກຈະຊ່ວຍຄັດແຍກບ່ອນນັ້ນເລີຍບໍ?',
      options: [
        ['Yes! If you drop off what you want to donate before noon, our community team will sort and pack every box.', 'ได้เลย ถ้าคุณนำของที่จะบริจาคมาส่งก่อนเที่ยง ทีมชุมชนของเราจะคัดแยกและแพ็กให้ครบทุกกล่อง', 'ໄດ້ເລີຍ ຖ້າເຈົ້າເອົາເຄື່ອງທີ່ຢາກບໍລິຈາກມາສົ່ງກ່ອນທ່ຽງ ທີມຊຸມຊົນຂອງເຮົາຈະຄັດແຍກແລະຫຸ້ມຫໍ່ໃຫ້ຄົບ', true],
        ['My bicycle chain was adjusted at the repair shop.', 'โซ่จักรยานของฉันเพิ่งตั้งใหม่ที่ร้านซ่อม', 'ໂສ້ລົດຖີບຂອງຂ້ອຍຫາກໍຕັ້ງໃໝ່ຢູ່ຮ້ານແປງ', false],
        ['The grilled salmon tastes wonderful with dill.', 'แซลมอนย่างอร่อยมากเมื่อกินกับผักชีลาว', 'ປາແຊວມອນປີ້ງແຊບຫຼາຍເມື່ອກິນກັບຜັກຊີ', false]
      ]
    }
  ],
  'lesson-169': [
    {
      prompt: 'You always seem calm about money! What helps you manage your monthly budget so smoothly?',
      th: 'คุณดูสบายใจเรื่องการเงินเสมอเลย อะไรช่วยให้คุณบริหารงบประมาณรายเดือนได้ราบรื่นขนาดนี้?',
      lo: 'ເຈົ້າເບິ່ງສະບາຍໃຈເລື່ອງການເງິນສະເໝີເລີຍ ແມ່ນຫຍັງຊ່ວຍໃຫ້ເຈົ້າບໍລິຫານງົບປະມານປະຈຳເດືອນໄດ້ລາບລື່ນ?',
      options: [
        ['Tracking every expense and allocating part of my income into savings right on payday keeps my budget balanced.', 'การจดบันทึกทุกค่าใช้จ่ายและจัดสรรส่วนหนึ่งของรายได้เข้าเงินออมทันทีวันเงินเดือนออกช่วยให้งบประมาณสมดุล', 'ການຈົດບັນທຶກທຸກຄ່າໃຊ້ຈ່າຍແລະຈັດສັນສ່ວນໜຶ່ງຂອງລາຍໄດ້ເຂົ້າເງິນອອມທັນທີມື້ເງິນເດືອນອອກຊ່ວຍໃຫ້ງົບສົມດຸນ', true],
        ['The ferry sails past three small limestone islands.', 'เรือข้ามฟากแล่นผ่านเกาะหินปูนเล็ก ๆ สามเกาะ', 'ເຮືອຂ້າມຟາກແລ່ນຜ່ານເກາະຫີນປູນນ້ອຍໆສາມເກາະ', false],
        ['Please put the dry umbrella inside the closet.', 'กรุณาเก็บร่มที่แห้งแล้วเข้าตู้ด้วย', 'ກະລຸນາເກັບຄັນຮົ່ມທີ່ແຫ້ງແລ້ວເຂົ້າຕູ້ແດ່', false]
      ]
    },
    {
      prompt: 'How do you decide whether you can truly afford a big purchase like a new laptop?',
      th: 'คุณตัดสินใจอย่างไรว่าคุณสามารถจ่ายไหวจริง ๆ สำหรับของชิ้นใหญ่เช่นแล็ปท็อปเครื่องใหม่?',
      lo: 'ເຈົ້າຕັດສິນໃຈແນວໃດວ່າເຈົ້າຈ່າຍໄຫວແທ້ໆສຳລັບຂອງຊິ້ນໃຫຍ່ເຊັ່ນແລັບທັອບເຄື່ອງໃໝ່?',
      options: [
        ['Waiting forty-eight hours and checking my savings shows me if I can afford it without cutting essential expenses.', 'การรอสี่สิบแปดชั่วโมงและตรวจยอดเงินออมทำให้ฉันรู้ว่าจ่ายไหวไหมโดยไม่กระทบค่าใช้จ่ายจำเป็น', 'ການລໍຖ້າສີ່ສິບແປດຊົ່ວໂມງແລະກວດເງິນອອມເຮັດໃຫ້ຂ້ອຍຮູ້ວ່າຈ່າຍໄຫວບໍໂດຍບໍ່ກະທົບຄ່າໃຊ້ຈ່າຍຈຳເປັນ', true],
        ['My nephew built a cardboard castle in the living room.', 'หลานชายสร้างปราสาทกระดาษลังในห้องนั่งเล่น', 'ຫຼານຊາຍເຮັດປາສາດເຈ້ຍແກັດໃນຫ້ອງຮັບແຂກ', false],
        ['The street café uses fresh roasted beans from the north.', 'คาเฟ่ริมทางใช้เมล็ดกาแฟคั่วสดจากภาคเหนือ', 'ຮ້ານກາເຟແຄມທາງໃຊ້ແກ່ນກາເຟຂົ້ວສົດຈາກພາກເໜືອ', false]
      ]
    },
    {
      prompt: 'Do you allocate a small amount for fun so sticking to your budget does not feel too strict?',
      th: 'คุณจัดสรรเงินส่วนเล็ก ๆ ไว้สำหรับความสนุกบ้างไหมเพื่อไม่ให้การคุมงบรู้สึกตึงเกินไป?',
      lo: 'ເຈົ້າຈັດສັນເງິນສ່ວນນ້ອຍໆໄວ້ສຳລັບຄວາມມ່ວນຊື່ນແດ່ບໍເພື່ອບໍ່ໃຫ້ການຄຸມງົບປະມານເຄັ່ງຄັດເກີນໄປ?',
      options: [
        ['Yes! Setting aside a fun allowance makes sticking to a budget much easier in the long run.', 'จัดสรรสิ การกันงบเล็ก ๆ ไว้เที่ยวเล่นทำให้การทำตามงบประมาณง่ายขึ้นมากในระยะยาว', 'ຈັດສັນແລ້ວ ການແບ່ງງົບນ້ອຍໆໄວ້ພັກຜ່ອນເຮັດໃຫ້ການເຮັດຕາມງົບປະມານງ່າຍຂຶ້ນຫຼາຍໃນໄລຍະຍາວ', true],
        ['The swimming pool closes for cleaning every Monday morning.', 'สระว่ายน้ำปิดทำความสะอาดทุกเช้าวันจันทร์', 'ສະລອຍນ້ຳປິດທຳຄວາມສະອາດທຸກເຊົ້າວັນຈັນ', false],
        ['Please add fresh ginger slices to the chicken soup.', 'ช่วยใส่ขิงหั่นแว่นลงในซุปไก่ด้วยนะ', 'ຊ່ວຍໃສ່ຂີງຊອຍລົງໃນແກງໄກ່ແດ່ເດີ', false]
      ]
    }
  ],
  'lesson-170': [
    {
      prompt: 'I am thinking about applying for a bank loan to buy a delivery motorbike. What should I check first?',
      th: 'ฉันกำลังคิดจะขอสินเชื่อธนาคารเพื่อซื้อมอเตอร์ไซค์ส่งของ ฉันควรเช็กอะไรเป็นอันดับแรก?',
      lo: 'ຂ້ອຍກຳລັງຄິດຈະຂໍເງິນກູ້ທະນາຄານເພື່ອຊື້ລົດຈັກສົ່ງເຄື່ອງ ຂ້ອຍຄວນກວດຫຍັງກ່ອນໝູ່?',
      options: [
        ['Always check the annual interest rate and total repayment before you borrow money from any lender.', 'เช็กอัตราดอกเบี้ยต่อปีและยอดชำระรวมให้ดีเสมอก่อนจะขอยืมเงินจากผู้ให้กู้รายใดก็ตาม', 'ກວດອັດຕາດອກເບ້ຍຕໍ່ປີແລະຍອດຊຳລະລວມໃຫ້ດີສະເໝີກ່ອນຈະຂໍຢືມເງິນຈາກຜູ້ໃຫ້ກູ້ໃດໆ', true],
        ['The museum exhibits ancient bronze drums upstairs.', 'พิพิธภัณฑ์จัดแสดงกลองมโหระทึกโบราณอยู่ชั้นบน', 'ພິພິທະພັນວາງສະແດງຄ້ອງບັ້ງບູຮານຢູ່ຊັ້ນເທິງ', false],
        ['My sweater needs to air-dry flat on a towel.', 'เสื้อกันหนาวฉันต้องตากแนวราบบนผ้าขนหนู', 'ເສື້ອກັນໜາວຂ້ອຍຕ້ອງຕາກລົງເທິງຜ້າເຊັດໂຕ', false]
      ]
    },
    {
      prompt: 'My coworker also offered to lend me part of the cash so I owe less interest. Is that wise?',
      th: 'เพื่อนร่วมงานก็เสนอจะให้ฉันยืมเงินสดบางส่วนเพื่อจะได้เสียดอกเบี้ยน้อยลง แบบนั้นฉลาดไหม?',
      lo: 'ເພື່ອນຮ່ວມງານກໍສະເໜີຈະໃຫ້ຂ້ອຍຢືມເງິນສົດບາງສ່ວນເພື່ອຈະເສຍດອກເບ້ຍໜ້ອຍລົງ ແບບນັ້ນສະຫຼາດບໍ?',
      options: [
        ['If a friend lends you money, write down clear repayment dates so debt never hurts your friendship.', 'ถ้าเพื่อนให้คุณยืมเงิน ให้เขียนวันคืนเงินให้ชัดเจนเพื่อไม่ให้หนี้สินทำลายมิตรภาพ', 'ຖ້າໝູ່ໃຫ້ເຈົ້າຢືມເງິນ ໃຫ້ຂຽນມື້ສົ່ງຄືນໃຫ້ຊັດເຈນເພື່ອບໍ່ໃຫ້ໜີ້ສິນທຳລາຍມິດຕະພາບ', true],
        ['The express train dining car sells hot noodle cups.', 'ตู้เสบียงรถไฟด่วนขายบะหมี่ถ้วยร้อน ๆ', 'ຕູ້ອາຫານລົດໄຟດ່ວນຂາຍໝີ່ຖ້ວຍຮ້ອນໆ', false],
        ['Please pick up two bundles of spring onions.', 'ช่วยซื้อต้นหอมมาสองกำด้วยนะ', 'ຊ່ວຍຊື້ຜັກບົ່ວໃບມາສອງມັດແດ່ເດີ', false]
      ]
    },
    {
      prompt: 'How can I pay off a small business loan faster without falling behind on rent?',
      th: 'ฉันจะปิดเงินกู้ธุรกิจเล็ก ๆ ให้เร็วขึ้นได้อย่างไรโดยไม่ค้างค่าเช่าบ้าน?',
      lo: 'ຂ້ອຍຈະຈ່າຍເງິນກູ້ທຸລະກິດນ້ອຍໆໃຫ້ໝົດໄວຂຶ້ນໄດ້ແນວໃດໂດຍບໍ່ຄ້າງຄ່າເຊົ່າເຮືອນ?',
      options: [
        ['Pay extra toward the loan principal whenever you have a strong month so you owe less interest overall.', 'โปะเงินต้นเพิ่มในเดือนที่รายได้ดีเพื่อที่คุณจะได้เป็นหนี้ดอกเบี้ยโดยรวมน้อยลง', 'ຈ່າຍເງິນຕົ້ນເພີ່ມໃນເດືອນທີ່ລາຍໄດ້ດີເພື່ອທີ່ເຈົ້າຈະຕິດໜີ້ດອກເບ້ຍໂດຍລວມໜ້ອຍລົງ', true],
        ['My suitcase lock jammed right before boarding.', 'ตัวล็อกกระเป๋าเดินทางค้างก่อนขึ้นเครื่องพอดี', 'ໂຕລັອກກະເປົາເດີນທາງຄາກ່ອນຂຶ້ນຍົນພໍດີ', false],
        ['The garden bench needs two new wooden planks.', 'ม้านั่งในสวนต้องเปลี่ยนแผ่นไม้ใหม่สองแผ่น', 'ຕັ່ງນັ່ງໃນສວນຕ້ອງປ່ຽນແຜ່ນໄມ້ໃໝ່ສອງແຜ່ນ', false]
      ]
    }
  ],
  'lesson-171': [
    {
      prompt: 'If you had extra capital saved up, what kind of small business or startup would you invest in?',
      th: 'ถ้าคุณมีเงินทุนเก็บไว้เพิ่มเติม คุณจะลงทุนในธุรกิจขนาดเล็กหรือสตาร์ตอัปแบบไหน?',
      lo: 'ຖ້າເຈົ້າມີເງິນທຶນເກັບໄວ້ເພີ່ມເຕີມ ເຈົ້າຈະລົງທຶນໃນທຸລະກິດຂະໜາດນ້ອຍຫຼືທຸລະກິດເລີ່ມຕົ້ນແບບໃດ?',
      options: [
        ['If I had extra capital, I would invest in an eco-friendly packaging startup for local cafés.', 'ถ้าฉันมีเงินทุนเพิ่ม ฉันจะลงทุนในสตาร์ตอัปบรรจุภัณฑ์รักษ์โลกสำหรับคาเฟ่ท้องถิ่น', 'ຖ້າຂ້ອຍມີເງິນທຶນເພີ່ມ ຂ້ອຍຈະລົງທຶນໃນທຸລະກິດເລີ່ມຕົ້ນດ້ານຫຸ້ມຫໍ່ຮັກໂລກສຳລັບຮ້ານກາເຟ', true],
        ['The bakery puts cinnamon sugar on top of the donuts.', 'ร้านเบเกอรีโรยน้ำตาลซินนามอนบนโดนัท', 'ຮ້ານເຂົ້າຈີ່ໂຮຍນ້ຳຕານເທິງເຂົ້າໜົມ', false],
        ['My cousin moved into a bright studio near the river.', 'ลูกพี่ลูกน้องฉันย้ายไปอยู่ห้องสตูดิโอโปร่ง ๆ ใกล้แม่น้ำ', 'ພີ່ນ້ອງຂ້ອຍຍ້າຍໄປຢູ່ຫ້ອງພັກໃກ້ແມ່ນ້ຳ', false]
      ]
    },
    {
      prompt: 'How would you manage the risk if your new business did not earn a profit during its first six months?',
      th: 'คุณจะจัดการความเสี่ยงอย่างไรถ้าธุรกิจใหม่ของคุณยังไม่ได้กำไรในช่วงหกเดือนแรก?',
      lo: 'ເຈົ້າຈະຈັດການຄວາມສ່ຽງແນວໃດຖ້າທຸລະກິດໃໝ່ຂອງເຈົ້າຍັງບໍ່ໄດ້ກຳໄລໃນຫົກເດືອນທຳອິດ?',
      options: [
        ['I would keep my startup costs lean and hold a six-month cash reserve to reduce the risk.', 'ฉันจะคุมต้นทุนสตาร์ตอัปให้ต่ำและเก็บเงินสำรองไว้หกเดือนเพื่อลดความเสี่ยง', 'ຂ້ອຍຈະຄຸມຕົ້ນທຶນທຸລະກິດເລີ່ມຕົ້ນໃຫ້ຕ່ຳແລະເກັບເງິນສຳຮອງໄວ້ຫົກເດືອນເພື່ອຫຼຸດຄວາມສ່ຽງ', true],
        ['The pharmacy opens an express counter for prescriptions.', 'ร้านขายยาเปิดช่องด่วนสำหรับใบสั่งยา', 'ຮ້ານຂາຍຢາເປີດຊ່ອງດ່ວນສຳລັບໃບສັ່ງຢາ', false],
        ['We watched migratory birds cross the wetlands.', 'เราดูนกอพยพบินผ่านพื้นที่ชุ่มน้ำ', 'ພວກເຮົາເບິ່ງນົກອົບພະຍົບບິນຜ່ານທົ່ງນ້ຳ', false]
      ]
    },
    {
      prompt: 'Would you reinvest early profits back into the business or take them out right away?',
      th: 'คุณจะนำกำไรช่วงแรกกลับไปลงทุนต่อในธุรกิจ หรือถอนออกมาใช้ทันที?',
      lo: 'ເຈົ້າຈະນຳກຳໄລຊ່ວງທຳອິດກັບໄປລົງທຶນຕໍ່ໃນທຸລະກິດ ຫຼືຖອນອອກມາໃຊ້ທັນທີ?',
      options: [
        ['If the business became profitable quickly, I would reinvest most of the profit to grow our customer base.', 'ถ้าธุรกิจทำกำไรได้เร็ว ฉันจะนำกำไรส่วนใหญ่กลับไปลงทุนต่อเพื่อขยายฐานลูกค้า', 'ຖ້າທຸລະກິດສ້າງກຳໄລໄດ້ໄວ ຂ້ອຍຈະນຳກຳໄລສ່ວນໃຫຍ່ກັບໄປລົງທຶນຕໍ່ເພື່ອຂະຫຍາຍຖານລູກຄ້າ', true],
        ['Please sharpen the kitchen knife before slicing beef.', 'ช่วยลับมีดทำครัวก่อนหั่นเนื้อด้วยนะ', 'ຊ່ວຍລັບມີດຄົວກ່ອນຊອຍຊີ້ນແດ່ເດີ', false],
        ['The train station clock chimes on the hour.', 'นาฬิกาสถานีรถไฟตีบอกเวลาทุกชั่วโมง', 'ໂມງສະຖານີລົດໄຟດັງບອກເວລາທຸກຊົ່ວໂມງ', false]
      ]
    }
  ],
  'lesson-172': [
    {
      prompt: 'You look busy sorting through all those freelance invoices and tax receipts! Everything okay?',
      th: 'คุณดูยุ่งมากกับการคัดแยกใบแจ้งหนี้งานฟรีแลนซ์และใบเสร็จภาษีเหล่านั้น ทุกอย่างเรียบร้อยดีไหม?',
      lo: 'ເຈົ້າເບິ່ງຫຍຸ້ງຫຼາຍກັບການຈັດແຍກໃບແຈ້ງໜີ້ແລະໃບບິນພາສີເຫຼົ່ານັ້ນ ທຸກຢ່າງຮຽບຮ້ອຍດີບໍ?',
      options: [
        ['Mostly! I just wish I knew more about personal finance and tax rules so filing felt less stressful.', 'ก็เกือบดี ฉันแค่หวังว่าตัวเองจะรู้เรื่องการเงินส่วนบุคคลและกฎภาษีมากกว่านี้ จะได้ยื่นภาษีไม่เครียด', 'ກໍເກືອບດີ ຂ້ອຍພຽງແຕ່ຫວັງວ່າຕົນເອງຈະຮູ້ເລື່ອງການເງິນສ່ວນບຸກຄົນແລະກົດພາສີຫຼາຍກວ່ານີ້', true],
        ['The coastal ferry slows down when dolphins swim nearby.', 'เรือข้ามฟากชะลอความเร็วเวลาโลมาว่ายน้ำใกล้ ๆ', 'ເຮືອຂ້າມຟາກຜ່ອນຄວາມໄວເວລາປາໂລມາລອຍໃກ້ໆ', false],
        ['I bought two terracotta pots for my balcony herbs.', 'ฉันซื้อกระถางดินเผาสองใบสำหรับสมุนไพรที่ระเบียง', 'ຂ້ອຍຊື້ໂຖດິນເຜົາສອງໜ່ວຍສຳລັບຜັກຢູ່ລະບຽງ', false]
      ]
    },
    {
      prompt: 'Do you also wish you had started building an emergency fund earlier in your twenties?',
      th: 'คุณหวังด้วยไหมว่าน่าจะเริ่มสร้างกองทุนฉุกเฉินเร็วกว่านี้ตั้งแต่อายุยี่สิบต้น ๆ?',
      lo: 'ເຈົ້າຫວັງນຳບໍວ່າໜ້າຈະເລີ່ມສ້າງກອງທຶນສຸກເສີນໄວກວ່ານີ້ຕັ້ງແຕ່ອາຍຸຊາວຕົ້ນໆ?',
      options: [
        ['Oh, definitely! I wish I had a bigger emergency fund right now, so I am saving steadily every month.', 'แน่นอนเลย ฉันหวังว่าตอนนี้จะมีกองทุนฉุกเฉินใหญ่กว่านี้ ตอนนี้เลยตั้งใจออมอย่างสม่ำเสมอทุกเดือน', 'ແນ່ນອນເລີຍ ຂ້ອຍຫວັງວ່າຕອນນີ້ຈະມີກອງທຶນສຸກເສີນໃຫຍ່ກວ່ານີ້ ຕອນນີ້ເລີຍອອມສະໝ່ຳສະເໝີທຸກເດືອນ', true],
        ['My raincoat zipper got caught on my scarf.', 'ซิปเสื้อกันฝนไปเกี่ยวกับผ้าพันคอ', 'ຊິບເສື້ອກັນໜາວໄປຕິດກັບຜ້າພັນຄໍ', false],
        ['The neighborhood library stays open until eight on Wednesdays.', 'ห้องสมุดชุมชนเปิดถึงสองทุ่มทุกวันพุธ', 'ຫ້ອງສະໝຸດຊຸມຊົນເປີດຮອດແປດໂມງແລງທຸກວັນພຸດ', false]
      ]
    },
    {
      prompt: 'What financial habit do you wish you could automate first this year?',
      th: 'นิสัยทางการเงินอะไรที่คุณหวังว่าจะตั้งระบบอัตโนมัติให้ได้เป็นอันดับแรกในปีนี้?',
      lo: 'ນິໄສທາງການເງິນຫຍັງທີ່ເຈົ້າຫວັງວ່າຈະຕັ້ງລະບົບອັດຕະໂນມັດໄດ້ກ່ອນໝູ່ໃນປີນີ້?',
      options: [
        ['I wish my invoice tracking were completely automatic so my financial records stayed tidy all year.', 'ฉันหวังว่าระบบติดตามใบแจ้งหนี้ของฉันจะเป็นอัตโนมัติเต็มรูปแบบเพื่อที่บันทึกการเงินจะเรียบร้อยทั้งปี', 'ຂ້ອຍຫວັງວ່າລະບົບຕິດຕາມໃບແຈ້ງໜີ້ຂອງຂ້ອຍຈະເປັນອັດຕະໂນມັດເພື່ອບັນທຶກທາງການເງິນຈະຮຽບຮ້ອຍທັງປີ', true],
        ['Please pass the chili flakes for the stir-fry.', 'ช่วยส่งพริกป่นสำหรับผัดจานนี้หน่อย', 'ຊ່ວຍສົ່ງໝາກເຜັດປົ່ນສຳລັບອາຫານຈານນີ້ແດ່', false],
        ['We spotted three squirrels running across the oak tree.', 'เราเห็นกระรอกสามตัววิ่งไต่ต้นโอ๊ก', 'ພວກເຮົາເຫັນກະຮອກສາມໂຕແລ່ນເທິງຕົ້ນໄມ້', false]
      ]
    }
  ],
  'lesson-173': [
    {
      prompt: 'Our online store had a sudden spike in delayed orders today! How should our team respond?',
      th: 'วันนี้ร้านค้าออนไลน์ของเรามีออเดอร์ล่าช้าพุ่งขึ้นกะทันหัน ทีมของเราควรรับมืออย่างไรดี?',
      lo: 'ມື້ນີ້ຮ້ານຄ້າອອນລາຍຂອງພວກເຮົາມີຄຳສັ່ງຊື້ຊັກຊ້າເພີ່ມຂຶ້ນກະທັນຫັນ ທີມເຮົາຄວນຮັບມືແນວໃດ?',
      options: [
        ['Rather than panicking, let us analyze the root issue and design one clear strategy to resolve it.', 'แทนที่จะตื่นตระหนก เรามาวิเคราะห์ต้นตอของปัญหาแล้ววางกลยุทธ์ที่ชัดเจนหนึ่งอย่างเพื่อคลี่คลายมันเถอะ', 'ແທນທີ່ຈະຕົກໃຈ ພວກເຮົາມາວິເຄາະຕົ້ນຕໍຂອງບັນຫາແລ້ວວາງກົນລະຍຸດຊັດເຈນໜຶ່ງຢ່າງເພື່ອແກ້ໄຂໃຫ້ຈົບ', true],
        ['The botanical garden opens its orchid greenhouse at nine.', 'สวนพฤกษศาสตร์เปิดเรือนกล้วยไม้ตอนเก้าโมง', 'ສວນພຶກສາສາດເປີດເຮືອນດອກເຜິ້ງຕອນເກົ້າໂມງ', false],
        ['My suitcase tag is bright orange so I spot it easily.', 'ป้ายกระเป๋าเดินทางฉันสีส้มสดจะได้มองเห็นง่าย', 'ປ້າຍກະເປົາເດີນທາງຂ້ອຍສີສົ້ມສົດເພື່ອໃຫ້ເຫັນງ່າຍ', false]
      ]
    },
    {
      prompt: 'We have three possible fixes on the table. How should we test each solution’s practicality?',
      th: 'เรามีแนวทางแก้ไขสามแบบบนโต๊ะแล้ว เราควรทดสอบความเป็นไปได้ในทางปฏิบัติของแต่ละวิธีแก้อย่างไร?',
      lo: 'ພວກເຮົາມີວິທີແກ້ສາມແບບຢູ່ເທິງໂຕະແລ້ວ ເຮົາຄວນທົດສອບຄວາມເປັນໄປໄດ້ຈິງຂອງແຕ່ລະທາງອອກແນວໃດ?',
      options: [
        ['Instead of guessing, we should run a two-hour pilot on the simplest solution to verify its practicality.', 'แทนที่จะเดา เราควรทดลองนำร่องสองชั่วโมงกับทางออกที่ง่ายที่สุดเพื่อตรวจสอบความเป็นไปได้จริง', 'ແທນທີ່ຈະເດົາ ພວກເຮົາຄວນທົດລອງນຳຮ່ອງສອງຊົ່ວໂມງກັບທາງອອກທີ່ງ່າຍທີ່ສຸດເພື່ອກວດຄວາມເປັນໄປໄດ້ຈິງ', true],
        ['The noodle vendor closes as soon as the broth sells out.', 'ร้านก๋วยเตี๋ยวปิดทันทีที่น้ำซุปขายหมด', 'ຮ້ານເຝີປິດທັນທີທີ່ນ້ຳແກງຂາຍໝົດ', false],
        ['I hung the washed curtains out in the afternoon breeze.', 'ฉันตากผ้าม่านที่ซักแล้วไว้รับลมบ่าย', 'ຂ້ອຍຕາກຜ້າກັ້ງທີ່ຊັກແລ້ວໄວ້ຮັບລົມບ່າຍ', false]
      ]
    },
    {
      prompt: 'Once we resolve today’s bottleneck, how do we stop the same issue from coming back next month?',
      th: 'พอเราคลี่คลายคอขวดวันนี้เสร็จแล้ว เราจะป้องกันไม่ให้ปัญหาเดิมกลับมาอีกเดือนหน้าได้อย่างไร?',
      lo: 'ເມື່ອພວກເຮົາແກ້ໄຂບັນຫາມື້ນີ້ຈົບແລ້ວ ເຮົາຈະປ້ອງກັນບໍ່ໃຫ້ບັນຫາເດີມກັບມາອີກເດືອນໜ້າໄດ້ແນວໃດ?',
      options: [
        ['Rather than moving on too fast, let us document our strategy and add an automated stock alert.', 'แทนที่จะรีบผ่านไปเฉย ๆ เรามาบันทึกกลยุทธ์ของเราไว้และเพิ่มระบบแจ้งเตือนสต็อกอัตโนมัติกันเถอะ', 'ແທນທີ່ຈະຜ່ານໄປໄວເກີນໄປ ພວກເຮົາມາບັນທຶກກົນລະຍຸດໄວ້ແລະເພີ່ມລະບົບແຈ້ງເຕືອນສິນຄ້າອັດຕະໂນມັດ', true],
        ['My brother learned to fold dumplings from our grandma.', 'พี่ชายหัดห่อเกี๊ยวจากคุณย่า', 'ອ້າຍຂ້ອຍຫັດຫໍ່ກ້ຽວຈາກແມ່ຕູ້', false],
        ['The mountain bus climbs slowly around sharp bends.', 'รถเมล์ขึ้นเขาค่อย ๆ ไต่ไปตามโค้งหักศอก', 'ລົດເມຂຶ້ນພູຄ່ອຍໆແລ່ນໄປຕາມທາງໂຄ້ງ', false]
      ]
    }
  ],
  'lesson-174': [
    {
      prompt: 'How do you predict everyday shopping and the local economy will change over the next five years?',
      th: 'คุณคาดการณ์ว่าการซื้อของในชีวิตประจำวันและเศรษฐกิจท้องถิ่นจะเปลี่ยนไปอย่างไรในอีกห้าปีข้างหน้า?',
      lo: 'ເຈົ້າຄາດຄະເນວ່າການຊື້ເຄື່ອງປະຈຳວັນແລະເສດຖະກິດທ້ອງຖິ່ນຈະປ່ຽນໄປແນວໃດໃນຫ້າປີຂ້າງໜ້າ?',
      options: [
        ['Digital wallets will probably replace cash at almost every market stall, making small payments faster.', 'กระเป๋าเงินดิจิทัลน่าจะเข้ามาแทนที่เงินสดในแทบทุกแผงตลาด ทำให้การจ่ายเงินย่อยเร็วขึ้น', 'ກະເປົາເງິນດິຈິຕອນໜ້າຈະມາແທນທີ່ເງິນສົດໃນເກືອບທຸກແຜງຕະຫຼາດ ເຮັດໃຫ້ການຈ່າຍເງິນໄວຂຶ້ນ', true],
        ['The cherry blossoms bloom for only ten days in spring.', 'ดอกซากุระบานเพียงสิบวันในฤดูใบไม้ผลิ', 'ດອກຊາກຸຣະບານພຽງສິບມື້ໃນລະດູໃບໄມ້ປົ່ງ', false],
        ['Please tighten the lid on the honey jar.', 'กรุณาปิดฝาขวดโหลน้ำผึ้งให้แน่น', 'ກະລຸນາປິດຝາໄຫນ້ຳເຜິ້ງໃຫ້ແໜ້ນ', false]
      ]
    },
    {
      prompt: 'Which job skills do you think will hold the highest long-term value as automation grows?',
      th: 'คุณคิดว่าทักษะการทำงานแบบไหนจะมีคุณค่าระยะยาวสูงสุดเมื่อระบบอัตโนมัติเติบโตขึ้น?',
      lo: 'ເຈົ້າຄິດວ່າທັກສະການເຮັດວຽກແບບໃດຈະມີມູນຄ່າໄລຍະຍາວສູງສຸດເມື່ອລະບົບອັດຕະໂນມັດເຕີບໂຕຂຶ້ນ?',
      options: [
        ['While machines might replace routine tasks, creative problem-solving and human communication will probably grow in value.', 'แม้เครื่องจักรอาจเข้ามาแทนที่งานซ้ำ ๆ แต่การแก้ปัญหาเชิงสร้างสรรค์และการสื่อสารระหว่างคนน่าจะมีคุณค่าสูงขึ้น', 'ເຖິງວ່າເຄື່ອງຈັກອາດມາແທນທີ່ວຽກຊ້ຳໆ ແຕ່ການແກ້ບັນຫາສ້າງສັນແລະການສື່ສານຂອງຄົນໜ້າຈະມີມູນຄ່າສູງຂຶ້ນ', true],
        ['My bicycle tire needs air before Sunday’s ride.', 'ยางจักรยานฉันต้องสูบลมก่อนปั่นวันอาทิตย์', 'ຢາງລົດຖີບຂ້ອຍຕ້ອງສູບລົມກ່ອນຂີ່ວັນອາທິດ', false],
        ['The pharmacy prints instructions in large clear fonts.', 'ร้านขายยาพิมพ์ฉลากยาด้วยตัวอักษรขนาดใหญ่อ่านง่าย', 'ຮ້ານຂາຍຢາພິມຄຳແນະນຳດ້ວຍຕົວໜັງສືໃຫຍ່ອ່ານງ່າຍ', false]
      ]
    },
    {
      prompt: 'Will green technology also shape our regional economy in the long-term?',
      th: 'เทคโนโลยีสีเขียวจะช่วยกำหนดทิศทางเศรษฐกิจภูมิภาคของเราในระยะยาวด้วยไหม?',
      lo: 'ເຕັກໂນໂລຊີສີຂຽວຈະຊ່ວຍກຳນົດທິດທາງເສດຖະກິດພາກພື້ນຂອງເຮົາໃນໄລຍະຍາວນຳບໍ?',
      options: [
        ['Yes, economists predict clean energy and electric transit will probably create thousands of long-term jobs.', 'ใช่ นักเศรษฐศาสตร์คาดการณ์ว่าพลังงานสะอาดและขนส่งไฟฟ้าน่าจะสร้างงานระยะยาวอีกหลายพันตำแหน่ง', 'ແມ່ນ ນັກເສດຖະສາດຄາດຄະເນວ່າພະລັງງານສະອາດແລະຂົນສົ່ງໄຟຟ້າໜ້າຈະສ້າງວຽກໄລຍະຍາວຫຼາຍພັນຕຳແໜ່ງ', true],
        ['We packed roasted cashews for the train ride.', 'เราเตรียมเม็ดมะม่วงหิมพานต์อบไว้กินบนรถไฟ', 'ພວກເຮົາກຽມແກ່ນໝາກມ່ວງຫິມະພານອົບໄວ້ກິນເທິງລົດໄຟ', false],
        ['The bookstore hosts a poetry night once a month.', 'ร้านหนังสือจัดคืนอ่านบทกวีเดือนละครั้ง', 'ຮ້ານປຶ້ມຈັດຄືນອ່ານກະວີເດືອນລະຄັ້ງ', false]
      ]
    }
  ],
  'lesson-175': [
    {
      prompt: 'Let us rehearse the opening of your workshop presentation! How will you capture the room’s attention?',
      th: 'มาซ้อมช่วงเปิดการนำเสนอเวิร์กช็อปของคุณกันเถอะ คุณจะดึงดูดความสนใจของคนในห้องอย่างไร?',
      lo: 'ມາຊ້ອມຊ່ວງເປີດການນຳສະເໜີຂອງເຈົ້າກັນເທາະ ເຈົ້າຈະດຶງດູດຄວາມສົນໃຈຂອງຄົນໃນຫ້ອງແນວໃດ?',
      options: [
        ['Good afternoon everyone; I will introduce myself briefly and ask a quick question to grab their attention.', 'สวัสดีตอนบ่ายทุกคน ฉันจะแนะนำตัวสั้น ๆ แล้วตั้งคำถามเร็ว ๆ เพื่อดึงดูดความสนใจผู้ฟัง', 'ສະບາຍດີຕອນບ່າຍທຸກຄົນ ຂ້ອຍຈະແນະນຳໂຕສັ້ນໆແລ້ວຖາມຄຳຖາມໄວໆເພື່ອດຶງດູດຄວາມສົນໃຈ', true],
        ['The jasmine rice needs one cup of water per scoop.', 'ข้าวหอมมะลิใช้น้ำหนึ่งถ้วยต่อข้าวหนึ่งถ้วย', 'ເຂົ້າຫອມມະລິໃຊ້ນ້ຳໜຶ່ງຖ້ວຍຕໍ່ເຂົ້າໜຶ່ງຖ້ວຍ', false],
        ['My raincoat pocket holds my bus pass securely.', 'กระเป๋าเสื้อกันฝนใส่บัตรรถเมล์ได้ปลอดภัยดี', 'ຖົງເສື້ອກັນຝົນໃສ່ບັດລົດເມໄດ້ປອດໄພດີ', false]
      ]
    },
    {
      prompt: 'Great start! How will you state your main purpose and give listeners a clear overview?',
      th: 'เริ่มได้ดีมาก แล้วคุณจะบอกจุดประสงค์หลักและให้ภาพรวมที่ชัดเจนกับผู้ฟังอย่างไร?',
      lo: 'ເລີ່ມໄດ້ດີຫຼາຍ ແລ້ວເຈົ້າຈະບອກຈຸດປະສົງຫຼັກແລະໃຫ້ພາບລວມທີ່ຊັດເຈນກັບຜູ້ຟັງແນວໃດ?',
      options: [
        ['My purpose today is to outline three simple study habits—here is a quick overview on my first slide.', 'จุดประสงค์ของฉันวันนี้คือสรุปภาพรวมนิสัยการเรียนง่าย ๆ สามอย่าง นี่คือภาพรวมสั้น ๆ บนสไลด์แรกครับ/ค่ะ', 'ຈຸດປະສົງຂອງຂ້ອຍມື້ນີ້ແມ່ນສະຫຼຸບໂຄງຮ່າງນິໄສການຮຽນງ່າຍໆສາມຢ່າງ ນີ້ແມ່ນພາບລວມເທິງສະໄລດ໌ທຳອິດ', true],
        ['The ferry departs five minutes after sunset.', 'เรือข้ามฟากออกหลังจากพระอาทิตย์ตกห้านาที', 'ເຮືອຂ້າມຟາກອອກຫຼັງຈາກຕາເວັນຕົກຫ້ານາທີ', false],
        ['We bought sweet tamarind at the highway rest stop.', 'เราซื้อมะขามหวานที่จุดพักรถริมทางหลวง', 'ພວກເຮົາຊື້ໝາກຂາມຫວານຢູ່ຈຸດພັກລົດແຄມທາງ', false]
      ]
    },
    {
      prompt: 'Should your opening slide contain full paragraphs or just a clean three-point outline?',
      th: 'สไลด์เปิดของคุณควรใส่ข้อความเป็นย่อหน้าเต็ม ๆ หรือแค่โครงร่างสามข้อที่ดูสะอาดตา?',
      lo: 'ສະໄລດ໌ເປີດຂອງເຈົ້າຄວນໃສ່ຂໍ້ຄວາມເປັນຫຍໍ້ໜ້າເຕັມໆ ຫຼືພຽງແຕ່ໂຄງຮ່າງສາມຂໍ້ທີ່ສະອາດຕາ?',
      options: [
        ['Just a clean three-point outline so the audience keeps their attention on my voice rather than reading walls of text.', 'แค่โครงร่างสามข้อที่สะอาดตาพอ เพื่อให้ผู้ฟังจดจ่อความสนใจที่เสียงพูดของฉันแทนที่จะอ่านตัวหนังสือเต็มจอ', 'ພຽງແຕ່ໂຄງຮ່າງສາມຂໍ້ທີ່ສະອາດຕາ ເພື່ອໃຫ້ຜູ້ຟັງເອົາໃຈໃສ່ສຽງເວົ້າຂອງຂ້ອຍແທນການອ່ານໂຕໜັງສືເຕັມຈໍ', true],
        ['The tailoring shop opens after lunch on Sundays.', 'ร้านตัดเสื้อเปิดหลังเที่ยงในวันอาทิตย์', 'ຮ້ານຕັດຫຍິບເປີດຫຼັງທ່ຽງໃນວັນອາທິດ', false],
        ['I left my water flask next to the yoga mat.', 'ฉันวางกระติกน้ำไว้ข้างเสื่อโยคะ', 'ຂ້ອຍວາງກະຕິກນ້ຳໄວ້ຂ້າງສາດໂຢຄະ', false]
      ]
    }
  ],
  'lesson-176': [
    {
      prompt: 'Your middle slides look sharp! How do you plan to link each section with a smooth transition?',
      th: 'สไลด์ช่วงกลางของคุณดูคมชัดมาก คุณวางแผนจะเชื่อมแต่ละส่วนด้วยการเปลี่ยนหัวข้อที่ลื่นไหลอย่างไร?',
      lo: 'ສະໄລດ໌ຊ່ວງກາງຂອງເຈົ້າເບິ່ງຄົມຊັດຫຼາຍ ເຈົ້າວາງແຜນຈະເຊື່ອມແຕ່ລະສ່ວນດ້ວຍການເຊື່ອມຕໍ່ທີ່ລາບລື່ນແນວໃດ?',
      options: [
        ['I will use clear markers like “Furthermore” and “In addition to that” so every transition feels natural.', 'ฉันจะใช้คำเชื่อมชัด ๆ อย่าง “ยิ่งไปกว่านั้น” และ “นอกจากนั้น” เพื่อให้การเชื่อมเปลี่ยนหัวข้อทุกช่วงเป็นธรรมชาติ', 'ຂ້ອຍຈະໃຊ້ຄຳເຊື່ອມຊັດເຈນເຊັ່ນ “ຍິ່ງໄປກວ່ານັ້ນ” ແລະ “ນອກຈາກນັ້ນ” ເພື່ອໃຫ້ການເຊື່ອມຕໍ່ເປັນທຳມະຊາດ', true],
        ['The garden sprinkler turns on automatically at dawn.', 'สปริงเกอร์รดน้ำสวนเปิดอัตโนมัติตอนรุ่งสาง', 'ເຄື່ອງຫົດນ້ຳສວນເປີດອັດຕະໂນມັດຕອນຮຸ່ງເຊົ້າ', false],
        ['My aunt packed sticky rice inside a woven bamboo basket.', 'ป้าฉันใส่ข้าวเหนียวไว้ในกระติ๊บไม้ไผ่สาน', 'ປ້າຂ້ອຍໃສ່ເຂົ້າໜຽວໄວ້ໃນຕິບເຂົ້າໄມ້ໄຜ່', false]
      ]
    },
    {
      prompt: 'How do simple visuals help highlight the core structure of your talk?',
      th: 'ภาพประกอบเรียบง่ายช่วยเน้นย้ำโครงสร้างหลักของการพูดของคุณอย่างไร?',
      lo: 'ພາບປະກອບງ່າຍໆຊ່ວຍເນັ້ນໂຄງສ້າງຫຼັກຂອງການເວົ້າຂອງເຈົ້າແນວໃດ?',
      options: [
        ['In addition to clarifying complex data, a clean visual makes the overall structure much more memorable.', 'นอกจากจะช่วยอธิบายข้อมูลซับซ้อนให้ชัดเจนแล้ว ภาพประกอบที่สะอาดตายังทำให้โครงสร้างโดยรวมน่าจดจำขึ้นมาก', 'ນອກຈາກຈະຊ່ວຍອະທິບາຍຂໍ້ມູນຊັບຊ້ອນໃຫ້ຊັດເຈນແລ້ວ ພາບປະກອບທີ່ສະອາດຕາຍັງເຮັດໃຫ້ໂຄງສ້າງໜ້າຈົດຈຳຂຶ້ນ', true],
        ['The hotel elevator requires tapping your room keycard.', 'ลิฟต์โรงแรมต้องแตะคีย์การ์ดห้องก่อนกดชั้น', 'ລິຟໂຮງແຮມຕ້ອງແຕະບັດຫ້ອງກ່ອນກົດຊັ້ນ', false],
        ['We bought roasted pumpkin from the night market.', 'เราซื้อฟักทองย่างมาจากตลาดกลางคืน', 'ພວກເຮົາຊື້ໝາກອຶປີ້ງມາຈາກຕະຫຼາດກາງຄືນ', false]
      ]
    },
    {
      prompt: 'Which key metric will you highlight right before moving to your final recommendation?',
      th: 'ตัวเลขสำคัญตัวไหนที่คุณจะเน้นย้ำจุดเด่นก่อนเข้าสู่ข้อเสนอแนะสุดท้าย?',
      lo: 'ຕົວເລກສຳຄັນໂຕໃດທີ່ເຈົ້າຈະເນັ້ນຈຸດເດັ່ນກ່ອນເຂົ້າສູ່ຂໍ້ສະເໜີສຸດທ້າຍ?',
      options: [
        ['I will highlight our thirty-percent time savings; furthermore, I will show how easy the steps are to copy.', 'ฉันจะเน้นย้ำว่าเราประหยัดเวลาได้สามสิบเปอร์เซ็นต์ ยิ่งไปกว่านั้น ฉันจะโชว์ว่าขั้นตอนต่าง ๆ ทำตามได้ง่ายแค่ไหน', 'ຂ້ອຍຈະເນັ້ນຈຸດເດັ່ນວ່າເຮົາປະຢັດເວລາໄດ້ສາມສິບເປີເຊັນ ຍິ່ງໄປກວ່ານັ້ນ ຂ້ອຍຈະໂຊວ່າຂັ້ນຕອນເຮັດຕາມໄດ້ງ່າຍ', true],
        ['Please pick up two cartons of unsweetened almond milk.', 'ช่วยซื้อนมอัลมอนด์สูตรไม่หวานมาสองกล่องด้วยนะ', 'ຊ່ວຍຊື້ນົມອັນມອນບໍ່ຫວານມາສອງກ່ອງແດ່ເດີ', false],
        ['My laptop sleeve has a zippered pocket for cables.', 'ซองใส่แล็ปท็อปมีช่องซิปสำหรับเก็บสายไฟ', 'ຖົງໃສ່ແລັບທັອບມີຊ່ອງຊິບສຳລັບເກັບສາຍໄຟ', false]
      ]
    }
  ],
  'lesson-177': [
    {
      prompt: 'Your report has lots of great facts, but the draft feels a little dry. How can you make it more engaging?',
      th: 'รายงานของคุณมีข้อเท็จจริงดี ๆ เยอะเลย แต่ฉบับร่างยังดูแห้งไปหน่อย คุณจะทำให้มันน่าติดตามขึ้นได้อย่างไร?',
      lo: 'ລາຍງານຂອງເຈົ້າມີຂໍ້ເທັດຈິງດີໆຫຼາຍ ແຕ່ສະບັບຮ່າງຍັງເບິ່ງແຫ້ງໜ້ອຍໜຶ່ງ ເຈົ້າຈະເຮັດໃຫ້ມັນໜ້າຕິດຕາມຂຶ້ນແນວໃດ?',
      options: [
        ['Adding a vivid personal anecdote can turn dry facts into an engaging story people actually remember.', 'การใส่เรื่องเล่าส่วนตัวที่ชัดเจนเห็นภาพสามารถเปลี่ยนข้อเท็จจริงแห้ง ๆ ให้เป็นเรื่องที่น่าติดตามและคนจดจำได้จริง', 'ການເພີ່ມເລື່ອງເລົ່າສ່ວນຕົວທີ່ຊັດເຈນເຫັນພາບສາມາດປ່ຽນຂໍ້ເທັດຈິງທຳມະດາໃຫ້ເປັນເລື່ອງທີ່ໜ້າຕິດຕາມ', true],
        ['The pharmacy sells travel-size sunscreen tubes.', 'ร้านขายยาขายครีมกันแดดหลอดขนาดพกพา', 'ຮ້ານຂາຍຢາຂາຍຄຣີມກັນແດດຂະໜາດພົກພາ', false],
        ['My sister brewed iced chrysanthemum tea for lunch.', 'น้องสาวฉันต้มน้ำเก๊กฮวยเย็นไว้กินมื้อเที่ยง', 'ນ້ອງສາວຂ້ອຍຕົ້ມນ້ຳເກັກຮວຍເຢັນໄວ້ກິນຕອນທ່ຽງ', false]
      ]
    },
    {
      prompt: 'How much background should you share before reaching the turning point of your anecdote?',
      th: 'คุณควรเล่าภูมิหลังมากแค่ไหนก่อนจะไปถึงจุดเปลี่ยนสำคัญของเรื่องเล่าสั้น ๆ ของคุณ?',
      lo: 'ເຈົ້າຄວນເລົ່າຄວາມເປັນມາຫຼາຍປານໃດກ່ອນຈະໄປຮອດຈຸດປ່ຽນສຳຄັນຂອງເລື່ອງເລົ່າສັ້ນໆຂອງເຈົ້າ?',
      options: [
        ['Just two crisp sentences of background, then jump straight into the turning point to keep listeners curious.', 'แค่ภูมิหลังกระชับ ๆ สองประโยค แล้วตัดเข้าจุดเปลี่ยนสำคัญทันทีเพื่อให้ผู้ฟังยังอยากติดตาม', 'ພຽງແຕ່ຄວາມເປັນມາກະຊັບໆສອງປະໂຫຍກ ແລ້ວເຂົ້າສູ່ຈຸດປ່ຽນສຳຄັນທັນທີເພື່ອໃຫ້ຜູ້ຟັງຕິດຕາມ', true],
        ['The train ticket machine accepts crisp banknotes.', 'ตู้ขายตั๋วรถไฟรับธนบัตรที่เรียบไม่ยับ', 'ຕູ້ຂາຍປີ້ລົດໄຟຮັບທະນະບັດທີ່ລຽບດີ', false],
        ['We planted lemongrass beside the kitchen window.', 'เราปลูกตะไคร้ไว้ข้างหน้าต่างครัว', 'ພວກເຮົາປູກຫົວສີໄຄໄວ້ຂ້າງປ່ອງຢ້ຽມຄົວ', false]
      ]
    },
    {
      prompt: 'What turning point from your own life turned a mistake into a vivid lesson for the audience?',
      th: 'จุดเปลี่ยนสำคัญอะไรในชีวิตคุณที่เปลี่ยนความผิดพลาดให้เป็นบทเรียนที่เห็นภาพชัดเจนสำหรับผู้ฟัง?',
      lo: 'ຈຸດປ່ຽນສຳຄັນຫຍັງໃນຊີວິດເຈົ້າທີ່ປ່ຽນຄວາມຜິດພາດໃຫ້ເປັນບົດຮຽນທີ່ຊັດເຈນເຫັນພາບສຳລັບຜູ້ຟັງ?',
      options: [
        ['Forgetting my notes on stage was my turning point—it turned stage fright into natural, engaging conversation.', 'การลืมสคริปต์บนเวทีคือจุดเปลี่ยนสำคัญของฉัน มันเปลี่ยนความประหม่าให้กลายเป็นการสนทนาที่เป็นธรรมชาติและน่าติดตาม', 'ການລືມບົດເທິງເວທີແມ່ນຈຸດປ່ຽນສຳຄັນຂອງຂ້ອຍ ມັນປ່ຽນຄວາມຕື່ນເວທີໃຫ້ເປັນການສົນທະນາທີ່ໜ້າຕິດຕາມ', true],
        ['The bakery puts fresh mango tarts out at noon.', 'ร้านเบเกอรีนำทาร์ตมะม่วงสดออกมาวางตอนเที่ยง', 'ຮ້ານເຂົ້າຈີ່ເອົາເຂົ້າໜົມໝາກມ່ວງສົດມາວາງຕອນທ່ຽງ', false],
        ['Please pack a spare sweater in the outer pocket.', 'ช่วยใส่เสื้อกันหนาวสำรองไว้ช่องกระเป๋าด้านนอกนะ', 'ຊ່ວຍໃສ່ເສື້ອກັນໜາວສຳຮອງໄວ້ຖົງດ້ານນອກເດີ', false]
      ]
    }
  ],
  'lesson-178': [
    {
      prompt: 'You only have two minutes left in your talk! How will you summarize your main takeaway clearly?',
      th: 'คุณเหลือเวลาพูดแค่สองนาทีแล้ว คุณจะสรุปใจความและข้อคิดสำคัญหลักของคุณอย่างชัดเจนอย่างไร?',
      lo: 'ເຈົ້າເຫຼືອເວລາເວົ້າພຽງສອງນາທີແລ້ວ ເຈົ້າຈະສະຫຼຸບໃຈຄວາມແລະຂໍ້ຄິດສຳຄັນຫຼັກຂອງເຈົ້າຢ່າງຊັດເຈນແນວໃດ?',
      options: [
        ['To summarize, I will repeat our one core takeaway and each key point in thirty seconds.', 'โดยสรุป ฉันจะย้ำข้อคิดสำคัญหลักหนึ่งข้อและแต่ละประเด็นหลักภายในสามสิบวินาที', 'ໂດຍສະຫຼຸບ ຂ້ອຍຈະຢ້ຳຂໍ້ຄິດສຳຄັນຫຼັກໜຶ່ງຂໍ້ແລະແຕ່ລະປະເດັນຫຼັກພາຍໃນສາມສິບວິນາທີ', true],
        ['The mountain cable car pauses during strong gusts.', 'กระเช้าขึ้นเขาหยุดให้บริการชั่วคราวเวลาลมกระโชกแรง', 'ກະເຊົ້າຂຶ້ນພູຢຸດຊົ່ວຄາວເວລາລົມພັດແຮງ', false],
        ['My desk fan hums softly on the lowest setting.', 'พัดลมตั้งโต๊ะฉันหมุนเงียบ ๆ เมื่อเปิดเบอร์เบาสุด', 'ພັດລົມຕັ້ງໂຕະຂ້ອຍໝຸນຄ່ອຍໆເມື່ອເປີດເບີເບົາສຸດ', false]
      ]
    },
    {
      prompt: 'How should you respond if someone asks a tricky question during the Q&A right after the applause?',
      th: 'คุณควรตอบกลับอย่างไรถ้ามีคนถามคำถามยาก ๆ ในช่วงถาม-ตอบทันทีหลังเสียงปรบมือ?',
      lo: 'ເຈົ້າຄວນຕອບກັບແນວໃດຖ້າມີຄົນຖາມຄຳຖາມຍາກໆໃນຊ່ວງຖາມ-ຕອບທັນທີຫຼັງສຽງຕົບມື?',
      options: [
        ['In short, I will thank them in a grateful tone, answer what I know honestly, and offer to follow up.', 'พูดสั้น ๆ คือ ฉันจะขอบคุณเขาด้วยน้ำเสียงขอบคุณ ตอบสิ่งที่รู้อย่างจริงใจ และเสนอจะหาข้อมูลเพิ่มให้', 'ເວົ້າສັ້ນໆຄື ຂ້ອຍຈະຂອບໃຈເຂົາດ້ວຍນ້ຳສຽງຂອບໃຈ ຕອບສິ່ງທີ່ຮູ້ຢ່າງຈິງໃຈ ແລະສະເໜີຈະຕິດຕາມຂໍ້ມູນໃຫ້', true],
        ['The fried rice tasted wonderful with crispy garlic.', 'ข้าวผัดอร่อยมากเมื่อโรยกระเทียมเจียวกรอบ ๆ', 'ເຂົ້າຜັດແຊບຫຼາຍເມື່ອໂຮຍກະທຽມຈຽວກອບໆ', false],
        ['We bought a wooden chessboard for rainy afternoons.', 'เราซื้อกระดานหมากรุกไม้ไว้เล่นยามบ่ายฝนตก', 'ພວກເຮົາຊື້ກະດານໝາກຮຸກໄມ້ໄວ້ຫຼິ້ນຍາມຝົນຕົກ', false]
      ]
    },
    {
      prompt: 'What closing sentence will leave the room smiling before the final applause?',
      th: 'ประโยคปิดท้ายแบบไหนที่จะทำให้คนทั้งห้องยิ้มได้ก่อนเสียงปรบมือสุดท้าย?',
      lo: 'ປະໂຫຍກປິດທ້າຍແບບໃດທີ່ຈະເຮັດໃຫ້ຄົນທັງຫ້ອງຍິ້ມໄດ້ກ່ອນສຽງຕົບມືສຸດທ້າຍ?',
      options: [
        ['To summarize, small daily habits change everything—thank you warmly for listening, and I welcome your questions!', 'โดยสรุป นิสัยเล็ก ๆ รายวันเปลี่ยนแปลงทุกสิ่งได้ ขอบคุณจากใจที่รับฟัง และยินดีต้อนรับทุกคำถามครับ/ค่ะ!', 'ໂດຍສະຫຼຸບ ນິໄສນ້ອຍໆປະຈຳວັນປ່ຽນແປງທຸກຢ່າງໄດ້ ຂອບໃຈຢ່າງອົບອຸ່ນທີ່ຮັບຟັງ ແລະຍິນດີຕ້ອນຮັບທຸກຄຳຖາມ!', true],
        ['Please store the dry noodles in an airtight jar.', 'กรุณาเก็บเส้นบะหมี่แห้งไว้ในโหลปิดสนิท', 'ກະລຸນາເກັບເສັ້ນໝີ່ແຫ້ງໄວ້ໃນໄຫປິດສະໜິດ', false],
        ['The dentist office moved across the avenue.', 'คลินิกทำฟันย้ายไปอยู่ฝั่งตรงข้ามถนนแล้ว', 'ຄລີນິກປົວແຂ້ວຍ້າຍໄປຢູ່ຝັ່ງກົງກັນຂ້າມແລ້ວ', false]
      ]
    }
  ],
  'lesson-179': [
    {
      prompt: 'Picture your future one year from today! What will you be doing this time next year?',
      th: 'ลองจินตนาการถึงอนาคตของคุณในอีกหนึ่งปีข้างหน้า เวลานี้ในปีหน้าคุณกำลังจะทำอะไรอยู่?',
      lo: 'ລອງຈິນຕະນາການເຖິງອະນາຄົດຂອງເຈົ້າໃນອີກໜຶ່ງປີຂ້າງໜ້າ ເວລານີ້ໃນປີໜ້າເຈົ້າຈະກຳລັງເຮັດຫຍັງຢູ່?',
      options: [
        ['This time next year, I will be speaking English comfortably with international clients on my dream pathway.', 'เวลานี้ในปีหน้า ฉันคงกำลังพูดภาษาอังกฤษกับลูกค้าต่างชาติได้อย่างสบายใจบนเส้นทางก้าวหน้าในฝันของฉัน', 'ເວລານີ້ໃນປີໜ້າ ຂ້ອຍຄົງກຳລັງເວົ້າພາສາອັງກິດກັບລູກຄ້າຕ່າງຊາດຢ່າງສະບາຍໃຈໃນເສັ້ນທາງກ້າວໜ້າຂອງຂ້ອຍ', true],
        ['The fruit stall slices chilled pineapple on demand.', 'แผงผลไม้หั่นสับปะรดแช่เย็นให้ตามสั่ง', 'ແຜງໝາກໄມ້ຊອຍໝາກນັດເຢັນໃຫ້ຕາມສັ່ງ', false],
        ['My raincoat needs a fresh waterproof spray.', 'เสื้อกันฝนฉันต้องฉีดสเปรย์กันน้ำใหม่แล้ว', 'ເສື້ອກັນຝົນຂ້ອຍຕ້ອງສີດສະເປກັນນ້ຳໃໝ່ແລ້ວ', false]
      ]
    },
    {
      prompt: 'What milestone goal sits at the center of your three-year career vision?',
      th: 'เป้าหมายหลักอะไรที่อยู่ตรงใจกลางของวิสัยทัศน์ด้านอาชีพระยะสามปีของคุณ?',
      lo: 'ເປົ້າໝາຍຫຼັກຫຍັງທີ່ຢູ່ໃຈກາງຂອງວິໄສທັດດ້ານອາຊີບໄລຍະສາມປີຂອງເຈົ້າ?',
      options: [
        ['My main milestone goal is leading a bilingual design team so we can achieve more across Southeast Asia.', 'เป้าหมายหลักของฉันคือการนำทีมออกแบบสองภาษาเพื่อที่เราจะก้าวไกลยิ่งขึ้นทั่วเอเชียตะวันออกเฉียงใต้', 'ເປົ້າໝາຍຫຼັກຂອງຂ້ອຍແມ່ນນຳທີມອອກແບບສອງພາສາເພື່ອພວກເຮົາຈະກ້າວໄກຍິ່ງຂຶ້ນທົ່ວອາຊີຕາເວັນອອກສ່ຽງໃຕ້', true],
        ['Please put the wet dishcloth over the sink edge.', 'กรุณาพาดผ้าเช็ดจานเปียกไว้ขอบอ่างล้างจาน', 'ກະລຸນາພາດຜ້າເຊັດຖ້ວຍປຽກໄວ້ຂອບອ່າງ', false],
        ['The overnight ferry docks right at six in the morning.', 'เรือข้ามฟากเที่ยวกลางคืนเทียบท่าหกโมงเช้าพอดี', 'ເຮືອຂ້າມຟາກທ່ຽວກາງຄືນຈອດທ່າຫົກໂມງເຊົ້າພໍດີ', false]
      ]
    },
    {
      prompt: 'Where will you be studying or working next summer to keep moving along that pathway?',
      th: 'ฤดูร้อนหน้าคุณกำลังจะเรียนหรือทำงานอยู่ที่ไหนเพื่อเดินหน้าต่อบนเส้นทางก้าวหน้านั้น?',
      lo: 'ລະດູຮ້ອນໜ້າເຈົ້າຈະກຳລັງຮຽນຫຼືເຮັດວຽກຢູ່ໃສເພື່ອກ້າວຕໍ່ໄປໃນເສັ້ນທາງກ້າວໜ້ານັ້ນ?',
      options: [
        ['Next summer, I will be completing an advanced communication course that brings my vision closer to reality.', 'ฤดูร้อนหน้า ฉันคงกำลังเรียนจบคอร์สการสื่อสารขั้นสูงที่จะพาวิสัยทัศน์ของฉันเข้าใกล้ความจริงมากขึ้น', 'ລະດູຮ້ອນໜ້າ ຂ້ອຍຄົງກຳລັງຮຽນຫຼັກສູດການສື່ສານຂັ້ນສູງທີ່ຈະພາວິໄສທັດຂອງຂ້ອຍໃກ້ຄວາມຈິງຂຶ້ນ', true],
        ['My suitcase rolled smoothly down the ramp.', 'กระเป๋าเดินทางฉันลากลงทางลาดได้อย่างลื่นไหล', 'ກະເປົາເດີນທາງຂ້ອຍລາກລົງທາງລາດໄດ້ສະບາຍ', false],
        ['The bookstore displays new travel guides by the door.', 'ร้านหนังสือวางคู่มือท่องเที่ยวเล่มใหม่ไว้ใกล้ประตู', 'ຮ້ານປຶ້ມວາງປຶ້ມຄູ່ມືທ່ອງທ່ຽວໃໝ່ໄວ້ໃກ້ປະຕູ', false]
      ]
    }
  ],
  'lesson-180': [
    {
      prompt: 'You have reached the final B1 lesson! What is your ultimate goal as a lifelong English learner?',
      th: 'คุณเดินทางมาถึงบทเรียน B1 สุดท้ายแล้ว เป้าหมายสูงสุดของคุณในฐานะผู้เรียนภาษาอังกฤษตลอดชีวิตคืออะไร?',
      lo: 'ເຈົ້າເດີນທາງມາຮອດບົດຮຽນ B1 ສຸດທ້າຍແລ້ວ ເປົ້າໝາຍສູງສຸດຂອງເຈົ້າໃນຖານະຜູ້ຮຽນພາສາອັງກິດຕະຫຼອດຊີວິດແມ່ນຫຍັງ?',
      options: [
        ['My ultimate goal is to stay curious, become an independent speaker, and keep learning throughout my life.', 'เป้าหมายสูงสุดของฉันคือรักษาความใฝ่รู้ เป็นผู้พูดที่พึ่งพาตนเองได้ และเรียนรู้ต่อไปตลอดชีวิต', 'ເປົ້າໝາຍສູງສຸດຂອງຂ້ອຍແມ່ນຮັກສາຄວາມໃຝ່ຮູ້ ເປັນຜູ້ເວົ້າທີ່ເພິ່ງພາຕົນເອງໄດ້ ແລະຮຽນຮູ້ຕໍ່ໄປຕະຫຼອດຊີວິດ', true],
        ['The bicycle shop replaces worn brake pads in ten minutes.', 'ร้านจักรยานเปลี่ยนผ้าเบรกที่สึกเสร็จในสิบนาที', 'ຮ້ານລົດຖີບປ່ຽນຜ້າເບຣກແລ້ວໃນສິບນາທີ', false],
        ['We boiled sweet taro in coconut milk for dessert.', 'เราต้มเผือกแกงบวดกะทิเป็นของหวาน', 'ພວກເຮົາຕົ້ມເຜືອກໃສ່ກະທິເປັນຂອງຫວານ', false]
      ]
    },
    {
      prompt: 'Looking back at everything you managed to accomplish, do you feel more capable now?',
      th: 'เมื่อมองย้อนกลับไปถึงทุกสิ่งที่คุณทำจนสำเร็จลุล่วง ตอนนี้คุณรู้สึกว่าตัวเองมีความสามารถมากขึ้นไหม?',
      lo: 'ເມື່ອເບິ່ງຍ້ອນກັບໄປເຖິງທຸກສິ່ງທີ່ເຈົ້າເຮັດຈົນສຳເລັດ ຕອນນີ້ເຈົ້າຮູ້ສຶກວ່າຕົນເອງມີຄວາມສາມາດຫຼາຍຂຶ້ນບໍ?',
      options: [
        ['Yes! Seeing how much I could accomplish proves I am capable of tackling B2 if I keep practicing every day.', 'รู้สึกสิ การได้เห็นว่าฉันทำสำเร็จมาได้มากแค่ไหนพิสูจน์ว่าฉันมีความสามารถพอจะลุยระดับ B2 ถ้ายังฝึกต่อไปทุกวัน', 'ຮູ້ສຶກແທ້ ການເຫັນວ່າຂ້ອຍເຮັດຈົນສຳເລັດມາໄດ້ຫຼາຍປານໃດພິສູດວ່າຂ້ອຍມີຄວາມສາມາດພໍຈະໄປ B2 ຖ້າຝຶກຕໍ່ໄປທຸກມື້', true],
        ['Please drop these stamped letters in the red mailbox.', 'กรุณาหย่อนจดหมายติดแสตมป์เหล่านี้ลงตู้ไปรษณีย์สีแดง', 'ກະລຸນາປ່ອນຈົດໝາຍເຫຼົ່ານີ້ລົງຕູ້ໄປສະນີສີແດງ', false],
        ['The morning train stops at every suburban platform.', 'รถไฟรอบเช้าจอดทุกชานชาลาแถบชานเมือง', 'ລົດໄຟຮອບເຊົ້າຈອດທຸກສະຖານີຊານເມືອງ', false]
      ]
    },
    {
      prompt: 'How will you keep growing your English independently once this course finishes?',
      th: 'คุณจะพัฒนาภาษาอังกฤษด้วยตัวเองอย่างต่อเนื่องอย่างไรเมื่อจบคอร์สนี้แล้ว?',
      lo: 'ເຈົ້າຈະພັດທະນາພາສາອັງກິດດ້ວຍຕົນເອງຢ່າງຕໍ່ເນື່ອງແນວໃດເມື່ອຈົບຫຼັກສູດນີ້ແລ້ວ?',
      options: [
        ['I will keep reading articles, keep talking with friends in English, and treat fluency as a joyful lifelong journey.', 'ฉันจะอ่านบทความต่อไป คุยภาษาอังกฤษกับเพื่อนต่อไป และมองความคล่องแคล่วเป็นการเดินทางตลอดชีวิตที่มีความสุข', 'ຂ້ອຍຈະອ່ານບົດຄວາມຕໍ່ໄປ ລົມພາສາອັງກິດກັບໝູ່ຕໍ່ໄປ ແລະຖືວ່າຄວາມຄ່ອງແຄ້ວເປັນການເດີນທາງຕະຫຼອດຊີວິດທີ່ມີຄວາມສຸກ', true],
        ['The laundry basket is waiting beside the washing machine.', 'ตะกร้าผ้าวางรออยู่ข้างเครื่องซักผ้า', 'ກະຕ່າເຄື່ອງຊັກວາງຢູ່ຂ້າງເຄື່ອງຊັກຜ້າ', false],
        ['My brother ordered two iced coffees with oat milk.', 'พี่ชายสั่งกาแฟเย็นใส่นมข้าวโอ๊ตสองแก้ว', 'ອ້າຍສັ່ງກາເຟເຢັນໃສ່ນົມເຂົ້າໂອດສອງຈອກ', false]
      ]
    }
  ]
};
