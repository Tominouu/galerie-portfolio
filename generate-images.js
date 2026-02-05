import fs from "fs";
import path from "path";

const imagesDir = "./public/images";
const output = "./public/images.json";

const files = fs.readdirSync(imagesDir)
  .filter(file => /\.(jpg|jpeg|png|webp)$/i.test(file))
  .map(file => ({
    src: `images/${file}`,
    title: file.split(".")[0].replace(/[-_]/g, " ")
  }));

fs.writeFileSync(output, JSON.stringify(files, null, 2));
console.log("✔ images.json généré");
