export interface Student {
  student_id: string;
  student_name: string;
  rollno: string;
  password?: string;
}

// This CSV content is used to seed the Supabase database.
// To update the student list:
// 1. Edit the CSV content below.
// 2. Go to the Login page.
// 3. Click "Sync Local Data to Supabase".
export const STUDENTS_CSV_CONTENT = `student_id,student_name,rollno,password
AIK2201001,Anjali Reddy,2201001,aikaryashala
AIK2201002,Rahul Sharma,2201002,aikaryashala
AIK2201003,Priya Patel,2201003,aikaryashala
AIK2201004,Amit Kumar,2201004,aikaryashala
AIK2201005,Sneha Gupta,2201005,aikaryashala`;

export const parseStudents = (csvContent: string): Student[] => {
  // Handle both CRLF and LF line endings
  const lines = csvContent.trim().split(/\r?\n/);
  const headers = lines[0].split(',').map(h => h.trim());
  
  const students: Student[] = [];
  
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    
    const values = line.split(',').map(v => v.trim());
    if (values.length >= headers.length) { // Allow for trailing commas or extra fields if necessary, but take at least what we need
      const student: any = {};
      headers.forEach((header, index) => {
        student[header] = values[index];
      });
      // Basic validation
      if (student.rollno && student.student_name) {
          students.push(student as Student);
      }
    }
  }
  
  return students;
};
