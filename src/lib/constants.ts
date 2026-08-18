export const KENYAN_COUNTIES = [
  "Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret", "Kikuyu",
  "Thika", "Kangema", "Eldoret East", "Malindi", "Nyeri", "Meru",
  "Kitale", "Garissa", "Kakamega", "Nanyuki", "Kericho", "Bungoma",
  "Kisii", "Narok", "Embu", "Machakos", "Kajiado", "Kiambu",
  "Uasin Gishu", "Bomet", "Trans Nzoia", "Vihiga", "Siaya",
  "Homa Bay", "Migori", "Kisumu County", "Nyamira", "Nandi",
  "Baringo", "Laikipia", "Turkana", "Wajir", "Mandera",
  "Marsabit", "Isiolo", "Tana River", "Kwale", "Kilifi",
  "Taita Taveta", "Makueni", "Kilifi County", "Garissa County",
  "Wajir County", "Mandera County", "Marsabit County", "Isiolo County",
  "Turkana County", "West Pokot", "Samburu", "Tana River County",
];

export const PROVIDER_CATEGORIES = [
  { value: "sacco", label: "SACCO" },
  { value: "bank", label: "Bank" },
  { value: "auctioneer", label: "Auctioneer" },
  { value: "auditor", label: "Auditor" },
  { value: "loan_provider", label: "Loan Provider" },
  { value: "financial_consultant", label: "Financial Consultant" },
  { value: "insurance", label: "Insurance" },
  { value: "investment_advisor", label: "Investment Advisor" },
  { value: "tax_consultant", label: "Tax Consultant" },
  { value: "other", label: "Other" },
];

export const LICENSE_AUTHORITIES = [
  "Central Bank of Kenya (CBK)",
  "SASRA",
  "Capital Markets Authority (CMA)",
  "Insurance Regulatory Authority (IRA)",
  "Sacco Societies Regulatory Authority (SASRA)",
  "Accounting and Auditing Oversight Board (AAOB)",
  "Kenya Revenue Authority (KRA)",
  "Data Protection Commission (ODPC)",
];

export const TRUST_SCORE_WEIGHTS = {
  verified: 30,
  licenseValid: 20,
  goodReviews: 20,
  responseTime: 10,
  noReports: 10,
  krapRegistered: 10,
};
