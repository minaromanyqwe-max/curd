var bookmarkName = document.getElementById('bookmarkName');
var websiteUrl = document.getElementById('websiteUrl');
var submitBtn = document.getElementById('submitBtn');
var tableBody = document.getElementById('tableBody');
var validationAlert = document.getElementById('validationAlert');
var validationname=document.getElementById("validationname")

var bookmarksList;
if (localStorage.getItem('bookmarks') !=null) {
    bookmarksList = JSON.parse(localStorage.getItem('bookmarks'));
    displayBookmarks();
} else {
    bookmarksList = [];
}


function fill(){
var bookmarks ={
    name:bookmarkName.value,
    price:websiteUrl.value
}
bookmarksList.push(bookmarks);
displayBookmarks()
clearform()
}



function clearform(){
    bookmarkName.value="";
    submitBtn.value="";

}


function displayBookmarks() {
    var cartoona = '';
    for (var i = 0; i < bookmarksList.length; i++) {
        cartoona += `
            <tr>
                <td>${i + 1}</td>
                <td>${bookmarksList[i].name}</td>
                <td>
                    <button class="btn btn-visit" onclick="visitWebsite(${i})">
                        <i class="fa-solid fa-eye"></i> Visit
                    </button>
                </td>
                <td>
                    <button class="btn btn-delete" onclick="deleteBookmark(${i})">
                        <i class="fa-solid fa-trash-can"></i> Delete
                    </button>
                </td>
            </tr>
        `;
    }
    tableBody.innerHTML = cartoona;
}


function deleteBookmark(index) {
    bookmarksList.splice(index, 1); // حذف العنصر من المصفوفة
    localStorage.setItem('bookmarks', JSON.stringify(bookmarksList)); // تحديث التخزين المحلي
    clearform()
    displayBookmarks(); // تحديث عرض الجدول
}

function aadad(){
var regex=/^[A-Z][a-z0-9]{2,7}$/;
if(regex.test(bookmarkName.value)){
if(validationname.classList.contains("d-block")){
validationname.classList.replace("d-block","d-none")
console.log("regex");
}
}
else{
    console.log("egex");
validationname.classList.replace("d-none","d-block")
validationname.classList.add("is-invalid");
if(bookmarkName.classList.contains("is-valid")){
bookmarkName.classList.remove("is-valid");
}
}
}

bookmarkName.addEventListener("blur",function(){
     aadad()
}
)

function aadd(){
var regex=/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;

if(regex.test(websiteUrl.value)){
if(validationAlert.classList.contains("d-block")){
validationAlert.classList.replace("d-block","d-none")
console.log("regex");

}
}
else{
    console.log("egex");
validationAlert.classList.replace("d-none","d-block")
validationAlert.classList.add("is-invalid");
if(websiteUrl.classList.contains("is-valid")){
websiteUrl.classList.remove("is-valid");
}

}

}

websiteUrl.addEventListener("blur",function(){
     aadd()

}

)

function xc(){
    alert("FILL OUT THE FORM")
}





