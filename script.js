function data() {
      var a = document.getElementById("n1").value.trim();
      var b = document.getElementById("n2").value.trim();
      var emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

      if (a === "" || b === "") {
        alert("All fields are mandatory");
        return false;
      } 
      else if (!emailPattern.test(a)) {
        alert("Invalid email format!");
        return false;
      } 
      else if (b.length < 8) {
        alert("Password must be at least 8 characters long");
        return false;
      } 
      else {
        alert("Register Successful!");
        return true;
      }
    }

    function togglePassword() {
      var pass = document.getElementById("n2");
      if (pass.type === "password") {
        pass.type = "text";
      } else {
        pass.type = "password";
      }
    }






