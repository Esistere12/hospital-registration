const i18n = {
  zh: {
    hospitalName: "上海市第一人民医院",
    hospitalSub: "Shanghai General Hospital",
    stepPatient: "患者信息",
    stepBody: "部位选择",
    stepDept: "选择科室",
    stepTicket: "挂号凭条",
    selfService: "自助预约挂号",
    patientTitle: "请填写您的信息",
    patientLead: "用于生成本次模拟预约挂号凭条，信息仅保存在当前浏览器页面中。",
    name: "姓名",
    gender: "性别",
    age: "年龄",
    visitDate: "就诊日期",
    cardNo: "就诊卡号",
    namePlaceholder: "请输入您的姓名",
    agePlaceholder: "请输入年龄",
    cardPlaceholder: "请输入就诊卡号",
    selectGender: "请选择性别",
    male: "男",
    female: "女",
    otherGender: "其他",
    nextBody: "下一步：选择部位",
    bodyEyebrow: "人体导诊",
    bodyTitle: "请选择就诊部位",
    backEdit: "返回修改信息",
    selectedRegion: "已选部位",
    chooseRegionTitle: "点击人体信息框开始",
    chooseRegionText: "请从头部、心脏、脾胃、腿部等大类中选择最接近症状的位置。",
    goDept: "查看相关科室",
    departmentTitle: "选择科室",
    backBody: "返回部位选择",
    relatedDept: "相关科室",
    searchPlaceholder: "科室 / 疾病 / 医生",
    ticketEyebrow: "Registration Voucher",
    ticketTitle: "挂号凭条",
    backDept: "重新选择科室",
    restart: "重新登记",
    printTicket: "打印 / 保存凭条",
    required: "请填写此项",
    invalidAge: "请输入 0-120 之间的年龄",
    noResults: "没有找到匹配的门诊",
    ticketWelcome: "欢迎使用上海市第一人民医院一站式服务",
    ticketInstruction: "请您凭此条至 {location} 就诊",
    clinic: "就诊科室",
    regTime: "挂号时间",
    visitNo: "就诊序号",
    visitSlot: "就诊时段",
    patientName: "姓名",
    patientCard: "卡号",
    examFee: "诊察费",
    totalFee: "费用合计",
    cashPay: "现金支付",
    accountPay: "账户支付",
    wechatPay: "微信支付",
    selfPay: "自费",
    validToday: "**门诊挂号当日有效**",
    ticketKeep: "**请凭此条换取打印收据**",
    ticketMachine: "**操作机器编号：AA4538**",
    eInvoice: "扫码查看电子票据；请妥善保管您的电子票据凭证。",
    normal: "普通",
    specialist: "专家",
    northNormal: "北部普通",
    northSpecial: "北部专家",
    southNormal: "南部普通",
    southSpecial: "南部专家"
  },
  en: {
    hospitalName: "Shanghai General Hospital",
    hospitalSub: "Shanghai Jiao Tong University School of Medicine",
    stepPatient: "Patient",
    stepBody: "Body",
    stepDept: "Department",
    stepTicket: "Voucher",
    selfService: "Self Service Appointment Registration",
    patientTitle: "Please Fill In Your Information",
    patientLead: "This demo uses your entries only to generate a simulated registration voucher in the browser.",
    name: "Name",
    gender: "Gender",
    age: "Age",
    visitDate: "Visit Date",
    cardNo: "Medical Card No.",
    namePlaceholder: "Enter your name",
    agePlaceholder: "Enter age",
    cardPlaceholder: "Enter medical card number",
    selectGender: "Select gender",
    male: "Male",
    female: "Female",
    otherGender: "Other",
    nextBody: "Next: Select Body Area",
    bodyEyebrow: "Body Guide",
    bodyTitle: "Select a Body Area",
    backEdit: "Edit Patient Info",
    selectedRegion: "Selected Area",
    chooseRegionTitle: "Tap a body label to start",
    chooseRegionText: "Choose the area closest to your symptoms, such as head, heart, digestive system, or legs.",
    goDept: "View Related Departments",
    departmentTitle: "Select Department",
    backBody: "Back to Body Guide",
    relatedDept: "Related Departments",
    searchPlaceholder: "Department / Disease / Doctor",
    ticketEyebrow: "Registration Voucher",
    ticketTitle: "Registration Voucher",
    backDept: "Choose Again",
    restart: "Restart",
    printTicket: "Print / Save Voucher",
    required: "This field is required",
    invalidAge: "Enter an age between 0 and 120",
    noResults: "No clinic matched your search",
    ticketWelcome: "Welcome to Shanghai General Hospital One-stop Service",
    ticketInstruction: "Please take this voucher to {location}",
    clinic: "Clinic",
    regTime: "Registration Time",
    visitNo: "Queue No.",
    visitSlot: "Visit Time",
    patientName: "Name",
    patientCard: "Card No.",
    examFee: "Consultation Fee",
    totalFee: "Total",
    cashPay: "Cash Paid",
    accountPay: "Account Paid",
    wechatPay: "WeChat Paid",
    selfPay: "Self-pay",
    validToday: "**Valid only on the visit day**",
    ticketKeep: "**Use this voucher to collect a printed receipt**",
    ticketMachine: "**Kiosk No.: AA4538**",
    eInvoice: "Scan the QR code to view the electronic invoice. Please keep it properly.",
    normal: "General",
    specialist: "Specialist",
    northNormal: "North General",
    northSpecial: "North Specialist",
    southNormal: "South General",
    southSpecial: "South Specialist"
  }
};

const bodyRegions = [
  {
    id: "head",
    icon: "◌",
    cn: "头部",
    en: "Head",
    descCn: "头痛、眩晕、神经系统相关不适，可先查看神经内科、神经外科等。",
    descEn: "For headache, dizziness, or neurologic symptoms, start with neurology or neurosurgery.",
    x: 58,
    y: 309,
    w: 230,
    h: 112,
    departments: ["neurology", "neurosurgery", "ophthalmology", "rehabilitation", "painMedicine", "psychiatry"]
  },
  {
    id: "ent",
    icon: "◎",
    cn: "耳鼻喉",
    en: "ENT",
    descCn: "耳、鼻、咽喉、头颈部不适，推荐耳鼻咽喉-头颈外科。",
    descEn: "For ear, nose, throat, and head-neck symptoms, choose ENT and head-neck surgery.",
    x: 928,
    y: 162,
    w: 264,
    h: 109,
    departments: ["ent", "stomatology", "allergy", "plasticSurgery"]
  },
  {
    id: "heart",
    icon: "♥",
    cn: "心脏",
    en: "Heart",
    descCn: "胸闷、胸痛、心律不齐、冠心病等，可选择心内科或心脏及大血管外科。",
    descEn: "For chest discomfort, arrhythmia, coronary disease, or structural heart disease.",
    x: 928,
    y: 358,
    w: 264,
    h: 111,
    departments: ["cardiology", "cardiacSurgery", "thoracicSurgery", "emergencyMedicine", "geriatrics", "rehabilitation"]
  },
  {
    id: "lung",
    icon: "⌁",
    cn: "肺部",
    en: "Lung",
    descCn: "咳嗽、气短、肺部感染、慢阻肺等，可查看呼吸与危重症医学科。",
    descEn: "For cough, shortness of breath, lung infection, or COPD symptoms.",
    x: 929,
    y: 529,
    w: 264,
    h: 111,
    departments: ["respiratory", "thoracicSurgery", "allergy", "infectiousDisease", "emergencyMedicine"]
  },
  {
    id: "digestive",
    icon: "◒",
    cn: "脾胃消化",
    en: "Digestive",
    descCn: "腹痛、胃肠不适、肝胆胰相关问题，可选择消化科、普外科等。",
    descEn: "For stomach, intestine, liver, gallbladder, or pancreas concerns.",
    x: 929,
    y: 711,
    w: 264,
    h: 111,
    departments: ["gastroenterology", "generalSurgery", "hepatobiliarySurgery", "colorectalSurgery", "clinicalNutrition", "oncology", "tcm"]
  },
  {
    id: "kidney",
    icon: "◇",
    cn: "肾泌尿",
    en: "Urinary",
    descCn: "尿频、尿痛、肾脏和泌尿系统问题，可选择肾内科或泌尿外科。",
    descEn: "For kidney and urinary symptoms, choose nephrology or urology.",
    x: 929,
    y: 916,
    w: 264,
    h: 112,
    departments: ["nephrology", "urology", "andrology", "infectiousDisease", "geriatrics"]
  },
  {
    id: "endocrine",
    icon: "△",
    cn: "内分泌",
    en: "Endocrine",
    descCn: "糖尿病、甲状腺、代谢异常等，可选择内分泌科。",
    descEn: "For diabetes, thyroid disease, or metabolic concerns.",
    x: 58,
    y: 133,
    w: 257,
    h: 115,
    departments: ["endocrinology", "thyroidBreastSurgery", "clinicalNutrition", "tcm"]
  },
  {
    id: "skin",
    icon: "▦",
    cn: "皮肤",
    en: "Skin",
    descCn: "皮疹、过敏、皮肤感染、色素痣等，可选择皮肤科。",
    descEn: "For rash, allergy, skin infection, or mole concerns.",
    x: 58,
    y: 506,
    w: 230,
    h: 116,
    departments: ["dermatology", "allergy", "plasticSurgery", "burnWound", "tcm"]
  },
  {
    id: "blood",
    icon: "●",
    cn: "血液免疫",
    en: "Blood",
    descCn: "贫血、出血倾向、淋巴结、免疫相关问题，可查看血液科、风湿免疫科。",
    descEn: "For anemia, bleeding tendency, lymphatic, or immune-related symptoms.",
    x: 58,
    y: 718,
    w: 230,
    h: 110,
    departments: ["hematology", "rheumatology", "oncology", "infectiousDisease", "tcm"]
  },
  {
    id: "leg",
    icon: "╱",
    cn: "骨骼腿部",
    en: "Bone & Leg",
    descCn: "关节、脊柱、运动损伤、腿部疼痛等，可选择骨科相关科室。",
    descEn: "For joints, spine, sports injury, or leg pain.",
    x: 58,
    y: 959,
    w: 230,
    h: 111,
    departments: ["orthopedics", "sportsMedicine", "vascularSurgery", "rehabilitation", "painMedicine", "handSurgery", "plasticSurgery"]
  }
];

const departmentGroups = {
  cardiology: {
    cn: "心内科",
    en: "Cardiology",
    locationCn: "A楼内科诊区 二层",
    locationEn: "2F, Building A Internal Medicine Area",
    ticketLocationCn: "A楼内科诊区（二层）",
    ticketLocationEn: "2F, Building A Internal Medicine Area",
    clinics: [
      ["心内科普通门诊", "Cardiology General Clinic"],
      ["心律失常专病门诊", "Arrhythmia Clinic"],
      ["冠心病及结构性心脏病门诊", "Coronary and Structural Heart Disease Clinic"],
      ["冠心病介入门诊", "Coronary Intervention Clinic"],
      ["起搏器治疗专病门诊", "Pacemaker Therapy Clinic"],
      ["心律失常房颤专病门诊", "Atrial Fibrillation Clinic"],
      ["晕厥专病门诊", "Syncope Clinic"],
      ["高血压与心衰门诊", "Hypertension and Heart Failure Clinic"]
    ]
  },
  cardiacSurgery: {
    cn: "心脏及大血管外科",
    en: "Cardiac and Great Vessel Surgery",
    locationCn: "B楼外科诊区 三层",
    locationEn: "3F, Building B Surgical Area",
    clinics: [
      ["心外科普通门诊", "Cardiac Surgery General Clinic"],
      ["瓣膜病专病门诊", "Valvular Heart Disease Clinic"],
      ["大血管疾病门诊", "Great Vessel Disease Clinic"],
      ["先天性心脏病门诊", "Congenital Heart Disease Clinic"]
    ]
  },
  thoracicSurgery: {
    cn: "胸外科",
    en: "Thoracic Surgery",
    locationCn: "B楼外科诊区 三层",
    locationEn: "3F, Building B Surgical Area",
    clinics: [
      ["胸外科普通门诊", "Thoracic Surgery General Clinic"],
      ["肺结节专病门诊", "Pulmonary Nodule Clinic"],
      ["食管疾病门诊", "Esophageal Disease Clinic"]
    ]
  },
  respiratory: {
    cn: "呼吸与危重症医学科",
    en: "Respiratory and Critical Care Medicine",
    locationCn: "A楼内科诊区 三层",
    locationEn: "3F, Building A Internal Medicine Area",
    clinics: [
      ["呼吸科普通门诊", "Respiratory General Clinic"],
      ["慢阻肺专病门诊", "COPD Clinic"],
      ["哮喘专病门诊", "Asthma Clinic"],
      ["肺部感染门诊", "Pulmonary Infection Clinic"]
    ]
  },
  gastroenterology: {
    cn: "消化科",
    en: "Gastroenterology",
    locationCn: "A楼内科诊区 三层",
    locationEn: "3F, Building A Internal Medicine Area",
    clinics: [
      ["消化科普通门诊", "Gastroenterology General Clinic"],
      ["胃食管反流门诊", "Reflux Disease Clinic"],
      ["炎症性肠病门诊", "Inflammatory Bowel Disease Clinic"],
      ["肝病门诊", "Liver Disease Clinic"]
    ]
  },
  generalSurgery: {
    cn: "普外科",
    en: "General Surgery",
    locationCn: "B楼外科诊区 二层",
    locationEn: "2F, Building B Surgical Area",
    clinics: [
      ["普外科普通门诊", "General Surgery Clinic"],
      ["肝胆胰外科门诊", "Hepatobiliary and Pancreatic Surgery Clinic"],
      ["胃肠外科门诊", "Gastrointestinal Surgery Clinic"],
      ["甲状腺乳腺外科门诊", "Thyroid and Breast Surgery Clinic"]
    ]
  },
  neurology: {
    cn: "神经内科",
    en: "Neurology",
    locationCn: "A楼内科诊区 四层",
    locationEn: "4F, Building A Internal Medicine Area",
    clinics: [
      ["神经内科普通门诊", "Neurology General Clinic"],
      ["头痛眩晕门诊", "Headache and Vertigo Clinic"],
      ["脑血管病门诊", "Cerebrovascular Disease Clinic"],
      ["帕金森病门诊", "Parkinson's Disease Clinic"]
    ]
  },
  neurosurgery: {
    cn: "神经外科",
    en: "Neurosurgery",
    locationCn: "B楼外科诊区 四层",
    locationEn: "4F, Building B Surgical Area",
    clinics: [
      ["神经外科普通门诊", "Neurosurgery General Clinic"],
      ["脑肿瘤门诊", "Brain Tumor Clinic"],
      ["脊髓脊柱神经外科门诊", "Spinal Neurosurgery Clinic"]
    ]
  },
  ophthalmology: {
    cn: "眼科",
    en: "Ophthalmology",
    locationCn: "C楼眼科诊区 二层",
    locationEn: "2F, Building C Ophthalmology Area",
    clinics: [
      ["眼科普通门诊", "Ophthalmology General Clinic"],
      ["白内障门诊", "Cataract Clinic"],
      ["眼底病门诊", "Fundus Disease Clinic"]
    ]
  },
  ent: {
    cn: "耳鼻咽喉-头颈外科",
    en: "ENT, Head and Neck Surgery",
    locationCn: "C楼五官科诊区 三层",
    locationEn: "3F, Building C ENT Area",
    clinics: [
      ["耳鼻喉普通门诊", "ENT General Clinic"],
      ["鼻科专病门诊", "Rhinology Clinic"],
      ["咽喉嗓音门诊", "Throat and Voice Clinic"],
      ["头颈肿瘤门诊", "Head and Neck Tumor Clinic"]
    ]
  },
  stomatology: {
    cn: "口腔科",
    en: "Stomatology",
    locationCn: "C楼口腔诊区 二层",
    locationEn: "2F, Building C Stomatology Area",
    clinics: [
      ["口腔科普通门诊", "Stomatology General Clinic"],
      ["牙体牙髓门诊", "Endodontics Clinic"],
      ["口腔颌面外科门诊", "Oral and Maxillofacial Surgery Clinic"]
    ]
  },
  nephrology: {
    cn: "肾内科",
    en: "Nephrology",
    locationCn: "A楼内科诊区 四层",
    locationEn: "4F, Building A Internal Medicine Area",
    clinics: [
      ["肾内科普通门诊", "Nephrology General Clinic"],
      ["慢性肾病门诊", "Chronic Kidney Disease Clinic"],
      ["血液透析随访门诊", "Hemodialysis Follow-up Clinic"]
    ]
  },
  urology: {
    cn: "泌尿外科",
    en: "Urology",
    locationCn: "B楼外科诊区 二层",
    locationEn: "2F, Building B Surgical Area",
    clinics: [
      ["泌尿外科普通门诊", "Urology General Clinic"],
      ["前列腺疾病门诊", "Prostate Disease Clinic"],
      ["泌尿系结石门诊", "Urinary Stone Clinic"]
    ]
  },
  endocrinology: {
    cn: "内分泌科",
    en: "Endocrinology",
    locationCn: "A楼内科诊区 二层",
    locationEn: "2F, Building A Internal Medicine Area",
    clinics: [
      ["内分泌科普通门诊", "Endocrinology General Clinic"],
      ["糖尿病专病门诊", "Diabetes Clinic"],
      ["甲状腺专病门诊", "Thyroid Clinic"],
      ["骨质疏松门诊", "Osteoporosis Clinic"]
    ]
  },
  dermatology: {
    cn: "皮肤科",
    en: "Dermatology",
    locationCn: "C区四楼 C4 诊区",
    locationEn: "4F, Area C, C4 Clinic Zone",
    clinics: [
      ["皮肤科普通门诊", "Dermatology General Clinic"],
      ["皮肤过敏门诊", "Skin Allergy Clinic"],
      ["痤疮与医学美容门诊", "Acne and Medical Cosmetology Clinic"],
      ["皮肤肿物门诊", "Skin Lesion Clinic"]
    ]
  },
  hematology: {
    cn: "血液科",
    en: "Hematology",
    locationCn: "A楼内科诊区 四层",
    locationEn: "4F, Building A Internal Medicine Area",
    clinics: [
      ["血液科普通门诊", "Hematology General Clinic"],
      ["贫血专病门诊", "Anemia Clinic"],
      ["淋巴瘤门诊", "Lymphoma Clinic"]
    ]
  },
  rheumatology: {
    cn: "风湿免疫科",
    en: "Rheumatology and Immunology",
    locationCn: "A楼内科诊区 四层",
    locationEn: "4F, Building A Internal Medicine Area",
    clinics: [
      ["风湿免疫科普通门诊", "Rheumatology General Clinic"],
      ["类风湿关节炎门诊", "Rheumatoid Arthritis Clinic"],
      ["系统性红斑狼疮门诊", "Lupus Clinic"]
    ]
  },
  orthopedics: {
    cn: "骨科",
    en: "Orthopedics",
    locationCn: "B楼外科诊区 三层",
    locationEn: "3F, Building B Surgical Area",
    clinics: [
      ["骨科普通门诊", "Orthopedics General Clinic"],
      ["关节骨科门诊", "Joint Orthopedics Clinic"],
      ["脊柱骨科门诊", "Spine Orthopedics Clinic"],
      ["创伤骨科门诊", "Trauma Orthopedics Clinic"]
    ]
  },
  sportsMedicine: {
    cn: "骨科运动医学科",
    en: "Sports Medicine",
    locationCn: "B楼外科诊区 三层",
    locationEn: "3F, Building B Surgical Area",
    clinics: [
      ["运动医学普通门诊", "Sports Medicine Clinic"],
      ["膝肩关节损伤门诊", "Knee and Shoulder Injury Clinic"],
      ["康复评估门诊", "Rehabilitation Assessment Clinic"]
    ]
  },
  rehabilitation: {
    cn: "康复医学科",
    en: "Rehabilitation Medicine",
    locationCn: "D楼康复诊区 二层",
    locationEn: "2F, Building D Rehabilitation Area",
    clinics: [
      ["康复医学科普通门诊", "Rehabilitation Medicine Clinic"],
      ["脑卒中康复门诊", "Stroke Rehabilitation Clinic"],
      ["骨关节康复门诊", "Orthopedic Rehabilitation Clinic"],
      ["心肺康复门诊", "Cardiopulmonary Rehabilitation Clinic"],
      ["颈肩腰腿痛康复门诊", "Neck, Shoulder, Back and Leg Pain Rehabilitation Clinic"]
    ]
  },
  painMedicine: {
    cn: "疼痛科",
    en: "Pain Medicine",
    locationCn: "D楼综合诊区 三层",
    locationEn: "3F, Building D General Clinic Area",
    clinics: [
      ["疼痛科普通门诊", "Pain Medicine Clinic"],
      ["颈肩腰腿痛门诊", "Neck, Shoulder, Back and Leg Pain Clinic"],
      ["神经痛专病门诊", "Neuralgia Clinic"],
      ["带状疱疹后神经痛门诊", "Postherpetic Neuralgia Clinic"]
    ]
  },
  psychiatry: {
    cn: "心理医学科",
    en: "Psychological Medicine",
    locationCn: "D楼综合诊区 四层",
    locationEn: "4F, Building D General Clinic Area",
    clinics: [
      ["心理医学科普通门诊", "Psychological Medicine Clinic"],
      ["睡眠障碍门诊", "Sleep Disorder Clinic"],
      ["焦虑抑郁门诊", "Anxiety and Depression Clinic"],
      ["记忆与认知评估门诊", "Memory and Cognitive Assessment Clinic"]
    ]
  },
  allergy: {
    cn: "变态反应科",
    en: "Allergy Medicine",
    locationCn: "A楼内科诊区 三层",
    locationEn: "3F, Building A Internal Medicine Area",
    clinics: [
      ["过敏性鼻炎门诊", "Allergic Rhinitis Clinic"],
      ["哮喘与过敏门诊", "Asthma and Allergy Clinic"],
      ["荨麻疹专病门诊", "Urticaria Clinic"],
      ["食物药物过敏门诊", "Food and Drug Allergy Clinic"]
    ]
  },
  infectiousDisease: {
    cn: "感染科",
    en: "Infectious Disease",
    locationCn: "A楼内科诊区 五层",
    locationEn: "5F, Building A Internal Medicine Area",
    clinics: [
      ["感染科普通门诊", "Infectious Disease Clinic"],
      ["发热门诊随访", "Fever Clinic Follow-up"],
      ["肝炎门诊", "Hepatitis Clinic"],
      ["复杂感染门诊", "Complex Infection Clinic"]
    ]
  },
  emergencyMedicine: {
    cn: "急诊医学科",
    en: "Emergency Medicine",
    locationCn: "急诊楼 一层",
    locationEn: "1F, Emergency Building",
    clinics: [
      ["急诊内科", "Emergency Internal Medicine"],
      ["急诊外科", "Emergency Surgery"],
      ["胸痛中心", "Chest Pain Center"],
      ["卒中中心", "Stroke Center"]
    ]
  },
  geriatrics: {
    cn: "老年医学科",
    en: "Geriatrics",
    locationCn: "A楼内科诊区 五层",
    locationEn: "5F, Building A Internal Medicine Area",
    clinics: [
      ["老年医学科普通门诊", "Geriatrics Clinic"],
      ["老年心脑血管门诊", "Geriatric Cardiovascular and Cerebrovascular Clinic"],
      ["老年慢病管理门诊", "Geriatric Chronic Disease Management Clinic"],
      ["老年综合评估门诊", "Comprehensive Geriatric Assessment Clinic"]
    ]
  },
  hepatobiliarySurgery: {
    cn: "肝胆胰外科",
    en: "Hepatobiliary and Pancreatic Surgery",
    locationCn: "B楼外科诊区 二层",
    locationEn: "2F, Building B Surgical Area",
    clinics: [
      ["肝胆胰外科普通门诊", "Hepatobiliary and Pancreatic Surgery Clinic"],
      ["胆囊结石门诊", "Gallstone Clinic"],
      ["肝脏肿瘤门诊", "Liver Tumor Surgery Clinic"],
      ["胰腺疾病门诊", "Pancreatic Disease Clinic"]
    ]
  },
  colorectalSurgery: {
    cn: "结直肠肛门外科",
    en: "Colorectal and Anal Surgery",
    locationCn: "B楼外科诊区 二层",
    locationEn: "2F, Building B Surgical Area",
    clinics: [
      ["结直肠外科普通门诊", "Colorectal Surgery Clinic"],
      ["肛肠疾病门诊", "Anorectal Disease Clinic"],
      ["便秘专病门诊", "Constipation Clinic"],
      ["结直肠肿瘤门诊", "Colorectal Tumor Clinic"]
    ]
  },
  clinicalNutrition: {
    cn: "临床营养科",
    en: "Clinical Nutrition",
    locationCn: "A楼综合诊区 二层",
    locationEn: "2F, Building A General Clinic Area",
    clinics: [
      ["营养科普通门诊", "Clinical Nutrition Clinic"],
      ["糖尿病营养门诊", "Diabetes Nutrition Clinic"],
      ["肿瘤营养门诊", "Oncology Nutrition Clinic"],
      ["体重管理门诊", "Weight Management Clinic"]
    ]
  },
  oncology: {
    cn: "肿瘤科",
    en: "Oncology",
    locationCn: "A楼内科诊区 五层",
    locationEn: "5F, Building A Internal Medicine Area",
    clinics: [
      ["肿瘤科普通门诊", "Oncology Clinic"],
      ["消化道肿瘤门诊", "Gastrointestinal Tumor Clinic"],
      ["肺部肿瘤门诊", "Lung Tumor Clinic"],
      ["肿瘤综合治疗门诊", "Comprehensive Cancer Treatment Clinic"]
    ]
  },
  tcm: {
    cn: "中医科",
    en: "Traditional Chinese Medicine",
    locationCn: "D楼中医诊区 二层",
    locationEn: "2F, Building D TCM Area",
    clinics: [
      ["中医科普通门诊", "TCM General Clinic"],
      ["中医脾胃病门诊", "TCM Digestive Disease Clinic"],
      ["中医皮肤病门诊", "TCM Dermatology Clinic"],
      ["针灸推拿门诊", "Acupuncture and Tuina Clinic"]
    ]
  },
  thyroidBreastSurgery: {
    cn: "甲状腺乳腺外科",
    en: "Thyroid and Breast Surgery",
    locationCn: "B楼外科诊区 二层",
    locationEn: "2F, Building B Surgical Area",
    clinics: [
      ["甲状腺乳腺外科普通门诊", "Thyroid and Breast Surgery Clinic"],
      ["甲状腺结节门诊", "Thyroid Nodule Clinic"],
      ["乳腺疾病门诊", "Breast Disease Clinic"],
      ["乳腺肿瘤门诊", "Breast Tumor Clinic"]
    ]
  },
  andrology: {
    cn: "男科",
    en: "Andrology",
    locationCn: "B楼泌尿男科诊区 二层",
    locationEn: "2F, Building B Urology and Andrology Area",
    clinics: [
      ["男科普通门诊", "Andrology Clinic"],
      ["前列腺炎门诊", "Prostatitis Clinic"],
      ["男性生殖健康门诊", "Male Reproductive Health Clinic"],
      ["性功能障碍门诊", "Sexual Dysfunction Clinic"]
    ]
  },
  plasticSurgery: {
    cn: "整形外科",
    en: "Plastic Surgery",
    locationCn: "B楼外科诊区 四层",
    locationEn: "4F, Building B Surgical Area",
    clinics: [
      ["整形外科普通门诊", "Plastic Surgery Clinic"],
      ["瘢痕修复门诊", "Scar Revision Clinic"],
      ["体表肿物门诊", "Superficial Mass Clinic"],
      ["医学美容门诊", "Medical Aesthetic Clinic"]
    ]
  },
  burnWound: {
    cn: "烧伤与创面修复科",
    en: "Burn and Wound Repair",
    locationCn: "B楼外科诊区 四层",
    locationEn: "4F, Building B Surgical Area",
    clinics: [
      ["创面修复普通门诊", "Wound Repair Clinic"],
      ["慢性创面门诊", "Chronic Wound Clinic"],
      ["烧伤瘢痕门诊", "Burn Scar Clinic"],
      ["糖尿病足门诊", "Diabetic Foot Clinic"]
    ]
  },
  handSurgery: {
    cn: "手外科",
    en: "Hand Surgery",
    locationCn: "B楼外科诊区 三层",
    locationEn: "3F, Building B Surgical Area",
    clinics: [
      ["手外科普通门诊", "Hand Surgery Clinic"],
      ["腕管综合征门诊", "Carpal Tunnel Syndrome Clinic"],
      ["手部创伤门诊", "Hand Trauma Clinic"],
      ["周围神经损伤门诊", "Peripheral Nerve Injury Clinic"]
    ]
  },
  vascularSurgery: {
    cn: "血管外科",
    en: "Vascular Surgery",
    locationCn: "B楼外科诊区 二层",
    locationEn: "2F, Building B Surgical Area",
    clinics: [
      ["血管外科普通门诊", "Vascular Surgery Clinic"],
      ["下肢静脉曲张门诊", "Varicose Vein Clinic"],
      ["动脉硬化闭塞症门诊", "Peripheral Artery Disease Clinic"]
    ]
  }
};

const state = {
  lang: "zh",
  step: "patient",
  selectedRegionId: "",
  selectedDepartmentId: "",
  selectedClinic: null,
  patient: {
    name: "",
    gender: "",
    age: "",
    visitDate: "",
    cardNo: ""
  },
  ticket: null
};

const views = {
  patient: document.getElementById("patientView"),
  body: document.getElementById("bodyView"),
  department: document.getElementById("departmentView"),
  ticket: document.getElementById("ticketView")
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function t(key) {
  return i18n[state.lang][key] || i18n.zh[key] || key;
}

function localized(item) {
  return state.lang === "zh" ? item.cn : item.en;
}

function applyLanguage() {
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.title = state.lang === "zh" ? "上海市第一人民医院自助预约挂号" : "Shanghai General Hospital Self Service Registration";

  $$("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  $$("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  $(".lang-current").textContent = state.lang === "zh" ? "中文" : "English";

  renderRegionButtons();
  updateSelectedRegionPanel();
  renderDepartments();
  if (state.step === "ticket" && state.ticket) renderTicket();
}

function setStep(step) {
  if (step !== "patient" && !hasPatientInfo()) {
    step = "patient";
  }
  if (step === "department" && !state.selectedRegionId) {
    step = "body";
  }
  if (step === "ticket" && !state.ticket) {
    step = "department";
  }

  state.step = step;
  Object.entries(views).forEach(([key, view]) => {
    view.classList.toggle("is-active", key === step);
  });
  $$(".progress-step").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.stepTarget === step);
  });
  if (step === "body") {
    requestAnimationFrame(centerBodyCanvas);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function centerBodyCanvas() {
  const canvas = document.querySelector(".body-canvas");
  if (!canvas || window.innerWidth > 560) return;
  canvas.scrollLeft = Math.max(0, (canvas.scrollWidth - canvas.clientWidth) * 0.48);
}

function hasPatientInfo() {
  return Boolean(state.patient.name && state.patient.gender && state.patient.age && state.patient.visitDate && state.patient.cardNo);
}

function readPatientForm() {
  state.patient.name = $("#patientName").value.trim();
  state.patient.gender = $("#patientGender").value;
  state.patient.age = $("#patientAge").value.trim();
  state.patient.visitDate = $("#visitDate").value;
  state.patient.cardNo = $("#cardNo").value.trim();
}

function validatePatientForm() {
  readPatientForm();
  const errors = {};
  if (!state.patient.name) errors.name = t("required");
  if (!state.patient.gender) errors.gender = t("required");
  const ageValue = Number(state.patient.age);
  if (!state.patient.age) errors.age = t("required");
  else if (!Number.isFinite(ageValue) || ageValue < 0 || ageValue > 120) errors.age = t("invalidAge");
  if (!state.patient.visitDate) errors.visitDate = t("required");
  if (!state.patient.cardNo) errors.cardNo = t("required");

  $$("[data-error-for]").forEach((el) => {
    el.textContent = errors[el.dataset.errorFor] || "";
  });
  return Object.keys(errors).length === 0;
}

function renderRegionButtons() {
  const container = document.getElementById("regionButtons");
  container.innerHTML = bodyRegions
    .map((region) => {
      const isSelected = region.id === state.selectedRegionId ? " is-selected" : "";
      return `
        <g class="region-hotspot${isSelected}" data-region-id="${region.id}" tabindex="0" role="button" aria-label="${localized(region)}" transform="translate(${region.x} ${region.y})">
          <rect width="${region.w}" height="${region.h}" rx="12"></rect>
        </g>
      `;
    })
    .join("");

  $$(".region-hotspot").forEach((card) => {
    const choose = () => selectRegion(card.dataset.regionId);
    card.addEventListener("click", choose);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        choose();
      }
    });
    });

  renderMobileRegionGrid();
}

function renderMobileRegionGrid() {
  const grid = document.getElementById("mobileRegionGrid");
  if (!grid) return;
  grid.innerHTML = bodyRegions
    .map((region) => {
      const active = region.id === state.selectedRegionId ? " is-active" : "";
      return `
        <button class="mobile-region-card${active}" type="button" data-region-id="${region.id}">
          <span>${region.icon}</span>
          <strong>${region.cn}</strong>
          <small>${region.en}</small>
        </button>
      `;
    })
    .join("");
  grid.querySelectorAll(".mobile-region-card").forEach((button) => {
    button.addEventListener("click", () => selectRegion(button.dataset.regionId));
  });
}

function selectRegion(regionId) {
  state.selectedRegionId = regionId;
  const region = getSelectedRegion();
  state.selectedDepartmentId = region.departments[0];
  state.selectedClinic = null;
  state.ticket = null;
  renderRegionButtons();
  updateSelectedRegionPanel();
}

function getSelectedRegion() {
  return bodyRegions.find((region) => region.id === state.selectedRegionId);
}

function updateSelectedRegionPanel() {
  const region = getSelectedRegion();
  const title = document.getElementById("selectedRegionTitle");
  const text = document.getElementById("selectedRegionText");
  const button = document.getElementById("goDepartmentBtn");
  if (!region) {
    title.textContent = t("chooseRegionTitle");
    text.textContent = t("chooseRegionText");
    button.disabled = true;
    return;
  }
  title.textContent = localized(region);
  text.textContent = state.lang === "zh" ? region.descCn : region.descEn;
  button.disabled = false;
}

function renderDepartments() {
  const region = getSelectedRegion();
  if (!region) return;

  document.getElementById("departmentRegionLabel").textContent = localized(region);
  const tabs = document.getElementById("departmentTabs");
  tabs.innerHTML = region.departments
    .map((departmentId) => {
      const department = departmentGroups[departmentId];
      const active = departmentId === state.selectedDepartmentId ? " is-active" : "";
      return `
        <button class="department-tab${active}" type="button" data-department-id="${departmentId}">
          <strong>${localized(department)}</strong>
          <span>${state.lang === "zh" ? department.locationCn : department.locationEn}</span>
        </button>
      `;
    })
    .join("");

  $$(".department-tab").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedDepartmentId = button.dataset.departmentId;
      state.selectedClinic = null;
      state.ticket = null;
      document.getElementById("clinicSearch").value = "";
      renderDepartments();
    });
  });

  renderClinics();
}

function renderClinics() {
  const department = departmentGroups[state.selectedDepartmentId];
  if (!department) return;

  document.getElementById("locationChip").textContent = state.lang === "zh" ? department.locationCn : department.locationEn;
  const query = document.getElementById("clinicSearch").value.trim().toLowerCase();
  const clinics = department.clinics.filter(([cn, en]) => {
    const haystack = `${cn} ${en}`.toLowerCase();
    return !query || haystack.includes(query);
  });

  const list = document.getElementById("clinicList");
  if (!clinics.length) {
    list.innerHTML = `<div class="empty-state">${t("noResults")}</div>`;
    return;
  }

  list.innerHTML = clinics
    .map(([cn, en], index) => `
      <button class="clinic-item" type="button" data-clinic-index="${index}">
        <span>
          <strong>${state.lang === "zh" ? cn : en}</strong>
          <span>${state.lang === "zh" ? en : cn}</span>
        </span>
        <span class="clinic-arrow">›</span>
      </button>
    `)
    .join("");

  $$(".clinic-item").forEach((button) => {
    const clinic = clinics[Number(button.dataset.clinicIndex)];
    button.addEventListener("click", () => chooseClinic(clinic));
  });
}

function chooseClinic(clinic) {
  const department = departmentGroups[state.selectedDepartmentId];
  state.selectedClinic = {
    cn: clinic[0],
    en: clinic[1],
    departmentCn: department.cn,
    departmentEn: department.en,
    locationCn: department.ticketLocationCn || department.locationCn,
    locationEn: department.ticketLocationEn || department.locationEn
  };
  state.ticket = buildTicket();
  renderTicket();
  setStep("ticket");
}

function buildTicket() {
  const now = new Date();
  const sequence = `${String(now.getHours()).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}-${String(Math.floor(Math.random() * 90) + 10).padStart(3, "0")}`;
  const slotHour = now.getHours() < 12 ? "09:00-11:00" : "14:00-15:00";
  const flowNo = String(Math.floor(1000000000 + Math.random() * 9000000000));
  return {
    createdAt: now,
    sequence,
    slot: slotHour,
    flowNo
  };
}

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatTime(date) {
  return `${formatDate(date)} ${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}:${String(date.getSeconds()).padStart(2, "0")}`;
}

function renderTicket() {
  if (!state.selectedClinic || !state.ticket) return;
  const clinicName = state.lang === "zh" ? state.selectedClinic.cn : state.selectedClinic.en;
  const departmentName = state.lang === "zh" ? state.selectedClinic.departmentCn : state.selectedClinic.departmentEn;
  const location = state.lang === "zh" ? state.selectedClinic.locationCn : state.selectedClinic.locationEn;
  const genderText = state.patient.gender ? t(state.patient.gender === "male" ? "male" : state.patient.gender === "female" ? "female" : "otherGender") : "";
  const instruction = t("ticketInstruction").replace("{location}", location);

  document.getElementById("ticketPaper").innerHTML = `
    <h3>${t("hospitalName")}</h3>
    <div class="ticket-subtitle">${t("ticketWelcome")}</div>
    <div class="ticket-line"></div>
    <p class="ticket-note">${instruction}</p>
    ${ticketRow(t("clinic"), clinicName)}
    ${ticketRow(t("regTime"), formatTime(state.ticket.createdAt))}
    ${ticketRow(t("visitDate"), state.patient.visitDate)}
    ${ticketRow(t("visitNo"), state.ticket.sequence)}
    ${ticketRow(t("visitSlot"), state.ticket.slot)}
    ${ticketRow(t("patientName"), `${state.patient.name} / ${genderText} / ${state.patient.age}`)}
    ${ticketRow(t("patientCard"), maskCard(state.patient.cardNo))}
    ${ticketRow(state.lang === "zh" ? "一级科室" : "Department", departmentName)}
    <div class="ticket-line"></div>
    ${ticketRow(t("examFee"), "25.00")}
    ${ticketRow(t("totalFee"), state.lang === "zh" ? "贰拾伍圆整" : "CNY 25.00")}
    ${ticketRow(t("cashPay"), "25.00")}
    ${ticketRow(t("accountPay"), "0.00")}
    ${ticketRow(t("wechatPay"), "25.00")}
    ${ticketRow(t("selfPay"), "6.00")}
    ${ticketRow(state.lang === "zh" ? "医保流水号" : "Insurance Flow No.", state.ticket.flowNo)}
    <div class="ticket-line"></div>
    <p class="ticket-note">${t("ticketKeep")}</p>
    <p class="ticket-note">${t("validToday")}</p>
    <p class="ticket-note">${t("ticketMachine")}</p>
    <p class="ticket-note">**${state.lang === "zh" ? "凭条打印日期" : "Printed At"}：${formatTime(state.ticket.createdAt)}**</p>
    <div class="ticket-line"></div>
    <p class="ticket-note">${t("eInvoice")}</p>
  `;
}

function ticketRow(label, value) {
  return `<div class="ticket-row"><span>${label}：</span><span>${value}</span></div>`;
}

function maskCard(cardNo) {
  if (cardNo.length <= 4) return cardNo;
  return `${cardNo.slice(0, 2)}${"*".repeat(Math.max(2, cardNo.length - 4))}${cardNo.slice(-2)}`;
}

function setDefaultDate() {
  const today = new Date();
  document.getElementById("visitDate").value = formatDate(today);
  state.patient.visitDate = formatDate(today);
}

function refreshVisibleErrors() {
  const hasVisibleErrors = $$("[data-error-for]").some((el) => el.textContent.trim());
  if (hasVisibleErrors) validatePatientForm();
}

document.getElementById("languageToggle").addEventListener("click", () => {
  readPatientForm();
  state.lang = state.lang === "zh" ? "en" : "zh";
  applyLanguage();
  refreshVisibleErrors();
});

document.getElementById("patientForm").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!validatePatientForm()) return;
  setStep("body");
});

document.getElementById("goDepartmentBtn").addEventListener("click", () => {
  if (!state.selectedRegionId) return;
  renderDepartments();
  setStep("department");
});

document.getElementById("clinicSearch").addEventListener("input", renderClinics);

document.getElementById("restartBtn").addEventListener("click", () => {
  state.selectedRegionId = "";
  state.selectedDepartmentId = "";
  state.selectedClinic = null;
  state.ticket = null;
  renderRegionButtons();
  updateSelectedRegionPanel();
  setStep("patient");
});

document.getElementById("printBtn").addEventListener("click", () => window.print());

$$("[data-nav]").forEach((button) => {
  button.addEventListener("click", () => setStep(button.dataset.nav));
});

$$(".progress-step").forEach((button) => {
  button.addEventListener("click", () => setStep(button.dataset.stepTarget));
});

["patientName", "patientGender", "patientAge", "visitDate", "cardNo"].forEach((id) => {
  document.getElementById(id).addEventListener("input", readPatientForm);
  document.getElementById(id).addEventListener("change", readPatientForm);
});

setDefaultDate();
applyLanguage();
