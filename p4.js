/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here
var fileSearchResult = "Delete";
if(fileName[0] === "#" || fileName.endsWith(".pdf")  ||fileName.endsWith(".docx")){
    fileSearchResult = "Store";
}
console.log(fileSearchResult);
