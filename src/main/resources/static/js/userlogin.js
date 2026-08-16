const password=document.getElementById("password");

const toggle=document.getElementById("togglePassword");

let name = parseFloat(document.getElementById("name").value);

let userid = parseFloat(document.getElementById("userid").value);

let pasword = parseFloat(document.getElementById("pasword").value);
toggle.addEventListener("click",function(){

    if(password.type==="password"){

        password.type="text";
        toggle.classList.remove("fa-eye");
        toggle.classList.add("fa-eye-slash");

    }

    else{

        password.type="password";
        toggle.classList.remove("fa-eye-slash");
        toggle.classList.add("fa-eye");

    }
	
	const loginBtn = document.querySelector(".login");

	if (loginBtn) {
	    loginBtn.addEventListener("click", function () {
	        alert("Login page will be added in the next step.");
	    });
	}

});