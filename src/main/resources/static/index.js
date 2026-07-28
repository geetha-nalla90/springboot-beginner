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

function randomUser(){
    fetch("https://randomuser.me/api");
    .then(function(res){
        return res.json();
        //convert raw text to json
           })
        .then(function(data){
            var userImage=document.getElementById("userImage");
            var userName=document.getElementById("userName");
            var userGender=document.getElementById("userGender");  

        userImage.src=data.results[0].picture.large;
        userName.innerHTML=data.results[0].name.first+" "+data.results[0].name.second;
        userGender.innerHTML=data.results[0].gender;
    })
    .error(err){
        console.log(err);
    }
}