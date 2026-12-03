# งานวิจัย "ถ้า...แล้วจะ..." (Implementation Intentions) — สำหรับ Reel A

ประโยคต้นทางใน Reel A: "มีงานวิจัยเรื่องการวางแผนแบบ 'ถ้าเกิดแบบนี้ แล้วจะทำแบบนี้' ไว้ล่วงหน้า เขาพบว่ามันช่วยให้คนทำตามที่ตั้งใจได้ ดีกว่าแค่ตั้งใจเฉยๆ"
ผู้ค้นคว้า: Researcher agent, 2026-12-03

## หมายเหตุสำคัญเรื่องวิธีตรวจสอบ (อ่านก่อน)
- ในเซสชันนี้ **เปิดหน้าเว็บโดยตรงไม่ได้** (เครือข่ายบล็อก pubmed, pmc, uni-konstanz ฯลฯ) ใช้ได้แค่ web search ซึ่งคืนข้อความที่ดึงมาจากหน้าเว็บต้นทาง
- ดังนั้นในไฟล์นี้:
  - **VERIFIED (abstract)** = ตัวเลข/ข้อความมาจากบทคัดย่อหรือหน้าต้นทาง (วารสาร, NBER, repository ของมหาวิทยาลัย, หน้าผู้เขียน) ตามที่ search ดึงมาและสอดคล้องกันหลายแหล่ง แต่ **ยังไม่ได้อ่านฉบับเต็มด้วยตัวเอง**
  - **SECONDHAND** = เห็นแค่จากบล็อก/บทความสรุป/งานอื่นที่อ้างถึง ห้ามใช้เป็นตัวเลขบนจอจนกว่าจะเช็กฉบับเต็ม
- ถ้าจะขึ้นตัวเลขบนจอ ให้เปิดลิงก์ DOI เช็กอีกรอบก่อนโพสต์ (เปิด pubmed.ncbi.nlm.nih.gov / kops.uni-konstanz.de ใน network settings แล้วให้ทีมตรวจซ้ำได้)

### อัปเดตรอบตรวจซ้ำ 2026-12-03 (อ่านบทคัดย่อจากต้นทางเอง)
- รอบนี้ดึงบทคัดย่อเองผ่าน Europe PMC REST API (ข้อมูล PubMed) และ Semantic Scholar API แล้ว ป้าย **VERIFIED (abstract, อ่านเอง ...)** = ผมอ่านบทคัดย่อจากแหล่งนั้นด้วยตัวเอง
- ยังเปิด **ฉบับเต็ม** ไม่ได้: Wiley / bpspsychub (403), Taylor & Francis (ไม่ได้ลอง เพราะ Wiley โดนบล็อกแบบเดียวกัน), kops.uni-konstanz.de และ repository.essex.ac.uk (เครือข่ายบล็อก) ดังนั้นตัวเลขที่อยู่ **เฉพาะในฉบับเต็ม** ยังตรวจไม่ได้
- bls.gov ตอบ 403 "Access Denied" (ระบบกันบอทของ BLS) ทุกหน้า รวมถึงหลังลองซ้ำ

---

## (1) สรุปภาษาไทยแบบพูดหน้ากล้อง (3-5 ประโยค)

"นักจิตวิทยาชื่อ Peter Gollwitzer เรียกวิธีนี้ว่า implementation intention คือการวางแผนไว้ล่วงหน้าแบบ 'ถ้าเจอสถานการณ์นี้ แล้วเราจะทำแบบนี้' แทนที่จะแค่บอกตัวเองว่า 'จะพยายาม' มีการรวมผลการทดลองเกือบร้อยชิ้น คนแปดพันกว่าคน แล้วพบว่าคนที่เขียนแผน 'ถ้า-แล้ว' ไว้ ทำตามเป้าได้ดีกว่าคนที่แค่ตั้งใจอย่างชัดเจน ต่อมาเขารวมงานวิจัยใหม่ที่ใหญ่ขึ้นเป็นหกร้อยกว่าการทดสอบ ก็ยังเจอผลเหมือนเดิม แต่ผลเล็กลงกว่าที่เคยคิด มันเลยไม่ใช่ปุ่มวิเศษ แต่เป็นตัวช่วยเล็กๆ ที่ทำให้เราไม่ต้องพึ่งแรงใจในวินาทีที่อารมณ์มา เพราะเราตัดสินใจไว้แล้วตั้งแต่ตอนที่ใจยังนิ่ง"

ทางเลือกสั้นกว่า (ถ้าเวลาน้อย):
"งานวิจัยรวมหลายร้อยการทดลองพบว่า การเขียนแผนแบบ 'ถ้าเกิด X แล้วจะทำ Y' ไว้ก่อน ช่วยให้คนทำตามที่ตั้งใจได้มากกว่าแค่ตั้งใจเฉยๆ ผลไม่ได้ใหญ่โตมหัศจรรย์ แต่เจอซ้ำแล้วซ้ำอีก"

---

## (2) ตัวอย่างงานวิจัยที่เล่าเป็นเรื่องได้

### ก. ฉีดวัคซีนไข้หวัด: แค่ให้เขียน "วันไหน กี่โมง" (VERIFIED, abstract อ่านเองจาก PubMed 21670283 / PMC3127912)
บริษัทใหญ่แห่งหนึ่งในอเมริกาส่งจดหมายเตือนพนักงานให้ไปฉีดวัคซีนไข้หวัดฟรีที่คลินิกในบริษัท บางกลุ่มได้จดหมายธรรมดา บางกลุ่มมีช่องให้เขียน "วันที่จะไป" และบางกลุ่มให้เขียน "วันที่และเวลา" กลุ่มที่เขียนทั้งวันและเวลา ไปฉีดมากกว่ากลุ่มควบคุม 4.2 จุดเปอร์เซ็นต์ (กลุ่มควบคุม 33.1%) ส่วนกลุ่มที่เขียนแค่วัน ต่างจากกลุ่มควบคุมแค่ 1.5 จุด ซึ่งไม่มีนัยสำคัญทางสถิติ
- ประเด็นเล่า: ยิ่งแผนเจาะจง ยิ่งได้ผล แผนลอยๆ แทบไม่ช่วย
- แหล่ง: Milkman, Beshears, Choi, Laibson, Madrian (2011) PNAS 108(26):10415-10420, DOI 10.1073/pnas.1103170108 — https://www.nber.org/papers/w17183 , ข่าว NIH (พนักงาน 3,272 คน — SECONDHAND, ไม่อยู่ในบทคัดย่อ): https://www.nih.gov/node/22131
- บทคัดย่อ (คำต่อคำ): "The vaccination rate among control condition employees was 33.1%. Employees who received the prompt to write down just a date had a vaccination rate 1.5 percentage points higher than the control group, a difference that is not statistically significant. Employees who received the more specific prompt to write down both a date and a time had a 4.2 percentage point higher vaccination rate, a difference that is both statistically significant and of meaningful magnitude."

### ข. การกลัวแมงมุม: แผน "ถ้าเห็นแมงมุม แล้วจะสงบและผ่อนคลาย" (VERIFIED, abstract อ่านเองจาก PubMed 19210061 — ยกเว้นถ้อยคำแผน ดูหมายเหตุ)
นักวิจัยให้คนที่กลัวแมงมุมดูภาพแมงมุม แบ่งเป็นกลุ่มที่แค่ตั้งเป้าว่า "จะไม่กลัว" กับกลุ่มที่เพิ่มแผน "ถ้าเห็นแมงมุม แล้วฉันจะสงบและผ่อนคลาย" ผลคือเฉพาะกลุ่มที่มีแผน "ถ้า-แล้ว" ที่ลดความกลัวและการตอบสนองทางร่างกาย (arousal) ได้ เมื่อเทียบกับกลุ่มที่แค่ตั้งใจและกลุ่มควบคุม (ในการทดลองเรื่องความรู้สึกขยะแขยงก็ได้ผลคล้ายกัน)
- ประเด็นเล่า (ผูกกับเทรด): อารมณ์ก็ "วางแผนรับมือ" ล่วงหน้าได้ ไม่ต้องรอสู้ด้วยแรงใจตอนนั้น
- บทคัดย่อ (คำต่อคำ): "Disgust- (Study 1) and fear- (Study 2) eliciting stimuli were viewed under 3 different self-regulation instructions: the goal intention to not get disgusted or frightened, respectively, this goal intention furnished with an implementation intention (i.e., an if-then plan), and a no-self-regulation control group. Only implementation-intention participants succeeded in reducing their disgust and fear reactions as compared to goal-intention and control participants." Study 3 ใช้ EEG กับแผนแบบ "ignore" พบ P1 เล็กลงต่อภาพแมงมุม
- หมายเหตุ: ถ้อยคำแผน "สงบและผ่อนคลาย" (calm and relaxed) **ไม่อยู่ในบทคัดย่อ** ยังเป็น SECONDHAND จนกว่าจะเปิดฉบับเต็ม ถ้าพูดบนกล้องให้พูดแค่ "แผนแบบ ถ้าเห็นแมงมุม แล้วจะ..." ส่วนคำว่า "ลด arousal" ก็ไม่อยู่ในบทคัดย่อ (บทคัดย่อพูดถึง "disgust and fear reactions")
- ข้อจำกัด: งานปี 2015 (Gomez และคณะ) พบว่าแผนแบบนี้ได้ผลลดลงมากเมื่อต้องเผชิญสิ่งเร้านานต่อเนื่อง
- แหล่ง: Schweiger Gallo, Keil, McCulloch, Rockstroh, Gollwitzer (2009) Journal of Personality and Social Psychology — PubMed 19210061 https://pubmed.ncbi.nlm.nih.gov/19210061/ ; Gomez et al. 2015 https://doc.rero.ch/record/331529/files/10484_2015_Article_9280.pdf

### ค. ไปเลือกตั้ง: ถามว่า "จะไปกี่โมง จากที่ไหน" (VERIFIED, abstract อ่านเองจาก PubMed 20424044)
การทดลองภาคสนามช่วงเลือกตั้งประธานาธิบดีสหรัฐฯ 2008 (กว่า 287,000 คน) โทรไปช่วยให้คนวางแผนว่าจะไปลงคะแนนเมื่อไร มาจากไหน ผลคือคนที่ได้รับสายเพิ่มอัตราไปเลือกตั้ง 4.1 จุดเปอร์เซ็นต์ และในบ้านที่มีผู้มีสิทธิ์คนเดียว เพิ่มถึง 9.1 จุด ส่วนบ้านที่มีหลายคนไม่เห็นผล (ผู้วิจัยคาดว่าบ้านหลายคนคุยวางแผนกันเองอยู่แล้ว)
- ประเด็นเล่า: คนที่ไม่มีใครช่วยคิดแผน ได้ประโยชน์จากการวางแผนมากที่สุด
- บทคัดย่อ (คำต่อคำ): "(N = 287,228) showing that facilitating the formation of a voting plan (i.e., implementation intentions) can increase turnout by 4.1 percentage points among those contacted, but a standard encouragement call and self-prediction have no significant impact. Among single-eligible-voter households, the formation of a voting plan increased turnout among persons contacted by 9.1 percentage points, whereas those in multiple-eligible-voter households were unaffected by all scripts."
- แหล่ง: Nickerson & Rogers (2010) Psychological Science 21(2):194-199, DOI 10.1177/0956797609359326 — https://toddrogers.scholars.harvard.edu/publications/do-you-have-voting-plan-implementation-intentions-voter-turnout-and-organic

### ง. ออกกำลังกาย: Milne, Orbell & Sheeran 2002 (VERIFIED เฉพาะบทคัดย่อ อ่านเองจาก PubMed 14596707 — เปอร์เซ็นต์ต่อกลุ่มยังตรวจไม่ได้)
- กลุ่ม (จากบทคัดย่อ): ผู้เข้าร่วม N = 248 สุ่มเป็น (1) กลุ่มควบคุม (2) กลุ่มแรงจูงใจ: ได้ข้อมูลตามทฤษฎี protection motivation (PMT) ครั้งที่ 1 (3) กลุ่มแรงจูงใจ + แผน if-then: ได้ PMT แล้วครั้งที่ 2 เพิ่มการวางแผน implementation intention วัด 3 ครั้งในช่วง 2 สัปดาห์
- บทคัดย่อ (คำต่อคำ): "Participants (N=248) were randomly allocated to a control group or one of two intervention groups. Cognitions and exercise behaviour were measured at three time-points over a 2-week period." / "The motivational intervention significantly increased threat and coping appraisal and intentions to engage in exercise but did not bring about a significant increase in subsequent exercise behaviour. In contrast, the combined protection motivation theory/implementation intention intervention had a dramatic effect on subsequent exercise behaviour. This volitional intervention did not influence behavioural intention or any other motivational variables."
- ยังตรวจไม่ได้: n ต่อกลุ่ม, % ที่ออกกำลังกายอย่างน้อยสัปดาห์ละครั้ง (ที่มักอ้างกันว่า 91% vs 35%/38%/29%) และรายละเอียดว่าแต่ละกลุ่มทำอะไรนอกเหนือจากบทคัดย่อ ทั้งหมดอยู่ในฉบับเต็ม (Wiley/bpspsychub 403; Essex repository ถูกบล็อก)
- ประเด็นเล่าที่พูดได้ตอนนี้: "แค่ทำให้อยากออกกำลังกายมากขึ้น ยังไม่พอให้คนออกจริง กลุ่มที่เพิ่มแผน ถ้า-แล้ว ต่างหากที่ออกกำลังกายมากขึ้นชัดเจน"

### (โบนัส ใกล้เทรดที่สุด) การวางแผนล่วงหน้ากับ disposition effect (VERIFIED, abstract — แต่เป็นห้องแล็บ)
Disposition effect คืออาการ "ขายตัวที่กำไรเร็ว ถือตัวที่ขาดทุนนาน" Ploner (2017) ทดลองด้วยงานลงทุนเสี่ยงแบบง่ายในห้องแล็บ พบว่าเมื่อเลือกทีละรอบ (sequential) อาการนี้เกิดขึ้น แต่เมื่อให้วางแผนล่วงหน้าแบบมีเงื่อนไข (contingent plan / strategy method) อาการกลับทิศ
- ข้อควรระวัง: นี่ **ไม่ใช่** การศึกษา implementation intention ตามแบบ Gollwitzer โดยตรง และไม่ใช่การเทรดจริง เป็นงานเศรษฐศาสตร์ทดลอง ผู้เขียนเองอธิบายว่าผลอาจมาจากความกลัวเสี่ยงที่ต่างกันหลังขาดทุน/กำไร พูดได้แค่ว่า "มีการทดลองในแล็บที่ชี้ไปทางเดียวกัน"
- แหล่ง: Ploner (2017) Judgment and Decision Making 12(2):118-127, DOI 10.1017/S1930297500005660 — https://ideas.repec.org/a/cup/judgdm/v12y2017i2p118-127_3.html ; ฉบับเต็ม https://dlab.sauder.ubc.ca/sjdm/journal/16/16818/jdm16818.html

---

## (3) ตัวเลขสำคัญพร้อมการอ้างอิง

| ตัวเลข | สถานะ | แหล่ง |
|---|---|---|
| แนวคิดต้นฉบับ: แผน if-then เชื่อม "สถานการณ์ที่คาดไว้" กับ "การกระทำเพื่อเป้าหมาย" | VERIFIED (record) | Gollwitzer, P. M. (1999). Implementation intentions: Strong effects of simple plans. American Psychologist, 54(7), 493-503. DOI 10.1037/0003-066X.54.7.493 |
| Meta-analysis 2006: 94 การทดสอบอิสระ, d = .65 (กลาง-ใหญ่) ต่อการบรรลุเป้า | VERIFIED (abstract อ่านเองผ่าน Semantic Scholar: "Findings from 94 independent tests showed that implementation intentions had a positive effect of medium-to-large magnitude (d = .65) on goal attainment") | Gollwitzer & Sheeran (2006). Advances in Experimental Social Psychology, 38, 69-119. DOI 10.1016/S0065-2601(06)38002-1 ; สรุปโดย NCI: https://cancercontrol.cancer.gov/brp/research/constructs/implementation-intentions |
| 2006: ผู้เข้าร่วม 8,000+ คน | SECONDHAND — **ไม่อยู่ในบทคัดย่อ** มาจากสรุปของ NCI; ฉบับเต็ม (kops) เปิดไม่ได้ | ลิงก์ NCI ด้านล่าง |
| 2006: ปัญหา "ไม่เริ่มสักที" d = .61, ปัญหา "หลุดระหว่างทาง" d = .77 | VERIFIED (NCI summary ที่อ้าง meta-analysis) | https://cancercontrol.cancer.gov/brp/constructs/implementation_intentions/goal_intent_attain.pdf |
| 2006: กลุ่มเปรียบเทียบส่วนใหญ่คือคนที่ "ตั้งใจ" อยู่แล้ว (goal intention) ไม่ใช่คนไม่ทำอะไร | VERIFIED (NCI summary) | ลิงก์ NCI ด้านบน |
| Meta-analysis 2024: 642 การทดสอบ, ได้ผลทั้งด้านความคิด อารมณ์ พฤติกรรม, .27 ≤ d ≤ .66 | VERIFIED (abstract อ่านเองผ่าน Semantic Scholar: "Across 642 independent tests, forming implementation intentions proved effective for cognitive, affective, and behavioural outcomes (.27 ≤ d ≤ .66)") | Sheeran, Listrom & Gollwitzer (2024). European Review of Social Psychology. DOI 10.1080/10463283.2024.2334563 ; https://nyuscholars.nyu.edu/en/publications/the-when-and-how-of-planning-meta-analysis-of-the-scope-and-compo-2 |
| 2024: พบ publication bias มาก; หลังแก้ด้วย robust Bayesian ผลเหลือราว d = 0.15 แต่ยังมีผลจริง | NOT FOUND ในต้นทาง — บทคัดย่อไม่พูดถึง publication bias หรือค่าที่แก้แล้วเลย; ฉบับเต็ม (kops / T&F) เปิดไม่ได้ ยังเป็น SECONDHAND ห้ามพูด "0.15" | https://goalsandprogress.com/implementation-intentions-research/ ; Breitwieser et al. 2026 https://pmc.ncbi.nlm.nih.gov/articles/PMC13655945 |
| เด็ก: 42 งาน, N = 12,957, g = 0.31 (เล็ก-กลาง), heterogeneity สูง | VERIFIED (abstract) | Breitwieser et al. (2026). British Journal of Psychology. DOI 10.1111/bjop.70065 |
| MCII (mental contrasting + if-then): ผลเล็ก-กลาง แต่มี publication bias ผลจริงอาจเล็กกว่านี้ | VERIFIED (abstract) | Wang, Wang & Gai (2021). Frontiers in Psychology. DOI 10.3389/fpsyg.2021.565202 (หมายเหตุ: ไม่ใช่ Sheeran เป็นผู้เขียน) |
| อาหาร: 70 interventions, N = 9,689, กินดีขึ้น d = 0.33, ลดของไม่ดี d = 0.18 | VERIFIED (abstract) | Vilà, Carrero, Redondo (2019) meta-regression — https://repositorio.comillas.edu/items/9db59488-02dc-4553-ba19-9c17f296d021/full |
| วัคซีนไข้หวัด: กลุ่มควบคุม 33.1%, วัน+เวลา +4.2 จุด (มีนัยสำคัญ), วันอย่างเดียว +1.5 (ไม่มีนัยสำคัญ) | VERIFIED (abstract อ่านเอง, PubMed 21670283) | Milkman et al. (2011) PNAS — https://www.nber.org/papers/w17183 |
| เลือกตั้ง: N = 287,228, +4.1 จุด, บ้านคนเดียว +9.1 จุด | VERIFIED (abstract อ่านเอง, PubMed 20424044) | Nickerson & Rogers (2010) Psychological Science |
| กลัว/ขยะแขยง: 3 กลุ่ม (ตั้งเป้าอย่างเดียว / ตั้งเป้า+แผน if-then / ควบคุม) เฉพาะกลุ่มมีแผนที่ลดปฏิกิริยาได้ | VERIFIED (abstract อ่านเอง, PubMed 19210061) | Schweiger Gallo et al. (2009) JPSP 96(1):11-31 |
| ออกกำลังกาย: N = 248, สุ่มเป็น 3 กลุ่ม (ควบคุม / แรงจูงใจตาม PMT / PMT + แผน if-then), วัด 3 ครั้งใน 2 สัปดาห์, กลุ่มรวมแผนได้ผล "dramatic" ส่วนกลุ่มแรงจูงใจอย่างเดียวไม่เพิ่มการออกกำลังกายอย่างมีนัยสำคัญ | VERIFIED (abstract อ่านเอง, PubMed 14596707) | Milne, Orbell & Sheeran (2002) BJHP 7(2):163-184, DOI 10.1348/135910702169420 |
| ออกกำลังกาย: 91% vs 35%/38%/29%, n ต่อกลุ่ม | SECONDHAND — **ยังตรวจไม่ได้** ตัวเลขเปอร์เซ็นต์และ n ต่อกลุ่มอยู่ในฉบับเต็มเท่านั้น (Wiley/bpspsychub ตอบ 403, Essex repository ถูกบล็อก) ห้ามใช้บนจอ | อ้างในบล็อก siliconcanals |
| Christmas Eve report study (Gollwitzer & Brandstätter 1997) | ยืนยันได้แค่ว่ามีการทดลองนี้ใน Study 2 ไม่ได้เห็นเปอร์เซ็นต์ | JPSP 73:186-199, DOI 10.1037/0022-3514.73.1.186 |

---

## (4) สิ่งที่ห้ามพูด (overclaim)

1. **ห้ามพูดว่า "ได้ผลมาก/ผลใหญ่" โดยไม่มีบริบท** ตัวเลข d = .65 เป็นของปี 2006 งานรวมใหม่ปี 2024 (642 การทดสอบ) ได้ช่วง .27-.66 และมีรายงานว่าหลังแก้ publication bias เหลือเล็กลงมาก ให้พูดว่า "ช่วยได้จริง แต่ไม่ใช่ปาฏิหาริย์"
2. **ห้ามพูดว่า "งานวิจัยพิสูจน์แล้วว่าใช้กับการเทรดได้"** ไม่มีงานวิจัยที่ทดสอบ implementation intention (แบบ Gollwitzer) กับเทรดเดอร์จริงที่เราหาเจอ ที่ใกล้สุดคือการทดลองในแล็บเรื่อง disposition effect (Ploner 2017) ซึ่งเป็นงานลงทุนจำลอง ไม่ใช่การเทรดจริง และไม่ได้ใช้คำว่า implementation intention ให้พูดว่า "หลักนี้มาจากงานวิจัยเรื่องเป้าหมายและอารมณ์ ผมเอามาใช้กับการเทรด"
3. **ห้ามพูดตัวเลข "91% vs 35%" (หรือ 38%/29%)** (ออกกำลังกาย) หรือ "เพิ่มโอกาสสำเร็จ 2-3 เท่า" เพราะรอบตรวจซ้ำ 2026-12-03 ยังเปิดฉบับเต็มของ Milne 2002 ไม่ได้ บทคัดย่อบอกแค่ว่าผล "dramatic" และห้ามพูด "d = 0.15" ของปี 2024 เพราะไม่เจอในบทคัดย่อ
4. **ห้ามพูดว่า "การตั้งใจไม่มีประโยชน์"** งานวิจัยเปรียบเทียบ "ตั้งใจ + แผน" กับ "ตั้งใจอย่างเดียว" แผนใช้ได้ดีเมื่อมีความตั้งใจที่แข็งแรงอยู่แล้ว (ไม่ใช่สิ่งทดแทนความตั้งใจ)
5. **ห้ามพูดว่า "แผน if-then ทำให้ไม่มีอารมณ์/ไม่กลัวอีก"** การทดลองเรื่องอารมณ์วัดผลระยะสั้น และมีงานพบว่าผลลดลงเมื่อเจอสิ่งเร้านานต่อเนื่อง
6. **ห้ามพูดว่า "ทำให้กำไร/ชนะมากขึ้น"** ไม่มีหลักฐานเรื่องผลตอบแทนเลย และขัดกฎแบรนด์ (process over results)
7. **ห้ามอ้างผิดคน** meta-analysis ปี 2021 ใน Frontiers เรื่อง MCII เป็นของ Wang, Wang & Gai ไม่ใช่ Sheeran

---

## (5) รายการแหล่งที่มาทั้งหมด

แหล่งต้นทาง / บทคัดย่อ
- Gollwitzer (1999) American Psychologist 54:493-503, DOI 10.1037/0003-066X.54.7.493 — https://www.socmot.uni-konstanz.de/publications/implementation-intentions-strong-effects-simple-plans
- Gollwitzer & Sheeran (2006) AESP 38:69-119, DOI 10.1016/S0065-2601(06)38002-1 — https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes
- NCI construct page — https://cancercontrol.cancer.gov/brp/research/constructs/implementation-intentions ; https://cancercontrol.cancer.gov/brp/constructs/implementation_intentions/goal_intent_attain.pdf
- Sheeran, Listrom & Gollwitzer (2024) ERSP, DOI 10.1080/10463283.2024.2334563 — https://nyuscholars.nyu.edu/en/publications/the-when-and-how-of-planning-meta-analysis-of-the-scope-and-compo-2 ; https://www.researchgate.net/publication/378870694
- Breitwieser et al. (2026) BJP, DOI 10.1111/bjop.70065 — https://pmc.ncbi.nlm.nih.gov/articles/PMC13655945
- Wang, Wang & Gai (2021) Frontiers in Psychology, DOI 10.3389/fpsyg.2021.565202 — https://www.frontiersin.org/articles/10.3389/fpsyg.2021.565202/full
- Vilà, Carrero, Redondo (2019) — https://repositorio.comillas.edu/items/9db59488-02dc-4553-ba19-9c17f296d021/full
- Milkman et al. (2011) PNAS 108(26) — https://www.nber.org/papers/w17183 ; https://www.nih.gov/node/22131
- Nickerson & Rogers (2010) Psychological Science 21(2) — https://toddrogers.scholars.harvard.edu/publications/do-you-have-voting-plan-implementation-intentions-voter-turnout-and-organic
- Schweiger Gallo et al. (2009) JPSP — https://pubmed.ncbi.nlm.nih.gov/19210061/
- Gomez, Scholz, Danuser (2015) — https://doc.rero.ch/record/331529/files/10484_2015_Article_9280.pdf
- Milne, Orbell & Sheeran (2002) BJHP 7(2):163-184 — https://repository.essex.ac.uk/12693/
- Gollwitzer & Brandstätter (1997) JPSP 73:186-199 — https://sparq.stanford.edu/sites/g/files/sbiybj19021/files/media/file/gollwitzer_brandstatter_1997_-_implementation_intentions_effective_goal_pursuit.pdf
- Ploner (2017) JDM 12(2):118-127 — https://ideas.repec.org/a/cup/judgdm/v12y2017i2p118-127_3.html
- St Quinton (2022) Frontiers in Psychology (mini review, gambling) — https://www.frontiersin.org/articles/10.3389/fpsyg.2022.957120/full

แหล่งรอง (ใช้เป็นเบาะแสเท่านั้น)
- https://goalsandprogress.com/implementation-intentions-research/
- https://siliconcanals.com/t-implementation-intentions-when-where-how-goal-achievement/

เรื่องเทรด/การเงิน/การพนัน
- ไม่พบงานวิจัย implementation intention กับเทรดเดอร์หรือนักลงทุนจริง
- ใกล้สุด: Ploner 2017 (ห้องแล็บ, contingent plan กับ disposition effect)
- การพนัน: มีแค่ mini review (St Quinton 2022) ที่ "เสนอ" ให้ใช้ และระบุเองว่างานวิจัยด้านนี้ยังมีน้อย ไม่ใช่การทดลอง

---

## (6) ประโยคไทยหน้ากล้องจากงาน Milne 2002 (ออกกำลังกาย)

**ยังไม่ใส่ประโยคที่มีตัวเลข** เพราะตัวเลข 91% / 35% / 38% / 29% ยังตรวจกับต้นฉบับไม่ได้ (ตามเงื่อนไข: ใส่เฉพาะเมื่อ verified)
ถ้าต้องใช้ ให้ใช้ประโยคที่ไม่มีตัวเลข ซึ่งตรงกับบทคัดย่อที่อ่านเองแล้ว:
"มีการทดลองเรื่องการออกกำลังกาย (ไม่ใช่เรื่องเทรดนะ) กลุ่มที่แค่ได้ข้อมูลให้อยากออกกำลังกาย ตั้งใจมากขึ้นก็จริง แต่ไม่ได้ออกกำลังกายมากขึ้นอย่างมีนัยสำคัญ ส่วนกลุ่มที่เขียนแผนไว้ว่า 'จะออกกำลังกายวันไหน กี่โมง ที่ไหน' เพิ่มเข้าไป ออกกำลังกายมากขึ้นแบบชัดเจน"
(หมายเหตุ: "วันไหน กี่โมง ที่ไหน" เป็นรูปแบบแผนที่ใช้ทั่วไปในงานแนวนี้ แต่บทคัดย่อของ Milne ไม่ได้ระบุถ้อยคำแผน ถ้าจะให้ปลอดภัยที่สุด ใช้คำว่า "เขียนแผน ถ้า-แล้ว ไว้ล่วงหน้า" แทน)
เมื่อเปิดฉบับเต็มได้ (ต้องอนุญาต onlinelibrary.wiley.com / bpspsychub.onlinelibrary.wiley.com) ค่อยเพิ่มตัวเลขต่อกลุ่ม

---

## (7) วันประกาศ CPI สหรัฐฯ (ข้อมูลเดือน พ.ย. 2026)

- ตรวจรอบ 2026-12-03: **ยังยืนยันจาก bls.gov ด้วยตัวเองไม่ได้** — bls.gov/schedule/news_release/cpi.htm, bls.gov/schedule/2026/12_sched.htm และ bls.ics ตอบ 403 "Access Denied" (ระบบกันบอทของ BLS) ทั้งรอบแรกและรอบลองซ้ำ
- ค่าที่ทีมใช้อยู่: **พฤหัสบดี 10 ธ.ค. 2026, 08:30 ET = 20:30 เวลาไทย** มาจาก tasks/briefs.md ซึ่งอ้างผลค้นหาที่ index หน้า BLS (ไม่ได้เปิดหน้าเองเช่นกัน) สถานะ: SECONDHAND
- ให้คนในทีมเปิด https://www.bls.gov/schedule/news_release/cpi.htm ด้วยเบราว์เซอร์ตรวจอีกครั้งก่อนวันที่ 9 ธ.ค.
