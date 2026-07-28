var users=[
    {
        "image":"/images/john.png",
        "name":"John Doe",
        "gender":"Male"

    },{
         "image":"/images/jane.png",
        "name":"Jane Doe",
        "gender":"Female"

    }
]

var id=0;

function toggleUser(){
 id=(id+1)%users.length;
 var userImage=document.getElementById("userImage");
 var userName=document.getElementById("userName");
 var userGender=document.getElementById("userGender");  
 userImage.src=users[id].image;
 userName.innerHTML=users[id].name;
 userGender.innerHTML=users[id].gender;
} 