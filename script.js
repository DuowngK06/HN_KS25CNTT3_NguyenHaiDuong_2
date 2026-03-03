let Student = [
    { id: "W001", name: "Duong", Toan: "8,9", Van: "'8,5'", Anh: " 6", DTB: "9,5" },
    { id: "W002", name: "Minh", Toan: "9", Van: "9,2", Anh: "7", DTB: "9,5" },
    { id: "W003", name: "Hoang", Toan: "7,8", Van: " 8", Anh: " 6,5", DTB: "9,5" },
    { id: "W004", name: "Dat", Toan: "8,8", Van: "7,5", Anh: "8,5", DTB: "9,5" },
    { id: "W005", name: "Luong", Toan: "9,8", Van: "8,8", Anh: "7,2", DTB: "9,5" }
];

function showMenu() {
    return +prompt(`
 ==========================================
           QUAN LÝ STUDENT

1.  hiển thị dữ liệu
2. Thêm sinh viên
3. Xóa sinh viên
4. Sửa sinh viên
5. Tìm sinh viên
6. Phân loại học lực
7. Tính điểm trung bình cả lớp
8. Sắp xếp sinh viên theo điểm trung bình
9.Tìm kiếm sinh viên theo khoảng điểm
0. Thoát chương trình
============================================
 lựa chọn của bạn :`);
}

//Case 1: Hien thi danh sach
const displayStudent = () => [
    console.table(Student)
]

//Case 2: Them sinh vien
const createStudent = () => [
const id = prompt("Nhập ID học sinh :")();
const name = prompt("Nhập tên sinh viên :").trim();
const Toan = prompt("Nhập điểm toán:")();
const Van = (prompt("Nhập điểm văn:"));
const Anh = (prompt("Nhập điểm Anh:"));
const ĐTB = (prompt("Nhập điểm trung bình:"));
if (Student.some(w => w.id === id)) {
    alert("ID đã tồn tại!");
    return;
}



Student.push({ id, name, Toan, Van, Anh, ĐTB });
alert("Học sinh đã được thêm thành công!");

// Case 3
const deleteStuden = () => {
    const id = prompt("Nhập ID học sinh cần cần xóa:");

    // tìm vị trí trong mảng
    const index = Student.findIndex(w => w.id === id);

    if (index === -1) {
        alert("Không tìm thấy hoc sinh!");
        return;
    }

    Student.splice(index, 1);
    alert("Xóa sinh viên thành công!");
};

// Case 4
const updateStudent = () => {
    const id = prompt("Nhập ID học sinh cần cập nhật:");

    const Student = Student.find(w => w.id === id);

    if (!Student) {
        alert("Không tìm thấy sinh viên!");
        return;
    }

    Student.id = prompt("Nhập ID mới:", Student.id);
    Student.name = prompt("Nhập tên mới:", Student.name);
    Student = prompt("Nhập class mới:", Student.class);
    Student.attack = parseInt(prompt("Nhập attack mới:", Student.attack));
    Student.defense = parseInt(prompt("Nhập defense mới:", Student.defense));

    alert("Cập nhật thành công!");
};

// Case 5
const searchStuden = () => {
    const keyword = prompt("Nhập tên hoặc class cần tìm:").toLowerCase();

    const results = Student.filter(w =>
        w.name.toLowerCase().includes(keyword) ||
        w.class.toLowerCase().includes(keyword)
    );

    if (results.length === 0) {
        alert("Không tìm thấy học sinh!");
    } else {
        console.table(results);
    }
};

function main() {
    let running = true;

    while (running) {
        const choice = showMenu();

        switch (choice) {
            case 1:
                displayStudent();
                break;
            case 2:
                createStudent();
                break;
            case 3:
                deleteStuden();
                break;
            case 4:
                updateStudent();
                break;
            case 5:
                searchStuden();
                break;
            case 6:
                break;
            case 7:
                break;
            case 8:
                break;
            case 9:
                break;
            case 0:
                running = false;
                alert("Thoát chương trình. Hẹn gặp lại!");
                break;
            default:
                alert("Lựa chọn không hợp lệ. Vui lòng chọn lại.");
        }
    }
}

main();
