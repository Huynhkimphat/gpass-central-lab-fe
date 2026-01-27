const keywordsObject = {
  th: {
    whatIsGpass: 'G-PASS คืออะไร',
    gpassSystem: 'ระบบ G-PASS',
    digitalGap: 'Digital GAP',
    gapCertificationOnline: 'ระบบรับรอง GAP ออนไลน์',
    gapStandardCheck: 'ตรวจสอบมาตรฐาน GAP',
    thaiFruitQualityUpgrade: 'ยกระดับคุณภาพผลไม้ไทย',
    agriculturalStandardCertification: 'การรับรองมาตรฐานเกษตร',
    digitalAgricultureSystem: 'ระบบเกษตรดิจิทัล',
    gapToolForFarmers: 'เครื่องมือ GAP สำหรับเกษตรกร',
    productQualityCheckSystem: 'ระบบตรวจสอบคุณภาพผลผลิต',
    agriculturalMarketExpansion: 'การขยายตลาดสินค้าเกษตร',
    agriculturalProductCredibility: 'เพิ่มความน่าเชื่อถือสินค้าเกษตร',
    reduceGapInspectionFailure: 'ลดปัญหาตรวจตก GAP',
    reduceGapPaperwork: 'ลดเอกสารกระดาษ GAP',
    aiFarmRecordSystem: 'บันทึกข้อมูลฟาร์มด้วย AI',
    easyToUseGapSystem: 'ระบบ GAP ใช้งานง่าย',
  },
  en: {
    whatIsGpass: 'What is G-PASS',
    gpassSystem: 'G-PASS system',
    digitalGap: 'Digital GAP Thailand',
    gapCertificationOnline: 'GAP certification online',
    gapStandardCheck: 'farm certification system',
    thaiFruitQualityUpgrade: 'digital agriculture platform',
    agriculturalStandardCertification: 'GAP compliance tool',
    digitalAgricultureSystem: 'AI farm record system',
    gapToolForFarmers: 'Thai fruit quality standard',
    productQualityCheckSystem: 'trusted farm certification',
    agriculturalMarketExpansion: 'improve agricultural quality',
    agriculturalProductCredibility: 'market access agriculture',
    reduceGapInspectionFailure: 'farm data management system',
    reduceGapPaperwork: 'reduce inspection failure',
    aiFarmRecordSystem: 'agricultural safety standard',
    easyToUseGapSystem: 'Thai agriculture upgrade',
  },
};

export const keywords = Object.values(keywordsObject).flatMap((lang) =>
  Object.values(lang)
);
