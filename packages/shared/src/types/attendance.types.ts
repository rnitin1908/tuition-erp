export enum AttendanceStatus {
  PRESENT = 'PRESENT',
  ABSENT = 'ABSENT',
  LATE = 'LATE',
  EXCUSED = 'EXCUSED',
}

export interface Attendance {
  id: string;
  studentId: string;
  courseId: string;
  date: Date;
  status: AttendanceStatus;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateAttendanceRequest {
  studentId: string;
  courseId: string;
  date: string;
  status: AttendanceStatus;
  notes?: string;
}

export interface UpdateAttendanceRequest {
  status?: AttendanceStatus;
  notes?: string;
}

export interface BulkAttendanceRequest {
  courseId: string;
  date: string;
  records: {
    studentId: string;
    status: AttendanceStatus;
    notes?: string;
  }[];
}
