export interface FormData {
  // Student Information
  studentNameBangla: string;
  studentNameEnglish: string;
  studentClass: string;
  studentDateOfBirth: string;
  studentGender: string;
  studentNationality: string;
  studentNationalityEnglish: string;
  studentReligion: string;
  studentResidentialType: string;

  // Father's Information
  fatherNameBangla: string;
  fatherNameEnglish: string;
  fatherOccupation: string;
  fatherOccupationArea: string;
  fatherMobile: string;
  fatherNationalId: string;

  // Mother's Information
  motherNameBangla: string;
  motherNameEnglish: string;
  motherOccupation: string;
  motherOccupationArea: string;
  motherMobile: string;
  motherNationalId: string;

  // Present Address
  presentVillageRoad: string;
  presentPostOffice: string;
  presentUpazilaThana: string;
  presentDistrict: string;

  // Permanent Address
  sameAsPresentAddress: boolean;
  permanentVillageRoad: string;
  permanentPostOffice: string;
  permanentUpazilaThana: string;
  permanentDistrict: string;
}