flowchart TD
  Start[Start]
  Start --> SignUp[Sign Up]
  Start --> SignIn[Sign In]
  SignUp --> SignIn
  SignIn --> Dashboard[Dashboard]
  Dashboard --> StudentPortal[Student Portal]
  Dashboard --> LecturerPortal[Lecturer Portal]
  Dashboard --> AdminPortal[Admin Portal]
  StudentPortal --> KRSSubmission[KRS Submission]
  KRSSubmission --> CourseList[Course List]
  CourseList --> SubmitKRS[Submit KRS]
  SubmitKRS --> KRSConfirmation[Confirmation]
  LecturerPortal --> GradeManagement[Grade Management]
  GradeManagement --> EnterGrades[Enter Grades]
  EnterGrades --> SubmitGrades[Submit Grades]
  SubmitGrades --> GradeConfirmation[Confirmation]
  AdminPortal --> UserManagement[User Management]
  UserManagement --> CreateUser[Create User]
  UserManagement --> EditUser[Edit User]
  UserManagement --> DeleteUser[Delete User]
  CreateUser --> AdminConfirmation[Confirmation]
  EditUser --> AdminConfirmation
  DeleteUser --> AdminConfirmation