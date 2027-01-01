export type Lang = 'th' | 'en'

export const contactInfo = {
  phone: '065-426-3994',
  phoneHref: 'tel:+66654263994',
  whatsappHref: 'https://wa.me/66654263994',
  lineId: '@577tktgv',
  lineHref: 'https://lin.ee/6TAZsud',
  email: 'prosperahr.th@gmail.com',
  website: 'https://prosperahrth.com',
  facebook: 'https://www.facebook.com/ProsperaHR',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=1134%2F355+On+Nut+Suan+Luang+Bangkok+10250',
}

export const serviceKeys = ['hr', 'ga', 'iso', 'risk'] as const
export type ServiceKey = (typeof serviceKeys)[number]

type Deliverable = {
  title: string
  points: string[]
}

type ServiceItem = {
  title: string
  subtitle: string
  text: string
  pains: string
  deliverables: Deliverable[]
  idealFor: string
}

export const FORM_ENDPOINT = 'https://api.web3forms.com/submit'
export const FORM_ACCESS_KEY = 'bcf30a1a-2464-4c62-9961-311e88cb6c61'
export const FORM_SUBJECT = 'New Consultation Request from PROSPERA HR Website'
export const FORM_FROM_NAME = 'PROSPERA HR Website'

const th = {
  nav: {
    home: 'หน้าแรก',
    services: 'บริการของเรา',
    modes: 'รูปแบบและพื้นที่ให้บริการ',
    process: 'ขั้นตอนการทำงาน',
    packages: 'แพ็กเกจบริการ',
    contact: 'ติดต่อเรา',
    cta: 'ขอรับคำปรึกษาฟรี',
    menu: 'เปิดเมนู',
    close: 'ปิดเมนู',
    langLabel: 'เปลี่ยนภาษา',
  },
  tagline: 'People • Process • Growth',
  hero: {
    eyebrow: 'ที่ปรึกษาอิสระระดับองค์กร · Independent Executive Advisory',
    title:
      'ยกระดับองค์กรสู่มาตรฐานสากล ด้วยที่ปรึกษาอิสระที่ดูแลครบทั้งงานทรัพยากรบุคคล งานบริหารทั่วไป ระบบมาตรฐาน ISO และการบริหารความเสี่ยง',
    subtitle:
      'ที่ปรึกษาอิสระระดับองค์กร ให้บริการทั่วประเทศไทย ดูแลวิเคราะห์และวางระบบหลังบ้านด้วยตนเองทุกขั้นตอน ให้แข็งแกร่ง ถูกต้องตามกฎหมาย และพร้อมรับมือทุกวิกฤต',
    primary: 'ขอรับคำปรึกษาเบื้องต้น',
    secondary: 'ดูบริการทั้งหมด',
    imageAlt: 'ที่ปรึกษา PROSPERA HR กำลังนำเสนอแผนผังโครงสร้างองค์กรให้ผู้บริหาร',
    badgeTitle: 'Continuous Growth.',
    badgeText: 'Endless Possibilities.',
  },
  trust: {
    eyebrow: 'ทำไมต้อง PROSPERA HR',
    title: 'ความเชี่ยวชาญที่องค์กรไว้วางใจ',
    items: [
      {
        title: 'ประสบการณ์กว่า 20 ปี',
        text: 'เชี่ยวชาญเชิงลึกในการบริหารจัดการระบบหลังบ้านและงานสำนักงานครบวงจร',
      },
      {
        title: 'ครอบคลุมทุกมิติองค์กร',
        text: 'ดูแลเบ็ดเสร็จตั้งแต่ทรัพยากรบุคคล (HR) งานธุรการ (GA) ระบบคุณภาพ ISO ไปจนถึงการบริหารความเสี่ยง (Risk & BCP)',
      },
      {
        title: 'ปฏิบัติงานได้จริงและถูกต้องตามกฎหมาย',
        text: 'ลดภาระงานผู้บริหาร ยกระดับมาตรฐานองค์กรอย่างยั่งยืน',
      },
    ],
    leadLabel: 'ที่ปรึกษาอิสระ · Independent Consultant',
    leadName: 'นางสาว ภรธนพัชร์ แสงแก้ว',
    leadNameAlt: 'คุณภรธนพัชร์ แสงแก้ว · Ms. Porntanapat Saengkaew',
    leadRole:
      'ที่ปรึกษาอิสระด้านการบริหารทรัพยากรบุคคล งานบริหารทั่วไป ระบบมาตรฐานสากล (ISO) และการบริหารความเสี่ยง',
    leadBio:
      'ประสบการณ์บริหารระดับผู้จัดการในองค์กรชั้นนำกว่า 20 ปี ดูแลวิเคราะห์และวางระบบให้ด้วยตนเองทุกขั้นตอน คล่องตัว ถูกต้องตามกฎหมาย และคุ้มค่างบประมาณ',
    leadPhotoAlt: 'ภาพถ่ายนางสาว ภรธนพัชร์ แสงแก้ว ที่ปรึกษาอิสระ สวมสูทสีดำ เสื้อเชิ้ตสีชมพู และแว่นตา',
    leadQuote:
      'ระบบที่ดีคือระบบที่พนักงานของคุณใช้ได้จริงทุกวัน — ไม่ใช่เอกสารที่วางอยู่บนชั้น',
  },
  services: {
    eyebrow: 'บริการของเรา',
    title: 'บริการหลัก 4 ด้าน ครอบคลุมทั้งองค์กร',
    subtitle: 'เลือกใช้บริการเฉพาะด้าน หรือให้ที่ปรึกษาดูแลระบบหลังบ้านแบบครบวงจร',
    viewDetails: 'ดูรายละเอียดและสิ่งที่ได้รับ',
    detail: {
      pillar: 'Pillar',
      painPoints: 'ปัญหาที่พบบ่อย',
      deliverables: 'สิ่งที่องค์กรจะได้รับ',
      idealFor: 'เหมาะสำหรับ',
      cta: 'ขอรับคำปรึกษาบริการนี้',
      close: 'ปิดหน้าต่าง',
    },
    items: {
      hr: {
        title: 'การบริหารทรัพยากรบุคคลและกฎหมายแรงงาน',
        subtitle: 'Human Resources, Labor Law & Expat Services',
        text: 'วางโครงสร้างองค์กร, JD, ข้อบังคับการทำงาน, กฎหมายแรงงาน, จัดทำเงินเดือน (Payroll), ภาษี, ประกันสังคม (SSO) และบริการยื่น Visa, Work Permit, รายงานตัว 90 วัน สำหรับพนักงานต่างชาติ',
        pains: 'โครงสร้างงานไม่ชัดเจน เสี่ยงผิดกฎหมายแรงงาน งานเอกสารเงินเดือนและวีซ่าต่างชาติยุ่งยาก',
        deliverables: [
          {
            title: 'ผังโครงสร้างองค์กร (Org Chart)',
            points: [
              'วิเคราะห์ภาระงานและอัตรากำลังคน',
              'ออกแบบผังโครงสร้างองค์กรและสายบังคับบัญชาที่คล่องตัว',
              'กำหนดบทบาทหน้าที่หลักของแต่ละแผนก',
            ],
          },
          {
            title: 'ใบกำหนดหน้าที่งาน (JD)',
            points: [
              'จัดทำใบกำหนดหน้าที่งาน (JD) ครบทุกตำแหน่ง',
              'กำหนดคุณสมบัติผู้ดำรงตำแหน่งและทักษะที่จำเป็น',
              'เชื่อมโยงตัวชี้วัดผลงาน (KPIs) รายตำแหน่ง',
            ],
          },
          {
            title: 'ข้อบังคับการทำงานและสัญญาจ้างที่ถูกต้องตามกฎหมาย',
            points: [
              'ร่างและทบทวนสัญญาจ้างงานทุกประเภทตามกฎหมายแรงงาน',
              'จัดทำข้อบังคับเกี่ยวกับการทำงานและระเบียบวินัย',
              'จัดทำเอกสาร PDPA สำหรับพนักงาน',
            ],
          },
          {
            title: 'ระบบเงินเดือน-ภาษี-ประกันสังคม (Payroll/SSO)',
            points: [
              'คำนวณเงินเดือน ค่าล่วงเวลา (OT) และสวัสดิการรายเดือน',
              'ยื่นภาษีหัก ณ ที่จ่าย (ภ.ง.ด.1) และประกันสังคม (สปส.)',
              'จัดทำสลิปเงินเดือนและรายงานสรุปผู้บริหาร',
            ],
          },
          {
            title: 'เอกสาร Visa, Work Permit, รายงานตัว 90 วันครบวงจร',
            points: [
              'ยื่นขอและต่ออายุ Non-B Visa และ Work Permit (BOI / ทั่วไป)',
              'ดำเนินการแจ้งเปลี่ยนนายจ้างหรือยกเลิกใบอนุญาต',
              'บริการรายงานตัว 90 วันและแจ้งที่พักอาศัย (ตม.30)',
            ],
          },
        ],
        idealFor: 'บริษัท SME ที่กำลังขยายตัว องค์กรที่มีพนักงานต่างชาติ และธุรกิจที่ต้องการลดความเสี่ยงด้านแรงงาน',
      },
      ga: {
        title: 'งานบริหารทั่วไปและความปลอดภัยในองค์กร',
        subtitle: 'General Affairs, Maintenance & Workplace Safety',
        text: 'วางแผนบำรุงรักษาเครื่องจักรและอาคารเชิงป้องกัน (PM Plan) และวางระบบความปลอดภัย อาชีวอนามัย และสภาพแวดล้อมในการทำงาน (Workplace Safety)',
        pains: 'เครื่องจักรและอุปกรณ์อาคารชำรุดกะทันหัน ขาดระบบความปลอดภัยที่ได้มาตรฐานตามกฎหมาย',
        deliverables: [
          {
            title: 'แผนการบำรุงรักษาเชิงป้องกัน (PM Plan) รายเดือน/รายปี',
            points: [
              'สำรวจรายการทรัพย์สิน เครื่องจักร และระบบอาคาร',
              'จัดทำตารางบำรุงรักษาเชิงป้องกันรายเดือนและรายปี',
              'กำหนดมาตรฐานการตรวจเช็กเพื่อลดปัญหาเครื่องจักรหยุดชะงัก',
            ],
          },
          {
            title: 'ทะเบียนตรวจเช็กอุปกรณ์',
            points: [
              'จัดทำทะเบียนประวัติเครื่องจักรและอุปกรณ์สำคัญ',
              'ออกแบบแบบฟอร์มบันทึกการตรวจเช็กและซ่อมบำรุง',
              'ระบบติดตามอายุการใช้งานและอะไหล่สำรอง',
            ],
          },
          {
            title: 'คู่มือความปลอดภัย อาชีวอนามัย และสภาพแวดล้อมในการทำงาน (Workplace Safety)',
            points: [
              'จัดทำคู่มือความปลอดภัยและอาชีวอนามัยตามกฎหมาย',
              'ประเมินความเสี่ยงและสภาพแวดล้อมในการทำงาน',
              'วางมาตรฐานการใช้อุปกรณ์ป้องกันภัยส่วนบุคคล (PPE)',
            ],
          },
          {
            title: 'การอบรมพนักงานด้านความปลอดภัย',
            points: [
              'วางแผนและจัดอบรมความปลอดภัยในการทำงานสำหรับพนักงาน',
              'ฝึกซ้อมแผนอพยพหนีไฟและระงับอัคคีภัยประจำปี',
              'สร้างจิตสำนึกด้านความปลอดภัยเพื่อลดอุบัติเหตุเป็นศูนย์',
            ],
          },
        ],
        idealFor: 'โรงงานอุตสาหกรรม คลังสินค้า โรงแรม รีสอร์ท และอาคารสำนักงาน',
      },
      iso: {
        title: 'ระบบมาตรฐานสากลและการพัฒนาองค์กร',
        subtitle: 'ISO Standards, 5S & Green Office Systems',
        text: 'ที่ปรึกษาวางระบบมาตรฐานสากล ISO, ระบบ 5ส (5S System), สำนักงานสีเขียว (Green Office) และการบริหารจัดการขยะ (Waste Management)',
        pains: 'ขั้นตอนการทำงานล่าช้า มีความสูญเปล่าสูง หรือต้องการยกระดับองค์กรให้ผ่านการตรวจรับรองมาตรฐานสากล',
        deliverables: [
          {
            title: 'การวางระบบและเตรียมความพร้อมสู่มาตรฐาน ISO (เช่น ISO 9001, ISO 14001, ISO 45001)',
            points: [
              'ประเมินความพร้อมเบื้องต้น (Gap Analysis)',
              'จัดทำเอกสารระบบคุณภาพ (QM, QP, WI, Forms)',
              'อบรม Internal Audit และเตรียมความพร้อมรับการตรวจรับรอง',
            ],
          },
          {
            title: 'ระบบ 5ส (5S System)',
            points: [
              'วางโครงสร้างคณะทำงานและกำหนดพื้นที่รับผิดชอบ 5ส',
              'จัดทำมาตรฐานพื้นที่ทำงาน (Visual Control)',
              'ระบบตรวจประเมิน 5ส (5S Audit) และกิจกรรม Kaizen ลดความสูญเปล่า',
            ],
          },
          {
            title: 'โครงการสำนักงานสีเขียว (Green Office)',
            points: [
              'วางระบบบริหารจัดการพลังงาน น้ำ และทรัพยากรสำนักงาน',
              'กำหนดนโยบายการจัดซื้อจัดจ้างที่เป็นมิตรต่อสิ่งแวดล้อม',
              'เตรียมเอกสารและเกณฑ์ประเมินเพื่อขอรับรองมาตรฐาน Green Office',
            ],
          },
          {
            title: 'ระบบจัดการขยะอย่างยั่งยืน (Waste Management)',
            points: [
              'วางระบบคัดแยกขยะตั้งแต่ต้นทางตามประเภท',
              'ออกแบบจุดพักขยะให้ถูกสุขลักษณะและปลอดภัย',
              'ประสานงานผู้รับกำจัดที่ได้รับอนุญาตและทำรายงานปริมาณขยะ',
            ],
          },
        ],
        idealFor: 'องค์กรที่ต้องการเพิ่มประสิทธิภาพการผลิต ลดต้นทุน และสร้างภาพลักษณ์องค์กรยั่งยืน',
      },
      risk: {
        title: 'การบริหารความเสี่ยงและแผนความต่อเนื่องทางธุรกิจ',
        subtitle: 'Enterprise Risk & Business Continuity (BCP)',
        text: 'ประเมินและบริหารความเสี่ยงองค์กรตามมาตรฐาน ISO (ISO Risk Management), จัดทำแผนบริหารความต่อเนื่องทางธุรกิจ (BCP Plan) และวางแผนรับมือภาวะวิกฤต (Crisis Management)',
        pains: 'ธุรกิจไม่มีแผนรับมือเหตุฉุกเฉิน ภัยพิบัติ หรือวิกฤตที่อาจทำให้กิจการหยุดชะงัก',
        deliverables: [
          {
            title: 'รายงานประเมินความเสี่ยงองค์กรตามมาตรฐาน ISO (ISO Risk Management / ISO 22301)',
            points: [
              'ระบุและวิเคราะห์ความเสี่ยงรอบด้านตามหลัก ISO 31000 / 22301',
              'จัดทำทะเบียนความเสี่ยง (Risk Register) และระดับความรุนแรง',
              'กำหนดมาตรการควบคุมและลดความเสี่ยงอย่างเป็นระบบ',
            ],
          },
          {
            title: 'แผนบริหารความต่อเนื่องทางธุรกิจ (BCP Plan)',
            points: [
              'วิเคราะห์ผลกระทบทางธุรกิจ (BIA) และกระบวนการวิกฤต',
              'จัดทำแผนสำรองฉุกเฉินให้ธุรกิจเดินหน้าต่อได้ไม่สะดุด',
              'กำหนดจุดกู้คืนระบบและทรัพยากรสำรองที่จำเป็น',
            ],
          },
          {
            title: 'แผนซ้อมรับมือภาวะวิกฤต (Crisis Management)',
            points: [
              'ออกแบบสถานการณ์จำลองและแผนฝึกซ้อมรับมือวิกฤต (Tabletop Drill)',
              'ทดสอบความพร้อมของทีมงานและช่องทางสื่อสารฉุกเฉิน',
              'สรุปผลการซ้อมเพื่อปรับปรุงแผนให้สมบูรณ์ยิ่งขึ้น',
            ],
          },
          {
            title: 'คู่มือบริหารความเสี่ยงสำหรับผู้บริหาร',
            points: [
              'จัดทำคู่มือบริหารความเสี่ยงและภาวะวิกฤตสำหรับผู้บริหาร',
              'กำหนดโครงสร้างทีมบริหารวิกฤต (CMT) และอำนาจการตัดสินใจ',
              'แนวทางการสื่อสารกับลูกค้า คู่ค้า และหน่วยงานภาครัฐในภาวะวิกฤต',
            ],
          },
        ],
        idealFor: 'ผู้บริหารองค์กร ธุรกิจบริการ โรงงาน และบริษัทที่คู่ค้ากำหนดให้มีแผน BCP',
      },
    } satisfies Record<ServiceKey, ServiceItem>,
  },
  modes: {
    eyebrow: 'รูปแบบและพื้นที่ให้บริการ',
    title: 'ให้บริการทั่วประเทศ ทั้งออนไลน์และเข้าพบหน้างาน',
    online: {
      title: 'บริการออนไลน์ทั่วประเทศ',
      label: 'Online Consulting',
      text: 'ให้บริการผ่าน Zoom / Teams / LINE Official ในอัตรามาตรฐานเดียวทั่วประเทศ',
      points: ['Zoom · Microsoft Teams · LINE Official', 'อัตราค่าบริการเดียวทั่วประเทศ', 'นัดหมายได้รวดเร็ว'],
    },
    onsite: {
      title: 'บริการเข้าพบหน้างาน',
      label: 'Onsite Service',
      text: 'ที่ปรึกษาเข้าสำรวจหน้างาน วางระบบ และฝึกอบรมบุคลากรถึงสถานประกอบการทั่วประเทศ',
      points: ['สำรวจหน้างานและวางระบบจริง', 'ฝึกอบรมพนักงาน ณ สถานประกอบการ', 'อัตราค่าบริการประเมินตามโซนพื้นที่และระยะทางอย่างโปร่งใส'],
    },
  },
  process: {
    eyebrow: 'ขั้นตอนการทำงาน',
    title: 'กระบวนการทำงานที่ชัดเจน ตรวจสอบได้ทุกขั้นตอน',
    steps: [
      {
        title: 'รับฟังและวิเคราะห์ปัญหา',
        label: 'Discovery',
        text: 'พูดคุยเพื่อทำความเข้าใจบริบท ปัญหา และเป้าหมายขององค์กร พร้อมประเมินช่องว่างของระบบเดิม (Gap Analysis)',
      },
      {
        title: 'เสนอแผนงานและใบเสนอราคา',
        label: 'Proposal',
        text: 'นำเสนอขอบเขตงาน สิ่งที่จะส่งมอบ ระยะเวลา และค่าบริการอย่างโปร่งใส ก่อนเริ่มงานทุกครั้ง',
      },
      {
        title: 'ลงมือวางระบบและปฏิบัติงาน',
        label: 'Execution',
        text: 'ที่ปรึกษาลงมือวางระบบ จัดทำเอกสาร และฝึกอบรมพนักงานให้เข้าใจและใช้งานได้จริงในการทำงานประจำวัน',
      },
      {
        title: 'ติดตามผลและส่งมอบงาน',
        label: 'Follow-up & Handover',
        text: 'ประเมินผล ปรับปรุงจุดที่ยังไม่สมบูรณ์ และส่งมอบระบบให้องค์กรดูแลต่อได้อย่างมั่นใจ',
      },
    ],
  },
  faq: {
    eyebrow: 'คำถามที่พบบ่อย',
    title: 'คำถามที่ผู้บริหารถามบ่อย',
    subtitle: 'ยังมีข้อสงสัยเพิ่มเติม? ติดต่อเราได้ทาง LINE หรือฟอร์มด้านล่าง',
    items: [
      {
        q: 'องค์กรที่ไม่เคยวางระบบ HR หรือ ISO มาก่อน สามารถเริ่มต้นได้อย่างไร?',
        a: 'เริ่มจากการประเมินหน้างานเบื้องต้น (Gap Analysis) และจัดทำแผนงานทีละขั้นตอนให้เหมาะสมกับขนาดองค์กร',
      },
      {
        q: 'ให้บริการต่างจังหวัดทั่วประเทศอย่างไร และคิดค่าใช้จ่าย Onsite แบบไหน?',
        a: 'ให้บริการ Online ทั่วประเทศในอัตรามาตรฐานเดียว และบริการ Onsite เข้าพบหน้างานทั่วประเทศโดยประเมินค่าเดินทางตามโซนพื้นที่อย่างโปร่งใส',
      },
      {
        q: 'สามารถเลือกใช้บริการเฉพาะบางหัวข้อ (เช่น ทำเฉพาะแผน BCP หรือทำเฉพาะ Visa/Work Permit) ได้หรือไม่?',
        a: 'ได้ สามารถเลือกจ้างแบบรายครั้ง รายโครงการ หรือเหมาดูแลต่อเนื่องรายเดือนตามความต้องการจริง',
      },
      {
        q: 'หลังจากวางระบบเสร็จแล้ว มีการติดตามผลหรืออบรมพนักงานให้ใช้งานจริงหรือไม่?',
        a: 'มี ที่ปรึกษาจัดอบรมสร้างความเข้าใจให้พนักงานและติดตามผลหลังส่งมอบงาน เพื่อให้ระบบใช้งานได้จริงอย่างยั่งยืน',
      },
    ],
  },
  contact: {
    eyebrow: 'ติดต่อเรา',
    title: 'นัดหมายขอรับคำปรึกษา',
    subtitle: 'กรอกข้อมูลเบื้องต้น ที่ปรึกษาจะติดต่อกลับภายใน 1 วันทำการ',
    office: 'ที่อยู่สำนักงาน',
    address: '1134/355 แขวงอ่อนนุช เขตสวนหลวง กรุงเทพฯ 10250',
    openMap: 'เปิดใน Google Maps',
    hoursLabel: 'เวลาทำการ',
    hours: 'วันจันทร์ - วันศุกร์ เวลา 08:30 - 16:30 น.',
    website: 'เว็บไซต์',
    phone: 'โทร / WhatsApp',
    line: 'LINE Official Account',
    addLine: 'เพิ่มเพื่อนทาง LINE',
    email: 'อีเมล',
    facebook: 'Facebook',
    form: {
      name: 'ชื่อ-นามสกุล',
      company: 'ชื่อบริษัท',
      contact: 'เบอร์โทรศัพท์ / อีเมล',
      mode: 'รูปแบบบริการที่ต้องการ',
      online: 'Online ออนไลน์',
      onsite: 'Onsite เข้าพบหน้างาน',
      province: 'จังหวัดที่ตั้งสถานประกอบการ',
      provinceHint: 'ใช้สำหรับประเมินค่าบริการตามโซนพื้นที่',
      provincePlaceholder: 'เช่น กรุงเทพฯ, ชลบุรี, เชียงใหม่',
      interests: 'บริการที่สนใจ',
      details: 'รายละเอียดเพิ่มเติม',
      detailsPlaceholder: 'เล่าปัญหาหรือเป้าหมายที่ต้องการให้ที่ปรึกษาช่วยดูแล',
      consentPre: 'ข้าพเจ้ายินยอมให้ PROSPERA HR เก็บและใช้ข้อมูลเพื่อการติดต่อกลับ ตาม',
      consentLink: 'นโยบายความเป็นส่วนตัว (PDPA)',
      submit: 'ส่งข้อมูลนัดหมายปรึกษา',
      required: 'จำเป็น',
      errors: {
        name: 'กรุณากรอกชื่อ-นามสกุล',
        contact: 'กรุณากรอกเบอร์โทรศัพท์หรืออีเมลที่ถูกต้อง',
        interests: 'กรุณาเลือกบริการที่สนใจอย่างน้อย 1 รายการ',
        consent: 'กรุณายินยอมนโยบายความเป็นส่วนตัวก่อนส่งข้อมูล',
      },
      sending: 'กำลังส่งข้อมูล...',
      successTitle: 'ส่งข้อมูลเรียบร้อยแล้ว ที่ปรึกษาจะติดต่อกลับโดยเร็วที่สุด',
      successText: 'หากต้องการติดต่อด่วน สามารถพูดคุยกับที่ปรึกษาผ่าน LINE หรือโทรศัพท์ได้ทันที',
      dismiss: 'ปิดข้อความ',
      errorText: 'ส่งข้อมูลไม่สำเร็จ กรุณาลองใหม่อีกครั้ง หรือติดต่อเราโดยตรงทาง LINE / โทรศัพท์',
      again: 'กรอกข้อมูลใหม่',
    },
  },
  footer: {
    about:
      'ที่ปรึกษาอิสระด้านการบริหารทรัพยากรบุคคล งานบริหารทั่วไป ระบบมาตรฐานสากล (ISO) และการบริหารความเสี่ยง ให้บริการทั่วประเทศไทย',
    quickLinks: 'ลิงก์ด่วน',
    contact: 'ติดต่อ',
    hours: 'จันทร์ - ศุกร์ 08:30 - 16:30 น.',
    privacy: 'นโยบายความเป็นส่วนตัว (PDPA)',
    copyright:
      '© 2027 PROSPERA HR by Porntanapat Saengkaew (Independent Consultant — prosperahrth.com). All Rights Reserved.',
  },
  privacy: {
    title: 'นโยบายความเป็นส่วนตัว (PDPA)',
    updated: 'ปรับปรุงล่าสุด: 1 มกราคม 2027',
    close: 'ปิด',
    controllerLabel: 'ผู้ควบคุมข้อมูลส่วนบุคคล',
    controller:
      'นางสาว ภรธนพัชร์ แสงแก้ว (Ms. Porntanapat Saengkaew) ที่ปรึกษาอิสระ ผู้ดำเนินงานภายใต้ชื่อ PROSPERA HR ในฐานะบุคคลธรรมดา เป็นผู้ควบคุมข้อมูลส่วนบุคคลของท่านตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562',
    sections: [
      {
        heading: '1. ข้อมูลที่ที่ปรึกษาเก็บรวบรวม',
        body: 'ชื่อ-นามสกุล ชื่อบริษัท เบอร์โทรศัพท์ อีเมล จังหวัดที่ตั้งสถานประกอบการ และรายละเอียดที่ท่านให้ไว้ผ่านแบบฟอร์มหรือช่องทางติดต่อของเรา',
      },
      {
        heading: '2. วัตถุประสงค์การใช้ข้อมูล',
        body: 'เพื่อติดต่อกลับ นัดหมายให้คำปรึกษา จัดทำใบเสนอราคา และให้บริการตามที่ท่านร้องขอเท่านั้น เราจะไม่จำหน่ายหรือเปิดเผยข้อมูลแก่บุคคลภายนอกโดยไม่ได้รับความยินยอม',
      },
      {
        heading: '3. ระยะเวลาการเก็บรักษา',
        body: 'เก็บรักษาข้อมูลเท่าที่จำเป็นตามวัตถุประสงค์ หรือตามที่กฎหมายกำหนด และจะลบหรือทำลายเมื่อหมดความจำเป็น',
      },
      {
        heading: '4. สิทธิของเจ้าของข้อมูล',
        body: 'ท่านมีสิทธิขอเข้าถึง แก้ไข ลบ ระงับการใช้ หรือถอนความยินยอมได้ตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562',
      },
      {
        heading: '5. ช่องทางติดต่อ',
        body: 'หากมีข้อสงสัยหรือต้องการใช้สิทธิ กรุณาติดต่อ นางสาว ภรธนพัชร์ แสงแก้ว ที่ prosperahr.th@gmail.com',
      },
    ],
  },
  packages: {
    eyebrow: 'แพ็กเกจบริการและโซลูชันแบบบูรณาการ',
    title: 'เลือกขอบเขตงานที่เหมาะกับองค์กรของท่าน',
    subtitle:
      'ทุกแพ็กเกจประเมินขอบเขตงานและใบเสนอราคาตามขนาดและความต้องการจริงขององค์กร โดยไม่มีค่าใช้จ่ายในการประเมินเบื้องต้น',
    cta: 'ขอใบเสนอราคาแพ็กเกจนี้',
    featuredBadge: 'ครอบคลุมสูงสุด',
    tiers: [
      {
        id: 'single',
        level: 'Tier 1',
        name: 'แพ็กเกจที่ปรึกษาเฉพาะด้าน',
        nameAlt: 'Modular Single-Pillar Advisory',
        text: 'เลือกบริการเพียง 1 ด้าน หรือเฉพาะหัวข้อที่ต้องการ ได้แก่ การบริหารทรัพยากรบุคคลและกฎหมายแรงงาน งานบริหารทั่วไปและความปลอดภัย ระบบมาตรฐานสากลและการพัฒนาองค์กร หรือการบริหารความเสี่ยงและ BCP',
        points: ['ที่ปรึกษารายครั้ง (On-Demand Advisory)', 'วางระบบรายโครงการ (Project-Based Setup)', 'ดูแลต่อเนื่องรายเดือน (Monthly Retainer)'],
      },
      {
        id: 'dual',
        level: 'Tier 2',
        name: 'แพ็กเกจบูรณาการควบคู่ 2 ด้าน',
        nameAlt: 'Dual-Pillar Synergy Integration',
        text: 'ผสาน 2 เสาหลักที่ส่งเสริมกัน เพื่อการปฏิบัติตามกฎระเบียบข้ามหน่วยงานอย่างไร้รอยต่อ และบริหารงบประมาณได้อย่างมีประสิทธิภาพ',
        points: [
          'ทรัพยากรบุคคล + งานบริหารทั่วไปและความปลอดภัย',
          'มาตรฐาน ISO + การบริหารความเสี่ยงและ BCP',
          'เอกสารและระบบที่เชื่อมโยงเป็นหนึ่งเดียว',
        ],
      },
      {
        id: 'suite',
        level: 'Tier 3',
        name: 'แพ็กเกจบูรณาการครบทั้ง 4 เสาหลัก',
        nameAlt: '4-Pillar Executive Suite',
        text: 'ดูแลครบวงจรทั้ง 4 เสาหลักตั้งแต่ต้นจนจบ องค์กรที่ใช้บริการ 3 เสาหลัก รับเสาหลักที่ 4 (Gap Analysis และการวางกรอบ Enterprise Risk / BCP) เป็นสิทธิพิเศษสำหรับผู้บริหาร',
        points: [
          'ครอบคลุม HR, GA & Safety, ISO และ Risk & BCP',
          'สิทธิพิเศษ: เสาหลักที่ 4 เมื่อใช้บริการ 3 เสาหลัก',
          'เอกสารเป็นมาตรฐานเดียวกัน คุ้มค่างบประมาณสูงสุด',
        ],
      },
    ],
  },
}

export type Dictionary = typeof th

const en: Dictionary = {
  nav: {
    home: 'Home',
    services: 'Services',
    modes: 'Service Modes',
    process: 'Process',
    packages: 'Packages',
    contact: 'Contact',
    cta: 'Free Consultation',
    menu: 'Open menu',
    close: 'Close menu',
    langLabel: 'Switch language',
  },
  tagline: 'People • Process • Growth',
  hero: {
    eyebrow: 'Independent Executive Advisory · Nationwide in Thailand',
    title:
      'Elevate Your Organization to International Standards — Independent HR, GA, ISO & Risk Management Advisory',
    subtitle:
      'Independent executive advisory for organizations across Thailand. The consultant personally analyzes and builds back-office systems that are robust, legally compliant, and ready for any crisis.',
    primary: 'Get an Initial Consultation',
    secondary: 'View All Services',
    imageAlt: 'A PROSPERA HR consultant presenting an organization chart to business executives',
    badgeTitle: 'Continuous Growth.',
    badgeText: 'Endless Possibilities.',
  },
  trust: {
    eyebrow: 'Why PROSPERA HR',
    title: 'Expertise organizations rely on',
    items: [
      {
        title: '20+ Years of Experience',
        text: 'Deep expertise in managing back-office systems and end-to-end office operations.',
      },
      {
        title: 'Comprehensive Corporate Coverage',
        text: 'Complete care from Human Resources (HR) and General Affairs (GA) to ISO quality systems and Risk & BCP management.',
      },
      {
        title: 'Practical & Legally Compliant',
        text: 'Reduce the load on management and raise organizational standards sustainably.',
      },
    ],
    leadLabel: 'Independent Consultant',
    leadName: 'Ms. Porntanapat Saengkaew',
    leadNameAlt: 'นางสาว ภรธนพัชร์ แสงแก้ว',
    leadRole: 'Independent HR, General Affairs, ISO Standards & Risk Management Consultant',
    leadBio:
      '20+ years of corporate leadership experience delivering direct, hands-on, agile, and legally compliant solutions tailored for organizations nationwide.',
    leadPhotoAlt: 'Portrait of Ms. Porntanapat Saengkaew, independent consultant, wearing a black suit, pink collared shirt, and glasses',
    leadQuote:
      'A good system is one your people actually use every day — not a document that sits on a shelf.',
  },
  services: {
    eyebrow: 'Our Services',
    title: 'Four core services covering your entire organization',
    subtitle: 'Engage the consultant for a single area, or for end-to-end back-office support.',
    viewDetails: 'View Scope & Deliverables',
    detail: {
      pillar: 'Pillar',
      painPoints: 'Common Pain Points',
      deliverables: 'Key Deliverables',
      idealFor: 'Ideal For',
      cta: 'Inquire About This Service',
      close: 'Close dialog',
    },
    items: {
      hr: {
        title: 'Human Resources & Labor Law Advisory',
        subtitle: 'Payroll, Labor Law & Expat Services',
        text: 'Organization structure, job descriptions, work regulations, labor law, payroll, tax, social security (SSO), plus Visa, Work Permit and 90-day reporting for foreign employees.',
        pains: 'Unclear org structure, labor law compliance risks, and complex payroll and expat visa paperwork.',
        deliverables: [
          {
            title: 'Organization Chart (Org Chart)',
            points: [
              'Workload and manpower analysis',
              'Agile organization chart and reporting line design',
              'Clear departmental role definitions',
            ],
          },
          {
            title: 'Job Descriptions (JD)',
            points: [
              'Comprehensive Job Descriptions (JD) for every role',
              'Clear competency and qualification requirements',
              'Role-specific KPI alignment',
            ],
          },
          {
            title: 'Legally compliant work regulations and employment contracts',
            points: [
              'Drafting/reviewing employment contracts compliant with Thai Labor Law',
              'Statutory Work Rules and disciplinary policies',
              'Employee PDPA consent documentation',
            ],
          },
          {
            title: 'Payroll, tax & social security system (Payroll/SSO)',
            points: [
              'Monthly salary, overtime (OT), and benefits calculation',
              'Withholding tax (PND.1) and Social Security (SSO) filings',
              'Confidential payslips and executive payroll reports',
            ],
          },
          {
            title: 'End-to-end Visa, Work Permit & 90-day reporting documentation',
            points: [
              'Non-B Visa and Work Permit applications/renewals (BOI & non-BOI)',
              'Employer change and permit cancellation filings',
              '90-day reporting and TM.30 notification services',
            ],
          },
        ],
        idealFor: 'Growing SMEs, organizations with foreign employees, and businesses looking to reduce labor-related risk.',
      },
      ga: {
        title: 'General Affairs & Workplace Safety',
        subtitle: 'Preventive Maintenance (PM Plan) & Occupational Safety',
        text: 'Preventive maintenance planning for machinery and buildings (PM Plan), and occupational safety, health and work environment systems (Workplace Safety).',
        pains: 'Unexpected equipment breakdowns and a lack of legally compliant workplace safety systems.',
        deliverables: [
          {
            title: 'Monthly / annual Preventive Maintenance Plan (PM Plan)',
            points: [
              'Asset, machinery, and building system inventory',
              'Monthly and annual preventive maintenance schedules',
              'Inspection standards to prevent costly downtime',
            ],
          },
          {
            title: 'Equipment inspection register',
            points: [
              'Master asset and equipment history registers',
              'Standardized maintenance and inspection checklists',
              'Lifecycle tracking and spare parts monitoring',
            ],
          },
          {
            title: 'Occupational safety, health & work environment manual (Workplace Safety)',
            points: [
              'Legally compliant workplace safety & health manuals',
              'Workplace hazard and risk assessments',
              'Personal Protective Equipment (PPE) standards',
            ],
          },
          {
            title: 'Employee safety training',
            points: [
              'Statutory safety orientation and staff training programs',
              'Annual fire evacuation and emergency response drills',
              'Safety culture building for zero workplace accidents',
            ],
          },
        ],
        idealFor: 'Industrial factories, warehouses, hotels, resorts, and office buildings.',
      },
      iso: {
        title: 'ISO Standards & Organization Development',
        subtitle: 'ISO, 5S, Kaizen & Green Office Systems',
        text: 'Consulting on international ISO standards, the 5S System, Green Office certification, and Waste Management.',
        pains: 'Inefficient workflows, high operational waste, or preparing for international ISO certification.',
        deliverables: [
          {
            title: 'ISO system implementation & certification readiness (e.g. ISO 9001, ISO 14001, ISO 45001)',
            points: [
              'Initial Gap Analysis and system roadmap',
              'Documentation setup (QM, QP, WI, Forms)',
              'Internal Auditor training and certification audit readiness',
            ],
          },
          {
            title: '5S System',
            points: [
              '5S committee setup and zone ownership',
              'Visual workplace standardization',
              '5S Audit scorecards and Kaizen waste-reduction activities',
            ],
          },
          {
            title: 'Green Office program',
            points: [
              'Energy, water, and office resource conservation tracking',
              'Green procurement policies and guidelines',
              'Documentation and audit readiness for Green Office certification',
            ],
          },
          {
            title: 'Sustainable Waste Management system',
            points: [
              'Source-segregation workflows by waste category',
              'Compliant and safe waste storage area setup',
              'Licensed disposal vendor coordination and waste tracking reports',
            ],
          },
        ],
        idealFor: 'Organizations aiming to boost productivity, cut costs, and build a sustainable corporate image.',
      },
      risk: {
        title: 'Enterprise Risk & Business Continuity (BCP)',
        subtitle: 'Risk Assessment, BCP & Crisis Management',
        text: 'Enterprise risk assessment and management to ISO standards (ISO Risk Management), Business Continuity Planning (BCP Plan), and Crisis Management planning.',
        pains: 'No emergency preparedness, disaster recovery, or business continuity plan to prevent operations from stopping.',
        deliverables: [
          {
            title: 'Enterprise risk assessment report to ISO standards (ISO Risk Management / ISO 22301)',
            points: [
              'Comprehensive risk identification per ISO 31000 / 22301',
              'Risk Register creation and severity scoring',
              'Systematic risk mitigation and control plans',
            ],
          },
          {
            title: 'Business Continuity Plan (BCP Plan)',
            points: [
              'Business Impact Analysis (BIA) and critical process mapping',
              'Actionable continuity plans to prevent business interruption',
              'Recovery time objectives (RTO) and backup resource planning',
            ],
          },
          {
            title: 'Crisis Management drill plan',
            points: [
              'Custom crisis scenario design and Tabletop Drill planning',
              'Testing team readiness and emergency communication channels',
              'Post-drill evaluation and plan refinement',
            ],
          },
          {
            title: 'Executive risk management handbook',
            points: [
              'Executive playbook for risk and crisis governance',
              'Crisis Management Team (CMT) roles and decision authority',
              'Stakeholder and media communication protocols during crises',
            ],
          },
        ],
        idealFor: 'Executives, service businesses, factories, and companies whose partners require a BCP.',
      },
    },
  },
  modes: {
    eyebrow: 'Service Modes & Coverage',
    title: 'Nationwide service — online or onsite',
    online: {
      title: 'Nationwide Online Consulting',
      label: 'Online Consulting',
      text: 'Delivered via Zoom / Teams / LINE Official at one standard rate across the country.',
      points: ['Zoom · Microsoft Teams · LINE Official', 'One standard nationwide rate', 'Fast scheduling'],
    },
    onsite: {
      title: 'Onsite Service',
      label: 'Onsite Service',
      text: 'The consultant visits your site to assess, implement systems, and train your staff anywhere in Thailand.',
      points: ['On-the-ground assessment & implementation', 'Staff training at your premises', 'Transparent pricing based on zone and distance'],
    },
  },
  process: {
    eyebrow: 'Working Process',
    title: 'A clear process, accountable at every step',
    steps: [
      {
        title: 'Discovery',
        label: 'Listen & Analyze',
        text: 'We learn your context, challenges, and goals, then run a Gap Analysis of your current systems.',
      },
      {
        title: 'Proposal',
        label: 'Plan & Quotation',
        text: 'A transparent scope, list of deliverables, timeline, and fee — agreed before any work begins.',
      },
      {
        title: 'Execution',
        label: 'Implement',
        text: 'The consultant builds the systems, prepares documentation, and trains your staff to use them in daily work.',
      },
      {
        title: 'Follow-up & Handover',
        label: 'Sustain',
        text: 'We review results, refine any gaps, and hand over systems your team can confidently own.',
      },
    ],
  },
  faq: {
    eyebrow: 'Executive FAQ',
    title: 'Questions executives ask most',
    subtitle: 'Still have questions? Reach us on LINE or through the form below.',
    items: [
      {
        q: 'How can an organization with no prior HR or ISO system get started?',
        a: "We start with an initial Gap Analysis and create a step-by-step roadmap tailored to your organization's size.",
      },
      {
        q: 'How do nationwide services work and how is Onsite pricing calculated?',
        a: 'Online consulting is offered at a single standard rate nationwide, while Onsite visits anywhere in Thailand feature transparent zone-based pricing.',
      },
      {
        q: 'Can we hire you for a specific service only, such as a BCP Plan or Visa/Work Permit?',
        a: 'Yes. You can choose on-demand, project-based, or monthly retainer engagements based on your exact needs.',
      },
      {
        q: 'Do you provide staff training and post-implementation follow-up?',
        a: 'Yes. The consultant conducts staff training and post-handover reviews to ensure smooth, sustainable adoption.',
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Book a consultation',
    subtitle: 'Share a few details and the consultant will get back to you within 1 business day.',
    office: 'Office Address',
    address: '1134/355 On Nut, Suan Luang, Bangkok 10250',
    openMap: 'Open in Google Maps',
    hoursLabel: 'Business Hours',
    hours: 'Mon - Fri 08:30 - 16:30',
    website: 'Website',
    phone: 'Tel / WhatsApp',
    line: 'LINE Official Account',
    addLine: 'Add us on LINE',
    email: 'Email',
    facebook: 'Facebook',
    form: {
      name: 'Full name',
      company: 'Company name',
      contact: 'Phone / Email',
      mode: 'Preferred service mode',
      online: 'Online',
      onsite: 'Onsite visit',
      province: 'Province of your business',
      provinceHint: 'Used to estimate zone-based pricing',
      provincePlaceholder: 'e.g. Bangkok, Chonburi, Chiang Mai',
      interests: 'Services of interest',
      details: 'Additional details',
      detailsPlaceholder: 'Tell us about the challenge or goal you need help with',
      consentPre: 'I consent to PROSPERA HR collecting and using my data to contact me, per the',
      consentLink: 'Privacy Policy (PDPA)',
      submit: 'Submit Consultation Request',
      required: 'required',
      errors: {
        name: 'Please enter your full name',
        contact: 'Please enter a valid phone number or email',
        interests: 'Please select at least one service',
        consent: 'Please accept the Privacy Policy to continue',
      },
      sending: 'Sending...',
      successTitle: 'Your consultation request has been sent! Our consultant will contact you shortly.',
      successText: 'Need a faster response? Reach the consultant right away via LINE or phone.',
      dismiss: 'Dismiss message',
      errorText: "We couldn't send your request. Please try again, or contact us directly via LINE or phone.",
      again: 'Start a new request',
    },
  },
  footer: {
    about:
      'Independent HR, General Affairs, ISO standards and risk management advisory serving organizations across Thailand.',
    quickLinks: 'Quick Links',
    contact: 'Contact',
    hours: 'Mon - Fri 08:30 - 16:30',
    privacy: 'Privacy Policy (PDPA)',
    copyright:
      '© 2027 PROSPERA HR by Porntanapat Saengkaew (Independent Consultant — prosperahrth.com). All Rights Reserved.',
  },
  privacy: {
    title: 'Privacy Policy (PDPA)',
    updated: 'Last updated: January 1, 2027',
    close: 'Close',
    controllerLabel: 'Data Controller',
    controller:
      "Ms. Porntanapat Saengkaew (นางสาว ภรธนพัชร์ แสงแก้ว), an independent consultant operating as PROSPERA HR, is the individual data controller of your personal data under Thailand's Personal Data Protection Act B.E. 2562 (2019).",
    sections: [
      {
        heading: '1. Data we collect',
        body: 'Your name, company name, phone number, email, business province, and any details you provide through our form or contact channels.',
      },
      {
        heading: '2. How we use it',
        body: 'Solely to contact you, schedule consultations, prepare quotations, and deliver the services you request. We never sell or disclose your data to third parties without consent.',
      },
      {
        heading: '3. Retention',
        body: 'Data is kept only as long as necessary for these purposes or as required by law, then deleted or destroyed.',
      },
      {
        heading: '4. Your rights',
        body: "You may request access, correction, deletion, restriction, or withdrawal of consent under Thailand's Personal Data Protection Act B.E. 2562 (2019).",
      },
      {
        heading: '5. Contact',
        body: 'For questions or to exercise your rights, contact Ms. Porntanapat Saengkaew at prosperahr.th@gmail.com',
      },
    ],
  },
  packages: {
    eyebrow: 'Service Packages & Bundled Solutions',
    title: 'Choose the engagement scope that fits your organization',
    subtitle:
      'Every package is scoped and quoted to your organization’s size and actual needs, with no charge for the initial assessment.',
    cta: 'Request Package Quote',
    featuredBadge: 'Most Comprehensive',
    tiers: [
      {
        id: 'single',
        level: 'Tier 1',
        name: 'Modular Single-Pillar Advisory',
        nameAlt: 'แพ็กเกจที่ปรึกษาเฉพาะด้าน',
        text: 'Choose any single pillar or specific service — Human Resources & Labor Law, General Affairs & Safety, ISO Standards & Organization Development, or Enterprise Risk & BCP.',
        points: ['On-Demand Advisory', 'Project-Based Setup', 'Monthly Retainer'],
      },
      {
        id: 'dual',
        level: 'Tier 2',
        name: 'Dual-Pillar Synergy Integration',
        nameAlt: 'แพ็กเกจบูรณาการควบคู่ 2 ด้าน',
        text: 'Combine any 2 complementary pillars for seamless cross-departmental compliance and budget efficiency.',
        points: [
          'Human Resources + General Affairs & Safety',
          'ISO Standards + Enterprise Risk & BCP',
          'Unified, interlinked documentation',
        ],
      },
      {
        id: 'suite',
        level: 'Tier 3',
        name: '4-Pillar Executive Suite',
        nameAlt: 'แพ็กเกจบูรณาการครบทั้ง 4 เสาหลัก',
        text: 'Full end-to-end coverage across all 4 pillars. Organizations engaging 3 pillars receive the 4th pillar (Gap Analysis & Enterprise Risk / BCP framework setup) included as an executive privilege.',
        points: [
          'Covers HR, GA & Safety, ISO, and Risk & BCP',
          'Executive privilege: 4th pillar included with 3',
          'Unified documentation, maximum budget value',
        ],
      },
    ],
  },
}

export const dictionaries: Record<Lang, Dictionary> = { th, en }
