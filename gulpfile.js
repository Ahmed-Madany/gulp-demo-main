const {src,dest,series} = require("gulp")
const htmlmin = require("gulp-htmlmin");
const concat = require("gulp-concat");
const cleanCSS = require('gulp-clean-css');
const terser = require("gulp-terser");
const optimizeImages =require("gulp-optimize-images");
function htmltask(){

    //fisrt 
    // src("project/index.html") //if i know the index 
       return src("project/**/*.html")   //get all file 
        .pipe(htmlmin({collapseWhitespace:true,removeComments:true}))  //the change
        .pipe(dest("dist"))  //move the file


} exports.html = htmltask


function cssTask(){
  return  src("project/css/**/*.css")
    .pipe(concat("style.min.css"))
    .pipe(cleanCSS())
    .pipe(dest("dist/assets/css"))
    

} exports.css = cssTask


function jsTask(){
    return src ("project/js/**/*.js")
    .pipe(concat("script.min.js"))
    .pipe(terser())
    .pipe(dest("dist/assets/js"))

}exports.js = jsTask

function imgTask(){
    return src("project/pics/*",{encoding:false}).pipe(
        optimizeImages({compressOptions:{
            jpeg: {quality: 50}
        }})
    ) .pipe(dest("dist/assets/images"))

}exports.img = imgTask








exports.default = series(htmltask,cssTask,jsTask,imgTask)
