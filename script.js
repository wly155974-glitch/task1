// قواعد النجاح
const PASS_MARK = 50;
const MIN_ATTENDANCE = 75;


// دالة تحديد التقدير
function getGradeLetter(average) {

    if (average >= 90) {
        return "A+";
    }

    if (average >= 80) {
        return "A";
    }

    if (average >= 70) {
        return "B+";
    }

    if (average >= 60) {
        return "B";
    }

    return "F";
}


// دالة تحديد حالة الطالب
function getFinalResult(average, attendance) {

    if (average >= PASS_MARK && attendance >= MIN_ATTENDANCE) {
        return "ناجح (Pass)";
    } 
    else {
        return "يحتاج مراجعة (Needs Review)";
    }
}


// زر تحليل النتيجة
document.getElementById("analyzeBtn").addEventListener("click", function () {

    // قراءة البيانات
    const studentId = document.getElementById("studentId").value.trim();

    const rawG1 = document.getElementById("grade1").value.trim();
    const rawG2 = document.getElementById("grade2").value.trim();
    const rawG3 = document.getElementById("grade3").value.trim();
    const rawAtt = document.getElementById("attendance").value.trim();

    const reportBox = document.getElementById("reportBox");


    // التأكد من إدخال جميع البيانات
    if (
        studentId === "" ||
        rawG1 === "" ||
        rawG2 === "" ||
        rawG3 === "" ||
        rawAtt === ""
    ) {

        reportBox.style.display = "block";

        reportBox.innerHTML = `
            <p style="color: red; font-weight: bold;">
                خطأ: الرجاء إدخال جميع البيانات.
            </p>
        `;

        return;
    }


    // تحويل الدرجات إلى أرقام
    const g1 = Number(rawG1);
    const g2 = Number(rawG2);
    const g3 = Number(rawG3);
    const attendance = Number(rawAtt);


    // وضع الدرجات داخل Array
    const grades = [g1, g2, g3];

    let total = 0;


    // حساب المجموع
    for (let i = 0; i < grades.length; i++) {
        total += grades[i];
    }


    // حساب المتوسط
    const average = total / grades.length;


    // استخراج التقدير
    const letter = getGradeLetter(average);


    // استخراج حالة الطالب
    const result = getFinalResult(average, attendance);


    // عرض التقرير
    reportBox.style.display = "block";

    reportBox.innerHTML = `
        <h3>تقرير الطالب: ولاء علي</h3>

        <p>
            رقم الطالب:
            <strong>${studentId}</strong>
        </p>

        <p>
            إجمالي الدرجات:
            <strong>${total}</strong>
        </p>

        <p>
            المتوسط:
            <strong>${average.toFixed(1)}</strong>
        </p>

        <p>
            التقدير:
            <span class="grade">${letter}</span>
        </p>

        <p>
            نسبة الحضور:
            <strong>${attendance}%</strong>
        </p>

        <p>
            الحالة:
            <strong>${result}</strong>
        </p>

        <p>
            اسم إضافي:
            <strong>وفاء وليد السيد محمد أحمد الجنيدي</strong>
        </p>
    `;
});
