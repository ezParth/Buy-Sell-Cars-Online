import multer from "multer"
import path from "path"
import fs from "fs"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
// console.log('dirname - ', __dirname, ' filename - ', __filename)
const uploadPath = path.join(__dirname, "../media/userimage")
const uploadPathSecond = path.join(__dirname, "../media/carimage")

// console.log('upload path - ', uploadPath)

if(!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true })
}

if(!fs.existsSync(uploadPathSecond)) {
    fs.mkdirSync(uploadPathSecond, { recursive: true })
}

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadPath)
    },

    filename: function (req, file, cb) {
        const uniqueName = Date.now() + "-" + file.originalname
        cb(null, uniqueName)
    }
})

const secondStorage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadPathSecond)
    },

    filename: function (req, file, cb) {
        const uniqueName = Date.now() + "-" + file.originalname
        cb(null, uniqueName)
    }
})

export const upload = multer({ storage })
export const uploadSecond = multer({ storage: secondStorage })
