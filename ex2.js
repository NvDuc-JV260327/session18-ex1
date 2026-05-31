let student = {
    id: 1,
    name: 'Nguyễn Văn A',
    gender: 'Nam',
    age: 20,
    mark: 8
};
let newstudent = {
    id: +prompt('Nhập id sinh viên:'),
    name: prompt('Nhập tên sinh viên:'),
    gender: prompt('Nhập giới tính:'),
    age: +prompt('Nhập tuổi:'),
    mark: +prompt('Nhập điểm:')
};
let students = [];
students.push(student, newstudent);
console.log(students);