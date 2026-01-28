const xlsx = require("xlsx");
const db = require("./db");

// read excel file
const workbook = xlsx.readFile("departments.xlsx");
const sheet = workbook.Sheets[workbook.SheetNames[0]];
const data = xlsx.utils.sheet_to_json(sheet);

// insert into DB
data.forEach(row => {
  db.query(
    "INSERT INTO departments (department_name) VALUES (?)",
    [row.department_name]
  );
});

console.log("Migration completed");
