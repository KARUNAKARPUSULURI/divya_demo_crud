const http = require("http")
const fs = require("fs")

const server = http.createServer((req, res) => {
    if (req.url == "/" || "/students" && req.method == "GET") {
        const data = fs.readFileSync("D:/Divya_demo/crud/data.json");

        res.writeHead(200, { "Content-Type": "application/json" })

        res.end(data);
    } else if (req.url == "/students" && req.method == "POST") {

        let body = "";

        req.on("data", (chunk) => {
            body = body + chunk;
        })

        req.on("end", () => {

            const student = JSON.parse(body)
            const fileData = fs.readFileSync("D:/Divya_demo/crud/data.json")
            const students = JSON.parse(fileData)
            const studentId = students[students.length - 1].id + 1
            students.push({ id: studentId, ...student })
            fs.writeFileSync("data.json", JSON.stringify(students))

            res.writeHead(201, { "Content-Type": "application/json" })

            res.end("data added succesfully")

        })

    } else if (req.url.startsWith("/students/") && req.method == "PUT") {

        let body = "";

        req.on("data", (chunk) => {
            body = body + chunk;
        })

        req.on("end", () => {

            const updatedStudent = JSON.parse(body)
            const fileData = fs.readFileSync("D:/Divya_demo/crud/data.json")
            const students = JSON.parse(fileData)

            const id = parseInt(req.url.split("/")[2]) //5

            const matchedValue = students.find(student => student.id == id)

            if (matchedValue) {
                matchedValue.firstName = updatedStudent.firstName
                matchedValue.lastName = updatedStudent.lastName
            }

            fs.writeFileSync("data.json", JSON.stringify(students))

            res.end("updated succesfully")

        })

    } else if (req.url.startsWith("/students/") && req.method == "DELETE") {
        const id = parseInt(req.url.split("/")[2])
        const fileData = fs.readFileSync("D:/Divya_demo/crud/data.json")
        const students = JSON.parse(fileData)
        const filteredStudents = students.filter(student => student.id != id) //
        fs.writeFileSync("data.json", JSON.stringify(filteredStudents))
        res.end("student deleted")
    } else {
        res.writeHead(404, { "Content-Type": "application/json" })
        res.end("page not found")
    }
})

server.listen(3000, () => {
    console.log("server is running on port")
})