export interface SchoolCatalogEntry {
  schoolCode: string;
  shortPrefix: string;
  schoolName: string;
  principalName: string;
  mappedCollege: string;
  studentCount: number;
}

export interface SchoolRosterStudent {
  id: string;
  schoolCode: string;
  schoolName: string;
  shortPrefix: string;
  sno: number;
  fullName: string;
  classGrade: string;
  classNum: string;
  rollNo: string;
  username: string;
  defaultPassword: string;
  recoveryCode: string;
  preferredLanguage: string;
}

export declare const SCHOOLS: SchoolCatalogEntry[];
export declare const SCHOOL_STUDENTS: SchoolRosterStudent[];
export declare function getStudentsForSchool(schoolCode: string): SchoolRosterStudent[];
