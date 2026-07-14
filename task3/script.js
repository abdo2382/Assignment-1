function checkResult() {
  let name = document.getElementById("name").value;

  let attendance = Number(document.getElementById("attendance").value);

  let midterm = Number(document.getElementById("midterm").value);

  let finalExam = Number(document.getElementById("finalExam").value);

  let assignment = Number(document.getElementById("assignment").value);

  let payment = document.getElementById("payment").value;

  let result = document.getElementById("result");

  if (payment == "unpaid") {
    result.innerHTML =
      "<h2 style='color:red;'>❌ Tuition fees are unpaid.<br>You cannot view your result.</h2>";

    return;
  }

  if (attendance < 75) {
    result.innerHTML =
      "<h2 class='fail'>❌ Failed because Attendance less than 75 %</h2>";

    return;
  }

  let total = midterm + finalExam + assignment;

  let grade = "";

  let status = "Pass";

  if (total >= 90) {
    grade = "A";
  } else if (total >= 80) {
    grade = "B";
  } else if (total >= 70) {
    grade = "C";
  } else if (total >= 60) {
    grade = "D";
  } else {
    grade = "F";

    status = "Fail";
  }

  let scholarship = "";

  if (total >= 95 && attendance >= 90) {
    scholarship =
      "<p class='scholar'>🏆 Congratulations! You are eligible for a Scholarship.</p>";
  }

  result.innerHTML =
    "<h2>Student Report</h2>" +
    "<hr><br>" +
    "<p><b>Name :</b> " +
    name +
    "</p>" +
    "<p><b>Attendance :</b> " +
    attendance +
    "%</p>" +
    "<p><b>Total Score :</b> " +
    total +
    "/100</p>" +
    "<p><b>Letter Grade :</b> " +
    grade +
    "</p>" +
    "<p><b>Status :</b> <span class='" +
    (status == "Pass" ? "pass" : "fail") +
    "'>" +
    status +
    "</span></p>" +
    scholarship;
}
