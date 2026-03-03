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

const createStudent = () => {
    const id = prompt("Nhập ID sinh viên:");

    // kiểm tra ID trùng
    if (Student.some(s => s.id === id)) {
        alert("ID đã tồn tại, vui lòng chọn ID khác.");
        return;
    }

    const name = prompt("Nhập tên sinh viên:").trim();

    // kiểm tra tên rỗng
    if (name === "") {
        alert("Tên sinh viên không được để trống.");
        return;
    }

    const Toan = parseFloat(prompt("Nhập điểm Toán:"));
    const Van = parseFloat(prompt("Nhập điểm Văn:"));
    const Anh = parseFloat(prompt("Nhập điểm Anh:"));

    // kiểm tra điểm hợp lệ
    if (
        isNaN(Toan) || Toan < 0 || Toan > 10 ||
        isNaN(Van) || Van < 0 || Van > 10 ||
        isNaN(Anh) || Anh < 0 || Anh > 10
    ) {
        alert("Điểm các môn phải là số từ 0 đến 10.");
        return;
    }

    // tính điểm trung bình
    const DTB = ((Toan + Van + Anh) / 3).toFixed(2);

    Student.push({ id, name, Toan, Van, Anh, DTB });

    alert("Đã thêm sinh viên: " + name);
};
const deleteStuden = () => {
    const id = prompt("Nhập mã sinh viên cần xóa:");

    const index = Student.findIndex(s => s.id === id);

    if (index === -1) {
        alert("Mã sinh viên không tồn tại!");
        return;
    }

    const confirmDelete = confirm("Bạn có chắc chắn muốn xóa sinh viên này không?");

    if (confirmDelete) {
        Student.splice(index, 1);
        alert("Xóa sinh viên thành công!");
    } else {
        alert("Sinh viên không bị xóa.");
    }
};

// Case 4
const updateStudent = () => {
    const id = prompt("Nhập mã sinh viên cần cập nhật:");

    const student = Student.find(s => s.id === id);

    // kiểm tra tồn tại
    if (!student) {
        alert("Mã sinh viên không tồn tại!");
        return;
    }

    // nhập tên mới
    const newName = prompt("Nhập tên mới:", student.name).trim();

    if (newName === "") {
        alert("Tên sinh viên không được để trống.");
        return;
    }

    // nhập điểm mới
    const newToan = parseFloat(prompt("Nhập điểm Toán mới:", student.Toan));
    const newVan = parseFloat(prompt("Nhập điểm Văn mới:", student.Van));
    const newAnh = parseFloat(prompt("Nhập điểm Anh mới:", student.Anh));

    if (
        isNaN(newToan) || newToan < 0 || newToan > 10 ||
        isNaN(newVan) || newVan < 0 || newVan > 10 ||
        isNaN(newAnh) || newAnh < 0 || newAnh > 10
    ) {
        alert("Điểm các môn phải là số từ 0 đến 10.");
        return;
    }

    // cập nhật dữ liệu
    student.name = newName;
    student.Toan = newToan;
    student.Van = newVan;
    student.Anh = newAnh;

    // tính lại điểm trung bình
    student.DTB = ((newToan + newVan + newAnh) / 3).toFixed(2);

    alert("Đã cập nhật sinh viên: " + newName);
};

const searchStuden = () => {
    const keyword = prompt("Nhập tên sinh viên cần tìm:").toLowerCase();

    const results = Student.filter(s =>
        s.name.toLowerCase().includes(keyword)
    );

    if (results.length === 0) {
        alert("Không tìm thấy sinh viên!");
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
