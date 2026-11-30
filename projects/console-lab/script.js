// ภารกิจ 1: ตัวแปรและชนิดข้อมูล
const nickname = "ปาย";
const level = 5;
const likeCoding = true;
console.log(
    `ภารกิจ 1: ${nickname} ชั้น ม.${level}`,
    `ชอบเขียนโค้ด: ${likeCoding}`
);
console.log(
    "ภารกิจ 1:",
    typeof nickname, typeof level, typeof likeCoding
);


// ภารกิจ 2: ฟังก์ชันคิดราคา
function calcBMI(height, weight)  {
    return weight / (height ** 2);
}
const BMI = calcBMI(1.70, 70);
console.log("ภารกิจ 2: BMI ของคูณคือ", BMI, "หน่วย")


// ภารกิจ 3: ฟังก์ชันตัดเกรดด้วย if / else
function calcGrade(score)   {
    if (score >= 80)    {
        return "เก่งมาก";
    } else if (score >= 50) {
        return "สอบผ่าน";
    } else  {
        return "ไม่ผ่าน";
    }
}
console.log(
    "ภารกิจ 3:", calcGrade(80), calcGrade(50), calcGrade(40)
);


// ภารกิจ 4: Array ของสิ่งที่ชอบ
const fav = [
    "หมา",
    "หมูเพรา",
    "นกกระจอกเทพ"
];
fav.push("ปลาครับ");
for (const item of fav){
    console.log("ภารกิจ 4: ชอบ", item);
}
const favCount = fav.length;
console.log("ภารกิจ 4: ทั้งหมด", favCount, "อย่าง")


// ภารกิจ 5: Object แนะนำตัว + Array ของ Object
const me = {
    name: nickname,
    level: level,
    skills: ["HTML", "CSS", "Javascript"]
};
const skillCount = me.skills.length;
console.log(
    `ภารกิจ 5: ${me.name} มีทักษะ ${skillCount} อย่าง`
);

const friends = [
    { name: "ต้นไผ่", score: 69},
    { name: "ต้นกล้า", score: 80},
    { name: "ที", score: 42},
];
for (const friend of friends)   {
    const grade = calcGrade(friend.score);
    console.log("ภารกิจ 5:", friend.name, grade);
}

